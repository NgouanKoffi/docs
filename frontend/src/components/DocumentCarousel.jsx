import React, { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ChevronLeft, ChevronRight, FileText, MapPin, Calendar, Clock } from 'lucide-react';

const DocumentCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Mock data for recent documents
  const recentDocuments = [
    {
      id: 1,
      type: 'lost',
      name: 'Aminata Kone',
      documentType: 'ID Card',
      city: 'Abidjan',
      date: '2 hours ago',
      status: 'urgent'
    },
    {
      id: 2,
      type: 'found',
      name: 'Yves Kouassi',
      documentType: 'Passport',
      city: 'Yamoussoukro',
      date: '4 hours ago',
      status: 'recent'
    },
    {
      id: 3,
      type: 'lost',
      name: 'Fatou Diabate',
      documentType: 'Birth Certificate',
      city: 'Bouake',
      date: '6 hours ago',
      status: 'verified'
    },
    {
      id: 4,
      type: 'found',
      name: 'Ibrahim Traore',
      documentType: 'Driver\'s License',
      city: 'San-Pedro',
      date: '8 hours ago',
      status: 'recent'
    },
    {
      id: 5,
      type: 'lost',
      name: 'Marie Ouattara',
      documentType: 'Educational Certificate',
      city: 'Korhogo',
      date: '12 hours ago',
      status: 'education'
    }
  ];

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % recentDocuments.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, recentDocuments.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % recentDocuments.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + recentDocuments.length) % recentDocuments.length);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'urgent':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'verified':
        return 'bg-brand-primary/10 text-brand-primary border-brand-primary/20';
      case 'recent':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'education':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getTypeColor = (type) => {
    return type === 'lost' 
      ? 'bg-amber-100 text-amber-800 border-amber-200' 
      : 'bg-emerald-100 text-emerald-800 border-emerald-200';
  };

  return (
    <div className="w-full max-w-6xl mx-auto mb-8">
      <div className="text-center mb-4">
        <h2 className="text-lg font-body font-semibold text-gray-900 mb-1">
          Recent Activity
        </h2>
        <p className="text-sm text-gray-600 font-body">
          Latest lost and found documents
        </p>
      </div>

      {/* Desktop: 3-column grid, Mobile: Carousel */}
      <div className="hidden md:grid md:grid-cols-3 gap-4">
        {recentDocuments.slice(0, 3).map((doc) => (
          <Card key={doc.id} className="p-3 bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Badge className={`text-xs font-body px-2 py-0.5 ${getTypeColor(doc.type)}`}>
                  {doc.type === 'lost' ? 'Lost' : 'Found'}
                </Badge>
                <Badge className={`text-xs font-body px-2 py-0.5 ${getStatusColor(doc.status)}`}>
                  {doc.status}
                </Badge>
              </div>
              
              <div className="flex items-center space-x-2">
                <FileText className="w-3 h-3 text-brand-primary flex-shrink-0" />
                <h3 className="font-body font-medium text-gray-900 text-sm truncate">
                  {doc.name}
                </h3>
              </div>
              
              <div className="space-y-1 text-xs text-gray-600 font-body">
                <div className="flex items-center space-x-1">
                  <FileText className="w-3 h-3 flex-shrink-0" />
                  <span className="truncate">{doc.documentType}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MapPin className="w-3 h-3 flex-shrink-0" />
                  <span className="truncate">{doc.city}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="w-3 h-3 flex-shrink-0" />
                  <span>{doc.date}</span>
                </div>
              </div>
              
              <button className="w-full text-xs text-brand-primary hover:text-brand-primaryHover font-body font-medium py-1 px-2 rounded border border-brand-primary/20 hover:bg-brand-primary/5 transition-colors">
                View Details
              </button>
            </div>
          </Card>
        ))}
      </div>

      {/* Mobile: Carousel */}
      <div className="md:hidden">
        <div 
          className="relative overflow-hidden rounded-lg group"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {recentDocuments.map((doc, index) => (
              <div key={doc.id} className="w-full flex-shrink-0 px-1">
                <Card className="p-3 bg-white border border-gray-200 shadow-sm">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Badge className={`text-xs font-body px-2 py-0.5 ${getTypeColor(doc.type)}`}>
                        {doc.type === 'lost' ? 'Lost' : 'Found'}
                      </Badge>
                      <Badge className={`text-xs font-body px-2 py-0.5 ${getStatusColor(doc.status)}`}>
                        {doc.status}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <FileText className="w-3 h-3 text-brand-primary flex-shrink-0" />
                      <h3 className="font-body font-medium text-gray-900 text-sm truncate">
                        {doc.name}
                      </h3>
                    </div>
                    
                    <div className="flex items-center justify-between text-xs text-gray-600 font-body">
                      <div className="flex items-center space-x-1">
                        <FileText className="w-3 h-3" />
                        <span className="truncate">{doc.documentType}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-3 h-3" />
                        <span>{doc.city}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-1 text-xs text-gray-600 font-body">
                      <Clock className="w-3 h-3" />
                      <span>{doc.date}</span>
                    </div>
                  </div>
                </Card>
              </div>
            ))}
          </div>

          {/* Subtle Arrow Controls */}
          <button
            onClick={prevSlide}
            className="absolute left-1 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white border border-gray-200 rounded-full p-1.5 shadow-sm transition-all duration-200 hover:shadow-md opacity-0 group-hover:opacity-100"
          >
            <ChevronLeft className="w-3 h-3 text-gray-600" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white border border-gray-200 rounded-full p-1.5 shadow-sm transition-all duration-200 hover:shadow-md opacity-0 group-hover:opacity-100"
          >
            <ChevronRight className="w-3 h-3 text-gray-600" />
          </button>

          {/* Minimal Dots Indicator */}
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-1">
            {recentDocuments.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                  index === currentSlide 
                    ? 'bg-brand-primary' 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentCarousel;