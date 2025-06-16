import React from "react";
import { ListGroup } from "react-bootstrap";
import { evaluate } from "../strategies/multipleChoiceHandler";
import { MultipleChoiceResultProps } from "../interfaces/EstimationResultProps";


interface ResultEntry {
  playerId: string;
  answer: string;
  points: number;
  isCorrect: boolean;
}


export default function MultipleChoiceResult({ correct, optionsstring, playerAnswers }: MultipleChoiceResultProps) {
  const correctAnswers = correct
    .split(";")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  const options = optionsstring
    .split(";")
    .map((s) => s.trim())
    .filter((s) => s.length > 0)
    .map((value) => ({ value }));

  const questionForEval = { correctAnswers, options };

  const results: ResultEntry[] = playerAnswers.map(({ playerId, answer }) => {
    const answerArray = typeof answer === "string" ? [answer] : Array.isArray(answer) ? answer : [];
    const result = evaluate(questionForEval, answerArray);

    return {
      playerId,
      answer: answer ?? "–",
      points: result.points,
      isCorrect: result.isCorrect,
    };
  });

  const correctResults = results.filter((r) => r.isCorrect);
  const wrongResults = results.filter((r) => !r.isCorrect);

  const renderList = (entries: ResultEntry[]) => (
    <ListGroup className="custom-listgroup mb-4">
      {entries.map((entry, index) => (
        <ListGroup.Item key={index} className="d-flex justify-content-between align-items-center">
          <span className="text-start" style={{ width: "33%" }}>{entry.playerId}</span>
          <span className="text-center" style={{ width: "33%" }}>{entry.answer}</span>
          <span className="text-end" style={{ width: "33%" }}>{entry.points} P</span>
        </ListGroup.Item>
      ))}
    </ListGroup>
  );

  return (
    <div className="scrollable-listgroup" style={{ maxHeight: "50vh", overflowY: "auto" }}>
      <h5>✅ Richtige Antworten</h5>
      {correctResults.length > 0 ? renderList(correctResults) : <p>Keine richtige Antwort.</p>}

      <h5>❌ Falsche Antworten</h5>
      {wrongResults.length > 0 ? renderList(wrongResults) : <p>Keine falsche Antwort.</p>}
    </div>
  );
}
