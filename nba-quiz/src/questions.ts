// Questions for the quiz

export type Question = {
  question: string;
  options: string[];
  answer: string;
};

const questions: Question[] = [
  {
    question: "Who won the 2025 NBA Championship?",
    options: [
        "Thunder", 
        "Celtics", 
        "Nuggets", 
        "Cavs"
    ],
    answer: "Thunder",
  },
  {
    question: "What team/teams did Michael Jordan play for?",
    options: [
      "Bulls",
      "Bulls and Bucks",
      "Bulls and Wizards",
      "Bulls and Atlanta"
    ],
    answer: "Bulls and Wizards",
  },
  {
    question: "How many NBA teams has Kevin Durant played for",
    options: [
      "3",
      "5",
      "6",
      "7"
    ],
    answer: "Bulls and Wizards",
  },
];

// Get a random number of questions
export function getRandomQuestions(allQuestions: Question[], count: number) {
  return [...allQuestions].sort(() => Math.random() - 0.5).slice(0, count);
}

export default questions



