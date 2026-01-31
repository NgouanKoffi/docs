#!/usr/bin/env python3
"""
Comprehensive MongoDB Explorer Backend Testing
Based on the specific test scenarios requested in the review.
"""
import requests
import json
import uuid
import re
from datetime import datetime

# Backend URL from frontend/.env
BACKEND_URL = "https://ai-query-assist.preview.emergentagent.com"
API_BASE_URL = f"{BACKEND_URL}/api"

def test_mongodb_connection():
    """Test MongoDB Connection with URI method"""
    print("🔗 Testing MongoDB Connection...")
    
    payload = {
        "connection_type": "uri",
        "connection_string": "mongodb://localhost:27017"
    }
    
    response = requests.post(f"{API_BASE_URL}/connect", json=payload)
    
    if response.status_code == 200:
        data = response.json()
        print(f"✅ Connection successful: {data['message']}")
        print(f"📋 Session ID: {data['session_id']}")
        
        # Verify session_id is a valid UUID format
        try:
            uuid.UUID(data['session_id'])
            print("✅ Session ID is valid UUID format")
        except ValueError:
            print("❌ Session ID is not valid UUID format")
            return None
            
        return data['session_id']
    else:
        print(f"❌ Connection failed: {response.status_code} - {response.text}")
        return None

def test_database_listing(session_id):
    """Test Database Listing with session authentication"""
    print("\n📊 Testing Database Listing...")
    
    headers = {"Authorization": f"Bearer {session_id}"}
    response = requests.get(f"{API_BASE_URL}/databases", headers=headers)
    
    if response.status_code == 200:
        data = response.json()
        print(f"✅ Database listing successful")
        print(f"📋 Found {len(data['databases'])} databases")
        
        # Verify response structure
        if "databases" in data:
            print("✅ Response has 'databases' key")
            
            for db in data['databases']:
                print(f"  📁 Database: {db['name']}")
                for collection in db['collections']:
                    print(f"    📄 Collection: {collection['name']} ({collection['documentCount']} docs)")
        else:
            print("❌ Response missing 'databases' key")
            
        return data
    else:
        print(f"❌ Database listing failed: {response.status_code} - {response.text}")
        return None

def test_session_persistence(session_id):
    """Test Session Persistence with multiple requests"""
    print("\n🔄 Testing Session Persistence...")
    
    headers = {"Authorization": f"Bearer {session_id}"}
    
    # Make multiple requests using the same session_id
    for i in range(3):
        response = requests.get(f"{API_BASE_URL}/databases", headers=headers)
        if response.status_code == 200:
            print(f"✅ Request {i+1}: Session remains active")
        else:
            print(f"❌ Request {i+1}: Session failed - {response.status_code}")
            return False
    
    print("✅ Session persistence verified")
    return True

def test_query_execution(session_id, databases_data):
    """Test Query Execution if databases exist"""
    print("\n🔍 Testing Query Execution...")
    
    if not databases_data or not databases_data['databases']:
        print("⚠️  No databases available for query testing")
        return True
    
    # Use the first available database and collection
    db = databases_data['databases'][0]
    if not db['collections']:
        print("⚠️  No collections available for query testing")
        return True
    
    collection = db['collections'][0]
    database_name = db['name']
    collection_name = collection['name']
    
    print(f"📋 Testing with database: {database_name}, collection: {collection_name}")
    
    headers = {"Authorization": f"Bearer {session_id}"}
    
    # Test basic find query
    payload = {
        "query": f"db.{collection_name}.find({{}})",
        "database": database_name,
        "collection": collection_name
    }
    
    response = requests.post(f"{API_BASE_URL}/query", json=payload, headers=headers)
    
    if response.status_code == 200:
        data = response.json()
        print("✅ Query execution successful")
        print(f"📋 Results count: {data['count']}")
        print(f"⏱️  Execution time: {data['execution_time']:.4f}s")
        
        # Verify response structure
        required_fields = ['results', 'count', 'execution_time']
        for field in required_fields:
            if field in data:
                print(f"✅ Response has '{field}' field")
            else:
                print(f"❌ Response missing '{field}' field")
        
        return True
    else:
        print(f"❌ Query execution failed: {response.status_code} - {response.text}")
        return False

