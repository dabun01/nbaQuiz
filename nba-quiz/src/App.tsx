import { useState } from "react";
import "./App.css";
import QuestionsComponet from "./QuestionsComponet";
import questions, { getRandomQuestions } from "./questions";
import SummaryComponent from "./SummaryComponet";
import type { Question } from "./types";
import type { UserAnswer } from "./types";
import basketball from "./assets/basketball.png";

function App() {
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const [score, setScore] = useState(0);
  const [quizQuestions, setQuizQuestions] = useState<Question[]>([]);

  const [quizFinished, setQuizFinished] = useState(false);

  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);

  // Stores the high score
  const [highScore, setHighScore] = useState(() => {
  const saved = localStorage.getItem("highScore");
  return saved ? parseInt(saved, 10) : 0;
  });


  const startQuiz = () => {
    const randomQuestions = getRandomQuestions(questions, 10); // or 10
    setQuizQuestions(randomQuestions);
    setQuizStarted(true);
  };

  const handleSelect = (option: string) => {
    const currentQuestion = quizQuestions[currentQuestionIndex];
    const isCorrect = option === currentQuestion.answer;

    setScore((prev) => isCorrect ? prev + 1 : prev);

    setUserAnswers((prev) => [
      ...prev,
      {
        question: currentQuestion.question,
        correctAnswer: currentQuestion.answer,
        selectedAnswer: option,
        isCorrect,
      }
    ]);

    const nextIndex = currentQuestionIndex + 1;
    if (nextIndex < quizQuestions.length) {
      setCurrentQuestionIndex(nextIndex);
    } else {
      if (score + (option === currentQuestion.answer ? 1 : 0) > highScore) {
        const newHighScore = score + (option === currentQuestion.answer ? 1 : 0);
        setHighScore(newHighScore);
        localStorage.setItem("highScore", newHighScore.toString());
      }

      setQuizFinished(true); // or set showSummary = true
    }
  };

  const restartQuiz = () => {
  setScore(0);
  setCurrentQuestionIndex(0);
  setUserAnswers([]);
  setQuizQuestions([]);
  setQuizFinished(false);
  setQuizStarted(false); // optional if you want to return to start screen
  };


  return (
    <>
      <div>
        {quizFinished ? (
          <div>
            <p>High Score: {highScore}</p>
            <SummaryComponent userAnswers={userAnswers} score={score} />
            <button onClick={restartQuiz}>Play Again</button>
          </div>
        ) : quizStarted ? (
          <div>
            <QuestionsComponet
              question={quizQuestions[currentQuestionIndex].question}
              options={quizQuestions[currentQuestionIndex].options}
              onSelect={handleSelect}
            />
            <button onClick={() => setQuizStarted(false)}>Quit Quiz</button>
          </div>
        ) : (
          <div>
            <h1>NBA Quiz</h1>
            <p>test your knowledge</p>
            <button onClick={startQuiz}>Start Quiz</button>
            <img
              src={basketball}
              alt="Spinning Basketball"
              className="basketball"
            />
          </div>
        )}
      </div>
    </>
  );
}

export default App;
