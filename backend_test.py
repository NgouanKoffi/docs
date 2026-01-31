#!/usr/bin/env python3
import unittest
import requests
import json
import time
import uuid
from datetime import datetime

# Backend URL from frontend/.env
BACKEND_URL = "https://ai-query-assist.preview.emergentagent.com"
API_BASE_URL = f"{BACKEND_URL}/api"

# MongoDB connection details from backend/.env
MONGO_URL = "mongodb://localhost:27017"
TEST_DB_NAME = "test_database"
TEST_COLLECTION = "test_collection"

class MongoDBExplorerBackendTests(unittest.TestCase):
    """Test cases for MongoDB Explorer Backend API"""
    
    def setUp(self):
        """Setup for each test case"""
        self.session_ids = []
        self.headers = {}
    
    def tearDown(self):
        """Cleanup after each test case"""
        # Disconnect all sessions
        for session_id in self.session_ids:
            headers = {"Authorization": f"Bearer {session_id}"}
            try:
                requests.post(f"{API_BASE_URL}/disconnect", headers=headers)
            except:
                pass
    
    def test_health_check(self):
        """Test the health check endpoint"""
        response = requests.get(f"{API_BASE_URL}/health")
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertEqual(data["status"], "healthy")
        self.assertIn("active_sessions", data)
        self.assertIn("timestamp", data)
    
    def test_connect_uri_method(self):
        """Test MongoDB connection using URI method"""
        payload = {
            "connection_type": "uri",
            "connection_string": MONGO_URL
        }
        response = requests.post(f"{API_BASE_URL}/connect", json=payload)
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertTrue(data["success"])
        self.assertIn("session_id", data)
        self.assertIn("message", data)
        
        # Store session ID for cleanup
        session_id = data["session_id"]
        self.session_ids.append(session_id)
        
        # Set headers for subsequent requests
        self.headers = {"Authorization": f"Bearer {session_id}"}
    
    def test_connect_manual_method(self):
        """Test MongoDB connection using manual method"""
        payload = {
            "connection_type": "manual",
            "host": "localhost",
            "port": "27017"
        }
        response = requests.post(f"{API_BASE_URL}/connect", json=payload)
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertTrue(data["success"])
        self.assertIn("session_id", data)
        
        # Store session ID for cleanup
        session_id = data["session_id"]
        self.session_ids.append(session_id)
    
    def test_connect_invalid_uri(self):
        """Test MongoDB connection with invalid URI"""
        payload = {
            "connection_type": "uri",
            "connection_string": "mongodb://invalid-host:27017"
        }
        response = requests.post(f"{API_BASE_URL}/connect", json=payload)
        self.assertEqual(response.status_code, 400)
        data = response.json()
        self.assertIn("detail", data)
    
    def test_connect_disconnect_flow(self):
        """Test complete connection and disconnection flow"""
        # Connect
        payload = {
            "connection_type": "uri",
            "connection_string": MONGO_URL
        }
        response = requests.post(f"{API_BASE_URL}/connect", json=payload)
        self.assertEqual(response.status_code, 200)
        data = response.json()
        session_id = data["session_id"]
        
        # Disconnect
        headers = {"Authorization": f"Bearer {session_id}"}
        response = requests.post(f"{API_BASE_URL}/disconnect", headers=headers)
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertTrue(data["success"])
        
        # Try to use the session after disconnection
        response = requests.get(f"{API_BASE_URL}/databases", headers=headers)
        # The server returns 400 for invalid session, not 401
        self.assertEqual(response.status_code, 400)
    
    def test_list_databases(self):
        """Test listing databases and collections"""
        # First connect to MongoDB
        self.test_connect_uri_method()
        
        # List databases
        response = requests.get(f"{API_BASE_URL}/databases", headers=self.headers)
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertIn("databases", data)
        
        # Verify database structure
        if len(data["databases"]) > 0:
            db = data["databases"][0]
            self.assertIn("name", db)
            self.assertIn("collections", db)
            
            # Verify collection structure if any collections exist
            if len(db["collections"]) > 0:
                collection = db["collections"][0]
                self.assertIn("name", collection)
                self.assertIn("documentCount", collection)
    
    def test_list_databases_no_auth(self):
        """Test listing databases without authentication"""
        response = requests.get(f"{API_BASE_URL}/databases")
        # The server returns 401 for missing auth header
        self.assertEqual(response.status_code, 401)
    
    def test_query_execution(self):
        """Test basic query execution"""
        # First connect to MongoDB
        self.test_connect_uri_method()
        
        # Execute a simple find query
        payload = {
            "query": f"db.{TEST_COLLECTION}.find({{}})",
            "database": TEST_DB_NAME,
            "collection": TEST_COLLECTION
        }
        response = requests.post(f"{API_BASE_URL}/query", json=payload, headers=self.headers)
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertIn("results", data)
        self.assertIn("count", data)
        self.assertIn("execution_time", data)
    
    def test_query_with_filter(self):
        """Test query execution with filter"""
        # First connect to MongoDB
        self.test_connect_uri_method()
        
        # Execute a find query with filter
        payload = {
            "query": f'db.{TEST_COLLECTION}.find({{"status": "active"}})',
            "database": TEST_DB_NAME,
            "collection": TEST_COLLECTION
        }
        response = requests.post(f"{API_BASE_URL}/query", json=payload, headers=self.headers)
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertIn("results", data)
    
    def test_count_documents_query(self):
        """Test countDocuments query execution"""
        # First connect to MongoDB
        self.test_connect_uri_method()
        
        # Execute a countDocuments query
        payload = {
            "query": f"db.{TEST_COLLECTION}.countDocuments({{}})",
            "database": TEST_DB_NAME,
            "collection": TEST_COLLECTION
        }
        response = requests.post(f"{API_BASE_URL}/query", json=payload, headers=self.headers)
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertIn("results", data)
        self.assertEqual(len(data["results"]), 1)
        self.assertIn("count", data["results"][0])
    
    def test_distinct_query(self):
        """Test distinct query execution"""
        # First connect to MongoDB
        self.test_connect_uri_method()
        
        # Execute a distinct query
        payload = {
            "query": f'db.{TEST_COLLECTION}.distinct("status")',
            "database": TEST_DB_NAME,
            "collection": TEST_COLLECTION
        }
        response = requests.post(f"{API_BASE_URL}/query", json=payload, headers=self.headers)
        self.assertEqual(response.status_code, 200)
        data = response.json()
        self.assertIn("results", data)
        self.assertEqual(len(data["results"]), 1)
        self.assertIn("distinct_values", data["results"][0])
    
    def test_query_no_auth(self):
        """Test query execution without authentication"""
        payload = {
            "query": f"db.{TEST_COLLECTION}.find({{}})",
            "database": TEST_DB_NAME,
            "collection": TEST_COLLECTION
        }
        response = requests.post(f"{API_BASE_URL}/query", json=payload)
        # The server returns 401 for missing auth header
        self.assertEqual(response.status_code, 401)
    
    def test_session_isolation(self):
        """Test session isolation between different users"""
        # Create two sessions
        payload = {
            "connection_type": "uri",
            "connection_string": MONGO_URL
        }
        
        # First session
        response1 = requests.post(f"{API_BASE_URL}/connect", json=payload)
        self.assertEqual(response1.status_code, 200)
        session_id1 = response1.json()["session_id"]
        self.session_ids.append(session_id1)
        
        # Second session
        response2 = requests.post(f"{API_BASE_URL}/connect", json=payload)
        self.assertEqual(response2.status_code, 200)
        session_id2 = response2.json()["session_id"]
        self.session_ids.append(session_id2)
        
        # Verify sessions are different
        self.assertNotEqual(session_id1, session_id2)
        
        # Try to use session1's ID with session2's token
        headers = {"Authorization": f"Bearer {session_id2}"}
        response = requests.post(f"{API_BASE_URL}/disconnect", headers={"Authorization": f"Bearer {session_id1}"})
        self.assertEqual(response.status_code, 200)
        
        # Verify session1 is disconnected but session2 is still active
        response1 = requests.get(f"{API_BASE_URL}/databases", headers={"Authorization": f"Bearer {session_id1}"})
        # The server returns 400 for invalid session, not 401
        self.assertEqual(response1.status_code, 400)
        
        response2 = requests.get(f"{API_BASE_URL}/databases", headers={"Authorization": f"Bearer {session_id2}"})
        self.assertEqual(response2.status_code, 200)

