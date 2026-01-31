import React, { useState } from 'react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';
import { FileText, Home, Search, Plus, User, LogOut, Settings, Menu, X } from 'lucide-react';

const Navigation = ({ isLoggedIn, user, currentView, onViewChange, onLoginClick, onLogout }) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'search', label: 'Search', icon: Search },
    { id: 'declare', label: 'Declare', icon: Plus },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-brand-white/95 backdrop-blur-sm border-b border-brand-secondary/10 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-brand-primary rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-brand-dark" />
            </div>
            <div>
              <h1 className="text-xl font-body font-semibold text-brand-dark">
                DocFinder CI
              </h1>
              <p className="text-xs text-brand-secondary font-body">
                Côte d'Ivoire
              </p>
            </div>
          </div>

          {/* Navigation Items */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              
              return (
                <Button
                  key={item.id}
                  variant={isActive ? "default" : "ghost"}
                  size="sm"
                  onClick={() => onViewChange(item.id)}
                  className={`flex items-center space-x-2 font-body font-medium transition-all duration-200 ${
                    isActive 
                      ? 'bg-brand-primary text-brand-dark hover:bg-brand-primaryHover' 
                      : 'text-brand-secondary hover:text-brand-dark hover:bg-brand-primary/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Button>
              );
            })}
          </div>

          {/* User Section */}
          <div className="flex items-center space-x-3">
            {isLoggedIn ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center space-x-2 p-2">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="bg-brand-primary text-brand-dark font-body font-medium text-sm">
                        {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <span className="hidden md:block text-brand-dark font-body font-medium">
                      {user?.name || 'User'}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 bg-brand-white border border-brand-secondary/20 shadow-lg">
                  <div className="px-3 py-2">
                    <p className="text-sm font-body font-medium text-brand-dark">
                      {user?.name || 'User'}
                    </p>
                    <p className="text-xs text-brand-secondary font-body">
                      {user?.email || 'user@example.com'}
                    </p>
                  </div>
                  <DropdownMenuSeparator className="bg-brand-secondary/10" />
                  <DropdownMenuItem className="flex items-center space-x-2 font-body text-brand-dark hover:bg-brand-primary/10 cursor-pointer">
                    <Settings className="w-4 h-4" />
                    <span>Settings</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-brand-secondary/10" />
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
                className="bg-brand-primary hover:bg-brand-primaryHover text-brand-dark font-body font-medium px-6 py-2 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-brand-primary/20"
              >
                <User className="w-4 h-4 mr-2" />
                Login
              </Button>
            )}
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden mt-4 flex items-center justify-center space-x-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            
            return (
              <Button
                key={item.id}
                variant={isActive ? "default" : "ghost"}
                size="sm"
                onClick={() => onViewChange(item.id)}
                className={`flex items-center space-x-2 font-body font-medium transition-all duration-200 ${
                  isActive 
                    ? 'bg-brand-primary text-brand-dark hover:bg-brand-primaryHover' 
                    : 'text-brand-secondary hover:text-brand-dark hover:bg-brand-primary/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="text-xs">{item.label}</span>
              </Button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;