import React from 'react';
import { Zap, Target, TrendingUp, Award } from 'lucide-react';

interface HeroProps {
  onGetStarted: () => void;
}

const AnimatedCounter: React.FC<{ end: number; suffix?: string; duration?: number }> = ({ 
  end, 
  suffix = '', 
  duration = 2000 
}) => {
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    let startTime: number;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      setCount(Math.floor(progress * end));
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration]);

  return <span>{count.toLocaleString()}{suffix}</span>;
};
const Hero: React.FC<HeroProps> = ({ onGetStarted }) => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: "AI-Powered Analysis",
      description: "Advanced algorithms analyze your skills and career goals"
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Personalized Roadmaps",
      description: "Custom learning paths tailored to your specific needs"
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Progress Tracking",
      description: "Monitor your advancement with detailed analytics"
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: "Certification Guide",
      description: "Recommendations from top industry providers"
    }
  ];

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Your AI-Powered
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Career Roadmap
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            SkillStack leverages advanced AI to create personalized learning paths and certification 
            recommendations for aspiring software professionals. Transform your career with data-driven insights.
          </p>
          
          <div className="space-y-4 sm:space-y-0 sm:space-x-4 sm:flex sm:justify-center">
            <button
              onClick={onGetStarted}
              className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              Start Your Journey
            </button>
            <button 
              onClick={() => scrollToSection('features')}
              className="w-full sm:w-auto border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg hover:border-blue-600 hover:text-blue-600 transition-colors"
            >
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Powerful Features</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Everything you need to accelerate your software development career
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 hover:border-blue-200 transform hover:-translate-y-1"
            >
              <div className="text-blue-600 mb-4">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">
                <AnimatedCounter end={50} suffix="K+" />
              </div>
              <div className="text-gray-600">Professionals Guided</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">
                <AnimatedCounter end={200} suffix="+" />
              </div>
              <div className="text-gray-600">Certification Paths</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-600 mb-2">
                <AnimatedCounter end={95} suffix="%" />
              </div>
              <div className="text-gray-600">Success Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div id="about" className="bg-gradient-to-r from-gray-50 to-blue-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">About SkillStack</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Empowering the next generation of software professionals with AI-driven career guidance
            </p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Our Mission</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                SkillStack was created to bridge the gap between aspiring software professionals and their dream careers. 
                We believe that with the right guidance and personalized learning paths, anyone can master the skills 
                needed to succeed in the tech industry.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Our AI-powered platform analyzes your current skills, career goals, and learning preferences to create 
                a roadmap that's uniquely yours. We partner with leading certification providers and educational platforms 
                to ensure you're learning the most relevant and up-to-date skills.
              </p>
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">2024</div>
                  <div className="text-sm text-gray-500">Founded</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">AI-First</div>
                  <div className="text-sm text-gray-500">Approach</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">Global</div>
                  <div className="text-sm text-gray-500">Reach</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <h4 className="text-xl font-semibold text-gray-900 mb-4">Why Choose SkillStack?</h4>
              <ul className="space-y-4">
                <li className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Personalized Learning</div>
                    <div className="text-gray-600 text-sm">Tailored roadmaps based on your unique profile</div>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Industry Partnerships</div>
                    <div className="text-gray-600 text-sm">Direct connections with top certification providers</div>
                  </div>
                </li>
                <li className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Continuous Updates</div>
                    <div className="text-gray-600 text-sm">Always current with industry trends and demands</div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <div id="contact" className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Get In Touch</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Have questions about your career path? Our team is here to help you succeed.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center p-6 rounded-lg bg-blue-50 border border-blue-100">
              <div className="w-12 h-12 bg-blue-600 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-xl">📧</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Email Support</h3>
              <p className="text-gray-600 text-sm mb-3">Get help with your learning journey</p>
              <a href="mailto:support@skillstack.ai" className="text-blue-600 hover:text-blue-700 font-medium">
                support@skillstack.ai
              </a>
            </div>
            
            <div className="text-center p-6 rounded-lg bg-purple-50 border border-purple-100">
              <div className="w-12 h-12 bg-purple-600 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-xl">💬</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Live Chat</h3>
              <p className="text-gray-600 text-sm mb-3">Instant answers to your questions</p>
              <button className="text-purple-600 hover:text-purple-700 font-medium" disabled title="Live chat is coming soon">
                Coming Soon
              </button>
            </div>
            
            <div className="text-center p-6 rounded-lg bg-green-50 border border-green-100">
              <div className="w-12 h-12 bg-green-600 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-xl">📚</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Knowledge Base</h3>
              <p className="text-gray-600 text-sm mb-3">Find answers in our documentation</p>
              <button className="text-green-600 hover:text-green-700 font-medium" disabled title="Knowledge base is coming soon">
                Coming Soon
              </button>
            </div>
          </div>
          
          <div className="max-w-2xl mx-auto bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white text-center">
            <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Career?</h3>
            <p className="mb-6 text-blue-100">
              Join thousands of professionals who have accelerated their careers with SkillStack
            </p>
            <button
              onClick={onGetStarted}
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Start Your Free Assessment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;