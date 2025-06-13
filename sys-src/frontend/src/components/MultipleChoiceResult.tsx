import React from "react";
import { ListGroup } from "react-bootstrap";
import { evaluate } from "../strategies/multipleChoiceHandler";

interface Question {
  correctAnswers: string[];
  options: { value: string }[];
}

type AnswerEntry = {
  playerId: string;
  answer: string | number | null;
};

interface ResultEntry {
  playerId: string;
  answer: string;
  points: number;
  isCorrect: boolean;
}

interface Props {
  question: Question;
  playerAnswers: AnswerEntry[];
}

export default function MultipleChoiceResult({ question, playerAnswers }: Props) {
  const results: ResultEntry[] = playerAnswers.map(({ playerId, answer }) => {
    const answerArray = typeof answer === "string" ? [answer] : Array.isArray(answer) ? answer : [];
    const result = evaluate(question, answerArray);

    return {
      playerId,
      answer: Array.isArray(answer) ? (answer[0] ?? "–") : answer ?? "–",
      points: result.points,
      isCorrect: result.isCorrect,
    };
  });
const correctResults = results.filter(r => r.isCorrect);
  const wrongResults = results.filter(r => !r.isCorrect);

  const renderList = (entries: ResultEntry[]) => (
      <ListGroup className="custom-listgroup mb-4">
        {entries.map((entry, index) => (
          <ListGroup.Item key={index} className="d-flex justify-content-between align-items-center">
            <span className="text-start" style={{ width: "33%" }}>{entry.playerId}</span>
            <span className="text-center" style={{ width: "33%" }}>{entry.answer}</span>
            <span className="text-end" style={{ width: "33%" }}>{entry.points} P</span>
          </ListGroup.Item>
        ))}
      </ListGroup>
  );

  return (
    <div className="scrollable-listgroup" style={{ maxHeight: "50vh" }}>
      <h5>✅ Richtige Antworten</h5>
      {correctResults.length > 0 ? renderList(correctResults) : <p>Keine richtige Antwort.</p>}

      <h5>❌ Falsche Antworten</h5>
      {wrongResults.length > 0 ? renderList(wrongResults) : <p>Keine falsche Antwort.</p>}
    </div>
  );
}