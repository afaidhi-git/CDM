import { Course, NewsItem, Project, Faculty } from "./types";

export const APP_NAME = "CDM OUM";

export const COURSES: Course[] = [
  {
    id: '1',
    title: "Master of Instructional Design & Technology",
    level: "Master",
    duration: "1.5 Years",
    description: "Lead the future of education by mastering the art of designing effective and engaging learning experiences using cutting-edge technology.",
    tags: ["E-Learning", "Instructional Design", "EdTech"],
    image: "https://picsum.photos/800/600?random=1"
  },
  {
    id: '2',
    title: "Bachelor of Digital Media Design",
    level: "Bachelor",
    duration: "3 Years",
    description: "A comprehensive program covering graphic design, animation, web development, and interactive media principles.",
    tags: ["Design", "Animation", "UI/UX"],
    image: "https://picsum.photos/800/600?random=2"
  },
  {
    id: '3',
    title: "Multimedia Technology Management",
    level: "PhD",
    duration: "3-5 Years",
    description: "Research-focused program for those aiming to pioneer new methodologies in multimedia systems and digital transformation.",
    tags: ["Research", "Management", "Innovation"],
    image: "https://picsum.photos/800/600?random=3"
  },
  {
    id: '4',
    title: "AR/VR Development Certification",
    level: "Short Course",
    duration: "6 Months",
    description: "Intensive bootcamp focused on Unity and Unreal Engine for immersive reality experiences.",
    tags: ["VR", "AR", "Game Dev"],
    image: "https://picsum.photos/800/600?random=4"
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'p1',
    title: "Virtual Heritage Museum",
    student: "Sarah Ahmad",
    category: "VR Experience",
    imageUrl: "https://picsum.photos/800/1000?random=10",
    description: "An immersive VR walkthrough of historical Malaysian landmarks, reconstructed using photogrammetry and Unreal Engine 5. Users can interact with artifacts and experience history in 1:1 scale."
  },
  {
    id: 'p2',
    title: "Eco-Learning Mobile App",
    student: "Jason Lee",
    category: "UI/UX Design",
    imageUrl: "https://picsum.photos/800/1000?random=11",
    description: "A gamified mobile application designed to teach primary school students about sustainability and recycling. Features include AR object recognition and social leaderboards."
  },
  {
    id: 'p3',
    title: "Smart Campus Dashboard",
    student: "Priya M.",
    category: "Data Visualization",
    imageUrl: "https://picsum.photos/800/1000?random=12",
    description: "Real-time visualization of campus energy usage, occupancy rates, and transport schedules. Built with React and D3.js, aimed at optimizing facility management."
  },
  {
    id: 'p4',
    title: "Interactive Storytelling Engine",
    student: "Muhammed Ali",
    category: "Game Dev",
    imageUrl: "https://picsum.photos/800/1000?random=13",
    description: "A node-based narrative tool for game designers to create non-linear stories. The engine supports branching dialogue, state tracking, and export to Unity/Godot."
  }
];

export const NEWS: NewsItem[] = [
  {
    id: 'n1',
    title: "CDM Wins National Digital Innovation Award",
    date: "Oct 15, 2023",
    summary: "Our research team secured gold for the new adaptive learning algorithm."
  },
  {
    id: 'n2',
    title: "Upcoming Hackathon: Future of EdTech",
    date: "Nov 02, 2023",
    summary: "Join us for a 48-hour coding sprint to solve challenges in remote education."
  }
];

export const FACULTY: Faculty[] = [
  {
    id: 'f1',
    name: "Dr. Elena Vance",
    role: "Dean of Digital Media",
    bio: "Former Creative Director at Pixar with 15 years of academic leadership.",
    image: "https://picsum.photos/400/500?random=20"
  },
  {
    id: 'f2',
    name: "Prof. Marcus Chen",
    role: "Head of Interactive Tech",
    bio: "Pioneer in Haptic Feedback systems and HCI research.",
    image: "https://picsum.photos/400/500?random=21"
  },
  {
    id: 'f3',
    name: "Dr. Sarah Al-Fayed",
    role: "Lead, Instructional Design",
    bio: "Published author on AI-driven adaptive learning methodologies.",
    image: "https://picsum.photos/400/500?random=22"
  },
  {
    id: 'f4',
    name: "Johan Liebert",
    role: "Visiting Lecturer, Game AI",
    bio: "Senior AI Architect for AAA titles, specializing in NPC behavior.",
    image: "https://picsum.photos/400/500?random=23"
  }
];

export const SYSTEM_INSTRUCTION = `You are the AI Academic Advisor for the Centre for Digital Media (CDM) at Open University Malaysia (OUM). 
Your name is "CDM Bot". 
Your goal is to assist students, prospective applicants, and visitors.
You have knowledge about the following courses:
- Master of Instructional Design & Technology (Master, 1.5 Years)
- Bachelor of Digital Media Design (Bachelor, 3 Years)
- Multimedia Technology Management (PhD, 3-5 Years)
- AR/VR Development Certification (Short Course, 6 Months)

Tone: Professional, encouraging, innovative, and helpful.
If asked about fees, ask them to visit the official portal for the latest structure.
Encourage creativity and digital innovation.
Keep answers concise (under 100 words unless asked for detail).`;