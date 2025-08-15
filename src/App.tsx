import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SkillAssessment from './components/SkillAssessment';
import Dashboard from './components/Dashboard';

export interface UserProfile {
  name: string;
  currentRole: string;
  targetRole: string;
  experience: string;
  skills: string[];
  interests: string[];
}

function App() {
  const [currentStep, setCurrentStep] = useState<'hero' | 'assessment' | 'dashboard'>('hero');
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  const handleGetStarted = () => {
    setCurrentStep('assessment');
  };

  const handleAssessmentComplete = (profile: UserProfile) => {
    setUserProfile(profile);
    setCurrentStep('dashboard');
  };

  const handleBackToHome = () => {
    setCurrentStep('hero');
    setUserProfile(null);
  };

  const handleRestart = () => {
    setCurrentStep('assessment');
    setUserProfile(null);
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header onBackToHome={handleBackToHome} showBackButton={currentStep !== 'hero'} />
      
      {currentStep === 'hero' && (
        <>
          <Hero onGetStarted={handleGetStarted} />
        </>
      )}
      
      {currentStep === 'assessment' && (
        <SkillAssessment onComplete={handleAssessmentComplete} />
      )}
      
      {currentStep === 'dashboard' && userProfile && (
        <>
          <Dashboard userProfile={userProfile} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
            <div className="text-center">
              <button
                onClick={handleRestart}
                className="bg-gray-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-700 transition-colors"
              >
                Take Assessment Again
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default App;