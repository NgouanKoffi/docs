import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card } from './ui/card';
import { ChevronLeft, ChevronRight, FileText, MapPin, User, Phone, CheckCircle, Upload } from 'lucide-react';

const DeclareModal = ({ isOpen, onClose, type }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    documentType: '',
    ownerName: '',
    city: '',
    location: '',
    description: '',
    contactPhone: '',
    contactEmail: '',
    foundDate: ''
  });

  const totalSteps = 3;

  const documentTypes = [
    'ID Card',
    'Passport',
    'Driver\'s License',
    'Birth Certificate',
    'Educational Certificate',
    'Work Permit',
    'Other'
  ];

  const cities = [
    'Abidjan',
    'Yamoussoukro',
    'Bouake',
    'Daloa',
    'San-Pedro',
    'Korhogo',
    'Man',
    'Divo',
    'Gagnoa',
    'Abengourou'
  ];

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    // Mock submission
    console.log('Form submitted:', formData);
    onClose();
    // Reset form
    setCurrentStep(1);
    setFormData({
      documentType: '',
      ownerName: '',
      city: '',
      location: '',
      description: '',
      contactPhone: '',
      contactEmail: '',
      foundDate: ''
    });
  };

  const getStepTitle = () => {
    switch (currentStep) {
      case 1:
        return 'Document Information';
      case 2:
        return 'Location Details';
      case 3:
        return 'Contact Information';
      default:
        return '';
    }
  };

  const getStepDescription = () => {
    if (type === 'lost') {
      switch (currentStep) {
        case 1:
          return 'Tell us about the document you lost';
        case 2:
          return 'Where did you lose it?';
        case 3:
          return 'How can people contact you?';
        default:
          return '';
      }
    } else {
      switch (currentStep) {
        case 1:
          return 'Tell us about the document you found';
        case 2:
          return 'Where did you find it?';
        case 3:
          return 'Your contact information';
        default:
          return '';
      }
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-gray-900 font-body font-medium">
                Document Type
              </Label>
              <Select value={formData.documentType} onValueChange={(value) => setFormData({...formData, documentType: value})}>
                <SelectTrigger className="border-gray-300 focus:border-brand-primary focus:ring-brand-primary/20">
                  <SelectValue placeholder="Select document type" />
                </SelectTrigger>
                <SelectContent>
                  {documentTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-gray-900 font-body font-medium">
                {type === 'lost' ? 'Your Name' : 'Owner\'s Name (if visible)'}
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder={type === 'lost' ? 'Enter your name' : 'Enter owner\'s name (if known)'}
                  value={formData.ownerName}
                  onChange={(e) => setFormData({...formData, ownerName: e.target.value})}
                  className="pl-10 border-gray-300 focus:border-brand-primary focus:ring-brand-primary/20 font-body"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-gray-900 font-body font-medium">
                Description
              </Label>
              <Textarea
                placeholder={type === 'lost' ? 'Describe the document and circumstances of loss' : 'Describe the document and where you found it'}
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                className="border-gray-300 focus:border-brand-primary focus:ring-brand-primary/20 font-body"
                rows={3}
              />
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-gray-900 font-body font-medium">
                City
              </Label>
              <Select value={formData.city} onValueChange={(value) => setFormData({...formData, city: value})}>
                <SelectTrigger className="border-gray-300 focus:border-brand-primary focus:ring-brand-primary/20">
                  <SelectValue placeholder="Select city" />
                </SelectTrigger>
                <SelectContent>
                  {cities.map((city) => (
                    <SelectItem key={city} value={city}>
                      {city}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label className="text-gray-900 font-body font-medium">
                Specific Location
              </Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder={type === 'lost' ? 'Where did you lose it? (e.g., near Plateau market)' : 'Where did you find it? (e.g., bus station)'}
                  value={formData.location}
                  onChange={(e) => setFormData({...formData, location: e.target.value})}
                  className="pl-10 border-gray-300 focus:border-brand-primary focus:ring-brand-primary/20 font-body"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-gray-900 font-body font-medium">
                {type === 'lost' ? 'Date Lost' : 'Date Found'}
              </Label>
              <Input
                type="date"
                value={formData.foundDate}
                onChange={(e) => setFormData({...formData, foundDate: e.target.value})}
                className="border-gray-300 focus:border-brand-primary focus:ring-brand-primary/20 font-body"
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-gray-900 font-body font-medium">
                Phone Number
              </Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  type="tel"
                  placeholder="+225 XX XX XX XX"
                  value={formData.contactPhone}
                  onChange={(e) => setFormData({...formData, contactPhone: e.target.value})}
                  className="pl-10 border-gray-300 focus:border-brand-primary focus:ring-brand-primary/20 font-body"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-gray-900 font-body font-medium">
                Email (Optional)
              </Label>
              <Input
                type="email"
                placeholder="your.email@example.com"
                value={formData.contactEmail}
                onChange={(e) => setFormData({...formData, contactEmail: e.target.value})}
                className="border-gray-300 focus:border-brand-primary focus:ring-brand-primary/20 font-body"
              />
            </div>

            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-start space-x-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-body font-semibold text-green-900 mb-1">
                    Ready to Submit
                  </h4>
                  <p className="text-sm text-green-800 font-body">
                    Your {type === 'lost' ? 'lost document report' : 'found document report'} will be published to help connect with the {type === 'lost' ? 'finder' : 'owner'}.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg max-h-[85vh] bg-white border border-gray-200 shadow-2xl overflow-hidden flex flex-col">
        {/* Header - Fixed */}
        <div className="flex-shrink-0 p-6 pb-4 border-b border-gray-200">
          <DialogTitle className="text-xl font-body font-semibold text-gray-900 text-center">
            {type === 'lost' ? 'Report Lost Document' : 'Report Found Document'}
          </DialogTitle>
          
          {/* Progress Bar */}
          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-body font-medium text-gray-900">
                Step {currentStep} of {totalSteps}
              </span>
              <span className="text-sm font-body text-gray-600">
                {Math.round((currentStep / totalSteps) * 100)}%
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-brand-primary h-2 rounded-full transition-all duration-300"
                style={{ width: `${(currentStep / totalSteps) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 pt-4">
          {/* Step Header */}
          <div className="text-center mb-6">
            <h3 className="text-lg font-body font-semibold text-gray-900 mb-1">
              {getStepTitle()}
            </h3>
            <p className="text-sm text-gray-600 font-body">
              {getStepDescription()}
            </p>
          </div>

          {/* Step Content */}
          <div className="mb-6">
            {renderStep()}
          </div>
        </div>

        {/* Footer - Fixed */}
        <div className="flex-shrink-0 p-6 pt-4 border-t border-gray-200 bg-gray-50">
          <div className="flex justify-between">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className="flex items-center space-x-2 border-gray-300 text-gray-700 hover:bg-gray-50 font-body"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous</span>
            </Button>

            {currentStep === totalSteps ? (
              <Button
                onClick={handleSubmit}
                className="bg-brand-primary hover:bg-brand-primaryHover text-white font-body font-medium px-6"
              >
                Submit Report
              </Button>
            ) : (
              <Button
                onClick={handleNext}
                className="flex items-center space-x-2 bg-brand-primary hover:bg-brand-primaryHover text-white font-body font-medium"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DeclareModal;