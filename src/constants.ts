import { Project, Skill, Experience, Achievement, PersonalInfo } from './types';

export const PERSONAL_INFO: PersonalInfo = {
  name: "Ankit Bishnoi",
  role: "BCA (CSE) Student | Freelance Developer | Prompt Engineer | Frontend & Backend Developer | Entrepreneur | Writer & Singer",
  tagline: "Developer | Entrepreneur | AI Enthusiast | Creative Artist",
  age: 18,
  dob: "13 Sep 2007",
  location: "Hisar, Haryana, India",
  founder: "CEO & Founder of 'Beniwal Cloths'",
  about: "A passionate and self-driven tech enthusiast skilled in Python, HTML, CSS, C, C++, and modern AI tools. Actively involved in daily development, freelancing, and building real-world applications. Also a creative individual with interests in writing and music (singing).",
  journey: "My journey started as a student with a curiosity for technology, which quickly evolved into a passion for development. Over the past year, I've dedicated myself to daily coding and self-learning, transitioning from a learner to a freelance developer and entrepreneur. Founding 'Beniwal Cloths' allowed me to merge my technical skills with business acumen, while my creative side as a writer and singer keeps me balanced and inspired.",
  careerGoal: "To become a successful full-stack developer, prompt engineer, and tech entrepreneur.",
  email: "ankitbishnoi0429@gmail.com",
  phone: "7056212929",
  profileImage: "/input_file_0.png",
  certificateImage: "/input_file_1.png",
  socials: {
    github: "https://github.com/",
    linkedin: "https://www.linkedin.com/in/ankit-bishnoi-9635a1384",
    twitter: "https://twitter.com/",
    instagram: "https://instagram.com/maalik_beniwal"
  }
};

export const SKILLS: Skill[] = [
  { name: "Python", category: "Programming" },
  { name: "HTML", category: "Programming" },
  { name: "CSS", category: "Programming" },
  { name: "C", category: "Programming" },
  { name: "C++", category: "Programming" },
  { name: "VS Code", category: "Tools" },
  { name: "GitHub", category: "Tools" },
  { name: "Canva", category: "Tools" },
  { name: "MS Office", category: "Tools" },
  { name: "ChatGPT", category: "AI Tools" },
  { name: "Gamma", category: "AI Tools" },
  { name: "Lovable", category: "AI Tools" },
  { name: "Google AI Studio", category: "AI Tools" }
];

export const PROJECTS: Project[] = [
  {
    title: "E-commerce Platform",
    description: "A full-featured e-commerce website with a robust backend and modern UI.",
    techStack: ["Python (Flask)", "HTML", "CSS", "JavaScript", "SQLite"],
    features: [
      "Authentication system",
      "Product management",
      "Cart system",
      "Secure password hashing",
      "Image handling",
      "Session management"
    ],
    image: "https://picsum.photos/seed/ecommerce/800/600"
  },
  {
    title: "AI Prompt Generator",
    description: "A tool designed to help users generate high-quality prompts for various AI models.",
    techStack: ["React", "Tailwind CSS", "Google AI Studio API"],
    features: [
      "Dynamic prompt templates",
      "One-click copy",
      "AI-powered suggestions",
      "History tracking"
    ],
    image: "https://picsum.photos/seed/prompt/800/600"
  },
  {
    title: "Beniwal Cloths Inventory",
    description: "A custom inventory management system for my startup.",
    techStack: ["Python", "Flask", "SQLite", "Chart.js"],
    features: [
      "Stock tracking",
      "Sales analytics",
      "Supplier management",
      "Automated reporting"
    ],
    image: "https://picsum.photos/seed/inventory/800/600"
  },
  {
    title: "Portfolio Website",
    description: "A premium personal portfolio with advanced animations and glassmorphism design.",
    techStack: ["React", "Tailwind CSS", "Motion", "Lucide Icons"],
    features: [
      "Dark/Light mode",
      "Smooth scroll",
      "Animated reveal effects",
      "Fully responsive"
    ],
    image: "https://picsum.photos/seed/portfolio/800/600"
  }
];

export const EXPERIENCES: Experience[] = [
  {
    role: "Full Stack Developer Intern",
    company: "Jeysta Corporate",
    duration: "3 Months",
    description: [
      "Developed and maintained web applications using modern tech stacks.",
      "Collaborated with cross-functional teams to deliver high-quality features.",
      "Optimized application performance and improved user experience."
    ]
  },
  {
    role: "Freelance Developer",
    company: "Self-Employed",
    duration: "1+ Year",
    description: [
      "Built custom web solutions for various clients.",
      "Focused on delivering responsive and user-friendly interfaces.",
      "Integrated AI tools to enhance development productivity."
    ]
  },
  {
    role: "CEO & Founder",
    company: "Beniwal Cloths",
    duration: "Ongoing",
    description: [
      "Managing business operations and strategy.",
      "Overseeing product development and marketing.",
      "Implementing tech solutions to streamline business processes."
    ]
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: "Machine Learning Bootcamp",
    description: "Successfully completed a 2-hour bootcamp in 'Building Machine Learning Models with ChatGPT' by NoviTech R&D Private Limited.",
    icon: "Award"
  },
  {
    title: "University Competition Winner",
    description: "Won multiple university-level coding and tech competitions.",
    icon: "Trophy"
  },
  {
    title: "Consistency Milestone",
    description: "Completed 1+ year of continuous daily development and self-learning.",
    icon: "Award"
  },
  {
    title: "Creative Artist",
    description: "Active writer and singer, blending creativity with technical skills.",
    icon: "Music"
  }
];
