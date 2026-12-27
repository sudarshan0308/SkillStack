import { UserProfile } from '../App';

export interface LearningResource {
  title: string;
  type: 'course' | 'book' | 'project' | 'documentation';
  url: string;
}

export type LearningModuleStatus = 'completed' | 'in-progress' | 'upcoming';

export interface LearningModule {
  id: string;
  title: string;
  description: string;
  duration: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  status: LearningModuleStatus;
  skills: string[];
  resources: LearningResource[];
}

const difficultyRank: Record<LearningModule['difficulty'], number> = {
  beginner: 1,
  intermediate: 2,
  advanced: 3
};

// Difficulty is adapted to the learner's experience level
const capDifficulty = (
  difficulty: LearningModule['difficulty'],
  experience: string
): LearningModule['difficulty'] => {
  if (experience === 'beginner') return 'beginner';
  if (experience === 'intermediate' && difficulty === 'advanced') return 'intermediate';
  return difficulty;
};

// AI-powered roadmap generation logic
export const generatePersonalizedRoadmap = (profile: UserProfile): LearningModule[] => {
  const { targetRole, experience, skills, interests } = profile;
  const targetRoleLower = targetRole.toLowerCase();
  const hasSkill = (skill: string) =>
    skills.some(userSkill => userSkill.toLowerCase() === skill.toLowerCase());
  const hasInterest = (keyword: string) =>
    interests.some(interest => interest.toLowerCase().includes(keyword));

  const roadmapModules: LearningModule[] = [];
  let primaryPathMatched = false;

  // Game Development Path
  if (
    hasInterest('game') ||
    targetRoleLower.includes('game') ||
    skills.some(skill => skill.toLowerCase().includes('unity'))
  ) {
    primaryPathMatched = true;

    if (!skills.some(skill => skill.toLowerCase().includes('unity'))) {
      roadmapModules.push({
        id: 'unity-fundamentals',
        title: 'Unity 3D Fundamentals',
        description: 'Master Unity game engine basics, scene management, GameObjects, and component system.',
        duration: '4 weeks',
        difficulty: 'beginner',
        status: 'upcoming',
        skills: ['Unity 3D', 'C#', 'Game Objects', 'Scene Management'],
        resources: [
          { title: 'Unity Learn Platform', type: 'course', url: 'https://learn.unity.com/' },
          { title: 'Unity in Action', type: 'book', url: 'https://www.manning.com/books/unity-in-action-third-edition' },
          { title: '2D Platformer Game', type: 'project', url: 'https://github.com/topics/unity-2d-game' }
        ]
      });
    }

    roadmapModules.push({
      id: 'game-design-principles',
      title: 'Game Design & Mechanics',
      description: 'Learn core game design principles, player psychology, and engaging gameplay mechanics.',
      duration: '5 weeks',
      difficulty: 'intermediate',
      status: 'upcoming',
      skills: ['Game Design', 'Player Experience', 'Level Design', 'Game Mechanics'],
      resources: [
        { title: 'Game Design Workshop', type: 'book', url: 'https://www.gamedesignworkshop.com/' },
        { title: 'Extra Credits Game Design', type: 'course', url: 'https://www.youtube.com/user/ExtraCreditz' },
        { title: 'Puzzle Game Project', type: 'project', url: 'https://github.com/topics/puzzle-game' }
      ]
    });

    roadmapModules.push({
      id: 'advanced-unity',
      title: 'Advanced Unity Development',
      description: 'Advanced Unity features including shaders, optimization, multiplayer, and publishing.',
      duration: '6 weeks',
      difficulty: 'advanced',
      status: 'upcoming',
      skills: ['Shaders', 'Performance Optimization', 'Multiplayer', 'Game Publishing'],
      resources: [
        { title: 'Unity Advanced Course', type: 'course', url: 'https://www.udemy.com/course/unitycourse2/' },
        { title: 'Real-Time Rendering', type: 'book', url: 'http://www.realtimerendering.com/' },
        { title: 'Multiplayer Game', type: 'project', url: 'https://github.com/topics/unity-multiplayer' }
      ]
    });
  }

  // Frontend Development Path (primary match if user wants frontend/full stack or already knows web skills)
  if (
    hasInterest('frontend') ||
    hasInterest('ui/ux') ||
    targetRoleLower.includes('frontend') ||
    skills.some(skill => ['react', 'javascript', 'html', 'css', 'typescript'].includes(skill.toLowerCase()))
  ) {
    primaryPathMatched = true;

    if (!hasSkill('JavaScript')) {
      roadmapModules.push({
        id: 'js-fundamentals',
        title: 'JavaScript Fundamentals',
        description: 'Master the core concepts of JavaScript including ES6+ features, async programming, and DOM manipulation.',
        duration: '4 weeks',
        difficulty: 'beginner',
        status: 'upcoming',
        skills: ['JavaScript', 'ES6+', 'DOM'],
        resources: [
          { title: 'JavaScript: The Complete Guide', type: 'course', url: 'https://www.udemy.com/course/javascript-the-complete-guide-2020-beginner-advanced/' },
          { title: 'Eloquent JavaScript', type: 'book', url: 'https://eloquentjavascript.net/' },
          { title: 'Todo App Project', type: 'project', url: 'https://github.com/topics/todo-app-javascript' }
        ]
      });
    }

    if (!hasSkill('TypeScript') && experience !== 'beginner') {
      roadmapModules.push({
        id: 'typescript-essentials',
        title: 'TypeScript Essentials',
        description: 'Add static typing to your JavaScript with interfaces, generics, and modern tooling.',
        duration: '3 weeks',
        difficulty: 'intermediate',
        status: 'upcoming',
        skills: ['TypeScript', 'Types', 'Generics'],
        resources: [
          { title: 'TypeScript Handbook', type: 'documentation', url: 'https://www.typescriptlang.org/docs/handbook/intro.html' },
          { title: 'Understanding TypeScript', type: 'course', url: 'https://www.udemy.com/course/understanding-typescript/' },
          { title: 'Typed Note App', type: 'project', url: 'https://github.com/topics/typescript-app' }
        ]
      });
    }

    if (!hasSkill('React')) {
      roadmapModules.push({
        id: 'react-development',
        title: 'React Development',
        description: 'Build modern user interfaces with React, hooks, state management, and component architecture.',
        duration: '6 weeks',
        difficulty: 'intermediate',
        status: 'upcoming',
        skills: ['React', 'JSX', 'Hooks', 'State Management'],
        resources: [
          { title: 'React - The Complete Guide', type: 'course', url: 'https://www.udemy.com/course/react-the-complete-guide-incl-redux/' },
          { title: 'React Documentation', type: 'documentation', url: 'https://react.dev/' },
          { title: 'E-commerce App', type: 'project', url: 'https://github.com/topics/react-ecommerce' }
        ]
      });
    }
  }

  // Full Stack supplementary path
  if (hasInterest('full stack') || targetRoleLower.includes('full stack') || targetRoleLower.includes('fullstack')) {
    primaryPathMatched = true;

    if (!hasSkill('Node.js')) {
      roadmapModules.push({
        id: 'nodejs-express',
        title: 'Node.js & Express',
        description: 'Create robust backend applications using Node.js, Express framework, and RESTful APIs.',
        duration: '5 weeks',
        difficulty: 'intermediate',
        status: 'upcoming',
        skills: ['Node.js', 'Express', 'REST APIs', 'Middleware'],
        resources: [
          { title: 'Node.js Complete Course', type: 'course', url: 'https://www.udemy.com/course/the-complete-nodejs-developer-course-2/' },
          { title: 'Express.js Documentation', type: 'documentation', url: 'https://expressjs.com/' },
          { title: 'Blog API Project', type: 'project', url: 'https://github.com/topics/nodejs-blog-api' }
        ]
      });
    }

    if (!hasSkill('SQL')) {
      roadmapModules.push({
        id: 'databases-sql',
        title: 'Databases & SQL',
        description: 'Design relational schemas and write efficient queries using SQL and PostgreSQL.',
        duration: '4 weeks',
        difficulty: 'intermediate',
        status: 'upcoming',
        skills: ['SQL', 'Database Design', 'PostgreSQL'],
        resources: [
          { title: 'SQLBolt Interactive Lessons', type: 'course', url: 'https://sqlbolt.com/' },
          { title: 'PostgreSQL Documentation', type: 'documentation', url: 'https://www.postgresql.org/docs/' },
          { title: 'Sample Database Project', type: 'project', url: 'https://github.com/topics/sql-project' }
        ]
      });
    }
  }

  // Backend Development Path
  if (
    hasInterest('backend') ||
    targetRoleLower.includes('backend') ||
    skills.some(skill => ['node.js', 'python', 'java'].includes(skill.toLowerCase()))
  ) {
    primaryPathMatched = true;

    if (!hasSkill('Node.js')) {
      roadmapModules.push({
        id: 'nodejs-express',
        title: 'Node.js & Express',
        description: 'Create robust backend applications using Node.js, Express framework, and RESTful APIs.',
        duration: '5 weeks',
        difficulty: 'intermediate',
        status: 'upcoming',
        skills: ['Node.js', 'Express', 'REST APIs', 'Middleware'],
        resources: [
          { title: 'Node.js Complete Course', type: 'course', url: 'https://www.udemy.com/course/the-complete-nodejs-developer-course-2/' },
          { title: 'Express.js Documentation', type: 'documentation', url: 'https://expressjs.com/' },
          { title: 'Blog API Project', type: 'project', url: 'https://github.com/topics/nodejs-blog-api' }
        ]
      });
    }

    if (!hasSkill('REST APIs')) {
      roadmapModules.push({
        id: 'rest-api-design',
        title: 'REST API Design & Authentication',
        description: 'Design secure, well-documented APIs with authentication, validation, and testing.',
        duration: '4 weeks',
        difficulty: 'intermediate',
        status: 'upcoming',
        skills: ['REST APIs', 'Authentication', 'API Testing'],
        resources: [
          { title: 'API Design Guide', type: 'documentation', url: 'https://restfulapi.net/' },
          { title: 'Postman Learning Center', type: 'course', url: 'https://learning.postman.com/' },
          { title: 'Auth API Project', type: 'project', url: 'https://github.com/topics/rest-api' }
        ]
      });
    }
  }

  // Mobile Development Path
  if (hasInterest('mobile') || targetRoleLower.includes('mobile')) {
    primaryPathMatched = true;

    roadmapModules.push({
      id: 'flutter-development',
      title: 'Flutter Mobile Development',
      description: 'Build cross-platform mobile apps with Flutter and Dart programming language.',
      duration: '6 weeks',
      difficulty: 'intermediate',
      status: 'upcoming',
      skills: ['Flutter', 'Dart', 'Mobile UI', 'Cross-platform'],
      resources: [
        { title: 'Flutter Complete Course', type: 'course', url: 'https://www.udemy.com/course/learn-flutter-dart-to-build-ios-android-apps/' },
        { title: 'Flutter Documentation', type: 'documentation', url: 'https://flutter.dev/docs' },
        { title: 'Weather App Project', type: 'project', url: 'https://github.com/topics/flutter-weather-app' }
      ]
    });
  }

  // Data Science/AI Path
  if (
    hasInterest('data') ||
    hasInterest('machine learning') ||
    hasInterest('ai') ||
    targetRoleLower.includes('data') ||
    targetRoleLower.includes('ai') ||
    targetRoleLower.includes('ml') ||
    skills.some(skill => ['machine learning', 'data science'].includes(skill.toLowerCase()))
  ) {
    primaryPathMatched = true;

    if (!hasSkill('Python')) {
      roadmapModules.push({
        id: 'python-data-science',
        title: 'Python for Data Science',
        description: 'Master Python programming with focus on data analysis, pandas, numpy, and visualization.',
        duration: '5 weeks',
        difficulty: 'beginner',
        status: 'upcoming',
        skills: ['Python', 'Pandas', 'NumPy', 'Data Visualization'],
        resources: [
          { title: 'Python Data Science Handbook', type: 'book', url: 'https://jakevdp.github.io/PythonDataScienceHandbook/' },
          { title: 'Kaggle Learn', type: 'course', url: 'https://www.kaggle.com/learn' },
          { title: 'Data Analysis Project', type: 'project', url: 'https://github.com/topics/data-analysis-python' }
        ]
      });
    }

    roadmapModules.push({
      id: 'machine-learning-foundations',
      title: 'Machine Learning Foundations',
      description: 'Understand core ML algorithms, model evaluation, and applied scikit-learn workflows.',
      duration: '6 weeks',
      difficulty: 'intermediate',
      status: 'upcoming',
      skills: ['Machine Learning', 'scikit-learn', 'Model Evaluation'],
      resources: [
        { title: 'Machine Learning Specialization', type: 'course', url: 'https://www.coursera.org/specializations/machine-learning-introduction' },
        { title: 'scikit-learn User Guide', type: 'documentation', url: 'https://scikit-learn.org/stable/user_guide.html' },
        { title: 'ML Prediction Project', type: 'project', url: 'https://github.com/topics/machine-learning' }
      ]
    });
  }

  // Cybersecurity Path
  if (hasInterest('cyber') || hasInterest('security') || targetRoleLower.includes('security')) {
    primaryPathMatched = true;

    roadmapModules.push({
      id: 'security-fundamentals',
      title: 'Cybersecurity Fundamentals',
      description: 'Learn core security concepts, threat modeling, and defensive best practices.',
      duration: '5 weeks',
      difficulty: 'beginner',
      status: 'upcoming',
      skills: ['Cybersecurity', 'Threat Modeling', 'Security Best Practices'],
      resources: [
        { title: 'Cybersecurity Specialization', type: 'course', url: 'https://www.coursera.org/specializations/cyber-security' },
        { title: 'OWASP Top 10', type: 'documentation', url: 'https://owasp.org/www-project-top-ten/' },
        { title: 'Capture The Flag Practice', type: 'project', url: 'https://github.com/topics/ctf-writeups' }
      ]
    });

    roadmapModules.push({
      id: 'network-security',
      title: 'Network & Application Security',
      description: 'Assess network and web application vulnerabilities and apply mitigation techniques.',
      duration: '6 weeks',
      difficulty: 'intermediate',
      status: 'upcoming',
      skills: ['Network Security', 'Web Security', 'Penetration Testing'],
      resources: [
        { title: 'PortSwigger Web Security Academy', type: 'course', url: 'https://portswigger.net/web-security' },
        { title: 'NIST Cybersecurity Framework', type: 'documentation', url: 'https://www.nist.gov/cyberframework' },
        { title: 'Security Audit Project', type: 'project', url: 'https://github.com/topics/security-audit' }
      ]
    });
  }

  // Product/Design supplementary path
  if (hasInterest('product management') || hasInterest('ui/ux')) {
    primaryPathMatched = true;

    roadmapModules.push({
      id: 'product-toolkit',
      title: 'Product & UX Foundations',
      description: 'Translate user needs into usable, measurable product experiences and roadmaps.',
      duration: '4 weeks',
      difficulty: 'beginner',
      status: 'upcoming',
      skills: ['Product Strategy', 'UX Research', 'Wireframing'],
      resources: [
        { title: 'Google UX Design', type: 'course', url: 'https://www.coursera.org/professional-certificates/google-ux-design' },
        { title: 'Nielsen Norman Group Articles', type: 'documentation', url: 'https://www.nngroup.com/articles/' },
        { title: 'Product Case Study Project', type: 'project', url: 'https://github.com/topics/product-design' }
      ]
    });
  }

  // Default path for general programming: guarantee at least one actionable module
  if (!primaryPathMatched || roadmapModules.length === 0) {
    const defaultModules: LearningModule[] = [];

    if (!hasSkill('JavaScript')) {
      defaultModules.push({
        id: 'js-fundamentals',
        title: 'JavaScript Fundamentals',
        description: 'Master the core concepts of JavaScript including ES6+ features, async programming, and DOM manipulation.',
        duration: '4 weeks',
        difficulty: 'beginner',
        status: 'upcoming',
        skills: ['JavaScript', 'ES6+', 'DOM'],
        resources: [
          { title: 'JavaScript: The Complete Guide', type: 'course', url: 'https://www.udemy.com/course/javascript-the-complete-guide-2020-beginner-advanced/' },
          { title: 'Eloquent JavaScript', type: 'book', url: 'https://eloquentjavascript.net/' },
          { title: 'Todo App Project', type: 'project', url: 'https://github.com/topics/todo-app-javascript' }
        ]
      });
    }

    if (defaultModules.length === 0 || !hasSkill('Git')) {
      defaultModules.push({
        id: 'git-workflow',
        title: 'Git & Collaborative Workflow',
        description: 'Track code changes confidently with Git branching, pull requests, and code review.',
        duration: '2 weeks',
        difficulty: 'beginner',
        status: 'upcoming',
        skills: ['Git', 'Version Control', 'Code Review'],
        resources: [
          { title: 'Pro Git Book', type: 'book', url: 'https://git-scm.com/book/en/v2' },
          { title: 'Git Documentation', type: 'documentation', url: 'https://git-scm.com/docs' },
          { title: 'Open Source Contribution', type: 'project', url: 'https://github.com/topics/good-first-issue' }
        ]
      });
    }

    if (defaultModules.length === 0 || !hasSkill('SQL')) {
      defaultModules.push({
        id: 'databases-sql',
        title: 'Databases & SQL',
        description: 'Design relational schemas and write efficient queries using SQL and PostgreSQL.',
        duration: '4 weeks',
        difficulty: 'intermediate',
        status: 'upcoming',
        skills: ['SQL', 'Database Design', 'PostgreSQL'],
        resources: [
          { title: 'SQLBolt Interactive Lessons', type: 'course', url: 'https://sqlbolt.com/' },
          { title: 'PostgreSQL Documentation', type: 'documentation', url: 'https://www.postgresql.org/docs/' },
          { title: 'Sample Database Project', type: 'project', url: 'https://github.com/topics/sql-project' }
        ]
      });
    }

    if (defaultModules.length === 0) {
      defaultModules.push({
        id: 'software-engineering-practice',
        title: 'Software Engineering Practice',
        description: 'Hone maintainable code, testing, and system design habits for the next role.',
        duration: '4 weeks',
        difficulty: 'intermediate',
        status: 'upcoming',
        skills: ['Testing', 'System Design', 'Code Quality'],
        resources: [
          { title: 'Software Engineering at Google', type: 'book', url: 'https://abseil.io/resources/swe-book' },
          { title: 'The Twelve-Factor App', type: 'documentation', url: 'https://12factor.net/' },
          { title: 'Refactoring Kata', type: 'project', url: 'https://github.com/topics/refactoring-kata' }
        ]
      });
    }

    roadmapModules.splice(0, roadmapModules.length, ...defaultModules);
  }

  // Cloud/DevOps for advanced users or explicit interest
  if (
    experience === 'advanced' ||
    experience === 'expert' ||
    hasInterest('devops') ||
    hasInterest('cloud')
  ) {
    const hasCloudModule = roadmapModules.some(module => module.id === 'cloud-devops');
    if (!hasCloudModule) {
      roadmapModules.push({
        id: 'cloud-devops',
        title: 'Cloud & DevOps Fundamentals',
        description: 'Deploy applications using cloud services, CI/CD pipelines, and containerization with Docker.',
        duration: '6 weeks',
        difficulty: 'advanced',
        status: 'upcoming',
        skills: ['AWS', 'Docker', 'CI/CD', 'DevOps'],
        resources: [
          { title: 'AWS Cloud Practitioner', type: 'course', url: 'https://aws.amazon.com/training/digital/aws-cloud-practitioner-essentials/' },
          { title: 'Docker Deep Dive', type: 'book', url: 'https://www.amazon.com/Docker-Deep-Dive-Nigel-Poulton/dp/1521822808' },
          { title: 'Microservices Project', type: 'project', url: 'https://github.com/topics/microservices-architecture' }
        ]
      });
    }
  }

  // Deduplicate by module id while preserving order
  const seenIds = new Set<string>();
  const uniqueModules = roadmapModules.filter(module => {
    if (seenIds.has(module.id)) return false;
    seenIds.add(module.id);
    return true;
  });

  // Adapt difficulty to experience and order modules from easiest to hardest
  const adaptedModules = uniqueModules
    .map(module => ({
      ...module,
      difficulty: capDifficulty(module.difficulty, experience)
    }))
    .sort((a, b) => difficultyRank[a.difficulty] - difficultyRank[b.difficulty]);

  // Set first module as in-progress if user has some skills
  if (adaptedModules.length > 0 && skills.length > 0) {
    adaptedModules[0].status = 'in-progress';
  }

  return adaptedModules;
};
