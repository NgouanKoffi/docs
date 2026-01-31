import React, { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import VerificationModal from './VerificationModal';
import BackgroundPattern from './BackgroundPattern';
import { Search, Filter, MapPin, FileText, Calendar, User, Shield, Eye } from 'lucide-react';

const SearchSection = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [documentType, setDocumentType] = useState('');
  const [city, setCity] = useState('');
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [verificationModal, setVerificationModal] = useState({
    isOpen: false,
    document: null,
    type: null
  });

  // Initialize with some results to show the new buttons
  useEffect(() => {
    // Show mock results by default for demonstration
    setResults(mockResults);
  }, []);

  // Mock data for demonstration
  const mockResults = [
    {
      id: 1,
      name: 'Kouame Jean',
      documentType: 'ID Card',
      city: 'Abidjan',
      date: '2024-12-15',
      description: 'Found near Plateau market',
      tags: ['urgent', 'verified']
    },
    {
      id: 2,
      name: 'Marie Diabate',
      documentType: 'Passport',
      city: 'Yamoussoukro',
      date: '2024-12-14',
      description: 'Found at bus station',
      tags: ['recent']
    },
    {
      id: 3,
      name: 'Adama Traore',
      documentType: 'Certificate',
      city: 'Bouake',
      date: '2024-12-13',
      description: 'Educational certificate found at university',
      tags: ['education', 'verified']
    }
  ];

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

  const handleSearch = () => {
    setIsSearching(true);
    
    // Simulate API call
    setTimeout(() => {
      // Always show results when search is triggered
      const filteredResults = mockResults.filter(result => {
        const matchesName = !searchQuery || result.name.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesType = !documentType || documentType === 'all' || result.documentType === documentType;
        const matchesCity = !city || city === 'all' || result.city === city;
        return matchesName && matchesType && matchesCity;
      });
      
      setResults(filteredResults);
      setIsSearching(false);
    }, 1000);
  };

  const getTagColor = (tag) => {
    switch (tag) {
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

  const handleVerificationSuccess = (verificationData) => {
    // In a real app, this would update the backend
    console.log('Verification successful:', verificationData);
    setVerificationModal({ isOpen: false, document: null, type: null });
  };

  const openVerificationModal = (document, type) => {
    setVerificationModal({
      isOpen: true,
      document,
      type
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 relative">
      <BackgroundPattern />
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <Search className="w-12 h-12 mx-auto mb-4 text-brand-primary" />
          <h1 className="text-3xl font-body font-semibold text-gray-900 mb-2">
            Quick Search
          </h1>
          <p className="text-gray-600 font-body">
            Search through reported lost documents to help reunite them with their owners
          </p>
        </div>

        {/* Search Form */}
        <Card className="p-6 mb-8 bg-white border border-gray-200 shadow-sm">
          <div className="grid md:grid-cols-4 gap-4 items-end">
            <div className="space-y-2">
              <label className="text-sm font-body font-medium text-gray-900">
                Search by name...
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Enter name"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 border-gray-300 focus:border-brand-primary focus:ring-brand-primary/20 font-body"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-body font-medium text-gray-900">
                Document Type
              </label>
              <Select value={documentType} onValueChange={setDocumentType}>
                <SelectTrigger className="border-gray-300 focus:border-brand-primary focus:ring-brand-primary/20">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  {documentTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-body font-medium text-gray-900">
                City / Area
              </label>
              <Select value={city} onValueChange={setCity}>
                <SelectTrigger className="border-gray-300 focus:border-brand-primary focus:ring-brand-primary/20">
                  <SelectValue placeholder="Select city" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Cities</SelectItem>
                  {cities.map((cityName) => (
                    <SelectItem key={cityName} value={cityName}>
                      {cityName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button
              onClick={handleSearch}
              disabled={isSearching}
              className="bg-brand-primary hover:bg-brand-primaryHover text-white font-body font-medium h-10"
            >
              {isSearching ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Searching...
                </>
              ) : (
                <>
                  <Search className="w-4 h-4 mr-2" />
                  Search
                </>
              )}
            </Button>
          </div>
        </Card>

        {/* Results */}
        {results.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-xl font-body font-semibold text-gray-900">
              Search Results ({results.length})
            </h2>
            
            {/* Responsive Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {results.map((result) => (
                <Card key={result.id} className="p-4 bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col h-full">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-3">
                      <FileText className="w-4 h-4 text-brand-primary flex-shrink-0" />
                      <h3 className="text-base font-body font-semibold text-gray-900 truncate">
                        {result.name}
                      </h3>
                    </div>
                    
                    <div className="flex flex-wrap gap-1 mb-3">
                      {result.tags.map((tag) => (
                        <Badge
                          key={tag}
                          className={`text-xs font-body ${getTagColor(tag)}`}
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                    
                    <div className="space-y-2 text-sm text-gray-600 font-body mb-3">
                      <div className="flex items-center space-x-2">
                        <FileText className="w-3 h-3 flex-shrink-0" />
                        <span className="truncate">{result.documentType}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="w-3 h-3 flex-shrink-0" />
                        <span className="truncate">{result.city}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-3 h-3 flex-shrink-0" />
                        <span>{result.date}</span>
                      </div>
                    </div>
                    
                    <p className="text-sm text-gray-600 font-body mb-4 line-clamp-2">
                      {result.description}
                    </p>
                  </div>
                  
                  {/* Buttons - Always at bottom, responsive layout */}
                  <div className="flex flex-col sm:flex-row gap-2 mt-auto">
                    <Button
                      onClick={() => openVerificationModal(result, 'claim')}
                      className="flex-1 bg-brand-primary hover:bg-brand-primaryHover text-white font-body text-sm py-2 px-3"
                    >
                      <Shield className="w-3 h-3 mr-2" />
                      This is mine
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => openVerificationModal(result, 'found')}
                      className="flex-1 border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white font-body text-sm py-2 px-3"
                    >
                      <Eye className="w-3 h-3 mr-2" />
                      I found this
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {results.length === 0 && !isSearching && (
          <div className="text-center py-12">
            <Search className="w-16 h-16 mx-auto mb-4 text-gray-400" />
            <h3 className="text-xl font-body font-semibold text-gray-900 mb-2">
              No results yet
            </h3>
            <p className="text-gray-600 font-body">
              Use the search form above to find lost documents
            </p>
          </div>
        )}
      </div>

      <VerificationModal
        isOpen={verificationModal.isOpen}
        onClose={() => setVerificationModal({ isOpen: false, document: null, type: null })}
        document={verificationModal.document}
        verificationType={verificationModal.type}
        onSuccess={handleVerificationSuccess}
      />
    </div>
  );
};

export default SearchSection;