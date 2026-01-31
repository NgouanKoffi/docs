import React, { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { FileText, Search, Users, Heart } from 'lucide-react';

const StatsSection = () => {
  const [stats, setStats] = useState({
    documentsReported: 0,
    documentsFound: 0,
    successfulReunions: 0,
    activeUsers: 0
  });

  const finalStats = {
    documentsReported: 1247,
    documentsFound: 892,
    successfulReunions: 634,
    activeUsers: 2156
  };

  // Animated counter effect
  useEffect(() => {
    const duration = 2000; // 2 seconds
    const steps = 60;
    const stepDuration = duration / steps;

    const counters = Object.keys(finalStats).map(key => ({
      key,
      current: 0,
      target: finalStats[key],
      increment: finalStats[key] / steps
    }));

    const timer = setInterval(() => {
      let allComplete = true;
      
      counters.forEach(counter => {
        if (counter.current < counter.target) {
          counter.current = Math.min(counter.current + counter.increment, counter.target);
          allComplete = false;
        }
      });

      setStats({
        documentsReported: Math.floor(counters[0].current),
        documentsFound: Math.floor(counters[1].current),
        successfulReunions: Math.floor(counters[2].current),
        activeUsers: Math.floor(counters[3].current)
      });

      if (allComplete) {
        clearInterval(timer);
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, []);

  const statItems = [
    {
      icon: FileText,
      label: 'Documents Reported',
      value: stats.documentsReported,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      icon: Search,
      label: 'Documents Found',
      value: stats.documentsFound,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      icon: Heart,
      label: 'Successful Reunions',
      value: stats.successfulReunions,
      color: 'text-brand-primary',
      bgColor: 'bg-orange-50'
    },
    {
      icon: Users,
      label: 'Active Users',
      value: stats.activeUsers,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto mb-8">
      <div className="text-center mb-6">
        <h2 className="text-lg font-body font-semibold text-gray-900 mb-2">
          Platform Activity
        </h2>
        <p className="text-sm text-gray-600 font-body">
          Real-time statistics from our community
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <Card key={index} className="p-4 bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200">
              <div className="text-center">
                <div className={`w-10 h-10 ${item.bgColor} rounded-full flex items-center justify-center mx-auto mb-3`}>
                  <Icon className={`w-5 h-5 ${item.color}`} />
                </div>
                <div className="text-2xl font-body font-bold text-gray-900 mb-1">
                  {item.value.toLocaleString()}
                </div>
                <div className="text-xs text-gray-600 font-body">
                  {item.label}
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default StatsSection;