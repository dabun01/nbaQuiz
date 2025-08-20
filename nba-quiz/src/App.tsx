import { useState } from "react";
import "./App.css";
import QuestionsComponet from "./QuestionsComponet";
import questions, { getRandomQuestions, type Question as QuestionType,} from "./questions";

function App() {
  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  const [score, setScore] = useState(0);
  const [quizQuestions, setQuizQuestions] = useState<QuestionType[]>([]);

  const startQuiz = () => {
    const randomQuestions = getRandomQuestions(questions, 2); // or 10
    setQuizQuestions(randomQuestions);
    setQuizStarted(true);
  };

  const handleSelect = (option: string) => {
    if (option === questions[0].answer) {
      setScore((prev) => prev + 1);
    }
    alert("You selected: " + option);

    const nextIndex = currentQuestionIndex + 1;
    if (nextIndex < quizQuestions.length) {
      setCurrentQuestionIndex(nextIndex);
    } else {
      alert("Quiz finished! Your score: " + score);
    }
  };

  return (
    <>
      <div>
        {quizStarted ? (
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
          </div>
        )}
      </div>
    </>
  );
}

export default App;
