// Questions for the quiz
import type { Question } from "./types";

// Get a random number of questions
export function getRandomQuestions(allQuestions: Question[], count: number) {
  return [...allQuestions].sort(() => Math.random() - 0.5).slice(0, count);
}

const questions: Question[] = [
  {
    question: "Who won the 2025 NBA Championship?",
    options: ["Thunder", "Celtics", "Nuggets", "Cavs"],
    answer: "Thunder",
  },
  {
    question: "What team/teams did Michael Jordan play for?",
    options: ["Bulls", "Bulls and Bucks", "Bulls and Wizards", "Bulls and Atlanta"],
    answer: "Bulls and Wizards",
  },
  {
    question: "How many NBA teams has Kevin Durant played for?",
    options: ["3", "5", "6", "7"],
    answer: "6",
  },
  {
    question: "Which team drafted Kobe Bryant?",
    options: ["Lakers", "Hornets", "Celtics", "76ers"],
    answer: "Hornets",
  },
  {
    question: "Who holds the record for most career points in NBA history?",
    options: ["Kareem Abdul-Jabbar", "LeBron James", "Michael Jordan", "Karl Malone"],
    answer: "LeBron James",
  },
  {
    question: "Which team has the most NBA championships?",
    options: ["Lakers", "Celtics", "Bulls", "Spurs"],
    answer: "Celtics",
  },
  {
    question: "Who was the 2024 NBA MVP?",
    options: ["Nikola Jokic", "Joel Embiid", "Giannis Antetokounmpo", "Luka Doncic"],
    answer: "Nikola Jokic",
  },
  {
    question: "Which player is known as 'The Greek Freak'?",
    options: ["Giannis Antetokounmpo", "Kostas Antetokounmpo", "Thanasis Antetokounmpo", "Pascal Siakam"],
    answer: "Giannis Antetokounmpo",
  },
  {
    question: "What is the minimum number of wins for playoff qualification in a standard NBA season?",
    options: ["38", "42", "45", "Depends on the conference and year"],
    answer: "Depends on the conference and year",
  },
  {
    question: "Which city is home to the NBA team nicknamed the 'Heat'?",
    options: ["Orlando", "Miami", "Phoenix", "Dallas"],
    answer: "Miami",
  },
];

export default questions



