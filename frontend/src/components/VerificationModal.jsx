import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { CheckCircle, XCircle, Phone, FileText, AlertCircle } from 'lucide-react';

const VerificationModal = ({ isOpen, onClose, document, verificationType, onSuccess }) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [countryCode, setCountryCode] = useState('+225');
  const [documentId, setDocumentId] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState(null);

  const countryCodes = [
    { code: '+225', country: 'Côte d\'Ivoire', flag: '🇨🇮' },
    { code: '+33', country: 'France', flag: '🇫🇷' },
    { code: '+1', country: 'USA', flag: '🇺🇸' },
    { code: '+44', country: 'UK', flag: '🇬🇧' },
  ];

  const handleVerification = async (e) => {
    e.preventDefault();
    setIsVerifying(true);
    
    // Simulate verification process
    setTimeout(() => {
      // Mock verification logic - in real app, this would be API call
      const mockDocumentId = 'CI123456789'; // This would come from the document data
      const isMatch = documentId.toUpperCase() === mockDocumentId;
      
      setVerificationResult({
        success: isMatch,
        message: isMatch 
          ? 'Document verified successfully! Contact information will be shared with both parties.'
          : 'Document information does not match our records. Please verify the document number.'
      });
      
      if (isMatch && onSuccess) {
        setTimeout(() => {
          onSuccess({
            phone: `${countryCode} ${phoneNumber}`,
            documentId: documentId
          });
        }, 2000);
      }
      
      setIsVerifying(false);
    }, 2000);
  };

  const resetModal = () => {
    setPhoneNumber('');
    setDocumentId('');
    setVerificationResult(null);
    onClose();
  };

  const getTitle = () => {
    if (verificationType === 'claim') {
      return 'Claim Your Document';
    }
    return 'Report Found Document';
  };

  const getDescription = () => {
    if (verificationType === 'claim') {
      return 'To verify this document belongs to you, please provide your contact information and document details.';
    }
    return 'To report that you found this document, please provide your contact information and confirm the document details.';
  };

  return (
    <Dialog open={isOpen} onOpenChange={resetModal}>
      <DialogContent className="sm:max-w-md max-h-[85vh] bg-white border border-gray-200 shadow-2xl overflow-hidden flex flex-col">
        {/* Header - Fixed */}
        <div className="flex-shrink-0 p-6 pb-4 border-b border-gray-200">
          <DialogTitle className="text-xl font-body font-semibold text-gray-900 text-center">
            {getTitle()}
          </DialogTitle>
          <p className="text-sm text-gray-600 font-body text-center mt-2">
            {getDescription()}
          </p>
        </div>
        
        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 pt-4">
          {!verificationResult ? (
            <form onSubmit={handleVerification} className="space-y-4">
              {/* Document Info Display */}
              <div className="p-3 bg-gray-50 rounded-lg border">
                <div className="flex items-center space-x-2 mb-2">
                  <FileText className="w-4 h-4 text-brand-primary" />
                  <span className="font-body font-medium text-gray-900">{document?.name}</span>
                </div>
                <div className="text-sm text-gray-600 font-body">
                  <p>{document?.documentType} • {document?.city}</p>
                  <p className="text-xs mt-1">{document?.description}</p>
                </div>
              </div>

              {/* Phone Number */}
              <div className="space-y-2">
                <Label htmlFor="phone" className="text-gray-900 font-body font-medium">
                  Your Phone Number
                </Label>
                <div className="flex space-x-2">
                  <Select value={countryCode} onValueChange={setCountryCode}>
                    <SelectTrigger className="w-32 border-gray-300 focus:border-brand-primary focus:ring-brand-primary/20">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {countryCodes.map((country) => (
                        <SelectItem key={country.code} value={country.code}>
                          <span className="flex items-center space-x-2">
                            <span>{country.flag}</span>
                            <span>{country.code}</span>
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <div className="relative flex-1">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="Phone number"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      className="pl-10 border-gray-300 focus:border-brand-primary focus:ring-brand-primary/20 font-body"
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Document ID */}
              <div className="space-y-2">
                <Label htmlFor="documentId" className="text-gray-900 font-body font-medium">
                  Document Number/ID
                </Label>
                <div className="relative">
                  <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    id="documentId"
                    type="text"
                    placeholder="Enter document number (e.g., CI123456789)"
                    value={documentId}
                    onChange={(e) => setDocumentId(e.target.value)}
                    className="pl-10 border-gray-300 focus:border-brand-primary focus:ring-brand-primary/20 font-body"
                    required
                  />
                </div>
                <p className="text-xs text-gray-500 font-body">
                  This helps us verify the document belongs to you
                </p>
              </div>
            </form>
          ) : (
            <div className="text-center py-6">
              {verificationResult.success ? (
                <div className="space-y-4">
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
                  <h3 className="text-lg font-body font-semibold text-gray-900">
                    Verification Successful!
                  </h3>
                  <p className="text-gray-600 font-body">
                    {verificationResult.message}
                  </p>
                  <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                    <p className="text-sm text-green-800 font-body">
                      <strong>Next Steps:</strong> Both parties will receive contact information via SMS. 
                      Please coordinate directly to arrange document return.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <XCircle className="w-16 h-16 text-red-500 mx-auto" />
                  <h3 className="text-lg font-body font-semibold text-gray-900">
                    Verification Failed
                  </h3>
                  <p className="text-gray-600 font-body">
                    {verificationResult.message}
                  </p>
                  <div className="p-4 bg-amber-50 rounded-lg border border-amber-200">
                    <div className="flex items-start space-x-2">
                      <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
                      <p className="text-sm text-amber-800 font-body">
                        <strong>Need Help?</strong> Double-check the document number or contact our support team if you believe this is an error.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer - Fixed */}
        <div className="flex-shrink-0 p-6 pt-4 border-t border-gray-200 bg-gray-50">
          {!verificationResult ? (
            <div className="flex space-x-3">
              <Button
                type="button"
                variant="outline"
                onClick={resetModal}
                className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-50 font-body"
              >
                Cancel
              </Button>
              <Button
                onClick={handleVerification}
                disabled={isVerifying || !phoneNumber || !documentId}
                className="flex-1 bg-brand-primary hover:bg-brand-primaryHover text-white font-body font-medium"
              >
                {isVerifying ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                    Verifying...
                  </>
                ) : (
                  'Verify Document'
                )}
              </Button>
            </div>
          ) : (
            <div className="flex space-x-3">
              {verificationResult.success ? (
                <Button
                  onClick={resetModal}
                  className="w-full bg-brand-primary hover:bg-brand-primaryHover text-white font-body font-medium"
                >
                  Done
                </Button>
              ) : (
                <>
                  <Button
                    variant="outline"
                    onClick={resetModal}
                    className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-50 font-body"
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={() => setVerificationResult(null)}
                    className="flex-1 bg-brand-primary hover:bg-brand-primaryHover text-white font-body font-medium"
                  >
                    Try Again
                  </Button>
                </>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default VerificationModal;