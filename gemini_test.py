#!/usr/bin/env python3
import unittest
import requests
import json
import uuid

# Backend URL from frontend/.env
BACKEND_URL = "https://ai-query-assist.preview.emergentagent.com"
API_BASE_URL = f"{BACKEND_URL}/api"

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