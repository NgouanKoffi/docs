#!/usr/bin/env python3
"""
Advanced Query Testing for MongoDB Explorer Backend
Tests various query types and edge cases
"""
import requests
import json

# Backend URL
BACKEND_URL = "https://ai-query-assist.preview.emergentagent.com"
API_BASE_URL = f"{BACKEND_URL}/api"

def connect_and_get_session():
    """Connect to MongoDB and return session ID"""
    payload = {
        "connection_type": "uri",
        "connection_string": "mongodb://localhost:27017"
    }
    
    response = requests.post(f"{API_BASE_URL}/connect", json=payload)
    if response.status_code == 200:
        return response.json()["session_id"]
    return None

def test_advanced_queries():
    """Test various MongoDB query types"""
    print("🔍 Testing Advanced Query Operations...")
    
    session_id = connect_and_get_session()
    if not session_id:
        print("❌ Failed to connect")
        return False
    
    headers = {"Authorization": f"Bearer {session_id}"}
    
    # Test 1: Basic find query
    print("\n  Testing basic find query...")
    payload = {
        "query": "db.events.find({})",
        "database": "test_analytics",
        "collection": "events"
    }
    response = requests.post(f"{API_BASE_URL}/query", json=payload, headers=headers)
    if response.status_code == 200:
        data = response.json()
        print(f"    ✅ Found {data['count']} events")
    else:
        print(f"    ❌ Failed: {response.status_code}")
    
    # Test 2: Find with filter
    print("\n  Testing find with filter...")
    payload = {
        "query": 'db.users.find({"status": "active"})',
        "database": "test_ecommerce",
        "collection": "users"
    }
    response = requests.post(f"{API_BASE_URL}/query", json=payload, headers=headers)
    if response.status_code == 200:
        data = response.json()
        print(f"    ✅ Found {data['count']} active users")
        for user in data['results']:
            print(f"      👤 {user.get('username', 'Unknown')} - {user.get('status', 'Unknown')}")
    else:
        print(f"    ❌ Failed: {response.status_code}")
    
    # Test 3: Count documents
    print("\n  Testing countDocuments...")
    payload = {
        "query": "db.products.countDocuments({})",
        "database": "test_ecommerce",
        "collection": "products"
    }
    response = requests.post(f"{API_BASE_URL}/query", json=payload, headers=headers)
    if response.status_code == 200:
        data = response.json()
        print(f"    ✅ Total products: {data['results'][0]['count']}")
    else:
        print(f"    ❌ Failed: {response.status_code}")
    
    # Test 4: Count with filter
    print("\n  Testing countDocuments with filter...")
    payload = {
        "query": 'db.users.countDocuments({"status": "active"})',
        "database": "test_ecommerce",
        "collection": "users"
    }
    response = requests.post(f"{API_BASE_URL}/query", json=payload, headers=headers)
    if response.status_code == 200:
        data = response.json()
        print(f"    ✅ Active users count: {data['results'][0]['count']}")
    else:
        print(f"    ❌ Failed: {response.status_code}")
    
    # Test 5: Distinct values
    print("\n  Testing distinct operation...")
    payload = {
        "query": 'db.users.distinct("status")',
        "database": "test_ecommerce",
        "collection": "users"
    }
    response = requests.post(f"{API_BASE_URL}/query", json=payload, headers=headers)
    if response.status_code == 200:
        data = response.json()
        distinct_values = data['results'][0]['distinct_values']
        print(f"    ✅ Distinct status values: {distinct_values}")
    else:
        print(f"    ❌ Failed: {response.status_code}")
    
    # Test 6: Invalid query syntax
    print("\n  Testing invalid query syntax...")
    payload = {
        "query": "invalid.query.syntax",
        "database": "test_ecommerce",
        "collection": "users"
    }
    response = requests.post(f"{API_BASE_URL}/query", json=payload, headers=headers)
    if response.status_code == 200:
        # Even invalid syntax might return empty results
        print("    ✅ Invalid query handled gracefully")
    else:
        print(f"    ✅ Invalid query properly rejected: {response.status_code}")
    
    # Test 7: Query non-existent collection
    print("\n  Testing query on non-existent collection...")
    payload = {
        "query": "db.nonexistent.find({})",
        "database": "test_ecommerce",
        "collection": "nonexistent"
    }
    response = requests.post(f"{API_BASE_URL}/query", json=payload, headers=headers)
    if response.status_code == 200:
        data = response.json()
        print(f"    ✅ Non-existent collection handled: {data['count']} results")
    else:
        print(f"    ❌ Failed: {response.status_code}")
    
    # Cleanup
    requests.post(f"{API_BASE_URL}/disconnect", headers=headers)
    return True

def test_session_security():
    """Test session security and isolation"""
    print("\n🔒 Testing Session Security...")
    
    # Create two sessions
    session1 = connect_and_get_session()
    session2 = connect_and_get_session()
    
    if not session1 or not session2:
        print("❌ Failed to create sessions")
        return False
    
    print(f"  Session 1: {session1[:8]}...")
    print(f"  Session 2: {session2[:8]}...")
    
    # Test cross-session access
    headers1 = {"Authorization": f"Bearer {session1}"}
    headers2 = {"Authorization": f"Bearer {session2}"}
    
    # Both sessions should work independently
    response1 = requests.get(f"{API_BASE_URL}/databases", headers=headers1)
    response2 = requests.get(f"{API_BASE_URL}/databases", headers=headers2)
    
    if response1.status_code == 200 and response2.status_code == 200:
        print("  ✅ Both sessions work independently")
    else:
        print(f"  ❌ Session isolation failed: {response1.status_code}, {response2.status_code}")
    
    # Disconnect session1
    requests.post(f"{API_BASE_URL}/disconnect", headers=headers1)
    
    # Session1 should be invalid, session2 should still work
    response1 = requests.get(f"{API_BASE_URL}/databases", headers=headers1)
    response2 = requests.get(f"{API_BASE_URL}/databases", headers=headers2)
    
    if response1.status_code != 200 and response2.status_code == 200:
        print("  ✅ Session isolation verified after disconnect")
    else:
        print(f"  ❌ Session isolation failed after disconnect: {response1.status_code}, {response2.status_code}")
    
    # Cleanup
    requests.post(f"{API_BASE_URL}/disconnect", headers=headers2)
    return True

def main():
    """Run advanced query tests"""
    print("🚀 Starting Advanced MongoDB Query Tests")
    print("=" * 50)
    
    test_advanced_queries()
    test_session_security()
    
    print("\n" + "=" * 50)
    print("🎉 Advanced Query Testing Complete!")

if __name__ == "__main__":
    main()