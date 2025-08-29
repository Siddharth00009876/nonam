export interface User {
  id: string;
  name: string;
  email: string;
  role: 'teacher' | 'student';
  studentCode?: string;
}

export interface AuthContextType {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  studentCode: string;
  batches: string[];
}

export interface Batch {
  id: string;
  name: string;
  description: string;
  teacherId: string;
  students: Student[];
  createdAt: Date;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  timeLimit: number; // in seconds
}

export interface Assignment {
  id: string;
  title: string;
  description: string;
  questions: Question[];
  batchId: string;
  teacherId: string;
  dueDate: Date;
  totalTime: number;
  isActive: boolean;
  createdAt: Date;
}

export interface Submission {
  id: string;
  assignmentId: string;
  studentId: string;
  answers: number[];
  submittedAt: Date;
  timeSpent: number;
  score?: number;
}

export interface OnlineClass {
  id: string;
  title: string;
  description: string;
  batchId: string;
  teacherId: string;
  scheduledAt: Date;
  duration: number; // in minutes
  status: 'scheduled' | 'live' | 'completed';
}