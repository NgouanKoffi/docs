import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent } from './ui/dialog';
import { Button } from './ui/button';
import { Shield, AlertTriangle, MapPin, CheckCircle } from 'lucide-react';

const DisclaimerModal = ({ isOpen, onAccept }) => {
  const disclaimerPoints = [
    {
      icon: Shield,
      title: "100% FREE Platform",
      description: "This platform is completely FREE. Anyone asking for money in the name of DocFinder CI is a scam. Report such incidents immediately.",
      color: "text-green-600"
    },
    {
      icon: AlertTriangle,
      title: "Privacy Protection",
      description: "No sensitive data is publicly displayed. No document photos or exposed personal information. Your privacy is our priority.",
      color: "text-blue-600"
    },
    {
      icon: MapPin,
      title: "Safe Meeting Guidelines",
      description: "For document recovery meetings, always choose public places (police stations, public offices, busy areas). Avoid isolated or closed locations to reduce risk.",
      color: "text-amber-600"
    }
  ];

  return (
    <Dialog open={isOpen} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-2xl max-h-[85vh] bg-white border border-gray-200 shadow-2xl overflow-hidden flex flex-col" hideCloseButton>
        {/* Header - Fixed */}
        <div className="flex-shrink-0 p-6 pb-4 border-b border-gray-200">
          <div className="text-center">
            <div className="w-16 h-16 bg-brand-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-body font-bold text-gray-900 mb-2">
              Welcome to DocFinder CI
            </h2>
            <p className="text-gray-600 font-body">
              Please read these important safety guidelines before using our platform
            </p>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 pt-4">
          {/* Disclaimer Points */}
          <div className="space-y-4 mb-6">
            {disclaimerPoints.map((point, index) => {
              const Icon = point.icon;
              return (
                <div key={index} className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
                  <div className={`w-8 h-8 rounded-full bg-white border-2 flex items-center justify-center flex-shrink-0 ${point.color.replace('text-', 'border-')}`}>
                    <Icon className={`w-4 h-4 ${point.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-body font-semibold text-gray-900 mb-2">
                      {point.title}
                    </h3>
                    <p className="text-sm text-gray-600 font-body leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Additional Safety Notice */}
          <div className="bg-brand-primary/5 border border-brand-primary/20 rounded-lg p-4 mb-6">
            <div className="flex items-start space-x-3">
              <CheckCircle className="w-5 h-5 text-brand-primary mt-0.5 flex-shrink-0" />
              <div className="min-w-0">
                <h4 className="font-body font-semibold text-gray-900 mb-1">
                  Your Safety Matters
                </h4>
                <p className="text-sm text-gray-600 font-body">
                  By using DocFinder CI, you acknowledge that you understand these safety guidelines and will follow them when meeting others for document recovery.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer - Fixed */}
        <div className="flex-shrink-0 p-6 pt-4 border-t border-gray-200 bg-gray-50">
          <div className="text-center">
            <Button
              onClick={onAccept}
              className="bg-brand-primary hover:bg-brand-primaryHover text-white font-body font-medium px-8 py-3 rounded-lg transition-all duration-200 hover:shadow-lg hover:shadow-brand-primary/20"
            >
              I Understand and Accept
            </Button>
            <p className="text-xs text-gray-500 font-body mt-3">
              This disclaimer will only be shown once
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DisclaimerModal;