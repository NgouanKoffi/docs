import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';
import { Separator } from './ui/separator';
import { Alert, AlertDescription, AlertIcon } from './ui/alert';
import { 
  ChatBubble, 
  ChatBubbleAvatar, 
  ChatBubbleMessage, 
  ChatBubbleAction,
  ChatBubbleActionWrapper 
} from './ui/chat-bubble';
import { 
  Bot, 
  User,
  Send, 
  Key, 
  Copy, 
  Check, 
  AlertCircle,
  Sparkles,
  RefreshCw,
  Eye,
  EyeOff,
  Loader2
} from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import { cn } from '../lib/utils';
import { 
  Disclosure, 
  DisclosureContent, 
  DisclosureTrigger 
} from './ui/disclosure';
import mongoAPI from '../services/api';

const GeminiChat = ({ 
  apiKey, 
  onApiKeyChange, 
  onQueryReplace, 
  currentQuery, 
  selectedCollection,
  selectedDatabase 
}) => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);
  const [tempApiKey, setTempApiKey] = useState(apiKey);
  const [isValidatingKey, setIsValidatingKey] = useState(false);
  const [isApiKeySet, setIsApiKeySet] = useState(false);
  const messagesEndRef = useRef(null);
  const { toast } = useToast();

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSetApiKey = async () => {
    if (!tempApiKey.trim()) return;
    
    setIsValidatingKey(true);
    try {
      // Validate API key by making a test call
      const testSessionId = `test-${Date.now()}`;
      await mongoAPI.sendGeminiMessage(
        "Hello, this is a test message to validate the API key.",
        tempApiKey,
        testSessionId,
        "",
        null,
        null
      );
      
      // If we reach here, the API key is valid
      onApiKeyChange(tempApiKey);
      setIsApiKeySet(true);
      toast({
        title: "API Key Validated",
        description: "Gemini API key has been validated and configured successfully",
      });
    } catch (error) {
      // API key is invalid
      toast({
        title: "Invalid API Key",
        description: "The provided Gemini API key is invalid. Please check and try again.",
        variant: "destructive"
      });
    } finally {
      setIsValidatingKey(false);
    }
  };

  const handleSendMessage = async (message) => {
    const messageText = message || inputMessage;
    if (!messageText.trim() || !isApiKeySet) return;

    const userMessage = {
      role: 'user',
      content: messageText,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      // Generate a session ID for the chat if we don't have one
      const chatSessionId = `gemini-chat-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      
      // Call the real Gemini API
      const response = await mongoAPI.sendGeminiMessage(
        messageText,
        apiKey,
        chatSessionId,
        currentQuery,
        selectedDatabase?.name,
        selectedCollection?.name
      );

      // Parse the response to extract query suggestions
      const assistantResponse = response.response;
      const suggestedQuery = extractQueryFromResponse(assistantResponse);

      const assistantMessage = {
        role: 'assistant',
        content: assistantResponse,
        suggestedQuery: suggestedQuery,
        timestamp: new Date().toISOString()
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Gemini API error:', error);
      
      // Show error message to user
      const errorMessage = {
        role: 'assistant',
        content: `Sorry, I encountered an error: ${error.message}. Please check your API key and try again.`,
        timestamp: new Date().toISOString()
      };
      
      setMessages(prev => [...prev, errorMessage]);
      
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const extractQueryFromResponse = (response) => {
    // Try to extract MongoDB query from the response
    // Look for code blocks with MongoDB syntax
    const codeBlockMatch = response.match(/```(?:javascript|js|mongodb)?\s*([\s\S]*?)```/);
    if (codeBlockMatch) {
      return codeBlockMatch[1].trim();
    }
    
    // Look for db.collection patterns
    const dbPatternMatch = response.match(/db\.[a-zA-Z_][a-zA-Z0-9_]*\.[a-zA-Z_][a-zA-Z0-9_]*\([^)]*\)[^;]*/);
    if (dbPatternMatch) {
      return dbPatternMatch[0];
    }
    
    // If no specific query found, return null
    return null;
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied to clipboard",
      description: "Message copied successfully",
    });
  };

  const handleUseQuery = (suggestedQuery) => {
    onQueryReplace(suggestedQuery);
    toast({
      title: "Query Updated",
      description: "The suggested query has been applied to the editor",
    });
  };

  const quickPrompts = [
    "Optimize this query for better performance",
    "Add a filter to find active records only", 
    "Convert this to a count query",
    "Create an aggregation pipeline",
    "Sort by creation date descending"
  ];

  if (!isApiKeySet) {
    return (
      <Card className="h-full border-0 border-l border-brand-secondary/20 rounded-none bg-brand-white">
        <CardHeader className="border-b border-brand-secondary/20 pb-3">
          <CardTitle className="text-lg flex items-center space-x-2 font-body">
            <Bot className="w-5 h-5 text-black" />
            <span className="text-brand-dark font-medium">Gemini Assistant</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="text-center space-y-2">
              <Key className="w-12 h-12 mx-auto text-brand-secondary" />
              <h3 className="font-body font-medium text-brand-dark">API Key Required</h3>
              <p className="text-sm text-brand-secondary font-body">
                Enter your Gemini API key to start getting query assistance
              </p>
            </div>
            
            <div className="space-y-3">
              <div className="relative">
                <Input
                  type={showApiKey ? "text" : "password"}
                  placeholder="Enter your Gemini API key"
                  value={tempApiKey}
                  onChange={(e) => setTempApiKey(e.target.value)}
                  className="pr-10 border-brand-secondary/30 focus:border-brand-primary"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowApiKey(!showApiKey)}
                >
                  {showApiKey ? (
                    <EyeOff className="h-4 w-4 text-brand-secondary" />
                  ) : (
                    <Eye className="h-4 w-4 text-brand-secondary" />
                  )}
                </Button>
              </div>
              
              <Button 
                onClick={handleSetApiKey} 
                variant="default"
                className="w-full font-body font-medium shadow-sm"
                disabled={!tempApiKey.trim() || isValidatingKey}
                size="lg"
              >
                {isValidatingKey ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Validating...
                  </>
                ) : (
                  <>
                    <Key className="w-4 h-4 mr-2" />
                    Set API Key
                  </>
                )}
              </Button>
            </div>
            
            <Alert variant="info" appearance="light" size="sm">
              <AlertIcon>
                <AlertCircle className="w-4 h-4" />
              </AlertIcon>
              <AlertDescription className="font-body text-brand-dark text-left">
                <p className="font-body font-medium text-brand-dark text-left mb-1">Security Note:</p>
                <p className="text-brand-secondary font-body text-left text-xs">
                  Your API key is stored only in browser memory and will be cleared when you refresh or close the page.
                </p>
              </AlertDescription>
            </Alert>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="h-full border-0 border-l border-brand-secondary/20 rounded-none flex flex-col bg-brand-white">
      <CardHeader className="border-b border-brand-secondary/20 pb-3 flex-shrink-0">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center space-x-2 font-body">
            <Bot className="w-5 h-5 text-black" />
            <span className="text-brand-dark font-medium">Gemini Assistant</span>
          </CardTitle>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setIsApiKeySet(false);
                setMessages([]);
                onApiKeyChange('');
              }}
            >
              <Key className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="flex-1 p-0 flex flex-col overflow-hidden">
        {/* Messages */}
        <ScrollArea className="flex-1 px-0 py-4 gemini-chat-scroll-area">
          <div className="space-y-4 px-4">
            {messages.length === 0 && (
              <div className="text-center py-8 space-y-4">
                <div className="w-16 h-16 mx-auto bg-brand-primary/10 rounded-full flex items-center justify-center">
                  <Bot className="w-8 h-8 text-black" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-body font-medium text-brand-dark">MongoDB AI Assistant</h3>
                  <p className="text-sm text-brand-secondary font-body">Ask me anything about your MongoDB queries</p>
                </div>
                
                <div className="space-y-2">
                  <p className="text-xs font-body font-medium text-brand-dark">Quick prompts:</p>
                  <div className="flex flex-col space-y-1">
                    {quickPrompts.map((prompt, index) => (
                      <Button
                        key={index}
                        variant="ghost"
                        size="sm"
                        className="text-xs text-left justify-start h-auto p-2 hover:bg-brand-primary/5 text-brand-secondary font-body"
                        onClick={() => handleSendMessage(prompt)}
                      >
                        "{prompt}"
                      </Button>
                    ))}
                  </div>
                </div>
              </div>
            )}
            
            {/* Chat Messages using ChatBubble */}
            {messages.map((message, index) => (
              <ChatBubble
                key={index}
                variant={message.role === 'user' ? 'sent' : 'received'}
                className="w-full"
              >
                <div className="w-full space-y-2">
                  <ChatBubbleMessage
                    variant={message.role === 'user' ? 'sent' : 'received'}
                    className={cn(
                      "font-body text-sm break-words overflow-wrap-anywhere w-full whitespace-pre-wrap",
                      message.role === 'user' 
                        ? "bg-brand-primary/10 border border-brand-primary/30 text-brand-dark" 
                        : "bg-brand-white border border-brand-secondary/20 text-brand-dark"
                    )}
                  >
                    <div className="break-words overflow-wrap-anywhere w-full word-break-break-all whitespace-pre-wrap">
                      {message.content}
                    </div>
                  </ChatBubbleMessage>
                  
                  {/* Suggested Query for AI messages using Disclosure */}
                  {message.role === 'assistant' && message.suggestedQuery && (
                    <Disclosure className="w-full overflow-hidden">
                      <DisclosureTrigger>
                        <div className="p-3 bg-brand-primary/5 rounded-lg border border-brand-primary/20 cursor-pointer hover:bg-brand-primary/10 transition-colors w-full">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-body font-medium text-brand-dark">Show Suggested Query</span>
                            <div className="flex items-center space-x-2">
                              <ChatBubbleAction
                                icon={<Copy className="w-3 h-3" />}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  copyToClipboard(message.suggestedQuery);
                                }}
                              />
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleUseQuery(message.suggestedQuery);
                                }}
                                className="flex items-center space-x-1 px-2 py-1 text-xs rounded bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-300 transition-colors"
                              >
                                <Check className="w-3 h-3" />
                                <span>Use</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </DisclosureTrigger>
                      <DisclosureContent>
                        <div className="overflow-hidden pb-3">
                          <div className="p-3 bg-brand-white/80 border border-brand-secondary/20 rounded-lg mt-2">
                            <p className="text-xs font-body text-brand-dark mb-2">
                              This example demonstrates how you can use this <strong className="font-bold">MongoDB Query</strong>.
                            </p>
                            <pre className="text-xs font-mono bg-zinc-100 p-2 rounded overflow-x-auto text-brand-dark border break-words whitespace-pre-wrap w-full overflow-hidden">
                              {message.suggestedQuery}
                            </pre>
                          </div>
                        </div>
                      </DisclosureContent>
                    </Disclosure>
                  )}
                  
                  {/* Action buttons for AI messages */}
                  {message.role === 'assistant' && (
                    <ChatBubbleActionWrapper className="opacity-0 group-hover:opacity-100 transition-opacity">
                      <ChatBubbleAction
                        icon={<Copy className="w-3 h-3" />}
                        onClick={() => copyToClipboard(message.content)}
                      />
                      <ChatBubbleAction
                        icon={<RefreshCw className="w-3 h-3" />}
                        onClick={() => {
                          // Regenerate last message functionality could be added here
                          toast({
                            title: "Regenerate",
                            description: "Feature coming soon!",
                          });
                        }}
                      />
                    </ChatBubbleActionWrapper>
                  )}
                </div>
              </ChatBubble>
            ))}
            
            {/* Loading message */}
            {isLoading && (
              <ChatBubble variant="received" className="w-full">
                <ChatBubbleMessage
                  isLoading={true}
                  className="bg-brand-white border border-brand-secondary/20 w-full"
                />
              </ChatBubble>
            )}
          </div>
          <div ref={messagesEndRef} />
        </ScrollArea>
        
        <Separator className="bg-brand-secondary/20" />
        
        {/* Input Area */}
        <div className="flex-shrink-0 p-4">
          <div className="flex gap-2">
            <Input
              placeholder="Ask about your MongoDB query..."
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              disabled={isLoading}
              className="flex-1 border-brand-secondary/30 focus:border-brand-primary"
            />
            <Button
              onClick={() => handleSendMessage()}
              disabled={isLoading || !inputMessage.trim()}
              className="px-3"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default GeminiChat;