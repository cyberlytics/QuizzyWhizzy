import { ListGroup } from "react-bootstrap";

interface WhoWouldRatherAnswer {
  playerId: string;
  playerName: string;
  answer: string | null;
  points: number;
}

interface WhoWouldRatherProps {
  playerAnswers: WhoWouldRatherAnswer[];
}

export default function WhoWouldRatherResult({
  playerAnswers,
}: WhoWouldRatherProps) {
  return (
    <div className="scrollable-listgroup mt-4" style={{ maxHeight: "50vh", overflowY: "auto" }}>
      <ListGroup className="custom-listgroup mb-4">
        {playerAnswers.map((entry, index) => (
          <ListGroup.Item
            key={index}
            className="d-flex justify-content-between align-items-center"
          >
            <span className="text-start" style={{ width: "33%" }}>
              {entry.playerName}
            </span>
            <span className="text-center" style={{ width: "33%" }}>
              {entry.answer ?? "–"}
            </span>
            <span className="text-end" style={{ width: "33%" }}>
              {entry.points} P
            </span>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
}
