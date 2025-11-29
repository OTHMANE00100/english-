import { LevelConfig, UserProgress } from './types';

export const LEVELS: LevelConfig[] = [
  { id: 1, title: 'Beginner Basics', description: 'Basic words + simple sentences (I am, you are, daily objects)', focus: 'Foundational Vocabulary & To Be' },
  { id: 2, title: 'Daily Routines', description: 'Present simple, basic verbs, short dialogues', focus: 'Present Simple & Daily Habits' },
  { id: 3, title: 'Storyteller', description: 'Past tense, irregular verbs, small stories', focus: 'Past Simple & Narratives' },
  { id: 4, title: 'Future Planner', description: 'Future forms, modal verbs (can, must, should)', focus: 'Future Forms & Modals' },
  { id: 5, title: 'Descriptive Master', description: 'Adjectives, adverbs, connecting ideas', focus: 'Descriptions & Connectors' },
  { id: 6, title: 'Intermediate Steps', description: 'Intermediate grammar (conditionals, comparisons)', focus: 'Conditionals & Comparatives' },
  { id: 7, title: 'Comprehension', description: 'Reading + listening comprehension of real-life texts', focus: 'Contextual Understanding' },
  { id: 8, title: 'Advanced Grammar', description: 'Advanced grammar (passive voice, reported speech)', focus: 'Complex Structures' },
  { id: 9, title: 'Fluent Speaker', description: 'Conversation practice + vocabulary for work, travel, school', focus: 'Fluency & Topics' },
  { id: 10, title: 'English Master', description: 'Complex real-life English tasks (emails, essays, interviews, debates)', focus: 'Professional & Academic' },
];

export const INITIAL_PROGRESS: UserProgress = {
  totalExercises: 0,
  correctAnswers: 0,
  levelProgress: {},
  history: [],
};