from fastapi import FastAPI, APIRouter, HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional
import uuid
from datetime import datetime
import asyncio
import json
from bson import ObjectId
import traceback
from emergentintegrations.llm.chat import LlmChat, UserMessage

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Security
security = HTTPBearer(auto_error=False)

# Session storage for MongoDB connections
# In production, you'd want to use Redis or similar
active_sessions: Dict[str, Dict[str, Any]] = {}

# Session cleanup task
async def cleanup_sessions():
    """Clean up inactive sessions periodically"""
    while True:
        try:
            current_time = datetime.utcnow()
            expired_sessions = []
            
            for session_id, session_data in active_sessions.items():
                last_activity = session_data.get('last_activity')
                if last_activity and (current_time - last_activity).seconds > 3600:  # 1 hour timeout
                    expired_sessions.append(session_id)
            
            for session_id in expired_sessions:
                await close_session(session_id)
                
        except Exception as e:
            logger.error(f"Error in session cleanup: {e}")
        
        await asyncio.sleep(300)  # Run every 5 minutes

# Models
class MongoConnectionRequest(BaseModel):
    connection_type: str = Field(..., description="'uri' or 'manual'")
    connection_string: Optional[str] = None
    host: Optional[str] = None
    port: Optional[str] = None
    username: Optional[str] = None
    password: Optional[str] = None
    database: Optional[str] = None

class MongoQueryRequest(BaseModel):
    query: str = Field(..., description="MongoDB query string")
    database: str = Field(..., description="Database name")
    collection: str = Field(..., description="Collection name")

class GeminiChatRequest(BaseModel):
    message: str = Field(..., description="User message for Gemini")
    api_key: str = Field(..., description="Gemini API key")
    session_id: str = Field(..., description="Chat session ID")
    current_query: Optional[str] = None
    selected_database: Optional[str] = None
    selected_collection: Optional[str] = None

class DatabaseInfo(BaseModel):
    name: str
    collections: List[Dict[str, Any]]

class QueryResult(BaseModel):
    results: List[Dict[str, Any]]
    count: int
    execution_time: float

# Helper functions
def get_session_id(credentials: HTTPAuthorizationCredentials = Depends(security)) -> str:
    """Extract session ID from Authorization header"""
    if not credentials:
        raise HTTPException(status_code=401, detail="Session ID required")
    return credentials.credentials

async def get_session_client(session_id: str) -> AsyncIOMotorClient:
    """Get MongoDB client for session"""
    if session_id not in active_sessions:
        raise HTTPException(status_code=401, detail="Session not found or expired")
    
    session_data = active_sessions[session_id]
    session_data['last_activity'] = datetime.utcnow()
    return session_data['client']

async def close_session(session_id: str):
    """Close session and cleanup"""
    if session_id in active_sessions:
        try:
            client = active_sessions[session_id]['client']
            client.close()
        except Exception as e:
            logger.error(f"Error closing client for session {session_id}: {e}")
        finally:
            del active_sessions[session_id]

def build_connection_string(connection_data: MongoConnectionRequest) -> str:
    """Build MongoDB connection string from connection data"""
    if connection_data.connection_type == "uri":
        return connection_data.connection_string
    
    # Build connection string from manual inputs
    auth_part = ""
    if connection_data.username:
        auth_part = f"{connection_data.username}"
        if connection_data.password:
            auth_part += f":{connection_data.password}"
        auth_part += "@"
    
    host = connection_data.host or "localhost"
    port = connection_data.port or "27017"
    
    connection_string = f"mongodb://{auth_part}{host}:{port}"
    
    if connection_data.database:
        connection_string += f"/{connection_data.database}"
    
    return connection_string

def serialize_document(doc):
    """Convert MongoDB document to JSON serializable format"""
    if isinstance(doc, dict):
        return {key: serialize_document(value) for key, value in doc.items()}
    elif isinstance(doc, list):
        return [serialize_document(item) for item in doc]
    elif isinstance(doc, ObjectId):
        return str(doc)
    elif isinstance(doc, datetime):
        return doc.isoformat()
    else:
        return doc

