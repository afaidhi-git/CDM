export interface Course {
  id: string;
  title: string;
  level: 'Bachelor' | 'Master' | 'PhD' | 'Short Course';
  duration: string;
  description: string;
  tags: string[];
  image: string;
}

export interface Project {
  id: string;
  title: string;
  student: string;
  category: string;
  imageUrl: string;
  description: string;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  summary: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface Faculty {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}