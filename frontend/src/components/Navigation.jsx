import React, { useState } from 'react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { FileText, Home, Search, Plus, User, LogOut, Settings, Menu, X } from 'lucide-react';

const Navigation = ({ isLoggedIn, user, currentView, onViewChange, onLoginClick, onLogout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'search', label: 'Search', icon: Search },
    { id: 'declare', label: 'Declare', icon: Plus },
  ];

  const NavButton = ({ item, isMobile = false }) => {
    const Icon = item.icon;
    const isActive = currentView === item.id;
    
    return (
      <Button
        key={item.id}
        variant={isActive ? "default" : "ghost"}
        size={isMobile ? "default" : "sm"}
        onClick={() => {
          onViewChange(item.id);
          if (isMobile) setIsMobileMenuOpen(false);
        }}
        className={`flex items-center space-x-2 font-body font-medium transition-all duration-200 ${
          isActive 
            ? 'bg-brand-primary text-brand-dark hover:bg-brand-primaryHover' 
            : 'text-gray-600 hover:text-brand-dark hover:bg-gray-100'
        } ${isMobile ? 'w-full justify-start' : ''}`}
      >
        <Icon className="w-4 h-4" />
        <span>{item.label}</span>
      </Button>
    );
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-brand-primary rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-body font-semibold text-gray-900">
                DocFinder CI
              </h1>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <NavButton key={item.id} item={item} />
            ))}
          </div>

          {/* Desktop User Section */}
          <div className="hidden md:flex items-center space-x-3">
            {isLoggedIn ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center space-x-2 p-2">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="bg-brand-primary text-white font-body font-medium text-sm">
                        {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-gray-900 font-body font-medium">
                      {user?.name || 'User'}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 bg-white border border-gray-200 shadow-lg">
                  <div className="px-3 py-2">
                    <p className="text-sm font-body font-medium text-gray-900">
                      {user?.name || 'User'}
                    </p>
                    <p className="text-xs text-gray-500 font-body">
                      {user?.email || 'user@example.com'}
                    </p>
                  </div>
                  <DropdownMenuSeparator className="bg-gray-100" />
                  <DropdownMenuItem className="flex items-center space-x-2 font-body text-gray-900 hover:bg-gray-50 cursor-pointer">
                    <Settings className="w-4 h-4" />
                    <span>Settings</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-gray-100" />
                  <DropdownMenuItem 
                    onClick={onLogout}
                    className="flex items-center space-x-2 font-body text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Logout</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                onClick={onLoginClick}
                className="bg-brand-primary hover:bg-brand-primaryHover text-white font-body font-medium px-6 py-2 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-brand-primary/20"
              >
                <User className="w-4 h-4 mr-2" />
                Login
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            {isLoggedIn && (
              <Avatar className="w-8 h-8">
                <AvatarFallback className="bg-brand-primary text-white font-body font-medium text-sm">
                  {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                </AvatarFallback>
              </Avatar>
            )}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="p-2">
                  <Menu className="w-5 h-5 text-gray-600" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 bg-white">
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-white" />
                      </div>
                      <h2 className="text-lg font-body font-semibold text-gray-900">
                        DocFinder CI
                      </h2>
                    </div>
                  </div>
                  
                  <div className="flex-1 py-6">
                    <div className="space-y-2">
                      {navItems.map((item) => (
                        <NavButton key={item.id} item={item} isMobile />
                      ))}
                    </div>
                    
                    <div className="mt-8 pt-6 border-t border-gray-200">
                      {isLoggedIn ? (
                        <div className="space-y-4">
                          <div className="px-3 py-2 bg-gray-50 rounded-lg">
                            <p className="text-sm font-body font-medium text-gray-900">
                              {user?.name || 'User'}
                            </p>
                            <p className="text-xs text-gray-500 font-body">
                              {user?.email || 'user@example.com'}
                            </p>
                          </div>
                          <div className="space-y-2">
                            <Button variant="ghost" className="w-full justify-start font-body">
                              <Settings className="w-4 h-4 mr-2" />
                              Settings
                            </Button>
                            <Button 
                              variant="ghost" 
                              onClick={onLogout}
                              className="w-full justify-start font-body text-red-600 hover:bg-red-50"
                            >
                              <LogOut className="w-4 h-4 mr-2" />
                              Logout
                            </Button>
                          </div>
                        </div>
                      ) : (
                        <Button
                          onClick={() => {
                            onLoginClick();
                            setIsMobileMenuOpen(false);
                          }}
                          className="w-full bg-brand-primary hover:bg-brand-primaryHover text-white font-body font-medium"
                        >
                          <User className="w-4 h-4 mr-2" />
                          Login
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;