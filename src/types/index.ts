export type NavItem = {
  label: string;
  href: string;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: string;
};

export type StatItem = {
  label: string;
  value: number;
  suffix?: string;
};

export type Skill = {
  name: string;
  icon: string;
  level: number;
};

export type SkillCategory = {
  title: string;
  icon: string;
  description: string;
  skills: Skill[];
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  description: string[];
  stack: string[];
  achievements: string[];
  features: string[];
  challenges: { challenge: string; solution: string }[];
  timeline: string;
  results: string[];
  lessons: string[];
  githubUrl?: string;
  liveUrl?: string;
  accent: "cyan" | "purple" | "emerald";
};

export type Experience = {
  company: string;
  role: string;
  duration: string;
  location: string;
  current?: boolean;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
};

export type EducationItem = {
  institution: string;
  degree: string;
  duration: string;
  location: string;
  coursework: string[];
  achievements: string[];
};

export type Certification = {
  title: string;
  issuer: string;
  issuerUrl: string;
  status: string;
  date: string;
  icon: string;
  inProgress?: boolean;
};

export type Achievement = {
  title: string;
  category: string;
  description: string;
  icon: string;
};

export type Testimonial = {
  name: string;
  position: string;
  company: string;
  photo: string;
  rating: number;
  feedback: string;
};
