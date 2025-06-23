import React from "react";
import { ListGroup } from "react-bootstrap";
import { OpinionChoiceProps } from "../interfaces/EstimationResultProps";
import { OpinionChoiceAnswer } from "../interfaces/Answer";


export default function OpinionChoiceResult({
  optionsstring,
  playerAnswers,
}: OpinionChoiceProps) {
  const options = optionsstring
    .split(";")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  if (options.length !== 2) {
    return <p>Fehler: Opinion-Choice-Fragen benötigen genau zwei Optionen.</p>;
  }

  const groupedResults: { [x: string]: OpinionChoiceAnswer[] } = {
    [options[0]]: playerAnswers.filter((r) => (r.answer ?? "") === options[0]),
    [options[1]]: playerAnswers.filter((r) => (r.answer ?? "") === options[1]),
  };

  const renderList = (entries: OpinionChoiceAnswer[]) => (
    <ListGroup className="custom-listgroup mb-4">
      {entries.map((entry, index) => (
        <ListGroup.Item
          key={index}
          className="d-flex justify-content-between align-items-center"
        >
          <span className="text-start" style={{ width: "33%" }}>
            {entry.playerId}
          </span>
          <span className="text-center" style={{ width: "33%" }}>
            {entry.answer ?? "–"}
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
      className="scrollable-listgroup mt-4"
      style={{ maxHeight: "50vh", overflowY: "auto" }}
    >
      <h5>{options[0]}</h5>
      {groupedResults[options[0]].length > 0 ? (
        renderList(groupedResults[options[0]])
      ) : (
        <p>Keine Antworten für {options[0]}.</p>
      )}

      <h5>{options[1]}</h5>
      {groupedResults[options[1]].length > 0 ? (
        renderList(groupedResults[options[1]])
      ) : (
        <p>Keine Antworten für {options[1]}.</p>
      )}
    </div>
  );
}