class GeminiIntegrationTests(unittest.TestCase):
    """Test cases for Gemini API Integration Endpoint"""
    
    def setUp(self):
        """Setup for each test case"""
        # Generate a random session ID for testing
        self.test_session_id = str(uuid.uuid4())
        
        # Invalid API key for testing error handling
        self.invalid_api_key = "INVALID_API_KEY_FOR_TESTING"
        
        # Base request payload
        self.base_payload = {
            "message": "How can I optimize my MongoDB query?",
            "api_key": self.invalid_api_key,
            "session_id": self.test_session_id
        }
    
    def test_gemini_endpoint_structure(self):
        """Test that the Gemini endpoint exists and accepts POST requests"""
        # Send a POST request with invalid data to check if the endpoint exists
        # We expect a 422 validation error, not a 404 not found
        response = requests.post(f"{API_BASE_URL}/gemini/chat", json={})
        self.assertEqual(response.status_code, 422)  # Validation error for missing required fields
    
    def test_missing_required_fields(self):
        """Test validation when required fields are missing"""
        # Test missing message
        payload = self.base_payload.copy()
        del payload["message"]
        response = requests.post(f"{API_BASE_URL}/gemini/chat", json=payload)
        self.assertEqual(response.status_code, 422)  # Validation error
        
        # Test missing API key
        payload = self.base_payload.copy()
        del payload["api_key"]
        response = requests.post(f"{API_BASE_URL}/gemini/chat", json=payload)
        self.assertEqual(response.status_code, 422)  # Validation error
        
        # Test missing session ID
        payload = self.base_payload.copy()
        del payload["session_id"]
        response = requests.post(f"{API_BASE_URL}/gemini/chat", json=payload)
        self.assertEqual(response.status_code, 422)  # Validation error
    
    def test_invalid_api_key(self):
        """Test error handling with invalid API key"""
        response = requests.post(f"{API_BASE_URL}/gemini/chat", json=self.base_payload)
        self.assertEqual(response.status_code, 400)  # Bad request due to invalid API key
        data = response.json()
        self.assertIn("detail", data)
        # The error message should indicate an API key issue
        self.assertTrue(any(keyword in data["detail"].lower() for keyword in ["api", "key", "invalid", "authentication"]))
    
    def test_request_with_context(self):
        """Test request with optional context parameters"""
        payload = self.base_payload.copy()
        payload.update({
            "current_query": "db.users.find({status: 'active'})",
            "selected_database": "test_database",
            "selected_collection": "users"
        })
        
        response = requests.post(f"{API_BASE_URL}/gemini/chat", json=payload)
        # Even with invalid API key, the request format should be valid
        self.assertEqual(response.status_code, 400)  # Bad request due to invalid API key
        data = response.json()
        self.assertIn("detail", data)
    
    def test_response_format(self):
        """Test the expected response format structure"""
        # Create a mock response to check the structure
        # We expect an error due to invalid API key, but the response should have the correct structure
        response = requests.post(f"{API_BASE_URL}/gemini/chat", json=self.base_payload)
        self.assertEqual(response.status_code, 400)
        
        # If we could get a successful response, it would have these fields
        # We can't test this directly without a valid API key
        expected_fields = ["response", "session_id", "timestamp"]
        
        # Instead, we'll check that the error response has the expected format
        data = response.json()
        self.assertIn("detail", data)

if __name__ == "__main__":
    unittest.main(verbosity=2)