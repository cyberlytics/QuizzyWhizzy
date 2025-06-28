import { ListGroup } from "react-bootstrap";
import { FreeInputProps } from "../interfaces/EstimationResultProps";
import { Answer } from "../interfaces/Answer";


export default function InputResult({playerAnswers}: FreeInputProps) {
  

  const correctResults = playerAnswers.filter((r) => r.isCorrect);
  const wrongResults = playerAnswers.filter((r) => !r.isCorrect);
  console.log("correctResults: ", correctResults, "playerAnswers: ", playerAnswers);

  const renderList = (entries: Answer[]) => (
    <ListGroup className="custom-listgroup mb-4">
      {entries.map((entry, index) => (
        <ListGroup.Item
          key={index}
          className="d-flex justify-content-between align-items-center"
        >
          <span className="text-start" style={{ width: "33%" }}>
            {entry.name ?? "Unbekannt"}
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
      className="scrollable-listgroup mt-4"
      style={{ maxHeight: "50vh", overflowY: "auto" }}
    >
      <h5 className="mb-3">✅ Richtige Antworten</h5>
      {correctResults.length > 0 ? (
        renderList(correctResults)
      ) : (
        <p>Keine richtige Antwort.</p>
      )}

      <h5 className="mb-3">❌ Falsche Antworten</h5>
      {wrongResults.length > 0 ? (
        renderList(wrongResults)
      ) : (
        <p>Keine falsche Antwort.</p>
      )}
    </div>
  );
}
