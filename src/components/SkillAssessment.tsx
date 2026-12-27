import React, { useRef, useState } from 'react';
import { ChevronRight, ChevronLeft, User, Target, Code, Lightbulb } from 'lucide-react';
import { UserProfile } from '../App';

interface SkillAssessmentProps {
  onComplete: (profile: UserProfile) => void;
}

const SkillAssessment: React.FC<SkillAssessmentProps> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submitTimer = useRef<number | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    currentRole: '',
    targetRole: '',
    experience: '',
    skills: [] as string[],
    interests: [] as string[]
  });

  const steps = [
    {
      id: 'basic',
      title: 'Basic Information',
      icon: <User className="w-6 h-6" />,
      description: 'Tell us about yourself'
    },
    {
      id: 'goals',
      title: 'Career Goals',
      icon: <Target className="w-6 h-6" />,
      description: 'Where do you want to go?'
    },
    {
      id: 'skills',
      title: 'Current Skills',
      icon: <Code className="w-6 h-6" />,
      description: 'What are you good at?'
    },
    {
      id: 'interests',
      title: 'Interests',
      icon: <Lightbulb className="w-6 h-6" />,
      description: 'What excites you?'
    }
  ];

  const skillOptions = [
    'JavaScript', 'Python', 'Java', 'React', 'Node.js', 'SQL', 'MongoDB',
    'AWS', 'Docker', 'Kubernetes', 'Git', 'TypeScript', 'GraphQL', 'REST APIs',
    'Machine Learning', 'Data Science', 'DevOps', 'Cybersecurity'
  ];

  const interestOptions = [
    'Frontend Development', 'Backend Development', 'Full Stack', 'Mobile Development',
    'DevOps/Infrastructure', 'Data Science', 'Machine Learning', 'AI Development',
    'Cybersecurity', 'Cloud Computing', 'UI/UX Design', 'Product Management'
  ];

  const experienceLevels = [
    { value: 'beginner', label: 'Beginner (0-1 years)' },
    { value: 'intermediate', label: 'Intermediate (2-4 years)' },
    { value: 'advanced', label: 'Advanced (5-8 years)' },
    { value: 'expert', label: 'Expert (9+ years)' }
  ];

  const handleSkillToggle = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.includes(skill)
        ? prev.skills.filter(s => s !== skill)
        : [...prev.skills, skill]
    }));
  };

  const handleInterestToggle = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  React.useEffect(() => {
    return () => {
      if (submitTimer.current !== null) window.clearTimeout(submitTimer.current);
    };
  }, []);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else if (!isSubmitting) {
      // Add a small delay to show completion before navigating
      setIsSubmitting(true);
      submitTimer.current = window.setTimeout(() => {
        submitTimer.current = null;
        onComplete({
          ...formData,
          name: formData.name.trim(),
          currentRole: formData.currentRole.trim(),
          targetRole: formData.targetRole.trim()
        });
      }, 500);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 0:
        return formData.name.trim().length >= 2;
      case 1:
        return formData.currentRole.trim() !== '' && formData.targetRole.trim() !== '' && formData.experience !== '';
      case 2:
        return formData.skills.length >= 1;
      case 3:
        return formData.interests.length >= 1;
      default:
        return false;
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                What's your name?
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your full name"
                required
                minLength={2}
              />
              {formData.name.length > 0 && formData.name.length < 2 && (
                <p className="text-red-500 text-sm mt-1">Name must be at least 2 characters long</p>
              )}
            </div>
          </div>
        );

      case 1:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Current Role
              </label>
              <input
                type="text"
                value={formData.currentRole}
                onChange={(e) => setFormData({ ...formData, currentRole: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., Junior Developer, Student, Career Changer"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Target Role
              </label>
              <input
                type="text"
                value={formData.targetRole}
                onChange={(e) => setFormData({ ...formData, targetRole: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., Senior Developer, Tech Lead, Data Scientist"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Experience Level
              </label>
              <div className="space-y-2">
                {experienceLevels.map((level) => (
                  <label key={level.value} className="flex items-center">
                    <input
                      type="radio"
                      name="experience"
                      value={level.value}
                      checked={formData.experience === level.value}
                      onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                      className="mr-3 text-blue-600"
                    />
                    {level.label}
                  </label>
                ))}
              </div>
              {formData.experience === '' && (
                <p className="text-gray-500 text-sm">Please select your experience level</p>
              )}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-4">
                Select your current skills (choose all that apply)
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {skillOptions.map((skill) => (
                  <button
                    key={skill}
                    onClick={() => handleSkillToggle(skill)}
                    className={`p-3 text-sm font-medium rounded-lg border transition-all ${
                      formData.skills.includes(skill)
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-blue-300'
                    }`}
                  >
                    {skill}
                  </button>
                ))}
              </div>
              {formData.skills.length === 0 && (
                <p className="text-gray-500 text-sm">Please select at least one skill</p>
              )}
              <p className="text-sm text-gray-600">Selected: {formData.skills.length} skills</p>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-4">
                What areas interest you most? (choose all that apply)
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {interestOptions.map((interest) => (
                  <button
                    key={interest}
                    onClick={() => handleInterestToggle(interest)}
                    className={`p-3 text-sm font-medium rounded-lg border transition-all text-left ${
                      formData.interests.includes(interest)
                        ? 'bg-purple-600 text-white border-purple-600'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-purple-300'
                    }`}
                  >
                    {interest}
                  </button>
                ))}
              </div>
              {formData.interests.length === 0 && (
                <p className="text-gray-500 text-sm">Please select at least one area of interest</p>
              )}
              <p className="text-sm text-gray-600">Selected: {formData.interests.length} interests</p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900">Skill Assessment</h2>
          <span className="text-sm text-gray-500">
            Step {currentStep + 1} of {steps.length}
          </span>
        </div>
        
        <div className="flex items-center space-x-4 mb-6">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  index <= currentStep
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-500'
                }`}
              >
                {step.icon}
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`w-12 h-1 mx-2 ${
                    index < currentStep ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="mb-6">
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            {steps[currentStep].title}
          </h3>
          <p className="text-gray-600">
            {steps[currentStep].description}
          </p>
        </div>

        {renderStepContent()}

        {/* Navigation */}
        <div className="flex justify-between pt-8">
          <button
            onClick={handlePrev}
            disabled={currentStep === 0}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
              currentStep === 0
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Previous</span>
          </button>

          <button
            onClick={handleNext}
            disabled={!isStepValid() || isSubmitting}
            className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
              isStepValid() && !isSubmitting
                ? 'bg-blue-600 text-white hover:bg-blue-700'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            <span>
              {isSubmitting
                ? 'Generating...'
                : currentStep === steps.length - 1
                  ? 'Generate Roadmap'
                  : 'Next'}
            </span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SkillAssessment;