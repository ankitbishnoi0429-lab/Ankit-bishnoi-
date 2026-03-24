export interface Project {
  title: string;
  description: string;
  techStack: string[];
  features: string[];
  image: string;
  link?: string;
  github?: string;
}

export interface Skill {
  name: string;
  category: 'Programming' | 'Tools' | 'AI Tools';
  icon?: string;
}

export interface Experience {
  role: string;
  company: string;
  duration: string;
  description: string[];
}

export interface Achievement {
  title: string;
  description: string;
  icon?: string;
}

export interface PersonalInfo {
  name: string;
  role: string;
  tagline: string;
  age: number;
  dob: string;
  location: string;
  founder: string;
  about: string;
  journey: string;
  careerGoal: string;
  email: string;
  phone: string;
  profileImage: string;
  certificateImage: string;
  socials: {
    github: string;
    linkedin: string;
    twitter: string;
    instagram: string;
  };
}
