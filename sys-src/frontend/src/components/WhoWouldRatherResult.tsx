import React from "react";
import { ListGroup } from "react-bootstrap";
import { WhoWouldRatherProps } from "../interfaces/EstimationResultProps";


interface ResultEntry {
  playerId: string;
  answer: string;
  points: number;
}



export default function WhoWouldRatherResult({ playerAnswers }: WhoWouldRatherProps) {
  const results: ResultEntry[] = playerAnswers.map(({ playerId, answer }) => {

    // hier muss das backend die punkte liefern oder sowie die antworten in den parametern übergeben werden
    return {
      playerId,
      answer: answer ?? "–",
      points: 1,
    };
  });

  return (
    <div className="scrollable-listgroup" style={{ maxHeight: "50vh" }}>
      <ListGroup className="custom-listgroup mb-4">
          {results.map((entry, index) => (
            <ListGroup.Item key={index} className="d-flex justify-content-between align-items-center">
              <span className="text-start" style={{ width: "33%" }}>{entry.playerId}</span>
              <span className="text-center" style={{ width: "33%" }}>{entry.answer}</span>
              <span className="text-end" style={{ width: "33%" }}>{entry.points} P</span>
            </ListGroup.Item>
          ))}
      </ListGroup>
    </div>
  );
}