async def execute_mongodb_query(client: AsyncIOMotorClient, database: str, collection: str, query: str) -> Dict[str, Any]:
    """Execute MongoDB query and return results"""
    try:
        db = client[database]
        coll = db[collection]
        
        start_time = datetime.utcnow()
        
        # Parse and execute the query
        # This is a simplified parser - in production you'd want more robust parsing
        query = query.strip()
        
        if query.startswith('db.'):
            # Extract collection and operation from query
            # Example: db.users.find({status: "active"})
            parts = query.split('.')
            if len(parts) >= 3:
                operation_part = '.'.join(parts[2:])
                
                # Handle different operations
                if operation_part.startswith('find('):
                    # Extract find parameters
                    filter_str = operation_part[5:-1] if operation_part.endswith(')') else operation_part[5:]
                    if not filter_str.strip():
                        filter_dict = {}
                    else:
                        try:
                            # Simple JSON parsing - in production use more robust parsing
                            filter_dict = json.loads(filter_str) if filter_str.strip() != '{}' else {}
                        except:
                            filter_dict = {}
                    
                    cursor = coll.find(filter_dict)
                    results = await cursor.to_list(length=100)  # Limit to 100 documents
                    
                elif operation_part.startswith('countDocuments('):
                    filter_str = operation_part[15:-1] if operation_part.endswith(')') else operation_part[15:]
                    try:
                        filter_dict = json.loads(filter_str) if filter_str.strip() and filter_str.strip() != '{}' else {}
                    except:
                        filter_dict = {}
                    
                    count = await coll.count_documents(filter_dict)
                    results = [{"count": count}]
                    
                elif operation_part.startswith('distinct('):
                    # Extract field name
                    field_str = operation_part[9:-1] if operation_part.endswith(')') else operation_part[9:]
                    field_name = field_str.strip('"\'')
                    
                    distinct_values = await coll.distinct(field_name)
                    results = [{"distinct_values": distinct_values}]
                    
                else:
                    # Default to find all
                    cursor = coll.find({})
                    results = await cursor.to_list(length=100)
            else:
                # Default to find all
                cursor = coll.find({})
                results = await cursor.to_list(length=100)
        else:
            # If not in db.collection.operation format, default to find all
            cursor = coll.find({})
            results = await cursor.to_list(length=100)
        
        end_time = datetime.utcnow()
        execution_time = (end_time - start_time).total_seconds()
        
        # Serialize results
        serialized_results = [serialize_document(doc) for doc in results]
        
        return {
            "results": serialized_results,
            "count": len(serialized_results),
            "execution_time": execution_time
        }
        
    except Exception as e:
        logger.error(f"Error executing query: {e}")
        logger.error(traceback.format_exc())
        raise HTTPException(status_code=400, detail=f"Query execution error: {str(e)}")

# API Routes
@api_router.post("/connect")
async def connect_to_mongodb(connection_data: MongoConnectionRequest):
    """Establish MongoDB connection for session"""
    try:
        # Generate session ID
        session_id = str(uuid.uuid4())
        
        # Build connection string
        connection_string = build_connection_string(connection_data)
        
        # Create MongoDB client
        client = AsyncIOMotorClient(connection_string, serverSelectionTimeoutMS=5000)
        
        # Test connection
        await client.admin.command('ping')
        
        # Store session
        active_sessions[session_id] = {
            'client': client,
            'connection_info': {
                'host': connection_data.host or 'localhost',
                'port': connection_data.port or '27017',
                'connection_type': connection_data.connection_type
            },
            'created_at': datetime.utcnow(),
            'last_activity': datetime.utcnow()
        }
        
        return {
            "success": True,
            "session_id": session_id,
            "message": "Connected successfully"
        }
        
    except Exception as e:
        logger.error(f"Connection error: {e}")
        raise HTTPException(status_code=400, detail=f"Connection failed: {str(e)}")

@api_router.post("/disconnect")
async def disconnect_from_mongodb(session_id: str = Depends(get_session_id)):
    """Close MongoDB connection for session"""
    try:
        await close_session(session_id)
        return {"success": True, "message": "Disconnected successfully"}
    except Exception as e:
        logger.error(f"Disconnect error: {e}")
        raise HTTPException(status_code=400, detail=f"Disconnect failed: {str(e)}")

