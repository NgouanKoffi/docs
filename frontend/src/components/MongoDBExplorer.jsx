import React, { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { NewButton } from './ui/new-button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from './ui/resizable';
import { InteractiveGridPattern } from './ui/interactive-grid-pattern';
import { Typewriter } from './ui/typewriter';
import { PulsatingButton } from './ui/pulsating-button';
import ConnectionForm from './ConnectionForm';
import DatabaseExplorer from './DatabaseExplorer';
import QueryEditor from './QueryEditor';
import ResultsTable from './ResultsTable';
import GeminiChat from './GeminiChat';
import mongoAPI from '../services/api';
import { Database, Play, RefreshCw, Loader2, AlertCircle, Code, MessageCircle, X } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import { cn } from '../lib/utils';

const MongoDBExplorer = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [connectionInfo, setConnectionInfo] = useState(null);
  const [selectedDatabase, setSelectedDatabase] = useState(null);
  const [selectedCollection, setSelectedCollection] = useState(null);
  const [query, setQuery] = useState('db.collection.find({})');
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [databases, setDatabases] = useState([]);
  const [geminiApiKey, setGeminiApiKey] = useState('');
  const [queryMetadata, setQueryMetadata] = useState(null);
  const [isGeminiSidebarOpen, setIsGeminiSidebarOpen] = useState(false);
  const { toast } = useToast();

  // Check for existing session on mount
  useEffect(() => {
    checkExistingSession();
  }, []);

  // Update query template when collection changes
  useEffect(() => {
    if (selectedCollection && selectedDatabase) {
      setQuery(`db.${selectedCollection.name}.find({})`);
    }
  }, [selectedCollection, selectedDatabase]);

  const checkExistingSession = async () => {
    if (mongoAPI.isConnected()) {
      try {
        setIsLoading(true);
        const databases = await mongoAPI.getDatabases();
        setDatabases(databases);
        setIsConnected(true);
        
        // Set connection info for persistent display
        setConnectionInfo({
          host: 'localhost',
          port: '27017',
          type: 'uri'
        });
        
        if (databases.length > 0) {
          setSelectedDatabase(databases[0]);
          if (databases[0].collections.length > 0) {
            setSelectedCollection(databases[0].collections[0]);
          }
        }
        toast({
          title: "Session Restored",
          description: "Previous MongoDB connection restored",
        });
      } catch (error) {
        console.error('Failed to restore session:', error);
        mongoAPI.sessionId = null;
        localStorage.removeItem('mongodb_session_id');
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleConnect = async (credentials) => {
    setIsConnecting(true);
    try {
      const response = await mongoAPI.connect(credentials);
      
      // Fetch databases after successful connection
      const databases = await mongoAPI.getDatabases();
      setDatabases(databases);
      
      setConnectionInfo({
        host: credentials.host || 'localhost',
        port: credentials.port || '27017',
        type: credentials.connection_type
      });
      
      setIsConnected(true);
      
      // Auto-select first database and collection
      if (databases.length > 0) {
        setSelectedDatabase(databases[0]);
        if (databases[0].collections.length > 0) {
          setSelectedCollection(databases[0].collections[0]);
        }
      }
      
      toast({
        title: "Connected Successfully",
        description: `Connected to MongoDB at ${credentials.host || 'localhost'}:${credentials.port || '27017'}`,
      });
    } catch (error) {
      toast({
        title: "Connection Failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDisconnect = async () => {
    try {
      await mongoAPI.disconnect();
      setIsConnected(false);
      setConnectionInfo(null);
      setSelectedDatabase(null);
      setSelectedCollection(null);
      setResults([]);
      setQueryMetadata(null);
      setDatabases([]);
      toast({
        title: "Disconnected",
        description: "MongoDB connection closed",
      });
    } catch (error) {
      toast({
        title: "Disconnect Error",
        description: error.message,
        variant: "destructive",
      });
    }
  };

  const handleRefreshDatabases = async () => {
    if (!isConnected) return;
    
    setIsLoading(true);
    try {
      const databases = await mongoAPI.getDatabases();
      setDatabases(databases);
      toast({
        title: "Refreshed",
        description: "Database list updated",
      });
    } catch (error) {
      toast({
        title: "Refresh Failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleQueryExecute = async () => {
    if (!selectedDatabase || !selectedCollection) {
      toast({
        title: "Error",
        description: "Please select a database and collection",
        variant: "destructive",
      });
      return;
    }

    if (!query.trim()) {
      toast({
        title: "Error",
        description: "Please enter a query",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setResults([]);
    setQueryMetadata(null);
    
    try {
      const result = await mongoAPI.executeQuery(
        selectedDatabase.name,
        selectedCollection.name,
        query
      );
      
      setResults(result.results || []);
      setQueryMetadata({
        count: result.count || 0,
        executionTime: result.execution_time || 0
      });
      
      toast({
        title: "Query Executed",
        description: `Found ${result.count || 0} documents in ${(result.execution_time || 0).toFixed(2)}s`,
      });
    } catch (error) {
      toast({
        title: "Query Failed",
        description: error.message,
        variant: "destructive",
      });
      setResults([]);
      setQueryMetadata(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQueryReplace = (newQuery) => {
    setQuery(newQuery);
    toast({
      title: "Query Updated",
      description: "Query replaced from Gemini assistant",
    });
  };

  const handleDatabaseSelect = (database) => {
    setSelectedDatabase(database);
    setSelectedCollection(null);
    setResults([]);
    setQueryMetadata(null);
  };

  const handleCollectionSelect = (collection) => {
    setSelectedCollection(collection);
    setResults([]);
    setQueryMetadata(null);
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen relative bg-brand-white overflow-hidden">
        <InteractiveGridPattern
          className={cn(
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12",
          )}
        />
        <div 
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(circle at center, transparent 0%, transparent 15%, rgba(255, 255, 255, 0.3) 30%, rgba(255, 255, 255, 0.7) 50%, rgba(255, 255, 255, 0.95) 70%)'
          }}
        ></div>
        <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
          <div className="w-full max-w-2xl mx-auto">
            <div className="text-center mb-8">
              <Database className="w-16 h-16 mx-auto mb-4 text-brand-primary" />
              <h1 className="text-4xl font-body font-semibold mb-2">
                <div className="text-brand-dark">Monitor Your</div>
                <div className="mt-1">
                  <Typewriter
                    text={[
                      "MongoDB Systems",
                      "Database Collections",
                      "Query Performance",
                      "Data Analytics",
                      "System Health"
                    ]}
                    speed={70}
                    className="text-[#19EF73]"
                    waitTime={1500}
                    deleteSpeed={40}
                    cursorChar={"_"}
                  />
                </div>
              </h1>
              <p className="text-brand-secondary font-body">Connect to your MongoDB database to explore collections and run queries</p>
              
              {mongoAPI.isConnected() && (
                <div className="mt-4 p-3 bg-brand-primary/10 backdrop-blur-sm border border-brand-primary/20 rounded-lg">
                  <div className="flex items-center justify-center space-x-2 text-brand-primary">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span className="text-sm font-body">Restoring previous session...</span>
                  </div>
                </div>
              )}
            </div>
            <ConnectionForm onConnect={handleConnect} isLoading={isConnecting} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-brand-white flex flex-col shadow-sm">
      {/* Header */}
      <div className="border-b border-brand-secondary/10 bg-brand-white/95 backdrop-blur-sm p-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
            <Database className="w-5 h-5 text-gray-600" />
          </div>
          <div className="flex items-center space-x-3">
            <div className="flex flex-col items-start text-left">
              <h1 className="text-xl font-body font-semibold text-brand-dark text-left">MongoDB Explorer</h1>
              <div className="flex items-center space-x-4 text-sm text-brand-secondary font-body text-left">
                <span>Connected to {connectionInfo?.host}:{connectionInfo?.port}</span>
              </div>
            </div>
            <div className="flex items-center space-x-2 bg-brand-primary/5 px-3 py-1 rounded-lg border border-brand-primary/20">
              <span className="text-brand-primary text-xs leading-none animate-pulsate">●</span>
              <span className="text-xs font-medium text-brand-dark">Connected</span>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsGeminiSidebarOpen(!isGeminiSidebarOpen)}
            className="flex items-center space-x-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>AI Assistant</span>
          </Button>
          <NewButton 
            type="secondary" 
            size="small" 
            onClick={handleRefreshDatabases}
            disabled={isLoading}
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          </NewButton>
          <Button 
            variant="default" 
            size="sm" 
            onClick={handleDisconnect}
            className="bg-[#EA4335] hover:bg-[#EA4335]/90 text-white border-none rounded-full"
          >
            Disconnect
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden relative">
        <ResizablePanelGroup direction="horizontal">
          {/* Left Sidebar - Database Explorer */}
          <ResizablePanel defaultSize={20} minSize={15} maxSize={30}>
            <DatabaseExplorer
              databases={databases}
              selectedDatabase={selectedDatabase}
              selectedCollection={selectedCollection}
              onDatabaseSelect={handleDatabaseSelect}
              onCollectionSelect={handleCollectionSelect}
              onRefresh={handleRefreshDatabases}
              isLoading={isLoading}
            />
          </ResizablePanel>
          
          <ResizableHandle />
          
          {/* Main Content Area */}
          <ResizablePanel defaultSize={isGeminiSidebarOpen ? 55 : 80} minSize={40}>
            <div className="h-full flex flex-col">
              {/* Query Editor */}
              <div className="flex-1 border-b border-brand-secondary/10">
                <div className="h-full flex flex-col">
                  <div className="border-b border-brand-secondary/10 p-3 bg-brand-white/95 backdrop-blur-sm">
                    <div className="flex items-start justify-between">
                      <div className="flex flex-col space-y-2 items-start">
                        <h3 className="font-body font-medium text-brand-dark text-left">Query Editor</h3>
                        <Badge variant="outline" className="bg-brand-white/80 backdrop-blur-sm border-brand-secondary text-brand-secondary font-body w-fit">
                          <Code className="w-3 h-3 mr-1" />
                          MongoDB Query
                        </Badge>
                        {selectedDatabase && selectedCollection && (
                          <Badge variant="outline" className="border-brand-secondary/20 text-brand-secondary font-body w-fit">
                            {selectedDatabase.name}.{selectedCollection.name}
                          </Badge>
                        )}
                      </div>
                      <Button
                        onClick={handleQueryExecute}
                        disabled={isLoading || !selectedDatabase || !selectedCollection}
                        variant="default"
                        className="font-body font-medium shadow-sm"
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Running...
                          </>
                        ) : (
                          <>
                            <Play className="w-4 h-4 mr-2" />
                            Run Query
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                  <QueryEditor 
                    query={query} 
                    onChange={setQuery}
                    selectedDatabase={selectedDatabase}
                    selectedCollection={selectedCollection}
                  />
                </div>
              </div>
              
              {/* Results */}
              <div className="flex-1">
                <ResultsTable 
                  results={results} 
                  isLoading={isLoading}
                  metadata={queryMetadata}
                />
              </div>
            </div>
          </ResizablePanel>
          
          {isGeminiSidebarOpen && (
            <>
              <ResizableHandle />
              
              {/* Right Sidebar - Gemini Chat */}
              <ResizablePanel defaultSize={25} minSize={25} maxSize={40}>
                <div className="h-full relative">
                  <GeminiChat
                    apiKey={geminiApiKey}
                    onApiKeyChange={setGeminiApiKey}
                    onQueryReplace={handleQueryReplace}
                    currentQuery={query}
                    selectedCollection={selectedCollection}
                    selectedDatabase={selectedDatabase}
                  />
                  <Button
                    variant="ghost"
                    size="sm"
                    className="absolute top-2 right-2 z-10"
                    onClick={() => setIsGeminiSidebarOpen(false)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </ResizablePanel>
            </>
          )}
        </ResizablePanelGroup>
      </div>
    </div>
  );
};

export default MongoDBExplorer;