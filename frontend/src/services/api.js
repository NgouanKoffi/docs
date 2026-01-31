import axios from 'axios';
import { MOCK_DATA, createMockConnection, getMockQueryResult } from './mockData.js';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API_BASE = `${BACKEND_URL}/api`;

// Flag to enable mock mode (you can change this to false to use real backend)
const USE_MOCK_DATA = true;

class MongoDBAPI {
  constructor() {
    this.sessionId = null;
    this.useMockData = USE_MOCK_DATA;
    this.axiosInstance = axios.create({
      baseURL: API_BASE,
      timeout: 30000,
    });

    // Add request interceptor to include session ID
    this.axiosInstance.interceptors.request.use(
      (config) => {
        if (this.sessionId) {
          config.headers.Authorization = `Bearer ${this.sessionId}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Add response interceptor for error handling
    this.axiosInstance.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          // Session expired or invalid
          this.sessionId = null;
          localStorage.removeItem('mongodb_session_id');
        }
        return Promise.reject(error);
      }
    );

    // Restore session ID from localStorage if available
    const savedSessionId = localStorage.getItem('mongodb_session_id');
    if (savedSessionId) {
      this.sessionId = savedSessionId;
    }
  }

  async connect(connectionData) {
    if (this.useMockData) {
      // Simulate connection delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockConnection = createMockConnection();
      this.sessionId = mockConnection.session_id;
      localStorage.setItem('mongodb_session_id', this.sessionId);
      
      return mockConnection;
    }

    try {
      const response = await this.axiosInstance.post('/connect', connectionData);
      
      if (response.data.success) {
        this.sessionId = response.data.session_id;
        localStorage.setItem('mongodb_session_id', this.sessionId);
        return response.data;
      }
      
      throw new Error(response.data.message || 'Connection failed');
    } catch (error) {
      throw new Error(error.response?.data?.detail || error.message || 'Connection failed');
    }
  }

  async disconnect() {
    if (this.useMockData) {
      // Simulate disconnect delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      this.sessionId = null;
      localStorage.removeItem('mongodb_session_id');
      
      return { success: true, message: "Disconnected from MongoDB (Mock Data)" };
    }

    try {
      if (!this.sessionId) {
        throw new Error('No active session');
      }

      const response = await this.axiosInstance.post('/disconnect');
      
      this.sessionId = null;
      localStorage.removeItem('mongodb_session_id');
      
      return response.data;
    } catch (error) {
      // Clear session even if disconnect fails
      this.sessionId = null;
      localStorage.removeItem('mongodb_session_id');
      throw new Error(error.response?.data?.detail || error.message || 'Disconnect failed');
    }
  }

  async getDatabases() {
    if (this.useMockData) {
      if (!this.sessionId) {
        throw new Error('No active session');
      }

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 300));
      
      return MOCK_DATA.databases;
    }

    try {
      if (!this.sessionId) {
        throw new Error('No active session');
      }

      const response = await this.axiosInstance.get('/databases');
      return response.data.databases;
    } catch (error) {
      throw new Error(error.response?.data?.detail || error.message || 'Failed to fetch databases');
    }
  }

  async executeQuery(database, collection, query) {
    if (this.useMockData) {
      if (!this.sessionId) {
        throw new Error('No active session');
      }

      // Simulate query execution delay
      await new Promise(resolve => setTimeout(resolve, 200 + Math.random() * 300));
      
      return getMockQueryResult(database, collection, query);
    }

    try {
      if (!this.sessionId) {
        throw new Error('No active session');
      }

      const response = await this.axiosInstance.post('/query', {
        database,
        collection,
        query
      });

      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.detail || error.message || 'Query execution failed');
    }
  }

  async healthCheck() {
    if (this.useMockData) {
      await new Promise(resolve => setTimeout(resolve, 100));
      return { 
        status: "healthy", 
        service: "MongoDB Explorer (Mock Mode)",
        timestamp: new Date().toISOString()
      };
    }

    try {
      const response = await this.axiosInstance.get('/health');
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.detail || error.message || 'Health check failed');
    }
  }

  async sendGeminiMessage(message, apiKey, sessionId, currentQuery = null, selectedDatabase = null, selectedCollection = null) {
    // Always use real Gemini API, regardless of mock mode for other data
    try {
      const response = await this.axiosInstance.post('/gemini/chat', {
        message,
        api_key: apiKey,
        session_id: sessionId,
        current_query: currentQuery,
        selected_database: selectedDatabase,
        selected_collection: selectedCollection
      });

      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.detail || error.message || 'Gemini API call failed');
    }
  }

  isConnected() {
    return !!this.sessionId;
  }

  getSessionId() {
    return this.sessionId;
  }

  // Method to toggle mock mode
  setMockMode(useMock) {
    this.useMockData = useMock;
  }

  isMockMode() {
    return this.useMockData;
  }
}

// Create singleton instance
const mongoAPI = new MongoDBAPI();

export default mongoAPI;