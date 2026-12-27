import React, { useState } from 'react';
import { UserProfile } from '../App';
import { Award, Star, Clock, ExternalLink, Filter } from 'lucide-react';

interface CertificationRecommendationsProps {
  userProfile: UserProfile;
}

interface Certification {
  id: string;
  title: string;
  provider: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: string;
  cost: string;
  rating: number;
  relevanceScore: number;
  skills: string[];
  prerequisites: string[];
  category: string;
  logo: string;
  url: string;
}

const CertificationRecommendations: React.FC<CertificationRecommendationsProps> = ({ userProfile }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [selectedRating, setSelectedRating] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'relevance' | 'rating' | 'difficulty'>('relevance');
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const [startedCertId, setStartedCertId] = useState<string | null>(null);

  // Generate dynamic certifications based on user profile
  const generateRelevantCertifications = (): Certification[] => {
    const baseCertifications: Certification[] = [];
    
    // Game Development & Unity certifications
    if (userProfile.interests.some(interest => 
      interest.toLowerCase().includes('game') || 
      userProfile.skills.some(skill => skill.toLowerCase().includes('unity')) ||
      userProfile.targetRole.toLowerCase().includes('game') ||
      userProfile.currentRole.toLowerCase().includes('game')
    )) {
      baseCertifications.push({
        id: 'unity-certified',
        title: 'Unity Certified Developer',
        provider: 'Unity Technologies',
        description: 'Demonstrate your skills in Unity game development and 3D programming.',
        difficulty: 'intermediate',
        estimatedTime: '3-4 months',
        cost: '$165',
        rating: 4.7,
        relevanceScore: 95,
        skills: ['Unity 3D', 'C#', 'Game Development', '3D Modeling'],
        prerequisites: ['Basic programming knowledge', 'Unity fundamentals'],
        category: 'Game Development',
        logo: '🎮',
        url: 'https://unity.com/products/unity-certifications'
      });
      
      baseCertifications.push({
        id: 'unreal-certified',
        title: 'Unreal Engine Developer',
        provider: 'Epic Games',
        description: 'Master Unreal Engine for creating high-quality games and interactive experiences.',
        difficulty: 'advanced',
        estimatedTime: '4-5 months',
        cost: 'Free',
        rating: 4.8,
        relevanceScore: 90,
        skills: ['Unreal Engine', 'Blueprint', 'C++', 'Game Design'],
        prerequisites: ['Programming experience', 'Game development basics'],
        category: 'Game Development',
        logo: '🎯',
        url: 'https://www.unrealengine.com/en-US/learning/certification'
      });
    }
    
    // Frontend Development certifications
    if (userProfile.interests.some(interest => 
      interest.toLowerCase().includes('frontend') || 
      interest.toLowerCase().includes('ui') ||
      userProfile.skills.some(skill => ['react', 'javascript', 'html', 'css'].includes(skill.toLowerCase())) ||
      userProfile.targetRole.toLowerCase().includes('frontend')
    )) {
      baseCertifications.push({
        id: 'react-certified',
        title: 'React Developer Certification',
        provider: 'Meta',
        description: 'Demonstrate proficiency in building user interfaces with React.',
        difficulty: 'intermediate',
        estimatedTime: '2-3 months',
        cost: '$99',
        rating: 4.6,
        relevanceScore: 92,
        skills: ['React', 'JavaScript', 'JSX', 'Component Architecture'],
        prerequisites: ['JavaScript fundamentals', 'HTML/CSS knowledge'],
        category: 'Frontend',
        logo: '⚛️',
        url: 'https://www.coursera.org/professional-certificates/meta-front-end-developer'
      });
    }
    
    // Backend Development certifications
    if (userProfile.interests.some(interest => 
      interest.toLowerCase().includes('backend') || 
      interest.toLowerCase().includes('server') ||
      userProfile.skills.some(skill => ['node.js', 'python', 'java', 'sql'].includes(skill.toLowerCase())) ||
      userProfile.targetRole.toLowerCase().includes('backend')
    )) {
      baseCertifications.push({
        id: 'nodejs-certified',
        title: 'Node.js Application Developer',
        provider: 'OpenJS Foundation',
        description: 'Validate your expertise in building scalable server-side applications with Node.js.',
        difficulty: 'intermediate',
        estimatedTime: '3 months',
        cost: '$300',
        rating: 4.5,
        relevanceScore: 88,
        skills: ['Node.js', 'Express', 'REST APIs', 'Async Programming'],
        prerequisites: ['JavaScript proficiency', 'Basic server concepts'],
        category: 'Backend',
        logo: '🟢',
        url: 'https://openjsf.org/certification/'
      });
    }
    
    // Cloud Development certifications
    if (userProfile.interests.some(interest => 
      interest.toLowerCase().includes('cloud') || 
      interest.toLowerCase().includes('devops') ||
      userProfile.skills.some(skill => ['aws', 'azure', 'docker', 'kubernetes'].includes(skill.toLowerCase())) ||
      userProfile.targetRole.toLowerCase().includes('cloud') ||
      userProfile.targetRole.toLowerCase().includes('devops')
    )) {
      baseCertifications.push({
        id: 'aws-developer',
        title: 'AWS Certified Developer - Associate',
        provider: 'Amazon Web Services',
        description: 'Validate your ability to develop and maintain applications on the AWS platform.',
        difficulty: 'intermediate',
        estimatedTime: '3-4 months',
        cost: '$150',
        rating: 4.8,
        relevanceScore: 95,
        skills: ['AWS', 'Cloud Computing', 'Serverless', 'DevOps'],
        prerequisites: ['Basic AWS knowledge', '1+ year development experience'],
        category: 'Cloud',
        logo: '☁️',
        url: 'https://aws.amazon.com/certification/certified-developer-associate/'
      });
    }
    
    // Data Science & AI certifications
    if (userProfile.interests.some(interest => 
      interest.toLowerCase().includes('data') || 
      interest.toLowerCase().includes('ai') ||
      interest.toLowerCase().includes('machine learning') ||
      userProfile.skills.some(skill => ['python', 'machine learning', 'data science'].includes(skill.toLowerCase())) ||
      userProfile.targetRole.toLowerCase().includes('data') ||
      userProfile.targetRole.toLowerCase().includes('ai')
    )) {
      baseCertifications.push({
        id: 'tensorflow-certified',
        title: 'TensorFlow Developer Certificate',
        provider: 'Google',
        description: 'Demonstrate your proficiency in using TensorFlow to solve deep learning and ML problems.',
        difficulty: 'advanced',
        estimatedTime: '4-6 months',
        cost: '$100',
        rating: 4.7,
        relevanceScore: 93,
        skills: ['TensorFlow', 'Python', 'Machine Learning', 'Neural Networks'],
        prerequisites: ['Python programming', 'Basic ML concepts'],
        category: 'AI/ML',
        logo: '🤖',
        url: 'https://www.tensorflow.org/certificate'
      });
    }
    
    // Mobile Development certifications
    if (userProfile.interests.some(interest => 
      interest.toLowerCase().includes('mobile') ||
      userProfile.skills.some(skill => ['react native', 'flutter', 'swift', 'kotlin'].includes(skill.toLowerCase())) ||
      userProfile.targetRole.toLowerCase().includes('mobile')
    )) {
      baseCertifications.push({
        id: 'flutter-certified',
        title: 'Flutter Certified Developer',
        provider: 'Google',
        description: 'Master cross-platform mobile app development with Flutter and Dart.',
        difficulty: 'intermediate',
        estimatedTime: '3-4 months',
        cost: '$149',
        rating: 4.6,
        relevanceScore: 90,
        skills: ['Flutter', 'Dart', 'Mobile Development', 'Cross-platform'],
        prerequisites: ['Programming fundamentals', 'Mobile app concepts'],
        category: 'Mobile',
        logo: '📱',
        url: 'https://developers.google.com/learn/certification/flutter-developer'
      });
    }
    
    // Cybersecurity certifications
    if (userProfile.interests.some(interest => 
      interest.toLowerCase().includes('security') || 
      interest.toLowerCase().includes('cyber') ||
      userProfile.targetRole.toLowerCase().includes('security')
    )) {
      baseCertifications.push({
        id: 'cissp-certified',
        title: 'Certified Information Systems Security Professional',
        provider: 'ISC2',
        description: 'Demonstrate advanced knowledge in cybersecurity and information security.',
        difficulty: 'advanced',
        estimatedTime: '6-8 months',
        cost: '$749',
        rating: 4.9,
        relevanceScore: 95,
        skills: ['Cybersecurity', 'Risk Management', 'Security Architecture', 'Incident Response'],
        prerequisites: ['5+ years security experience', 'Security fundamentals'],
        category: 'Cybersecurity',
        logo: '🔒',
        url: 'https://www.isc2.org/certifications/cissp'
      });
    }
    
    // Database certifications
    if (userProfile.skills.some(skill => ['sql', 'mongodb', 'database'].includes(skill.toLowerCase())) ||
        userProfile.interests.some(interest => interest.toLowerCase().includes('database'))) {
      baseCertifications.push({
        id: 'mongodb-certified',
        title: 'MongoDB Certified Developer',
        provider: 'MongoDB University',
        description: 'Prove your expertise in building applications with MongoDB.',
        difficulty: 'intermediate',
        estimatedTime: '2 months',
        cost: 'Free',
        rating: 4.5,
        relevanceScore: 88,
        skills: ['MongoDB', 'NoSQL', 'Database Design', 'Aggregation'],
        prerequisites: ['Basic database knowledge', 'Programming experience'],
        category: 'Database',
        logo: '🍃',
        url: 'https://learn.mongodb.com/certification'
      });
    }
    
    // If no specific matches, add some general programming certifications
    if (baseCertifications.length === 0) {
      baseCertifications.push({
        id: 'general-programming',
        title: 'Professional Software Developer',
        provider: 'IEEE',
        description: 'Comprehensive certification covering software development fundamentals and best practices.',
        difficulty: 'intermediate',
        estimatedTime: '3-4 months',
        cost: '$200',
        rating: 4.4,
        relevanceScore: 70,
        skills: ['Programming', 'Software Design', 'Testing', 'Documentation'],
        prerequisites: ['Basic programming knowledge'],
        category: 'General',
        logo: '💻',
        url: 'https://www.computer.org/education/certifications'
      });
    }
    
    return baseCertifications;
  };

  const certifications = generateRelevantCertifications();

  // AI-powered relevance scoring based on user profile
  const calculateRelevance = (cert: Certification): number => {
    let score = 30; // Lower base score
    
    // Strong boost for exact skill matches
    const exactSkillMatches = cert.skills.filter(skill => 
      userProfile.skills.some(userSkill => 
        userSkill.toLowerCase() === skill.toLowerCase()
      )
    );
    score += exactSkillMatches.length * 25;
    
    // Moderate boost for partial skill matches
    const partialSkillMatches = cert.skills.filter(skill => 
      userProfile.skills.some(userSkill => 
        userSkill.toLowerCase().includes(skill.toLowerCase()) || 
        skill.toLowerCase().includes(userSkill.toLowerCase())
      )
    );
    score += partialSkillMatches.length * 15;
    
    // Strong boost for interest alignment
    const interestAlignment = userProfile.interests.some(interest => {
      const interestLower = interest.toLowerCase();
      const categoryLower = cert.category.toLowerCase();
      
      if (interestLower.includes('game') && categoryLower.includes('game')) return true;
      if (interestLower.includes('frontend') && categoryLower.includes('frontend')) return true;
      if (interestLower.includes('backend') && categoryLower.includes('backend')) return true;
      if (interestLower.includes('mobile') && categoryLower.includes('mobile')) return true;
      if (interestLower.includes('cloud') && categoryLower.includes('cloud')) return true;
      if (interestLower.includes('data') && categoryLower.includes('ai')) return true;
      if (interestLower.includes('security') && categoryLower.includes('security')) return true;
      
      return false;
    });
    if (interestAlignment) score += 30;
    
    // Role-based scoring
    const targetRoleLower = userProfile.targetRole.toLowerCase();
    const categoryLower = cert.category.toLowerCase();
    
    if (targetRoleLower.includes('game') && categoryLower.includes('game')) score += 25;
    if (targetRoleLower.includes('frontend') && categoryLower.includes('frontend')) score += 25;
    if (targetRoleLower.includes('backend') && categoryLower.includes('backend')) score += 25;
    if (targetRoleLower.includes('mobile') && categoryLower.includes('mobile')) score += 25;
    if (targetRoleLower.includes('cloud') && categoryLower.includes('cloud')) score += 25;
    if (targetRoleLower.includes('data') && categoryLower.includes('ai')) score += 25;
    if (targetRoleLower.includes('security') && categoryLower.includes('security')) score += 25;
    
    // Experience level alignment
    if (userProfile.experience === 'beginner' && cert.difficulty === 'beginner') score += 15;
    if (userProfile.experience === 'intermediate' && cert.difficulty === 'intermediate') score += 15;
    if (userProfile.experience === 'advanced' && cert.difficulty === 'advanced') score += 15;
    if (userProfile.experience === 'expert' && cert.difficulty === 'advanced') score += 10;
    
    return Math.min(score, 100);
  };

  // Update relevance scores based on user profile
  const updatedCertifications = certifications.map(cert => ({
    ...cert,
    relevanceScore: calculateRelevance(cert)
  }));

  const categories = ['all', ...new Set(updatedCertifications.map(cert => cert.category))];

  // Make sure the currently selected category still exists for this profile
  const activeCategory = categories.includes(selectedCategory) ? selectedCategory : 'all';

  const filteredAndSortedCertifications = updatedCertifications
    .filter(cert => activeCategory === 'all' || cert.category === activeCategory)
    .filter(cert => selectedDifficulty === 'all' || cert.difficulty === selectedDifficulty)
    .filter(cert => selectedRating === 'all' || cert.rating >= Number(selectedRating))
    .sort((a, b) => {
      switch (sortBy) {
        case 'relevance':
          return b.relevanceScore - a.relevanceScore;
        case 'rating':
          return b.rating - a.rating;
        case 'difficulty': {
          const difficultyOrder = { beginner: 1, intermediate: 2, advanced: 3 };
          return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
        }
        default:
          return 0;
      }
    });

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

  const getRelevanceColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-yellow-600';
    return 'text-gray-600';
  };

  const recommendedPath = [...updatedCertifications]
    .sort((a, b) => b.relevanceScore - a.relevanceScore)
    .slice(0, 3);

  const pathDescription = (() => {
    if (recommendedPath.length === 0) return '';
    const names = recommendedPath.map(cert => cert.title);
    if (names.length === 1) return `Based on your profile, we recommend starting with ${names[0]}.`;
    const last = names[names.length - 1];
    const rest = names.slice(0, -1).join(', ');
    return `Based on your profile, we recommend starting with ${rest}, followed by ${last} to build a strong foundation for your goals.`;
  })();

  return (
    <div className="p-4 sm:p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Recommended Certifications
        </h2>
        <p className="text-gray-600">
          AI-curated certification paths based on your skills and career goals
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-8 p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-gray-500" />
          <span className="text-sm font-medium text-gray-700">Category:</span>
          <select
            value={activeCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-1 text-sm"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium text-gray-700">Difficulty:</span>
          <select
            value={selectedDifficulty}
            onChange={(e) => setSelectedDifficulty(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-1 text-sm"
          >
            <option value="all">All Levels</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium text-gray-700">Rating:</span>
          <select
            value={selectedRating}
            onChange={(e) => setSelectedRating(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-1 text-sm"
          >
            <option value="all">Any Rating</option>
            <option value="4.5">4.5+</option>
            <option value="4">4.0+</option>
          </select>
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-sm font-medium text-gray-700">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'relevance' | 'rating' | 'difficulty')}
            className="border border-gray-300 rounded-lg px-3 py-1 text-sm"
          >
            <option value="relevance">Relevance</option>
            <option value="rating">Rating</option>
            <option value="difficulty">Difficulty</option>
          </select>
        </div>
      </div>

      {/* Certifications Grid */}
      {filteredAndSortedCertifications.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg border border-gray-200">
          <Award className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No certifications match these filters
          </h3>
          <p className="text-gray-500 mb-4">
            Try widening the category, difficulty, or rating filters.
          </p>
          <button
            onClick={() => {
              setSelectedCategory('all');
              setSelectedDifficulty('all');
              setSelectedRating('all');
            }}
            className="bg-blue-600 text-white py-2 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
      <div className="grid md:grid-cols-2 gap-6">
        {filteredAndSortedCertifications.map((cert) => (
          <div key={cert.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="text-3xl">{cert.logo}</div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {cert.title}
                  </h3>
                  <p className="text-sm text-gray-600">{cert.provider}</p>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-lg font-bold ${getRelevanceColor(cert.relevanceScore)}`}>
                  {cert.relevanceScore}%
                </div>
                <div className="text-xs text-gray-500">Relevance</div>
              </div>
            </div>

            <p className="text-gray-600 text-sm mb-4">
              {cert.description}
            </p>

            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span>{cert.estimatedTime}</span>
                </div>
                <div className="font-semibold text-green-600">
                  {cert.cost}
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <div className="flex items-center">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="ml-1 text-sm font-medium">{cert.rating}</span>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(cert.difficulty)}`}>
                  {cert.difficulty}
                </span>
              </div>
            </div>

            {startedCertId === cert.id && (
              <p className="text-sm text-blue-700 bg-blue-50 border border-blue-200 rounded-lg px-3 py-2 mb-4">
                Learning path started. Open your roadmap modules to begin building the skills for this certification.
              </p>
            )}

            <div className="mb-4">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Skills Covered:</h4>
              <div className="flex flex-wrap gap-2">
                {cert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Prerequisites:</h4>
              <ul className="text-sm text-gray-600">
                {cert.prerequisites.map((prereq, index) => (
                  <li key={index} className="flex items-center">
                    <span className="w-1 h-1 bg-gray-400 rounded-full mr-2"></span>
                    {prereq}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => {
                  setStartedCertId(cert.id);
                  setSelectedCert(null);
                }}
                className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Start Learning Path
              </button>
              <button 
                onClick={() => setSelectedCert(cert)}
                className="flex items-center space-x-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:border-blue-300 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Details</span>
              </button>
            </div>
          </div>
        ))}
      </div>
      )}

      {/* Learning Path Recommendation */}
      <div className="mt-12 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-6 border border-blue-200">
        <div className="flex items-start space-x-4">
          <div className="p-3 bg-blue-600 rounded-lg">
            <Award className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Recommended Certification Path
            </h3>
            <p className="text-gray-600 mb-4">
              {pathDescription}
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSortBy('relevance');
                setSelectedCert(recommendedPath[0] ?? null);
              }}
              className="bg-blue-600 text-white py-2 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              View Complete Path
            </button>
          </div>
        </div>
      </div>

      {/* Certification Details Modal */}
      {selectedCert && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <span className="text-3xl">{selectedCert.logo}</span>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{selectedCert.title}</h2>
                    <p className="text-gray-600">{selectedCert.provider}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedCert(null)}
                  className="text-gray-400 hover:text-gray-600 text-2xl"
                >
                  ×
                </button>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
                  <p className="text-gray-600">{selectedCert.description}</p>
                </div>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Details</h3>
                    <ul className="space-y-2 text-sm">
                      <li><strong>Duration:</strong> {selectedCert.estimatedTime}</li>
                      <li><strong>Cost:</strong> {selectedCert.cost}</li>
                      <li><strong>Difficulty:</strong> <span className="capitalize">{selectedCert.difficulty}</span></li>
                      <li><strong>Rating:</strong> {selectedCert.rating}/5.0</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Prerequisites</h3>
                    <ul className="space-y-1 text-sm">
                      {selectedCert.prerequisites.map((prereq, index) => (
                        <li key={index} className="flex items-start">
                          <span className="w-1 h-1 bg-gray-400 rounded-full mr-2 mt-2"></span>
                          {prereq}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Skills You'll Learn</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedCert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="flex space-x-3 pt-4">
                  <button
                    onClick={() => {
                      setStartedCertId(selectedCert.id);
                      setSelectedCert(null);
                    }}
                    className="flex-1 bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                  >
                    Start Learning Path
                  </button>
                  <a
                    href={selectedCert.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:border-gray-400 transition-colors"
                  >
                    Visit Provider
                  </a>
                  <button 
                    onClick={() => setSelectedCert(null)}
                    className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:border-gray-400 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CertificationRecommendations;