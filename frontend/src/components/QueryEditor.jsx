import React from 'react';
import { Card, CardContent } from './ui/card';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Code, Lightbulb } from 'lucide-react';
import { getExampleQueries } from '../services/mockData';

const QueryEditor = ({ query, onChange, selectedDatabase, selectedCollection }) => {
  const handleQueryChange = (e) => {
    onChange(e.target.value);
  };

  const queryExamples = selectedCollection ? 
    getExampleQueries(selectedCollection.name).map(q => `db.${selectedCollection.name}.find(${q})`) :
    [
      'db.collection.find({})',
      'db.collection.find({field: "value"})',
      'db.collection.find().limit(10)',
      'db.collection.find().sort({field: 1})',
      'db.collection.countDocuments({})',
      'db.collection.distinct("field")',
    ];

  return (
    <div className="h-full flex flex-col bg-brand-white">
      <div className="flex-1 p-4">
        <div className="h-full relative">
          <Textarea
            value={query}
            onChange={handleQueryChange}
            placeholder="Enter your MongoDB query here..."
            className="h-full resize-none font-mono text-sm border-2 border-dashed border-brand-secondary/30 focus:border-brand-dark/40 focus:border-solid focus-visible:ring-2 focus-visible:ring-brand-dark/20 focus-visible:border-brand-dark/40 transition-all duration-200 bg-brand-white text-brand-dark"
            style={{ minHeight: '200px' }}
          />
        </div>
      </div>
      
      {/* Query Examples */}
      <div className="border-t border-brand-secondary/20 bg-brand-white p-3">
        <div className="flex items-center space-x-2 mb-2">
          <Lightbulb className="w-4 h-4 text-brand-primary" />
          <span className="text-sm font-body font-medium text-brand-dark">Quick Examples:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {queryExamples.map((example, index) => (
            <Badge
              key={index}
              variant="secondary"
              className="cursor-pointer hover:bg-brand-primary/10 hover:text-brand-primary transition-colors font-mono text-xs border-brand-secondary/30 text-brand-dark font-body"
              onClick={() => onChange(example)}
            >
              {example}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  );
};

export default QueryEditor;