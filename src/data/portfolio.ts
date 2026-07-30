export const personalInfo = {
  fullName: 'Sri Yenmula Dora',
  displayName: 'Sri Yenmula Dora',
  title: 'AI Engineering Student',
  subtitle: 'B.Tech Artificial Intelligence',
  university: 'Teerthanker Mahaveer University',
  location: 'Visakhapatnam, India',
  email: 'rockingstardora2580@gmail.com',
  github: 'https://github.com/sydora',
  linkedin: 'https://www.linkedin.com/in/sri-yenumula-dora-292655306/',
  instagram: 'https://www.instagram.com/star._.boy.__?igsh=MTg3cTBjOGRpNTFtdA==',
  bio: 'I am a B.Tech Artificial Intelligence student at Teerthanker Mahaveer University passionate about Generative AI, Machine Learning, AI Agents, and Intelligent Automation. My goal is to build impactful AI-powered solutions that solve real-world challenges and contribute to the future of smart industries and digital transformation.',
  heroTypingTexts: [
    'Generative AI Engineer',
    2000,
    'Machine Learning Enthusiast',
    2000,
    'Digital Twin Developer',
    2000,
    'AI Engineering Student',
    2000,
  ] as (string | number)[],
};

export interface SkillCategory {
  category: string;
  icon: string;
  items: string[];
}

export const skills: SkillCategory[] = [
  {
    category: 'AI & Machine Learning',
    icon: 'Brain',
    items: ['Machine Learning', 'Generative AI', 'AI Agents', 'Prompt Engineering', 'NLP'],
  },
  {
    category: 'Programming',
    icon: 'Code',
    items: ['Python', 'Java', 'C++', 'SQL'],
  },
  {
    category: 'Data Science',
    icon: 'BarChart3',
    items: ['Pandas', 'NumPy', 'Scikit-Learn', 'Data Visualization'],
  },
  {
    category: 'Web Development',
    icon: 'Globe',
    items: ['Flask', 'HTML', 'CSS', 'JavaScript'],
  },
];

export interface Project {
  title: string;
  status: string;
  statusColor: string;
  description: string;
  tags: string[];
  icon: string;
}

export const projects: Project[] = [
  {
    title: 'SteelPulse AI',
    status: 'Completed',
    statusColor: '#10B981',
    description:
      'AI-powered industrial analytics, delay prediction, and operational intelligence platform for steel manufacturing environments. Leverages machine learning models to predict equipment delays, optimize production schedules, and deliver real-time predictive maintenance insights.',
    tags: ['Python', 'Machine Learning', 'Industrial AI', 'Predictive Analytics', 'Flask', 'Data Science'],
    icon: 'Factory',
  },
  {
    title: 'NeuroTwin AI',
    status: 'Research & Development',
    statusColor: '#A855F7',
    description:
      'Digital twin platform that analyzes behavioral patterns and predicts productivity, burnout risk, and goal completion using AI-driven insights.',
    tags: ['Python', 'Digital Twin', 'AI', 'Behavioral Analytics'],
    icon: 'BrainCircuit',
  },
];

export interface ExperienceEntry {
  role: string;
  company: string;
  period: string;
  description: string;
  skills: string[];
}

export const experience: ExperienceEntry[] = [
  {
    role: 'Full Stack & Data Analytics Intern',
    company: 'Rashtriya Ispat Nigam Limited (RINL) - Visakhapatnam Steel Plant',
    period: 'June 2026 – July 2026',
    description:
      'Completed 4-week industrial project work & internship at Visakhapatnam Steel Plant (A Govt. of India Enterprise) under the IT & ERP Department. Developed full-stack applications using J2EE and Web 2.0 Technologies, and worked on enterprise data analytics.',
    skills: ['J2EE', 'Web 2.0 Technologies', 'Full Stack Development', 'Data Analytics', 'Java', 'SQL', 'ERP Systems'],
  },
  {
    role: 'SteelPulse AI (Lead AI Engineer)',
    company: 'Project Experience',
    period: 'Completed',
    description:
      'Designed and built a full-fledged AI-powered industrial analytics and delay prediction platform for smart manufacturing environments. Applied machine learning models to analyze production workflows, forecast operational delays, and optimize industrial throughput.',
    skills: ['Python', 'Machine Learning', 'Industrial AI', 'Predictive Analytics', 'Flask'],
  },
  {
    role: 'NeuroTwin AI (AI Researcher)',
    company: 'Project Experience',
    period: 'Research & Development',
    description:
      'Researching and developing a digital twin platform that analyzes behavioral patterns and predicts productivity, burnout risk, and goal completion using AI-driven insights.',
    skills: ['Python', 'Digital Twin', 'AI', 'Behavioral Analytics'],
  },
];

export interface Certification {
  title: string;
  issuer: string;
  organization: string;
  department: string;
  period: string;
  regNo: string;
  conduct: string;
  skills: string[];
  verified: boolean;
}

export const certifications: Certification[] = [
  {
    title: 'Full Stack Development - J2EE & Web 2.0 Technologies',
    issuer: 'Learning & Development Centre',
    organization: 'Rashtriya Ispat Nigam Limited (RINL) - Visakhapatnam Steel Plant',
    department: 'IT & ERP Department',
    period: '22-06-2026 to 18-07-2026 (4 Weeks)',
    regNo: '100061365',
    conduct: 'Satisfactory',
    skills: ['J2EE', 'Web 2.0 Technologies', 'Full Stack Development', 'Data Analytics', 'Java', 'ERP Systems'],
    verified: true,
  },
];

export interface TimelineEntry {
  year: string;
  title: string;
  description: string;
  icon: string;
}

export const timeline: TimelineEntry[] = [
  {
    year: '2023',
    title: 'Started B.Tech AI',
    description: 'Began B.Tech in Artificial Intelligence at Teerthanker Mahaveer University',
    icon: 'GraduationCap',
  },
  {
    year: '2024',
    title: 'Built ML Projects',
    description: 'Developed Machine Learning projects including recommendation systems and prediction models',
    icon: 'Lightbulb',
  },
  {
    year: '2025',
    title: 'Data Science Internship',
    description: 'Completed internship at Main Flow Services & Technologies Pvt. Ltd.',
    icon: 'Briefcase',
  },
  {
    year: '2026',
    title: 'RINL Steel Plant Internship & SteelPulse AI',
    description: 'Completed RINL Industrial Internship (J2EE & Web 2.0) and launched SteelPulse AI platform',
    icon: 'Award',
  },
  {
    year: 'Future',
    title: 'Generative AI Engineer',
    description: 'Aspiring to become a Generative AI Engineer building intelligent systems at scale',
    icon: 'Sparkles',
  },
];

export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Journey', href: '#journey' },
  { label: 'Contact', href: '#contact' },
];
