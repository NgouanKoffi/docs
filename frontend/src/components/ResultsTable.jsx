import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ScrollArea, ScrollBar } from './ui/scroll-area';
import { ShinyButton } from './ui/shiny-button';
import Modal from './ui/modal';
import { 
  FileText, 
  Download, 
  Copy, 
  ChevronLeft, 
  ChevronRight,
  Eye,
  EyeOff,
  Loader2
} from 'lucide-react';
import { useToast } from '../hooks/use-toast';


const ResultsTable = ({ results, isLoading, metadata }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [showFullJson, setShowFullJson] = useState({});
  const [modalContent, setModalContent] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { toast } = useToast();

  const totalPages = Math.ceil(results.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentResults = results.slice(startIndex, endIndex);

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied to clipboard",
      description: "Data copied successfully",
    });
  };

  const exportResults = () => {
    const dataStr = JSON.stringify(results, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'mongodb-results.json';
    link.click();
    URL.revokeObjectURL(url);
    toast({
      title: "Export completed",
      description: "Results exported as JSON file",
    });
  };

  const toggleJsonView = (index) => {
    setShowFullJson(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const openModal = (content, title) => {
    setModalContent({ content, title });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalContent(null);
  };

  const renderValue = (value, key, index) => {
    if (value === null) return <span className="text-brand-secondary/60">null</span>;
    if (value === undefined) return <span className="text-brand-secondary/60">undefined</span>;
    
    if (typeof value === 'object') {
      const jsonString = JSON.stringify(value, null, 2);
      
      return (
        <div className="space-y-2 max-w-full">
          <div className="flex items-center space-x-2 flex-wrap">
            <Badge variant="outline" className="text-xs border-brand-secondary text-brand-secondary font-body">
              {Array.isArray(value) ? 'Array' : 'Object'}
            </Badge>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => openModal(jsonString, `${key} (${Array.isArray(value) ? 'Array' : 'Object'})`)}
              className="flex-shrink-0"
            >
              <Eye className="w-3 h-3" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => copyToClipboard(jsonString)}
              className="flex-shrink-0"
            >
              <Copy className="w-3 h-3" />
            </Button>
          </div>
          <div className="text-sm text-brand-secondary font-mono truncate">
            {Array.isArray(value) ? `[${value.length} items]` : `{${Object.keys(value).length} fields}`}
          </div>
        </div>
      );
    }
    
    if (typeof value === 'string' && value.length > 100) {
      return (
        <div className="space-y-2 max-w-full">
          <div className="flex items-center space-x-2 flex-wrap">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => openModal(value, `${key} (String)`)}
              className="flex-shrink-0"
            >
              <Eye className="w-3 h-3" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => copyToClipboard(value)}
              className="flex-shrink-0"
            >
              <Copy className="w-3 h-3" />
            </Button>
          </div>
          <div className="text-sm font-body text-brand-dark break-words max-w-full">
            {`${value.substring(0, 100)}...`}
          </div>
        </div>
      );
    }
    
    return (
      <div className="flex items-center space-x-2 max-w-full">
        <span className="text-sm font-body text-brand-dark truncate flex-1">{String(value)}</span>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => copyToClipboard(String(value))}
          className="flex-shrink-0"
        >
          <Copy className="w-3 h-3" />
        </Button>
      </div>
    );
  };

  if (isLoading) {
    return (
      <Card className="h-full border-0 border-t border-brand-secondary/20 rounded-none bg-brand-white">
        <CardContent className="flex items-center justify-center h-full">
          <div className="text-center space-y-4">
            <Loader2 className="w-8 h-8 animate-spin mx-auto text-brand-primary" />
            <p className="text-brand-secondary font-body">Executing query...</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!results.length) {
    return (
      <Card className="h-full border-0 border-t border-brand-secondary/20 rounded-none bg-brand-white">
        <CardContent className="flex items-center justify-center h-full">
          <div className="text-center space-y-4">
            <FileText className="w-12 h-12 mx-auto text-brand-secondary" />
            <div>
              <p className="text-lg font-body font-medium text-brand-dark">No results</p>
              <p className="text-brand-secondary font-body">Run a query to see results here</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  // Get all unique keys from results for table headers
  const allKeys = [...new Set(results.flatMap(obj => Object.keys(obj)))];

  return (
    <Card className="h-full border-0 border-t border-brand-secondary/20 rounded-none flex flex-col bg-brand-white">
      <CardHeader className="border-b border-brand-secondary/20 pb-3 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <CardTitle className="text-lg flex items-center space-x-2 font-body">
              <FileText className="w-5 h-5 text-black" />
              <span className="text-brand-dark font-medium">Results</span>
            </CardTitle>
            <Badge variant="outline" className="bg-brand-white/80 backdrop-blur-sm border-brand-secondary text-brand-secondary font-body w-fit">
              <FileText className="w-3 h-3 mr-1" />
              {results.length} documents
              {metadata && ` • ${(metadata.executionTime).toFixed(2)}s`}
            </Badge>
          </div>
          <div className="flex items-center space-x-2">
            <ShinyButton onClick={exportResults} className="flex items-center gap-2">
              <Download className="w-4 h-4" />
              <span>Export JSON</span>
            </ShinyButton>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="flex-1 p-0 overflow-hidden">
        {/* Enhanced scrolling container with custom scrollbars - both horizontal and vertical */}
        <div 
          className="h-full w-full results-scroll-container"
        >
          <div className="min-w-max">
            <table className="w-full caption-bottom text-sm min-w-max">
              <thead className="[&_tr]:border-b sticky top-0 bg-brand-dark/5 z-10">
                <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted border-brand-secondary/20">
                  <th className="h-10 px-2 text-left align-middle [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px] w-12 text-brand-dark font-body font-medium min-w-[3rem] border-r border-brand-secondary/20">#</th>
                  {allKeys.map((key) => (
                    <th key={key} className="h-10 px-2 text-left align-middle [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px] text-brand-dark font-body font-medium min-w-[10rem] whitespace-nowrap border-r border-brand-secondary/20 last:border-r-0">
                      <div className="flex items-start space-x-2 text-left">
                        <span className="font-body font-medium text-brand-dark text-left">{key}</span>
                        <Badge variant="outline" className="text-xs border-brand-secondary text-brand-secondary font-body flex-shrink-0">
                          {key === '_id' ? 'ID' : typeof results[0]?.[key]}
                        </Badge>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="[&_tr:last-child]:border-0">
                {currentResults.map((result, index) => (
                  <tr key={result._id || index} className="border-b transition-colors data-[state=selected]:bg-muted hover:bg-brand-primary/5 border-brand-secondary/20">
                    <td className="p-2 align-middle [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px] font-body font-medium text-brand-secondary min-w-[3rem] text-left border-r border-brand-secondary/20">
                      {startIndex + index + 1}
                    </td>
                    {allKeys.map((key) => (
                      <td key={key} className="p-2 [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px] align-top min-w-[10rem] whitespace-nowrap text-left border-r border-brand-secondary/20 last:border-r-0">
                        <div className="max-w-full text-left">
                          {result.hasOwnProperty(key) ? renderValue(result[key], key, index) : (
                            <span className="text-brand-secondary/60">-</span>
                          )}
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </CardContent>
      
      {/* Pagination */}
      {totalPages > 1 && (
        <div className="border-t border-brand-secondary/20 p-4 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center space-x-2">
            <span className="text-sm text-brand-secondary font-body">
              Showing {startIndex + 1} to {Math.min(endIndex, results.length)} of {results.length} results
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="default"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="text-sm font-body font-medium text-brand-dark">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              variant="default"
              size="sm"
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Modal for expanded content */}
      <Modal
        isOpen={isModalOpen}
        onClose={closeModal}
        title={modalContent?.title || 'Content'}
        className="max-w-4xl"
      >
        <div className="bg-gray-50 p-4 rounded-lg">
          <pre className="text-sm font-mono whitespace-pre-wrap break-words max-w-full overflow-hidden">
            {modalContent?.content}
          </pre>
        </div>
        <div className="mt-4 flex justify-end">
          <Button
            variant="outline"
            size="sm"
            onClick={() => copyToClipboard(modalContent?.content)}
            className="flex items-center space-x-2"
          >
            <Copy className="w-4 h-4" />
            <span>Copy</span>
          </Button>
        </div>
      </Modal>
    </Card>
  );
};

export default ResultsTable;