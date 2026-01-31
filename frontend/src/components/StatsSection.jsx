import React, { useState, useEffect } from 'react';
import { Card } from './ui/card';
import { FileText, Search, Users, Heart, TrendingUp, PieChart } from 'lucide-react';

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
    const duration = 2000;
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

  // Mock data for charts
  const weeklyData = [
    { day: 'Mon', reported: 45, found: 32 },
    { day: 'Tue', reported: 52, found: 38 },
    { day: 'Wed', reported: 38, found: 28 },
    { day: 'Thu', reported: 61, found: 45 },
    { day: 'Fri', reported: 55, found: 41 },
    { day: 'Sat', reported: 42, found: 30 },
    { day: 'Sun', reported: 35, found: 25 }
  ];

  const documentTypes = [
    { type: 'ID Cards', count: 485, color: '#F77F00' },
    { type: 'Passports', count: 312, color: '#FF9500' },
    { type: 'Certificates', count: 278, color: '#FFB800' },
    { type: 'Licenses', count: 172, color: '#FFC947' }
  ];

  const successRate = Math.round((finalStats.successfulReunions / finalStats.documentsReported) * 100);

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
    <div className="w-full max-w-6xl mx-auto mb-8">
      <div className="text-center mb-6">
        <h2 className="text-xl font-body font-semibold text-gray-900 mb-2">
          Platform Insights
        </h2>
        <p className="text-sm text-gray-600 font-body">
          Real-time statistics and trends from our community
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {statItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <Card key={index} className="p-3 bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200">
              <div className="text-center">
                <div className={`w-8 h-8 ${item.bgColor} rounded-full flex items-center justify-center mx-auto mb-2`}>
                  <Icon className={`w-4 h-4 ${item.color}`} />
                </div>
                <div className="text-lg font-body font-bold text-gray-900 mb-1">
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

      {/* Charts Section */}
      <div className="grid md:grid-cols-3 gap-4">
        {/* Weekly Activity Chart */}
        <Card className="p-4 bg-white border border-gray-200 shadow-sm">
          <div className="flex items-center space-x-2 mb-3">
            <TrendingUp className="w-4 h-4 text-brand-primary" />
            <h3 className="text-sm font-body font-semibold text-gray-900">Weekly Activity</h3>
          </div>
          <div className="h-24 flex items-end justify-between space-x-1">
            {weeklyData.map((day, index) => {
              const maxValue = Math.max(...weeklyData.map(d => d.reported));
              const height = (day.reported / maxValue) * 100;
              return (
                <div key={index} className="flex flex-col items-center flex-1">
                  <div 
                    className="w-full bg-brand-primary rounded-t-sm mb-1 transition-all duration-500"
                    style={{ height: `${height}%`, minHeight: '4px' }}
                  ></div>
                  <span className="text-xs text-gray-600 font-body">{day.day}</span>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Document Types Distribution */}
        <Card className="p-4 bg-white border border-gray-200 shadow-sm">
          <div className="flex items-center space-x-2 mb-3">
            <PieChart className="w-4 h-4 text-brand-primary" />
            <h3 className="text-sm font-body font-semibold text-gray-900">Document Types</h3>
          </div>
          <div className="space-y-2">
            {documentTypes.map((type, index) => {
              const total = documentTypes.reduce((sum, t) => sum + t.count, 0);
              const percentage = Math.round((type.count / total) * 100);
              return (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: type.color }}
                    ></div>
                    <span className="text-xs text-gray-700 font-body">{type.type}</span>
                  </div>
                  <span className="text-xs text-gray-600 font-body">{percentage}%</span>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Success Rate */}
        <Card className="p-4 bg-white border border-gray-200 shadow-sm">
          <div className="flex items-center space-x-2 mb-3">
            <Heart className="w-4 h-4 text-brand-primary" />
            <h3 className="text-sm font-body font-semibold text-gray-900">Success Rate</h3>
          </div>
          <div className="text-center">
            <div className="relative w-16 h-16 mx-auto mb-2">
              <svg className="w-16 h-16 transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-gray-200"
                  stroke="currentColor"
                  strokeWidth="3"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                <path
                  className="text-brand-primary"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeDasharray={`${successRate}, 100`}
                  strokeLinecap="round"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-lg font-body font-bold text-gray-900">{successRate}%</span>
              </div>
            </div>
            <p className="text-xs text-gray-600 font-body">Reunion Success</p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default StatsSection;