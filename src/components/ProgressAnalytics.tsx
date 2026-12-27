import React, { useMemo } from 'react';
import { UserProfile } from '../App';
import { generatePersonalizedRoadmap, type LearningModule } from './RoadmapGenerator';
import { TrendingUp, Target, Calendar, Trophy, BookOpen, Clock } from 'lucide-react';

interface ProgressAnalyticsProps {
  userProfile: UserProfile;
  modules?: LearningModule[];
}

const ProgressAnalytics: React.FC<ProgressAnalyticsProps> = ({ userProfile, modules }) => {
  const progressData = useMemo(() => {
    const roadmapModules = modules ?? generatePersonalizedRoadmap(userProfile);
    const totalModules = roadmapModules.length;
    const completedModulesCount = roadmapModules.filter(module => module.status === 'completed').length;
    const inProgressCount = roadmapModules.filter(module => module.status === 'in-progress').length;

    const baseProgress =
      totalModules > 0
        ? Math.round(((completedModulesCount + inProgressCount * 0.5) / totalModules) * 100)
        : 0;

    const current = Math.min(baseProgress, 100);

    const learnedSkills = roadmapModules
      .filter(module => module.status !== 'upcoming')
      .flatMap(module => module.skills);

    const completedModuleTitles = roadmapModules
      .filter(module => module.status === 'completed')
      .map(module => module.title);

    const skillGrowth = [...new Set([...learnedSkills, ...userProfile.skills])]
      .slice(0, 5)
      .map(skill => {
        const isLearned = learnedSkills.some(learned => learned.toLowerCase() === skill.toLowerCase());
        const isTarget = roadmapModules.some(module =>
          module.status !== 'completed' && module.skills.some(s => s.toLowerCase() === skill.toLowerCase())
        );
        const currentScore = isLearned ? Math.min(Math.max(baseProgress, 60), 95) : current;
        const targetScore = Math.min(
          Math.max(currentScore + (isTarget || isLearned ? 25 : 10), 0),
          100
        );
        return {
          skill,
          current: currentScore,
          target: targetScore,
          growth: Math.max(targetScore - currentScore, 5)
        };
      });

    const hoursThisWeek = Math.min(completedModulesCount * 6 + inProgressCount * 3, 20);
    const targetHours = 15;
    const weeklyProgress = [
      { week: 'Week 1', hours: Math.min(completedModulesCount * 4, 12), completed: Math.min(completedModulesCount, 1) },
      { week: 'Week 2', hours: Math.min(4 + completedModulesCount * 4, 14), completed: Math.min(completedModulesCount, 2) },
      { week: 'Week 3', hours: Math.min(8 + completedModulesCount * 4, 16), completed: Math.min(completedModulesCount, 3) },
      { week: 'Week 4', hours: Math.min(10 + completedModulesCount * 4, 18), completed: Math.min(completedModulesCount, 4) },
      { week: 'Week 5', hours: Math.min(12 + completedModulesCount * 4, 20), completed: Math.min(completedModulesCount, 5) },
      { week: 'This Week', hours: hoursThisWeek, completed: Math.min(completedModulesCount, 6) }
    ];

    const insights: string[] = [];
    if (totalModules === 0) {
      insights.push('Complete the skill assessment to generate a personalized roadmap and start tracking progress.');
    } else if (completedModulesCount === 0) {
      insights.push(
        `Start with the first module: ${roadmapModules[0].title}. It takes ${roadmapModules[0].duration}.`
      );
    } else if (completedModulesCount === totalModules) {
      insights.push(
        'You have completed every module in this roadmap. Re-take the assessment or add new goals to keep growing.'
      );
    } else {
      const nextModule = roadmapModules.find(module => module.status === 'upcoming');
      insights.push(
        `You are ${baseProgress}% through your ${totalModules}-module roadmap. ` +
          `${completedModulesCount} completed, ${totalModules - completedModulesCount} to go.`
      );
      if (nextModule) {
        insights.push(
          `Next up: ${nextModule.title} (${nextModule.difficulty}, ${nextModule.duration}).`
        );
      }
    }

    if (completedModuleTitles.length > 0) {
      insights.push(`Recently completed: ${completedModuleTitles.slice(0, 3).join(', ')}.`);
    }

    if (hoursThisWeek < targetHours) {
      insights.push(
        `You are ${targetHours - hoursThisWeek}h away from your weekly goal of ${targetHours}h.`
      );
    } else {
      insights.push('You have hit your weekly study goal. Nice work!');
    }

    return {
      overallProgress: baseProgress,
      completedModules: completedModulesCount,
      totalModules,
      studyStreak: Math.min(completedModulesCount * 2 + inProgressCount, 30),
      hoursThisWeek,
      targetHours,
      skillGrowth,
      weeklyProgress,
      insights,
      completedModuleTitles
    };
  }, [userProfile, modules]);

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
    <div className="p-4 sm:p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Progress Analytics
        </h2>
        <p className="text-gray-600">
          Track your learning journey and skill development over time
        </p>
      </div>

      {/* Key Metrics */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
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
      {/* Personalized Insights */}
      <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 border border-blue-200">
        <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
          <Target className="w-5 h-5 mr-2 text-blue-600" />
          Personalized Insights
        </h3>
        <ul className="space-y-2">
          {progressData.insights.map((insight, index) => (
            <li key={index} className="flex items-start space-x-2 text-gray-700">
              <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
              <span>{insight}</span>
            </li>
          ))}
        </ul>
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
              <div className="font-medium text-gray-900">Getting Started</div>
              <div className="text-sm text-gray-600">
                {progressData.completedModules > 0
                  ? `${progressData.studyStreak}-day study streak`
                  : 'Complete your first module to start your streak'}
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-yellow-200">
            <div className="text-2xl">🎯</div>
            <div>
              <div className="font-medium text-gray-900">Skill Booster</div>
              <div className="text-sm text-gray-600">
                {progressData.skillGrowth[0]
                  ? `${progressData.skillGrowth[0].growth}% ${progressData.skillGrowth[0].skill} improvement`
                  : 'Select skills to track your growth'}
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3 p-3 bg-white rounded-lg border border-yellow-200">
            <div className="text-2xl">📚</div>
            <div>
              <div className="font-medium text-gray-900">Module Master</div>
              <div className="text-sm text-gray-600">
                Completed {progressData.completedModules} of {progressData.totalModules} modules
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressAnalytics;