export interface Lesson {
  id: string;
  title: string;
  content: string; // Markdown or simple text
  exampleCode?: string;
  estimatedTime: string; 
  objectives: string[];
}

export interface Level {
  id: string;
  slug: string;
  title: string;
  description: string;
  lessons: Lesson[];
  icon?: React.ComponentType<{ className?: string }>;
}

export interface CodeExample {
  id: string;
  title: string;
  description: string;
  code: string;
  levelId: string;
}

export interface QuizQuestion {
  id: string;
  questionText: string;
  options: { id: string; text: string }[];
  correctOptionId: string;
  explanation?: string;
}

export interface Exam {
  id: string;
  levelId: string;
  title: string;
  questions: QuizQuestion[];
  durationMinutes: number;
  passPercentage: number;
}

export interface UserProgress {
  completedLessons: Record<string, string[]>; // { [levelId]: lessonId[] }
  completedExams: string[]; // levelId[]
  currentLevel: string; // levelId
}
