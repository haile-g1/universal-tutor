export type Category = 'Short Notes' | 'Worked Exercises' | 'Previous Exams' | 'Videos';

export interface Material {
  id: string;
  title: string;
  category: Category;
  file_url: string;
  video_url?: string;
  course_code: string;
  description: string;
  thumbnail?: string;
}

export interface User {
  id: string;
  email: string;
  is_premium: boolean;
}