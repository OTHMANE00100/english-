export enum ExerciseType {
  VOCABULARY = 'Vocabulary',
  GRAMMAR = 'Grammar',
  READING = 'Reading',
  LISTENING = 'Listening',
  SPEAKING = 'Speaking'
}

export interface LevelConfig {
  id: number;
  title: string;
  description: string;
  focus: string;
}

export interface Exercise {
  id: string; // Unique ID usually generated or passed
  level: number;
  type: ExerciseType;
  scenario: string; // The real-life context
  question: string;
  options: string[]; // Multiple choice options
  correctAnswer: string;
  explanation: string;
}

export interface UserProgress {
  totalExercises: number;
  correctAnswers: number;
  levelProgress: Record<number, { correct: number; total: number }>;
  history: {
    timestamp: number;
    level: number;
    correct: boolean;
  }[];
}