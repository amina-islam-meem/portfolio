export const PERSONAL_INFO = {
  name: process.env.NEXT_PUBLIC_NAME || 'Amina Islam Meem',
  email: process.env.NEXT_PUBLIC_EMAIL || 'amina.islam.meem@example.com',
  location: process.env.NEXT_PUBLIC_LOCATION || 'Cumilla, Bangladesh',
  title: 'Full Stack Developer & Competitive Programmer',
  bio: 'Passionate Full Stack Developer and Competitive Programmer. I love solving complex problems and building elegant solutions that make a difference.',
  resumeUrl: '/resume/Amina_Islam_Meem_Resume.pdf',
}

export const SOCIAL_LINKS = {
  github: `https://github.com/${process.env.NEXT_PUBLIC_GITHUB || 'amina-islam-meem'}`,
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN
    ? `https://linkedin.com/in/${process.env.NEXT_PUBLIC_LINKEDIN}`
    : '#',
  twitter: process.env.NEXT_PUBLIC_TWITTER
    ? `https://twitter.com/${process.env.NEXT_PUBLIC_TWITTER}`
    : '#',
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM
    ? `https://instagram.com/${process.env.NEXT_PUBLIC_INSTAGRAM}`
    : '#',
  email: `mailto:${process.env.NEXT_PUBLIC_EMAIL || 'amina.islam.meem@example.com'}`,
}

export const CP_HANDLES = {
  codeforces: process.env.NEXT_PUBLIC_CF_HANDLE || 'amina_islam_meem',
  codechef: process.env.NEXT_PUBLIC_CC_HANDLE || 'mimon',
  leetcode: process.env.NEXT_PUBLIC_LEETCODE_HANDLE || 'amina_islam_meem',
  atcoder: process.env.NEXT_PUBLIC_ATCODER_HANDLE || 'amina_islam_meem',
}

export const CP_LINKS = {
  codeforces: `https://codeforces.com/profile/${CP_HANDLES.codeforces}`,
  codechef: `https://www.codechef.com/users/${CP_HANDLES.codechef}`,
  leetcode: `https://leetcode.com/u/${CP_HANDLES.leetcode}`,
  atcoder: `https://atcoder.jp/users/${CP_HANDLES.atcoder}`,
}

export const NAV_LINKS = [
  { name: 'Home', href: '#home', icon: 'fas fa-home' },
  { name: 'About', href: '#about', icon: 'fas fa-user' },
  { name: 'Education', href: '#education', icon: 'fas fa-graduation-cap' },
  { name: 'CP Journey', href: '#cp-journey', icon: 'fas fa-trophy' },
  { name: 'Skills', href: '#skills', icon: 'fas fa-code' },
  { name: 'Projects', href: '#projects', icon: 'fas fa-folder-open' },
  { name: 'Contact', href: '#contact', icon: 'fas fa-envelope' },
]

export const EDUCATION = [
  {
    id: 1,
    period: '2023 - 2027',
    degree: 'Bachelor of Science in Computer Science',
    institution: 'Bangladesh Army International University of Science and Technology (BAIUST)',
    location: 'Cumilla, Bangladesh',
    grade: 'CGPA: 3.5+/4.0',
    color: 'from-purple-500 to-pink-500',
    dotColor: 'bg-purple-500',
    achievements: [
      'Data Structures & Algorithms',
      'Database Management Systems',
      'Web Development',
      'Software Engineering',
      'Computer Networks',
    ],
    logo: '/images/education/university.jpg',
  },
  {
    id: 2,
    period: '2020 - 2021',
    degree: 'Higher Secondary Certificate',
    institution: 'Your College Name',
    location: 'Cumilla, Bangladesh',
    grade: 'GPA: 5.00/5.00',
    color: 'from-pink-500 to-red-500',
    dotColor: 'bg-pink-500',
    achievements: [
      'Science Group',
      'Mathematics, Physics, Chemistry',
      'Programming Fundamentals',
    ],
    logo: '/images/education/college.jpg',
  },
  {
    id: 3,
    period: '2018 - 2019',
    degree: 'Secondary School Certificate',
    institution: 'Ibne Taimiya School & College',
    location: 'Cumilla, Bangladesh',
    grade: 'GPA: 5.00/5.00',
    color: 'from-green-500 to-emerald-500',
    dotColor: 'bg-green-500',
    achievements: [
      'Science Group',
      'Academic Excellence Award',
    ],
    logo: '/images/education/school.jpg',
  },
]

