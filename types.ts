
import { LucideIcon } from 'lucide-react';

export interface SubjectData {
  id: number;
  title: string;
  icon: LucideIcon;
  colorTheme: {
    primary: string;
    secondary: string;
    text: string;
    iconBg: string;
  };
}

export interface LevelData {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
  colorTheme: {
    primary: string; // Main bg
    secondary: string; // Darker shade for 3D effect
    text: string;
    shadow: string;
  };
}

export interface ResourceData {
  id: number;
  levelId: number;
  subjectId: number;
  title: string;
  type: string; // e.g. 'كتاب التلميذ'
  colorClass: string;
}

export interface ModuleData {
  id: number;
  resourceId: number; // Link to specific book
  title: string;
  icon: LucideIcon;
  colorClass: string;
}

export interface LessonData {
  id: number;
  moduleId: number; // Link to specific module (e.g. Quran)
  title: string;
  imageUrl: string;
  downloadUrl?: string; // Optional URL for the resource
  colorClass?: string; // Optional custom color for specific lessons
}

export interface TeacherItem {
  id: number;
  title: string;
  icon: LucideIcon;
  colorClass: string;
  sideColor: string; // For 3D effect
}