@api_router.get("/databases")
async def list_databases(session_id: str = Depends(get_session_id)):
    """List all databases for the session"""
    try:
        client = await get_session_client(session_id)
        
        # Get database names
        db_names = await client.list_database_names()
        
        databases = []
        for db_name in db_names:
            if db_name not in ['admin', 'local', 'config']:  # Skip system databases
                db = client[db_name]
                collections = await db.list_collection_names()
                
                collection_info = []
                for coll_name in collections:
                    try:
                        # Get approximate document count
                        coll = db[coll_name]
                        doc_count = await coll.estimated_document_count()
                        collection_info.append({
                            "name": coll_name,
                            "documentCount": doc_count
                        })
                    except:
                        collection_info.append({
                            "name": coll_name,
                            "documentCount": 0
                        })
                
                databases.append({
                    "name": db_name,
                    "collections": collection_info
                })
        
        return {"databases": databases}
        
    except Exception as e:
        logger.error(f"List databases error: {e}")
        raise HTTPException(status_code=400, detail=f"Failed to list databases: {str(e)}")

@api_router.post("/query")
async def execute_query(query_request: MongoQueryRequest, session_id: str = Depends(get_session_id)):
    """Execute MongoDB query"""
    try:
        client = await get_session_client(session_id)
        
        result = await execute_mongodb_query(
            client, 
            query_request.database, 
            query_request.collection, 
            query_request.query
        )
        
        return result
        
    except Exception as e:
        logger.error(f"Query execution error: {e}")
        raise HTTPException(status_code=400, detail=f"Query failed: {str(e)}")

@api_router.post("/gemini/chat")
async def gemini_chat(chat_request: GeminiChatRequest):
    """Send message to Gemini AI for query assistance"""
    try:
        # Build system message with MongoDB context
        system_message = """You are a MongoDB query assistant. You help users optimize, rewrite, and improve their MongoDB queries.

Your expertise includes:
- MongoDB query syntax and best practices
- Performance optimization techniques
- Aggregation pipeline construction
- Index recommendations
- Query debugging and troubleshooting

Always provide practical, executable MongoDB queries. When suggesting improvements:
1. Explain why the change improves the query
2. Consider performance implications
3. Provide working MongoDB syntax
4. Be concise but informative

Context information will be provided about the current database, collection, and query when available."""

        # Add context to the user message if available
        context_parts = []
        if chat_request.selected_database:
            context_parts.append(f"Database: {chat_request.selected_database}")
        if chat_request.selected_collection:
            context_parts.append(f"Collection: {chat_request.selected_collection}")
        if chat_request.current_query:
            context_parts.append(f"Current Query: {chat_request.current_query}")
        
        user_message_text = chat_request.message
        if context_parts:
            user_message_text = f"Context: {' | '.join(context_parts)}\n\nQuestion: {user_message_text}"

        # Initialize Gemini chat
        chat = LlmChat(
            api_key=chat_request.api_key,
            session_id=chat_request.session_id,
            system_message=system_message
        ).with_model("gemini", "gemini-2.0-flash")

        # Create user message
        user_message = UserMessage(text=user_message_text)

        # Send message and get response
        response = await chat.send_message(user_message)

        return {
            "response": response,
            "session_id": chat_request.session_id,
            "timestamp": datetime.utcnow().isoformat()
        }

    except Exception as e:
        logger.error(f"Gemini chat error: {e}")
        logger.error(f"Traceback: {traceback.format_exc()}")
        raise HTTPException(status_code=400, detail=f"Gemini API call failed: {str(e)}")

# Health check
@api_router.get("/")
async def root():
    return {"message": "MongoDB Explorer API", "active_sessions": len(active_sessions)}

@api_router.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "active_sessions": len(active_sessions),
        "timestamp": datetime.utcnow().isoformat()
    }

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def startup_event():
    """Start background tasks"""
    asyncio.create_task(cleanup_sessions())
    logger.info("MongoDB Explorer API started")

@app.on_event("shutdown")
async def shutdown_event():
    """Cleanup on shutdown"""
    for session_id in list(active_sessions.keys()):
        await close_session(session_id)
    logger.info("MongoDB Explorer API shutdown")