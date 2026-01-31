import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { InteractiveGridPattern } from './ui/interactive-grid-pattern';
import { Typewriter } from './ui/typewriter';
import { PulsatingButton } from './ui/pulsating-button';
import AuthModal from './AuthModal';
import MainActions from './MainActions';
import SearchSection from './SearchSection';
import Navigation from './Navigation';
import DocumentCarousel from './DocumentCarousel';
import Footer from './Footer';
import { FileText, Search, Plus, User, Home } from 'lucide-react';
import { cn } from '../lib/utils';

const LostDocumentFinder = () => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [currentView, setCurrentView] = useState('home'); // home, search, declare

  const handleLogin = (userData) => {
    setUser(userData);
    setIsLoggedIn(true);
    setIsAuthModalOpen(false);
  };

  const handleLogout = () => {
    setUser(null);
    setIsLoggedIn(false);
    setCurrentView('home');
  };

  const renderContent = () => {
    switch (currentView) {
      case 'search':
        return <SearchSection />;
      case 'declare':
        return (
          <div className="min-h-screen bg-brand-white flex items-center justify-center p-6">
            <Card className="w-full max-w-2xl p-8 bg-brand-white/95 backdrop-blur-sm border border-brand-secondary/20 shadow-xl">
              <div className="text-center">
                <Plus className="w-16 h-16 mx-auto mb-4 text-brand-primary" />
                <h2 className="text-2xl font-body font-semibold text-brand-dark mb-4">
                  Declare a Lost Document
                </h2>
                <p className="text-brand-secondary font-body mb-6">
                  Help others find their lost documents by reporting what you've found
                </p>
                <Button className="bg-brand-primary hover:bg-brand-primaryHover text-brand-dark font-body font-medium">
                  Start Declaration
                </Button>
              </div>
            </Card>
          </div>
        );
      default:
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
              <div className="w-full max-w-6xl mx-auto">
                <div className="text-center mb-12">
                  <FileText className="w-16 h-16 mx-auto mb-4 text-brand-primary" />
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-body font-semibold mb-2">
                    <div className="text-brand-dark">Find Your Lost</div>
                    <div className="mt-1">
                      <Typewriter
                        text={[
                          "Documents",
                          "ID Cards",
                          "Passports",
                          "Certificates",
                          "Papers"
                        ]}
                        speed={70}
                        className="text-brand-primary"
                        waitTime={1500}
                        deleteSpeed={40}
                        cursorChar={"_"}
                      />
                    </div>
                  </h1>
                  <p className="text-base sm:text-lg text-brand-secondary font-body max-w-2xl mx-auto">
                    Connect with others in Côte d'Ivoire to recover lost documents and help reunite found items with their owners
                  </p>
                </div>
                
                <MainActions onActionSelect={setCurrentView} />
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-brand-white">
      <Navigation 
        isLoggedIn={isLoggedIn}
        user={user}
        currentView={currentView}
        onViewChange={setCurrentView}
        onLoginClick={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
      />
      
      {renderContent()}
      
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLogin={handleLogin}
      />
    </div>
  );
};

export default LostDocumentFinder;