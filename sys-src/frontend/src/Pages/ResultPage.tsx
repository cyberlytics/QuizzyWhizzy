import { ListGroup } from "react-bootstrap";
import "../mixins.scss";
import "../App.css";
import Button from "react-bootstrap/Button";
import { useNavigate } from "react-router-dom";
import socket from "../socket";
import { useLocation } from "react-router-dom";

export default function ResultPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const sessionId = location.state?.sessionId;
  const results = location.state?.results;
  const role = location.state?.role;

  type PlayerResult = {
    name: string;
    points: number;
  };

  return (
    <div className="App">
      <header className="App-header">
        <div className="app-wrapper text-center">
          <div className="app-wrapper-header"></div>
          <h1>🏆 Ergebnisse</h1>

          <div className="app-wrapper-center">
            <div className="results-column mt-3">
              <div className="scrollable-listgroup">
                <ListGroup className="custom-listgroup">
                  {results.map((player: PlayerResult, index: number) => (
                    <ListGroup.Item
                      key={player.name}
                      className="text-start d-flex justify-content-between align-items-center"
                    >
                      <div>
                        <strong>{index + 1}.</strong> {player.name}
                      </div>
                      <span className="fw-semibold">{player.points} 🏅</span>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </div>
            </div>
            {role === "host" && (
              <>
                <Button
                  className="submit-button button-class mt-4"
                  onClick={() => {
                    navigate("/lobby/question");
                  }}
                >
                  ⏭️ Noch eine Runde
                </Button>
                <Button
                  className="end-button button-class"
                  onClick={() => {
                    if (sessionId) {
                      socket.emit("deleteGame", { sessionId });
                    }
                    navigate("/");
                  }}
                >
                  🛑 Spiel beenden
                </Button>
              </>
            )}
          </div>
        </div>
      </header>
    </div>
  );
}
