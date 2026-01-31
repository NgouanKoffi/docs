import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import VerificationModal from './VerificationModal';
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
    <div className="min-h-screen bg-brand-white p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <Search className="w-12 h-12 mx-auto mb-4 text-brand-primary" />
          <h1 className="text-3xl font-body font-semibold text-brand-dark mb-2">
            Quick Search
          </h1>
          <p className="text-brand-secondary font-body">
            Search through reported lost documents to help reunite them with their owners
          </p>
        </div>

        {/* Search Form */}
        <Card className="p-6 mb-8 bg-brand-white/95 backdrop-blur-sm border border-brand-secondary/20 shadow-lg">
          <div className="grid md:grid-cols-4 gap-4 items-end">
            <div className="space-y-2">
              <label className="text-sm font-body font-medium text-brand-dark">
                Search by name...
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-brand-secondary" />
                <Input
                  placeholder="Enter name"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 border-brand-secondary/20 focus:border-brand-primary focus:ring-brand-primary/20 font-body"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-body font-medium text-brand-dark">
                Document Type
              </label>
              <Select value={documentType} onValueChange={setDocumentType}>
                <SelectTrigger className="border-brand-secondary/20 focus:border-brand-primary focus:ring-brand-primary/20">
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
              <label className="text-sm font-body font-medium text-brand-dark">
                City / Area
              </label>
              <Select value={city} onValueChange={setCity}>
                <SelectTrigger className="border-brand-secondary/20 focus:border-brand-primary focus:ring-brand-primary/20">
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
              className="bg-brand-primary hover:bg-brand-primaryHover text-brand-dark font-body font-medium h-10"
            >
              {isSearching ? (
                <>
                  <div className="w-4 h-4 border-2 border-brand-dark border-t-transparent rounded-full animate-spin mr-2"></div>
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
          <div className="space-y-4">
            <h2 className="text-xl font-body font-semibold text-brand-dark">
              Search Results ({results.length})
            </h2>
            
            <div className="grid gap-4">
              {results.map((result) => (
                <Card key={result.id} className="p-6 bg-brand-white/95 backdrop-blur-sm border border-brand-secondary/20 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-[1.02]">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-3">
                        <FileText className="w-5 h-5 text-brand-primary" />
                        <h3 className="text-lg font-body font-semibold text-brand-dark">
                          {result.name}
                        </h3>
                        <div className="flex space-x-2">
                          {result.tags.map((tag) => (
                            <Badge
                              key={tag}
                              className={`text-xs font-body ${getTagColor(tag)}`}
                            >
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-3 gap-4 text-sm text-brand-secondary font-body">
                        <div className="flex items-center space-x-2">
                          <FileText className="w-4 h-4" />
                          <span>{result.documentType}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4" />
                          <span>{result.city}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4" />
                          <span>{result.date}</span>
                        </div>
                      </div>
                      
                      <p className="mt-3 text-brand-secondary font-body">
                        {result.description}
                      </p>
                    </div>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-brand-dark font-body"
                    >
                      Contact
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {results.length === 0 && !isSearching && (
          <div className="text-center py-12">
            <Search className="w-16 h-16 mx-auto mb-4 text-brand-secondary/50" />
            <h3 className="text-xl font-body font-semibold text-brand-dark mb-2">
              No results yet
            </h3>
            <p className="text-brand-secondary font-body">
              Use the search form above to find lost documents
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchSection;