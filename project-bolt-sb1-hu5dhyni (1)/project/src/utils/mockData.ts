import { User, Student, Batch, Assignment, Question } from '../types';

// Mock users for demo
export const mockUsers: User[] = [
  {
    id: 'teacher-1',
    name: 'Sarah Johnson',
    email: 'teacher@demo.com',
    role: 'teacher'
  },
  {
    id: 'student-1',
    name: 'John Doe',
    email: 'student@demo.com',
    role: 'student',
    studentCode: '12345'
  },
  {
    id: 'student-2',
    name: 'Jane Smith',
    email: 'jane@demo.com',
    role: 'student',
    studentCode: '67890'
  },
  {
    id: 'student-3',
    name: 'Mike Johnson',
    email: 'mike@demo.com',
    role: 'student',
    studentCode: '11111'
  }
];

// Mock students
export const mockStudents: Student[] = [
  {
    id: 'student-1',
    name: 'John Doe',
    email: 'student@demo.com',
    studentCode: '12345',
    batches: ['batch-1']
  },
  {
    id: 'student-2',
    name: 'Jane Smith',
    email: 'jane@demo.com',
    studentCode: '67890',
    batches: ['batch-1', 'batch-2']
  },
  {
    id: 'student-3',
    name: 'Mike Johnson',
    email: 'mike@demo.com',
    studentCode: '11111',
    batches: ['batch-2']
  },
  {
    id: 'student-4',
    name: 'Emily Davis',
    email: 'emily@demo.com',
    studentCode: '22222',
    batches: []
  }
];

// Mock batches
export const mockBatches: Batch[] = [
  {
    id: 'batch-1',
    name: 'Class 10 - Section A',
    description: 'Mathematics and Science focus group for advanced students',
    teacherId: 'teacher-1',
    students: mockStudents.filter(s => s.batches.includes('batch-1')),
    createdAt: new Date(2024, 10, 1)
  },
  {
    id: 'batch-2',
    name: 'Class 10 - Science',
    description: 'Specialized science batch for physics and chemistry',
    teacherId: 'teacher-1',
    students: mockStudents.filter(s => s.batches.includes('batch-2')),
    createdAt: new Date(2024, 10, 5)
  }
];

// Mock questions
const mockQuestions: Question[] = [
  {
    id: 'q1',
    text: 'What is the capital of France?',
    options: ['London', 'Berlin', 'Paris', 'Madrid'],
    correctAnswer: 2,
    timeLimit: 30
  },
  {
    id: 'q2',
    text: 'Which planet is known as the Red Planet?',
    options: ['Venus', 'Mars', 'Jupiter', 'Saturn'],
    correctAnswer: 1,
    timeLimit: 25
  },
  {
    id: 'q3',
    text: 'What is 15 × 7?',
    options: ['95', '105', '115', '125'],
    correctAnswer: 1,
    timeLimit: 20
  },
  {
    id: 'q4',
    text: 'Who wrote "Romeo and Juliet"?',
    options: ['Charles Dickens', 'William Shakespeare', 'Jane Austen', 'Mark Twain'],
    correctAnswer: 1,
    timeLimit: 35
  }
];

// Mock assignments
export const mockAssignments: Assignment[] = [
  {
    id: 'assignment-1',
    title: 'General Knowledge Quiz',
    description: 'A comprehensive quiz covering various subjects including geography, science, and literature.',
    questions: mockQuestions,
    batchId: 'batch-1',
    teacherId: 'teacher-1',
    dueDate: new Date(2024, 11, 30, 23, 59),
    totalTime: mockQuestions.reduce((acc, q) => acc + q.timeLimit, 0),
    isActive: true,
    createdAt: new Date(2024, 11, 20)
  },
  {
    id: 'assignment-2',
    title: 'Mathematics Practice Test',
    description: 'Basic arithmetic and algebra problems for skill assessment.',
    questions: [
      {
        id: 'math1',
        text: 'What is the square root of 144?',
        options: ['10', '12', '14', '16'],
        correctAnswer: 1,
        timeLimit: 30
      },
      {
        id: 'math2',
        text: 'Solve: 2x + 5 = 15',
        options: ['x = 5', 'x = 10', 'x = 7', 'x = 3'],
        correctAnswer: 0,
        timeLimit: 45
      }
    ],
    batchId: 'batch-2',
    teacherId: 'teacher-1',
    dueDate: new Date(2024, 11, 28, 18, 0),
    totalTime: 75,
    isActive: true,
    createdAt: new Date(2024, 11, 21)
  }
];

// Utility function to generate random 5-digit student codes
export const generateStudentCode = (): string => {
  return Math.floor(10000 + Math.random() * 90000).toString();
};