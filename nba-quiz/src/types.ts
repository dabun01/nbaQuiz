// src/types.ts
export type UserAnswer = {
  question: string;
  correctAnswer: string;
  selectedAnswer: string;
  isCorrect: boolean;
};

export type Question = {
  question: string;
  options: string[];
  answer: string;
};