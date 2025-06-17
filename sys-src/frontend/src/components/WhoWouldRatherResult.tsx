import { ListGroup } from "react-bootstrap";

interface ResultEntry {
  playerId: string;
  playerName: string;
  answer: string;
  points: number;
}
interface WhoWouldRatherProps {
  playerAnswers: {
    playerId: string;
    playerName: string;
    answer: string;
  }[];
}

export default function WhoWouldRatherResult({ playerAnswers }: WhoWouldRatherProps) {
  const results: ResultEntry[] = playerAnswers.map(({ playerId, playerName, answer }) => ({
    playerId,
    playerName,
    answer: answer ?? "–",
    points: 1,
  }));

  return (
    <div className="scrollable-listgroup" style={{ maxHeight: "50vh" }}>
      <ListGroup className="custom-listgroup mb-4">
        {results.map((entry, index) => (
          <ListGroup.Item key={index} className="d-flex justify-content-between align-items-center">
            <span className="text-start" style={{ width: "33%" }}>{entry.playerName}</span>
            <span className="text-center" style={{ width: "33%" }}>{entry.answer}</span>
            <span className="text-end" style={{ width: "33%" }}>{entry.points} P</span>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </div>
  );
}