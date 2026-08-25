export interface SkillItem {
  name: string;
  category: 'Food Safety & QA' | 'Food Science' | 'Data Analytics' | 'AI & Technology' | 'Documentation & Auditing';
  description: string;
  tags: string[];
}

export interface ExperienceItem {
  title: string;
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  imageUrl?: string;
  highlights: string[];
  responsibilities: {
    category: string;
    details: string[];
  }[];
  toolsAndTech: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  university: string;
  period: string;
  location: string;
  details: string[];
  projects: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  category: 'Food Safety & Quality' | 'FSSAI & Packaging' | 'AI & Productivity' | 'Data Analytics' | 'Professional & Industry';
  verificationStatus: string;
  badgeUrl?: string;
}

export interface QCTool {
  id: string;
  name: string;
  purpose: string;
  applicationInQA: string;
  demoType: 'checksheet' | 'pareto' | 'fishbone' | 'controlchart' | 'histogram' | 'scatter' | 'stratification';
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Food Technology' | 'Food Safety' | 'Data Analytics' | 'AI' | 'Web Development';
  description: string;
  technologies: string[];
  status: 'Completed' | 'In Development' | 'Research Prototype';
  imagePlaceholderText: string;
  imageUrl?: string;
}

export interface InspirationItem {
  id: 'krishna' | 'shiva' | 'hanuman';
  name: string;
  subtitle: string;
  title: string;
  message: string;
  principle: string;
  connectionToQA: string[];
  visualMotif: string;
  artUrl?: string;
  colors: {
    primary: string;
    secondary: string;
    glow: string;
  };
}

export interface CareerTarget {
  role: string;
  focus: string;
  skillsApplied: string[];
  workModes: ('On-site' | 'Hybrid' | 'Remote')[];
  whyItFits: string;
}

export interface PersonalProfile {
  name: string;
  headline: string;
  tagline: string;
  subTagline: string;
  location: string;
  email: string;
  linkedIn: string;
  resumePath: string;
  profileImageUrl?: string;
  positioningStatement: string;
  summary: string[];
}
