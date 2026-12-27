import React, { useEffect, useMemo, useState } from 'react';
import { UserProfile } from '../App';
import RoadmapVisualization from './RoadmapVisualization';
import CertificationRecommendations from './CertificationRecommendations';
import ProgressAnalytics from './ProgressAnalytics';
import { generatePersonalizedRoadmap } from './RoadmapGenerator';
import { User, MapPin, Award, TrendingUp } from 'lucide-react';

interface DashboardProps {
  userProfile: UserProfile;
}

const Dashboard: React.FC<DashboardProps> = ({ userProfile }) => {
  const [activeTab, setActiveTab] = useState<'roadmap' | 'certifications' | 'progress'>('roadmap');
  const [isGenerating, setIsGenerating] = useState(true);
  const [activeModuleId, setActiveModuleId] = useState<string | null>(null);
  const [completedModuleIds, setCompletedModuleIds] = useState<string[]>([]);

  useEffect(() => {
    // Simulate AI roadmap generation
    const timer = setTimeout(() => {
      setIsGenerating(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    setActiveModuleId(null);
    setCompletedModuleIds([]);
  }, [userProfile]);

  const baseRoadmap = useMemo(() => generatePersonalizedRoadmap(userProfile), [userProfile]);

  const roadmap = useMemo(() => {
    const completed = new Set(completedModuleIds);
    const hasExplicitActive = activeModuleId !== null;
    return baseRoadmap.map(module => {
      if (completed.has(module.id)) {
        return { ...module, status: 'completed' as const };
      }
      if (hasExplicitActive && module.id === activeModuleId) {
        return { ...module, status: 'in-progress' as const };
      }
      if (hasExplicitActive && module.status === 'in-progress') {
        return { ...module, status: 'upcoming' as const };
      }
      return module;
    });
  }, [baseRoadmap, activeModuleId, completedModuleIds]);

  const handleModuleStart = (moduleId: string) => {
    setCompletedModuleIds(prev => prev.filter(id => id !== moduleId));
    setActiveModuleId(moduleId);
  };

  const handleModuleComplete = (moduleId: string) => {
    setCompletedModuleIds(prev => (prev.includes(moduleId) ? prev : [...prev, moduleId]));
    setActiveModuleId(prev => (prev === moduleId ? null : prev));
  };

  const tabs = [
    {
      id: 'roadmap' as const,
      label: 'Learning Roadmap',
      icon: <MapPin className="w-5 h-5" />
    },
    {
      id: 'certifications' as const,
      label: 'Certifications',
      icon: <Award className="w-5 h-5" />
    },
    {
      id: 'progress' as const,
      label: 'Progress Analytics',
      icon: <TrendingUp className="w-5 h-5" />
    }
  ];

  if (isGenerating) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full mb-6">
            <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Generating Your Personalized Roadmap
          </h2>
          <p className="text-gray-600 mb-8">
            Our AI is analyzing your profile: {userProfile.skills.length} skills, {userProfile.interests.length} interests, targeting {userProfile.targetRole}...
          </p>
          <div className="max-w-md mx-auto bg-gray-200 rounded-full h-2">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 h-2 rounded-full transition-all duration-1000" style={{ width: '85%' }}></div>
          </div>
          <div className="mt-4 text-sm text-gray-500">
            Analyzing career path from {userProfile.currentRole} to {userProfile.targetRole}...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
            <User className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <h1 className="text-xl sm:text-2xl font-bold break-words">Welcome back, {userProfile.name}!</h1>
            <p className="text-blue-100">
              Ready to advance from {userProfile.currentRole} to {userProfile.targetRole}?
            </p>
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          <div className="bg-white/10 rounded-lg p-4">
            <div className="text-2xl font-bold mb-1">{userProfile.skills.length}</div>
            <div className="text-blue-100 text-sm">Current Skills</div>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <div className="text-2xl font-bold mb-1">{userProfile.interests.length}</div>
            <div className="text-blue-100 text-sm">Interest Areas</div>
          </div>
          <div className="bg-white/10 rounded-lg p-4">
            <div className="text-2xl font-bold mb-1">{userProfile.experience}</div>
            <div className="text-blue-100 text-sm capitalize">Experience Level</div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-8">
        <div className="flex space-x-4 sm:space-x-8 px-4 sm:px-8 pt-6 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 pb-4 border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {tab.icon}
              <span className="font-medium">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        {activeTab === 'roadmap' && (
          <RoadmapVisualization
            userProfile={userProfile}
            modules={roadmap}
            onModuleStart={handleModuleStart}
            onModuleComplete={handleModuleComplete}
          />
        )}
        
        {activeTab === 'certifications' && (
          <CertificationRecommendations userProfile={userProfile} />
        )}
        
        {activeTab === 'progress' && (
          <ProgressAnalytics userProfile={userProfile} modules={roadmap} />
        )}
      </div>
    </div>
  );
};

export default Dashboard;