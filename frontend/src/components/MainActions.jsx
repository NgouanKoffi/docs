import React from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { PulsatingButton } from './ui/pulsating-button';
import { FileText, Search, Plus, ArrowRight } from 'lucide-react';

const MainActions = ({ onActionSelect }) => {
  return (
    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
      {/* Declare Lost Document Card */}
      <Card className="group relative overflow-hidden bg-brand-white/95 backdrop-blur-sm border border-brand-secondary/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 p-8">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="relative z-10 text-center space-y-6">
          <div className="w-16 h-16 mx-auto bg-brand-primary/10 rounded-full flex items-center justify-center group-hover:bg-brand-primary/20 transition-colors duration-300">
            <Plus className="w-8 h-8 text-brand-primary" />
          </div>
          <div>
            <h3 className="text-2xl font-body font-semibold text-brand-dark mb-3">
              Declare a Lost Document
            </h3>
            <p className="text-brand-secondary font-body leading-relaxed">
              Help others find their lost documents by reporting what you've found. Make a difference in someone's day.
            </p>
          </div>
          <PulsatingButton
            onClick={() => onActionSelect('declare')}
            className="bg-brand-primary hover:bg-brand-primaryHover text-brand-dark font-body font-medium px-8 py-3 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-brand-primary/20 group-hover:scale-105"
            pulseColor="rgba(247, 127, 0, 0.3)"
          >
            <span className="flex items-center space-x-2">
              <span>Start Declaration</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </span>
          </PulsatingButton>
        </div>
      </Card>

      {/* I Found a Document Card */}
      <Card className="group relative overflow-hidden bg-brand-white/95 backdrop-blur-sm border border-brand-secondary/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 p-8">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="relative z-10 text-center space-y-6">
          <div className="w-16 h-16 mx-auto bg-brand-primary/10 rounded-full flex items-center justify-center group-hover:bg-brand-primary/20 transition-colors duration-300">
            <Search className="w-8 h-8 text-brand-primary" />
          </div>
          <div>
            <h3 className="text-2xl font-body font-semibold text-brand-dark mb-3">
              I Found a Document
            </h3>
            <p className="text-brand-secondary font-body leading-relaxed">
              Search through reported lost documents to help reunite found items with their rightful owners.
            </p>
          </div>
          <Button
            onClick={() => onActionSelect('search')}
            variant="outline"
            className="border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-brand-dark font-body font-medium px-8 py-3 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-brand-primary/20 group-hover:scale-105"
          >
            <span className="flex items-center space-x-2">
              <span>Search Documents</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
            </span>
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default MainActions;