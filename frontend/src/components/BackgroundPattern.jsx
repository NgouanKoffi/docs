import React from 'react';

const BackgroundPattern = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Subtle Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px'
        }}
      />
      
      {/* Decorative Shapes */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-brand-primary/5 rounded-full blur-3xl" />
      <div className="absolute top-40 right-20 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl" />
      <div className="absolute bottom-40 left-20 w-40 h-40 bg-purple-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-28 h-28 bg-green-500/5 rounded-full blur-2xl" />
      
      {/* Subtle Lines */}
      <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-gray-200/20 to-transparent" />
      <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-gray-200/20 to-transparent" />
    </div>
  );
};

export default BackgroundPattern;