import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { MenuBar } from './ui/glow-menu';
import { AlertCircle, Eye, EyeOff, Loader2, Globe, Settings } from 'lucide-react';
import { Alert, AlertDescription, AlertIcon } from './ui/alert';

const ConnectionForm = ({ onConnect, isLoading }) => {
  const [connectionString, setConnectionString] = useState('mongodb://localhost:27017');
  const [host, setHost] = useState('localhost');
  const [port, setPort] = useState('27017');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [database, setDatabase] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [connectionType, setConnectionType] = useState('Connection URI');

  const connectionTabs = [
    {
      icon: Globe,
      label: "Connection URI",
      href: "#",
      gradient: "radial-gradient(circle, rgba(0, 237, 100, 0.35) 0%, rgba(0, 168, 87, 0.15) 50%, rgba(0, 118, 77, 0) 100%)",
      iconColor: "text-brand-primary",
    },
    {
      icon: Settings,
      label: "Manual Setup",
      href: "#",
      gradient: "radial-gradient(circle, rgba(0, 237, 100, 0.35) 0%, rgba(0, 168, 87, 0.15) 50%, rgba(0, 118, 77, 0) 100%)",
      iconColor: "text-brand-primary",
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (connectionType === 'Connection URI') {
      onConnect({
        connection_type: 'uri',
        connection_string: connectionString,
        host: extractHostFromUri(connectionString),
        port: extractPortFromUri(connectionString),
      });
    } else {
      onConnect({
        connection_type: 'manual',
        host,
        port,
        username,
        password,
        database,
      });
    }
  };

  const extractHostFromUri = (uri) => {
    try {
      const match = uri.match(/mongodb:\/\/(?:[^:]+:[^@]+@)?([^:\/]+)/);
      return match ? match[1] : 'localhost';
    } catch {
      return 'localhost';
    }
  };

  const extractPortFromUri = (uri) => {
    try {
      const match = uri.match(/mongodb:\/\/(?:[^:]+:[^@]+@)?[^:\/]+:(\d+)/);
      return match ? match[1] : '27017';
    } catch {
      return '27017';
    }
  };

  return (
    <Card className="w-full max-w-md mx-auto shadow-xl border-none bg-brand-white/98 backdrop-blur-sm transition-all duration-300 ease-in-out sm:w-full sm:max-w-lg">
      <CardHeader className="text-center space-y-4 pb-6 pt-6 sm:pt-8 px-6 sm:px-8">
        <div className="w-12 h-12 mx-auto mb-2 bg-brand-primary/10 rounded-lg flex items-center justify-center">
          <Globe className="w-6 h-6 text-brand-primary" />
        </div>
        <div className="space-y-1">
          <CardTitle className="text-xl sm:text-2xl font-body font-semibold text-brand-dark">Connect to MongoDB</CardTitle>
          <CardDescription className="text-sm sm:text-base text-brand-secondary font-body">
            Welcome! Enter your connection details to get started.
          </CardDescription>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6 px-6 sm:px-8 pb-6 sm:pb-8">
        <div className="flex justify-center">
          <MenuBar
            items={connectionTabs}
            activeItem={connectionType}
            onItemClick={setConnectionType}
            className="bg-brand-white/80 border-brand-secondary/10 scale-95 sm:scale-100"
          />
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="transition-all duration-300 ease-in-out overflow-hidden">
            {connectionType === 'Connection URI' ? (
              <div className="space-y-2 transform transition-all duration-300 ease-in-out p-1">
                <Label htmlFor="connectionString" className="font-body font-medium text-brand-dark text-sm text-left block">
                  Connection String
                </Label>
                <Input
                  id="connectionString"
                  placeholder="mongodb://username:password@host:port/database"
                  value={connectionString}
                  onChange={(e) => setConnectionString(e.target.value)}
                  className="font-mono text-sm border-brand-secondary/20 focus:border-brand-primary bg-brand-white h-10 rounded-lg"
                />
              </div>
            ) : (
              <div className="space-y-4 transform transition-all duration-300 ease-in-out p-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="host" className="font-body font-medium text-brand-dark text-sm text-left block">Host</Label>
                    <Input
                      id="host"
                      placeholder="localhost"
                      value={host}
                      onChange={(e) => setHost(e.target.value)}
                      className="border-brand-secondary/20 focus:border-brand-primary bg-brand-white h-10 rounded-lg"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="port" className="font-body font-medium text-brand-dark text-sm text-left block">Port</Label>
                    <Input
                      id="port"
                      placeholder="27017"
                      value={port}
                      onChange={(e) => setPort(e.target.value)}
                      className="border-brand-secondary/20 focus:border-brand-primary bg-brand-white h-10 rounded-lg"
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="username" className="font-body font-medium text-brand-dark text-sm text-left block">Username (optional)</Label>
                  <Input
                    id="username"
                    placeholder="Enter username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    className="border-brand-secondary/20 focus:border-brand-primary bg-brand-white h-10 rounded-lg"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="password" className="font-body font-medium text-brand-dark text-sm text-left block">Password (optional)</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="border-brand-secondary/20 focus:border-brand-primary bg-brand-white h-10 rounded-lg pr-10"
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-0 top-0 h-full px-3 text-brand-secondary hover:bg-transparent hover:text-brand-primary"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="database" className="font-body font-medium text-brand-dark text-sm text-left block">Database (optional)</Label>
                  <Input
                    id="database"
                    placeholder="Enter database name"
                    value={database}
                    onChange={(e) => setDatabase(e.target.value)}
                    className="border-brand-secondary/20 focus:border-brand-primary bg-brand-white h-10 rounded-lg"
                  />
                </div>
              </div>
            )}
          </div>

          <Alert variant="primary" appearance="light" size="md">
            <AlertIcon>
              <AlertCircle className="h-4 w-4" />
            </AlertIcon>
            <AlertDescription className="font-body text-brand-dark text-sm text-left">
              <strong>Demo Mode:</strong> This app is running with mock data to showcase full functionality. Your connection credentials are only stored in memory during this session and are not saved anywhere.
            </AlertDescription>
          </Alert>

          <Button
            type="submit"
            className="w-full bg-brand-primary hover:bg-brand-primary/90 text-brand-dark font-body font-medium shadow-sm"
            disabled={isLoading}
            size="lg"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Connecting...
              </>
            ) : (
              'Connect to MongoDB'
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default ConnectionForm;