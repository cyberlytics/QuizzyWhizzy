import React from "react";
import { ListGroup } from "react-bootstrap";
import { FreeInputProps } from "../interfaces/EstimationResultProps";

interface ResultEntry {
  playerName: string;
  answer: string;
  isCorrect: boolean;
  points: number;
}

export default function InputResult({
  correct,
  playerAnswers,
}: FreeInputProps) {
  const correctAnswers = correct
    .split(";")
    .map((s) => s.trim().toLowerCase())
    .filter((s) => s.length > 0);

  const results: ResultEntry[] = playerAnswers.map(({ playerName, answer }) => {
    const answerString = (answer ?? "–").toString().trim().toLowerCase();
    const isCorrect = correctAnswers.includes(answerString);

    return {
      playerName,
      answer: (answer ?? "–").toString(),
      isCorrect,
      points: isCorrect ? 1 : 0,
    };
  });

  const correctResults = results.filter((r) => r.isCorrect);
  const wrongResults = results.filter((r) => !r.isCorrect);

  const renderList = (entries: ResultEntry[]) => (
    <ListGroup className="custom-listgroup mb-4">
      {entries.map((entry, index) => (
        <ListGroup.Item
          key={index}
          className="d-flex justify-content-between align-items-center"
        >
          <span className="text-start" style={{ width: "33%" }}>
            {entry.playerName}
          </span>
          <span className="text-center" style={{ width: "33%" }}>
            {entry.answer}
          </span>
          <span className="text-end" style={{ width: "33%" }}>
            {entry.points} P
          </span>
        </ListGroup.Item>
      ))}
    </ListGroup>
  );

  return (
    <div
      className="scrollable-listgroup"
      style={{ maxHeight: "50vh", overflowY: "auto" }}
    >
      <h5>✅ Richtige Antworten</h5>
      {correctResults.length > 0 ? (
        renderList(correctResults)
      ) : (
        <p>Keine richtige Antwort.</p>
      )}

      <h5>❌ Falsche Antworten</h5>
      {wrongResults.length > 0 ? (
        renderList(wrongResults)
      ) : (
        <p>Keine falsche Antwort.</p>
      )}
    </div>
  );
}
