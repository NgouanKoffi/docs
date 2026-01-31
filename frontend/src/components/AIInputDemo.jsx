import React, { useState } from 'react';
import { AIInputWithLoading } from './ui/ai-input-with-loading';

export function AIInputDemo() {
  const [messages, setMessages] = useState([]);

  const simulateResponse = async (message) => {
    await new Promise(resolve => setTimeout(resolve, 2000));
    setMessages(prev => [...prev, message]);
  };

  return (
    <div className="space-y-8 min-w-[350px] p-6">
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-brand-dark">AI Input Component Demo</h2>
        <p className="text-brand-secondary">This demonstrates the new AI input component integrated into the Gemini Assistant:</p>
        
        {messages.map((msg, i) => (
          <div key={i} className="p-4 bg-brand-primary/5 border border-brand-primary/20 rounded-lg">
            <p className="text-brand-dark font-body">{msg}</p>
          </div>
        ))}
        
        <AIInputWithLoading 
          onSubmit={simulateResponse}
          loadingDuration={2000}
          placeholder="Ask about your MongoDB queries..."
          className="border border-brand-secondary/20 rounded-lg"
        />
      </div>
    </div>
  );
}