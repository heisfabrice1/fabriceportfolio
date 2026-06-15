export interface Profile {
  name: string;
  age: number;
  location: string;
  education: string;
  degree: string;
  availability: string;
  languages: string[];
  expectedSalary: string;
  title: string;
  subtitle: string;
  avatarUrl: string;
  phoneNumbers: string[];
  email: string;
  instagramUrl: string;
  facebookUrl: string;
  linkedinUrl: string;
  githubUrl: string;
  twitterUrl: string;
}

export interface BioTabContent {
  biography: string;
  education: Array<{
    degree: string;
    institution: string;
    period: string;
    description: string;
  }>;
  experience: Array<{
    role: string;
    company: string;
    period: string;
    description: string[];
  }>;
  goals: string[];
  dreamCareer: {
    role: string;
    idealCompany: string;
    impact: string;
    stack: string[];
  };
}

export interface SkillItem {
  name: string;
  level: number; // 0 to 100
  iconName: string;
  description: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  skills: SkillItem[];
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  technologies: string[];
  pricing: string;
  detailedPoints?: string[];
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  company: string;
  avatarUrl: string;
  text: string;
  rating: number;
}

export interface Project {
  _id?: string; // MongoDB optional ID block
  id: string;
  title: string;
  description: string;
  longDescription: string;
  status: 'Completed' | 'Pending';
  completionDate?: string;
  image: string;
  tags: string[];
  githubUrl?: string;
  demoUrl?: string;
  features: string[];
  architecture?: string[];
}

export interface RoleModel {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  tagline: string;
}

export interface Feedback {
  _id?: string;
  id: string;
  author: string;
  role: string;
  rating: number;
  comment: string;
  createdAt: string;
  approved?: boolean;
}

export interface Message {
  _id?: string;
  id: string;
  name: string;
  email: string;
  company?: string;
  inquiryType: string;
  message: string;
  createdAt: string;
  read?: boolean;
}
