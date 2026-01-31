import React, { useState, useEffect } from 'react';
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
import StatsSection from './StatsSection';
import Footer from './Footer';
import DisclaimerModal from './DisclaimerModal';
import DeclareModal from './DeclareModal';
import BackgroundPattern from './BackgroundPattern';
import { FileText, Search, Plus, User, Home } from 'lucide-react';
import { cn } from '../lib/utils';

const LostDocumentFinder = () => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [currentView, setCurrentView] = useState('home'); // home, search, declare
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [declareModal, setDeclareModal] = useState({ isOpen: false, type: null });

  // Check for first-time visitor
  useEffect(() => {
    const hasSeenDisclaimer = localStorage.getItem('docfinder_disclaimer_accepted');
    if (!hasSeenDisclaimer) {
      setShowDisclaimer(true);
    }
  }, []);

  const handleDisclaimerAccept = () => {
    localStorage.setItem('docfinder_disclaimer_accepted', 'true');
    setShowDisclaimer(false);
  };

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

  const handleDeclareAction = (type) => {
    setDeclareModal({ isOpen: true, type });
  };

  const renderContent = () => {
    switch (currentView) {
      case 'search':
        return <SearchSection />;
      case 'declare':
        return (
          <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6 relative">
            <BackgroundPattern />
            <Card className="w-full max-w-2xl p-8 bg-white border border-gray-200 shadow-sm relative z-10">
              <div className="text-center">
                <Plus className="w-16 h-16 mx-auto mb-4 text-brand-primary" />
                <h2 className="text-2xl font-body font-semibold text-gray-900 mb-4">
                  Choose Declaration Type
                </h2>
                <p className="text-gray-600 font-body mb-8">
                  What would you like to report?
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  <Button 
                    onClick={() => handleDeclareAction('lost')}
                    className="bg-red-500 hover:bg-red-600 text-white font-body font-medium p-6 h-auto flex flex-col space-y-2"
                  >
                    <FileText className="w-8 h-8" />
                    <span>I Lost a Document</span>
                  </Button>
                  <Button 
                    onClick={() => handleDeclareAction('found')}
                    className="bg-green-500 hover:bg-green-600 text-white font-body font-medium p-6 h-auto flex flex-col space-y-2"
                  >
                    <Search className="w-8 h-8" />
                    <span>I Found a Document</span>
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        );
      default:
        return (
          <div className="min-h-screen relative bg-gray-50 overflow-hidden">
            <BackgroundPattern />
            <InteractiveGridPattern
              className={cn(
                "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12",
              )}
            />
            <div 
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'radial-gradient(circle at center, transparent 0%, transparent 15%, rgba(249, 250, 251, 0.3) 30%, rgba(249, 250, 251, 0.7) 50%, rgba(249, 250, 251, 0.95) 70%)'
              }}
            ></div>
            <div className="relative z-10 min-h-screen flex flex-col">
              <div className="flex-1 flex items-center justify-center p-6">
                <div className="w-full max-w-6xl mx-auto">
                  <div className="text-center mb-6">
                    <FileText className="w-16 h-16 mx-auto mb-4 text-brand-primary" />
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-body font-semibold mb-2">
                      <div className="text-gray-900">Find Your Lost</div>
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
                    <p className="text-base sm:text-lg text-gray-600 font-body max-w-2xl mx-auto mb-6">
                      Connect with others in Côte d'Ivoire to recover lost documents and help reunite found items with their owners
                    </p>
                  </div>
                  
                  <StatsSection />
                  <DocumentCarousel />
                  <MainActions onActionSelect={setCurrentView} />
                </div>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation 
        isLoggedIn={isLoggedIn}
        user={user}
        currentView={currentView}
        onViewChange={setCurrentView}
        onLoginClick={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
      />
      
      {renderContent()}
      
      <Footer />
      
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLogin={handleLogin}
      />

      <DisclaimerModal
        isOpen={showDisclaimer}
        onAccept={handleDisclaimerAccept}
      />

      <DeclareModal
        isOpen={declareModal.isOpen}
        onClose={() => setDeclareModal({ isOpen: false, type: null })}
        type={declareModal.type}
      />
    </div>
  );
};

export default LostDocumentFinder;