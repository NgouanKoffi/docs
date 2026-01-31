#!/usr/bin/env python3
"""
Setup test data in MongoDB for comprehensive testing
"""
import requests
import json

# Backend URL
BACKEND_URL = "https://ai-query-assist.preview.emergentagent.com"
API_BASE_URL = f"{BACKEND_URL}/api"

def setup_test_data():
    """Setup test data in MongoDB"""
    print("🔧 Setting up test data in MongoDB...")
    
    # Connect to MongoDB
    payload = {
        "connection_type": "uri",
        "connection_string": "mongodb://localhost:27017"
    }
    
    response = requests.post(f"{API_BASE_URL}/connect", json=payload)
    if response.status_code != 200:
        print(f"❌ Failed to connect: {response.text}")
        return False
    
    session_id = response.json()["session_id"]
    headers = {"Authorization": f"Bearer {session_id}"}
    
    # Test if we can create data by running a simple query first
    # Since we can't directly insert via the API, let's check what's available
    response = requests.get(f"{API_BASE_URL}/databases", headers=headers)
    if response.status_code == 200:
        data = response.json()
        print(f"📊 Current databases: {len(data['databases'])}")
        
        for db in data['databases']:
            print(f"  📁 {db['name']}: {len(db['collections'])} collections")
            for coll in db['collections']:
                print(f"    📄 {coll['name']}: {coll['documentCount']} documents")
    
    # Cleanup
    requests.post(f"{API_BASE_URL}/disconnect", headers=headers)
    return True

if __name__ == "__main__":
    setup_test_data()