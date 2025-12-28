// TypeScript interfaces for ATHENA platform data models

export interface Module {
  id: number;
  title: string;
  lessons: Lesson[];
  duration: string; // e.g., "45 min"
}

export interface Lesson {
  id: number;
  title: string;
  duration: string; // e.g., "15 min"
  type: 'video' | 'reading' | 'practice';
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  price: number; // in MXN
  currency: string;
  level: 'Principiante' | 'Intermedio' | 'Avanzado' | 'Todos los niveles';
  duration: string; // Total hours, e.g., "3 horas"
  totalLessons: number;
  modules: Module[];
  thumbnail: string; // Image path
  videoPreview?: string; // Video URL for hero section
  featured: boolean;
  category: string; // e.g., "Maquillaje Natural", "Contouring", etc.
  
  // What students will learn
  learningPoints: string[];
  
  // Requirements or prerequisites
  requirements: string[];
  
  // Target audience
  targetAudience: string[];
  
  // Guarantee info
  guarantee: string;
  
  // Related testimonials
  testimonialIds: number[];
}

export interface Testimonial {
  id: number;
  name: string;
  photo: string; // Image path
  quote: string;
  courseTaken: string; // Course title
  courseSlug: string;
  rating: number; // 1-5
  date?: string;
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
  category?: 'general' | 'course-specific' | 'payment' | 'access';
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  thumbnail: string;
  author: string;
  publishDate: string;
  category: string;
  readTime: string; // e.g., "5 min"
  featured: boolean;
}

export interface Instructor {
  name: string;
  title: string;
  bio: string;
  story: string;
  whyTeach: string;
  photo: string;
  credentials: string[];
  socialMedia: {
    instagram?: string;
    youtube?: string;
    tiktok?: string;
    facebook?: string;
  };
  galleryImages: string[]; // Before/after transformation images
}

export interface NewsletterSubscriber {
  email: string;
  subscribedAt: string;
}

export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
  sentAt: string;
}
