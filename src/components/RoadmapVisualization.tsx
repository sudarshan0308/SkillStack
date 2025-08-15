import React, { useState } from 'react';
import { UserProfile } from '../App';
import { generatePersonalizedRoadmap } from './RoadmapGenerator';
import { CheckCircle, Circle, Clock, Star, BookOpen, ExternalLink } from 'lucide-react';

interface RoadmapVisualizationProps {
  userProfile: UserProfile;
}

interface LearningModule {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  status: 'completed' | 'in-progress' | 'upcoming';
  skills: string[];
  resources: Array<{
    title: string;
    type: 'course' | 'book' | 'project' | 'documentation';
    url: string;
  }>;
}

const RoadmapVisualization: React.FC<RoadmapVisualizationProps> = ({ userProfile }) => {
  const [selectedModule, setSelectedModule] = useState<LearningModule | null>(null);

  // Generate AI-powered learning modules based on user profile
  const generateRoadmapModules = (): LearningModule[] => {
    return generatePersonalizedRoadmap(userProfile);
  };

  const modules = generateRoadmapModules();

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-6 h-6 text-green-500" />;
      case 'in-progress':
        return <Clock className="w-6 h-6 text-blue-500" />;
      default:
        return <Circle className="w-6 h-6 text-gray-400" />;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-green-100 text-green-800';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'advanced':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getResourceIcon = (type: string) => {
    switch (type) {
      case 'course':
        return '🎓';
      case 'book':
        return '📚';
      case 'project':
        return '💻';
      case 'documentation':
        return '📖';
      default:
        return '📝';
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Your Personalized Learning Roadmap
        </h2>
        <p className="text-gray-600">
          AI-generated path from {userProfile.currentRole} to {userProfile.targetRole}
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Roadmap Timeline */}
        <div className="lg:col-span-2">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-12 bottom-0 w-0.5 bg-gray-200"></div>
            
            {modules.map((module, index) => (
              <div key={module.id} className="relative flex items-start space-x-4 pb-8">
                {/* Timeline node */}
                <div className="relative z-10 flex-shrink-0">
                  {getStatusIcon(module.status)}
                </div>
                
                {/* Module card */}
                <div
                  className={`flex-1 bg-gray-50 rounded-lg p-6 cursor-pointer transition-all hover:shadow-md ${
                    selectedModule?.id === module.id ? 'ring-2 ring-blue-500' : ''
                  }`}
                  onClick={() => setSelectedModule(module)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-1">
                        {module.title}
                      </h3>
                      <div className="flex items-center space-x-3 text-sm text-gray-500">
                        <span>{module.duration}</span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(module.difficulty)}`}>
                          {module.difficulty}
                        </span>
                      </div>
                    </div>
                    {module.status === 'in-progress' && (
                      <div className="flex items-center space-x-1 text-blue-600">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="text-xs font-medium">Current</span>
                      </div>
                    )}
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-3">
                    {module.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {module.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Module Details Sidebar */}
        <div className="bg-gray-50 rounded-lg p-6">
          {selectedModule ? (
            <div>
              <div className="flex items-center space-x-2 mb-4">
                {getStatusIcon(selectedModule.status)}
                <h3 className="text-xl font-semibold text-gray-900">
                  {selectedModule.title}
                </h3>
              </div>
              
              <p className="text-gray-600 mb-6">
                {selectedModule.description}
              </p>
              
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3 flex items-center">
                  <BookOpen className="w-4 h-4 mr-2" />
                  Learning Resources
                </h4>
                <div className="space-y-3">
                  {selectedModule.resources.map((resource, index) => (
                    <a
                      key={index}
                      href={resource.url}
                      className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200 hover:border-blue-300 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-lg">{getResourceIcon(resource.type)}</span>
                        <div>
                          <div className="font-medium text-gray-900">{resource.title}</div>
                          <div className="text-sm text-gray-500 capitalize">{resource.type}</div>
                        </div>
                      </div>
                      <ExternalLink className="w-4 h-4 text-gray-400" />
                    </a>
                  ))}
                </div>
              </div>
              
              {selectedModule.status === 'upcoming' && (
                <button 
                  onClick={() => alert('Module started! In a real app, this would begin the learning module.')}
                  className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                >
                  Start Module
                </button>
              )}
              
              {selectedModule.status === 'in-progress' && (
                <button 
                  onClick={() => alert('Continuing module! In a real app, this would resume your progress.')}
                  className="w-full bg-green-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-green-700 transition-colors"
                >
                  Continue Learning
                </button>
              )}
            </div>
          ) : (
            <div className="text-center py-12">
              <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Select a Module
              </h3>
              <p className="text-gray-500">
                Click on any module to view detailed learning resources and progress information.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RoadmapVisualization;