import React from 'react';
import { UserProfile } from '../App';
import { TrendingUp, Target, Calendar, Trophy, BookOpen, Clock } from 'lucide-react';

interface ProgressAnalyticsProps {
  userProfile: UserProfile;
}

const ProgressAnalytics: React.FC<ProgressAnalyticsProps> = ({ userProfile }) => {
  // Generate realistic progress data based on user profile
  const generateProgressData = () => {
    const baseProgress = userProfile.experience === 'beginner' ? 15 : 
                        userProfile.experience === 'intermediate' ? 35 : 
                        userProfile.experience === 'advanced' ? 55 : 75;
    
    const skillProgress = userProfile.skills.map(skill => ({
      skill,
      current: Math.min(baseProgress + Math.random() * 30, 95),
      target: Math.min(baseProgress + 40 + Math.random() * 20, 100),
      growth: Math.floor(Math.random() * 40) + 10
    }));
    
    return {
      overallProgress: baseProgress,
      completedModules: Math.floor(baseProgress / 20),
      totalModules: 12,
      studyStreak: Math.floor(Math.random() * 14) + 1,
      hoursThisWeek: Math.floor(Math.random() * 20) + 5,
      targetHours: 15,
      skillGrowth: skillProgress.slice(0, 5),
      weeklyProgress: [
        { week: 'Week 1', hours: 8, completed: 1 },
        { week: 'Week 2', hours: 12, completed: 2 },
        { week: 'Week 3', hours: 15, completed: 1 },
        { week: 'Week 4', hours: 10, completed: 3 },
        { week: 'Week 5', hours: 18, completed: 2 },
        { week: 'This Week', hours: Math.floor(Math.random() * 20) + 5, completed: 1 }
      ]
    };
  };

  const progressData = generateProgressData();

  const getSkillColor = (growth: number) => {
    if (growth >= 30) return 'text-green-600';
    if (growth >= 15) return 'text-blue-600';
    return 'text-yellow-600';
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 80) return 'bg-green-500';
    if (progress >= 60) return 'bg-blue-500';
    if (progress >= 40) return 'bg-yellow-500';
    return 'bg-gray-400';
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Progress Analytics
        </h2>
        <p className="text-gray-600">
          Track your learning journey and skill development over time
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="w-8 h-8" />
            <span className="text-2xl font-bold">{progressData.overallProgress}%</span>
          </div>
          <div className="text-blue-100">Overall Progress</div>
        </div>

        <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <BookOpen className="w-8 h-8" />
            <span className="text-2xl font-bold">
              {progressData.completedModules}/{progressData.totalModules}
            </span>
          </div>
          <div className="text-green-100">Modules Completed</div>
        </div>

        <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Calendar className="w-8 h-8" />
            <span className="text-2xl font-bold">{progressData.studyStreak}</span>
          </div>
          <div className="text-purple-100">Day Study Streak</div>
        </div>

        <div className="bg-gradient-to-r from-orange-500 to-orange-600 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between mb-4">
            <Clock className="w-8 h-8" />
            <span className="text-2xl font-bold">
              {progressData.hoursThisWeek}h
            </span>
          </div>
          <div className="text-orange-100">Hours This Week</div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Skill Progress */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <Target className="w-5 h-5 mr-2 text-blue-600" />
            Skill Development
          </h3>
          
          <div className="space-y-6">
            {progressData.skillGrowth.map((skill, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">{skill.skill}</span>
                  <div className="flex items-center space-x-2">
                    <span className={`text-sm font-medium ${getSkillColor(skill.growth)}`}>
                      +{skill.growth}%
                    </span>
                    <span className="text-sm text-gray-500">
                      {Math.round(skill.current)}%
                    </span>
                  </div>
                </div>
                
                <div className="relative">
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className={`h-3 rounded-full ${getProgressColor(skill.current)} transition-all duration-300`}
                      style={{ width: `${skill.current}%` }}
                    ></div>
                  </div>
                  <div
                    className="absolute top-0 h-3 w-1 bg-gray-400 rounded-full opacity-50"
                    style={{ left: `${skill.target}%` }}
                    title={`Target: ${Math.round(skill.target)}%`}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weekly Activity */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
            <Calendar className="w-5 h-5 mr-2 text-purple-600" />
            Weekly Activity
          </h3>
          
          <div className="space-y-4">
            {progressData.weeklyProgress.map((week, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-gray-50">
                <div>
                  <div className="font-medium text-gray-900">{week.week}</div>
                  <div className="text-sm text-gray-500">
                    {week.completed} modules completed
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-gray-900">{week.hours}h</div>
                  <div className="text-xs text-gray-500">study time</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium text-blue-900">Weekly Goal Progress</div>
                <div className="text-sm text-blue-700">
                  {progressData.hoursThisWeek} of {progressData.targetHours} hours
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">
                  {Math.round((progressData.hoursThisWeek / progressData.targetHours) * 100)}%
                </div>
              </div>
            </div>
            <div className="mt-3">
              <div className="w-full bg-blue-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ 
                    width: `${Math.min((progressData.hoursThisWeek / progressData.targetHours) * 100, 100)}%` 
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="mt-8 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg p-6 border border-yellow-200">
        <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
          <Trophy className="w-5 h-5 mr-2 text-yellow-600" />
          Recent Achievements
        </h3>
        
        <div className="grid md:grid-cols-3 gap-4">
          <div className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-yellow-200">
            <div className="text-2xl">🏆</div>
            <div>
              <div className="font-medium text-gray-900">Week Warrior</div>
              <div className="text-sm text-gray-600">7-day study streak</div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-yellow-200">
            <div className="text-2xl">🎯</div>
            <div>
              <div className="font-medium text-gray-900">Skill Booster</div>
              <div className="text-sm text-gray-600">25% React improvement</div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-yellow-200">
            <div className="text-2xl">📚</div>
            <div>
              <div className="font-medium text-gray-900">Module Master</div>
              <div className="text-sm text-gray-600">Completed 4 modules</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressAnalytics;