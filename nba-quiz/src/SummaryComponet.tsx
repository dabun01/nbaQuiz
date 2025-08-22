import { useState } from "react";
import type { UserAnswer } from "./types";


type Props = {
  userAnswers: UserAnswer[];
  score: number;
};

export default function SummaryComponent({ userAnswers, score }: Props) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <div>
      <h2>You scored: {score}/{userAnswers.length}</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {userAnswers.map((answer, index) => (
          <li key={index} style={{ marginBottom: "10px" }}>
            <button
              onClick={() =>
                setExpandedIndex(expandedIndex === index ? null : index)
              }
              style={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
                padding: "10px",
                backgroundColor: "",
              }}
            >
              {answer.isCorrect ? "✅ " : "❌ "}
              Question {index + 1}
              
            </button>
            {expandedIndex === index && (
              <div style={{ marginTop: "8px", paddingLeft: "10px" }}>
                <p><strong>Q:</strong> {answer.question}</p>
                <p><strong>Your Answer:</strong> {answer.selectedAnswer}</p>
                <p><strong>Correct Answer:</strong> {answer.correctAnswer}</p>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