export const SKILLS = {
  frontend: {
    title: 'Frontend',
    icon: 'fas fa-palette',
    color: 'from-blue-500 to-cyan-500',
    skills: [
      { name: 'React.js', level: 95, icon: 'fab fa-react' },
      { name: 'Next.js', level: 90, icon: 'fas fa-arrow-right' },
      { name: 'Tailwind CSS', level: 90, icon: 'fas fa-wind' },
      { name: 'HTML/CSS', level: 95, icon: 'fab fa-html5' },
      { name: 'JavaScript', level: 85, icon: 'fab fa-js' },
      { name: 'TypeScript', level: 80, icon: 'fab fa-js-square' },
    ],
  },
  backend: {
    title: 'Backend',
    icon: 'fas fa-server',
    color: 'from-green-500 to-emerald-500',
    skills: [
      { name: 'Node.js', level: 85, icon: 'fab fa-node' },
      { name: 'Express.js', level: 80, icon: 'fas fa-project-diagram' },
      { name: 'MongoDB', level: 75, icon: 'fas fa-database' },
      { name: 'REST API', level: 85, icon: 'fas fa-exchange-alt' },
      { name: 'GraphQL', level: 70, icon: 'fas fa-project-diagram' },
    ],
  },
  languages: {
    title: 'Languages',
    icon: 'fas fa-code',
    color: 'from-purple-500 to-pink-500',
    skills: [
      { name: 'C++', level: 90, icon: 'fas fa-code' },
      { name: 'Python', level: 85, icon: 'fab fa-python' },
      { name: 'JavaScript', level: 85, icon: 'fab fa-js' },
      { name: 'Java', level: 75, icon: 'fab fa-java' },
      { name: 'C', level: 80, icon: 'fas fa-code' },
      { name: 'SQL', level: 75, icon: 'fas fa-database' },
    ],
  },
  tools: {
    title: 'Tools & Others',
    icon: 'fas fa-tools',
    color: 'from-orange-500 to-red-500',
    skills: [
      { name: 'Git', level: 90, icon: 'fab fa-git-alt' },
      { name: 'VS Code', level: 95, icon: 'fas fa-code' },
      { name: 'vercel', level: 85, icon: 'fas fa-cloud' },
      { name: 'render', level: 80, icon: 'fas fa-cogs' },
      { name: 'Linux', level: 75, icon: 'fab fa-linux' },
      { name: 'Figma', level: 70, icon: 'fab fa-figma' },
    ],
  },
}

export const PROJECTS = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'Full-stack e-commerce solution with payment integration and admin dashboard',
    longDescription:
      'A complete e-commerce platform built with React, Node.js, and MongoDB. Features include user authentication, product management, shopping cart, order processing, and Stripe payment integration.',
    image: '/images/projects/project-1.jpg',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Express'],
    category: 'web',
    featured: true,
    stars: 245,
    forks: 45,
    demoUrl: 'https://example.com',
    githubUrl: 'https://github.com/amina-islam-meem/ecommerce',
    technologies: [
      'React',
      'Node.js',
      'Express',
      'MongoDB',
      'Stripe',
      'JWT',
      'Tailwind CSS',
    ],
  },
  {
    id: 2,
    title: 'Task Management System',
    description: 'Collaborative project management tool with real-time updates',
    longDescription:
      'A modern task management application with real-time collaboration features, drag-and-drop interface, and team management capabilities.',
    image: '/images/projects/project-2.jpg',
    tags: ['Vue.js', 'Firebase', 'Tailwind', 'Vuex'],
    category: 'web',
    featured: true,
    stars: 189,
    forks: 32,
    demoUrl: 'https://example.com',
    githubUrl: 'https://github.com/amina-islam-meem/task-manager',
  },
  {
    id: 3,
    title: 'Weather Forecast App',
    description: 'Beautiful mobile weather app with location services',
    longDescription:
      'A cross-platform mobile weather application with 7-day forecast, location-based services, and beautiful UI animations.',
    image: '/images/projects/project-3.jpg',
    tags: ['React Native', 'Redux', 'Weather API'],
    category: 'mobile',
    featured: false,
    stars: 156,
    forks: 28,
    demoUrl: 'https://example.com',
    githubUrl: 'https://github.com/amina-islam-meem/weather-app',
  },
  {
    id: 4,
    title: 'Algorithm Library',
    description: 'Collection of optimized algorithms and data structures',
    longDescription:
      'A comprehensive library of algorithms and data structures implemented in C++ for competitive programming with detailed explanations and complexity analysis.',
    image: 'gradient',
    tags: ['C++', 'Algorithms', 'DSA', 'Templates'],
    category: 'cp',
    featured: true,
    stars: 312,
    forks: 67,
    demoUrl: null,
    githubUrl: 'https://github.com/amina-islam-meem/cp-algorithms',
  },
  {
    id: 5,
    title: 'Blog Platform',
    description: 'Modern blogging platform with markdown support',
    longDescription:
      'A feature-rich blogging platform built with Next.js and GraphQL, supporting markdown, syntax highlighting, and SEO optimization.',
    image: '/images/projects/project-5.jpg',
    tags: ['Next.js', 'GraphQL', 'PostgreSQL', 'Prisma'],
    category: 'web',
    featured: false,
    stars: 203,
    forks: 41,
    demoUrl: 'https://example.com',
    githubUrl: 'https://github.com/amina-islam-meem/blog-platform',
  },
  {
    id: 6,
    title: 'Fitness Tracker',
    description: 'Track workouts and monitor fitness progress',
    longDescription:
      'A mobile fitness tracking application with workout logging, progress charts, and achievement badges.',
    image: '/images/projects/project-6.jpg',
    tags: ['Flutter', 'Dart', 'SQLite', 'Provider'],
    category: 'mobile',
    featured: false,
    stars: 178,
    forks: 35,
    demoUrl: 'https://example.com',
    githubUrl: 'https://github.com/amina-islam-meem/fitness-tracker',
  },
]

export const TYPING_ROLES = [
  'Full Stack Developer',
  'Competitive Programmer',
  'Problem Solver',
  'Open Source Contributor',
  'Tech Enthusiast',
  'Algorithm Expert',
]

export const STATS = {
  problemsSolved: 500,
  projectsCompleted: 50,
  githubCommits: 1000,
  contestsParticipated: 100,
}

export const TECHNOLOGIES = [
  'Next.js',
  'React',
  'Tailwind CSS',
  'Node.js',
  'MongoDB',
  'C++',
  'JavaScript',
  'Python',
  'Framer Motion',
  'Chart.js',
  'Express.js',
]