def test_error_handling():
    """Test Error Handling for various scenarios"""
    print("\n🚨 Testing Error Handling...")
    
    # Test 1: Invalid connection string
    print("  Testing invalid connection string...")
    payload = {
        "connection_type": "uri",
        "connection_string": "mongodb://invalid-host:99999"
    }
    response = requests.post(f"{API_BASE_URL}/connect", json=payload)
    if response.status_code == 400:
        print("  ✅ Invalid connection properly rejected")
    else:
        print(f"  ❌ Expected 400, got {response.status_code}")
    
    # Test 2: Query without session_id
    print("  Testing query without session_id...")
    payload = {
        "query": "db.test.find({})",
        "database": "test",
        "collection": "test"
    }
    response = requests.post(f"{API_BASE_URL}/query", json=payload)
    if response.status_code == 401:
        print("  ✅ Unauthorized access properly rejected")
    else:
        print(f"  ❌ Expected 401, got {response.status_code}")
    
    # Test 3: Invalid session_id
    print("  Testing with invalid session_id...")
    headers = {"Authorization": f"Bearer invalid-session-id"}
    response = requests.get(f"{API_BASE_URL}/databases", headers=headers)
    if response.status_code in [400, 401]:
        print("  ✅ Invalid session properly rejected")
    else:
        print(f"  ❌ Expected 400/401, got {response.status_code}")
    
    return True

def test_gemini_integration():
    """Test Gemini Chat Integration"""
    print("\n🤖 Testing Gemini Chat Integration...")
    
    # Test without API key (should return appropriate error)
    print("  Testing without valid API key...")
    payload = {
        "message": "How can I optimize my MongoDB queries?",
        "api_key": "INVALID_TEST_KEY",
        "session_id": str(uuid.uuid4())
    }
    
    response = requests.post(f"{API_BASE_URL}/gemini/chat", json=payload)
    if response.status_code == 400:
        data = response.json()
        print("  ✅ Invalid API key properly rejected")
        print(f"  📋 Error message: {data.get('detail', 'No detail provided')}")
    else:
        print(f"  ❌ Expected 400, got {response.status_code}")
    
    # Test with missing required fields
    print("  Testing with missing required fields...")
    incomplete_payload = {"message": "test"}
    response = requests.post(f"{API_BASE_URL}/gemini/chat", json=incomplete_payload)
    if response.status_code == 422:
        print("  ✅ Missing fields properly validated")
    else:
        print(f"  ❌ Expected 422, got {response.status_code}")
    
    return True

def test_api_prefix_convention():
    """Test that all endpoints follow /api prefix convention"""
    print("\n🔗 Testing API Prefix Convention...")
    
    endpoints_to_test = [
        ("/", "GET"),
        ("/health", "GET"),
        ("/connect", "POST"),
        ("/gemini/chat", "POST")
    ]
    
    for endpoint, method in endpoints_to_test:
        url = f"{API_BASE_URL}{endpoint}"
        print(f"  Testing {method} {url}")
        
        try:
            if method == "GET":
                response = requests.get(url)
            else:
                response = requests.post(url, json={})
            
            # We expect some response (not 404), indicating the endpoint exists
            if response.status_code != 404:
                print(f"    ✅ Endpoint exists (status: {response.status_code})")
            else:
                print(f"    ❌ Endpoint not found (404)")
        except Exception as e:
            print(f"    ❌ Error accessing endpoint: {e}")
    
    return True

def main():
    """Run comprehensive backend tests"""
    print("🚀 Starting Comprehensive MongoDB Explorer Backend Tests")
    print("=" * 60)
    
    # Test 1: MongoDB Connection
    session_id = test_mongodb_connection()
    if not session_id:
        print("❌ Cannot proceed without valid connection")
        return
    
    # Test 2: Database Listing
    databases_data = test_database_listing(session_id)
    
    # Test 3: Session Persistence
    test_session_persistence(session_id)
    
    # Test 4: Query Execution (if databases exist)
    test_query_execution(session_id, databases_data)
    
    # Test 5: Error Handling
    test_error_handling()
    
    # Test 6: Gemini Integration
    test_gemini_integration()
    
    # Test 7: API Prefix Convention
    test_api_prefix_convention()
    
    # Cleanup: Disconnect session
    print("\n🧹 Cleaning up...")
    headers = {"Authorization": f"Bearer {session_id}"}
    response = requests.post(f"{API_BASE_URL}/disconnect", headers=headers)
    if response.status_code == 200:
        print("✅ Session disconnected successfully")
    else:
        print(f"⚠️  Disconnect warning: {response.status_code}")
    
    print("\n" + "=" * 60)
    print("🎉 Comprehensive Backend Testing Complete!")

if __name__ == "__main__":
    main()