import { useEffect, useState } from "react";
import { Button, Form, ListGroup } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "../mixins.scss";
import socket from "../socket";
import { QuestionData, getTypeString } from "../types/question";
import { useLocation } from "react-router-dom"; //so that the state from JoinPage can be received here

export default function LobbyPage() {
  const navigate = useNavigate();
  const [players, setPlayers] = useState<string[]>([]);
  const [, setQuestion] = useState<QuestionData | null>(null);
  const location = useLocation();
  const sessionId =
    location.state?.sessionId || localStorage.getItem("sessionId");
  const playerName =
    location.state?.playerName || localStorage.getItem("playerName");
  const playerId = location.state?.playerId || localStorage.getItem("playerId");
  const role = location.state?.role || localStorage.getItem("role");
  console.log("locationstate",location.state?.role);

  useEffect(() => {
    socket.on("question", (dataFromBackend) => {
      const mappedQuestion: QuestionData = {
        ID: dataFromBackend._id,
        Question: dataFromBackend.questionText,
        Type: dataFromBackend.type,
        TypeString: getTypeString(dataFromBackend.type),
        Options:
          dataFromBackend.options
            ?.map((opt: { text: any }) => opt.text)
            .join(";") || "",
        "Correct Answer": dataFromBackend.correctAnswers?.[0] || "",
      };

      setQuestion(mappedQuestion);

      navigate("/lobby/question", {
        state: {
          sessionId,
          playerName,
          question: mappedQuestion,
          role: role,
        },
      });
    });
    return () => {
      socket.off("question");
    };
  });

  useEffect(() => {
    socket.emit("join", { sessionId, playerId, playerName });

    socket.on("updatePlayerList", (players: string[]) => {
      setPlayers(players);
      localStorage.setItem("players", JSON.stringify(players));
    });

    return () => {
      socket.off("updatePlayerList");
    };
  }, [sessionId, playerId, playerName]);

  return (
    <div className="App">
      <header className="App-header">
        <div className="app-wrapper">
          <div className="app-wrapper-header mb-0">
            <Button
              className="button-class rounded-circle d-flex align-items-center justify-content-center"
              variant="primary"
              size="lg"
              onClick={() => navigate("/")}
            >
              <i className="bi bi-chevron-left"></i>
            </Button>
          </div>
          <div className="app-wrapper-center">
            <h2 className="text-center">Lobby</h2>
            <Form className="joining-code">
              <Form.Group className="d-flex flex-column align-items-center fs-4">
                <Form.Label className="mb-0 me-2">🗝️ Beitrittscode:</Form.Label>
                <Form.Control
                  type="text"
                  style={{ fontWeight: "600", letterSpacing: "0.5rem" }}
                  value={sessionId}
                  readOnly
                  plaintext
                  className="text-center text-end text-white"
                />
              </Form.Group>
            </Form>

            <h4 className="mt-3">👋 Spieler*innen:</h4>
            <div className={players.length > 5 ? "scrollable-listgroup" : ""}>
              <ListGroup className="custom-listgroup">
                {players.map((name, index) => (
                  <ListGroup.Item key={index} className="text-start">
                    {name}
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </div>
            {role === "host" && (
              <Button
                variant="primary"
                className="button-class"
                style={{
                  fontWeight: "550",
                }}
                onClick={() => {
                  socket.emit("startGame", { sessionId });
                  navigate("/lobby/question", {
                    state: {
                      sessionId: sessionId,
                      playerName: playerName,
                      role: role,
                    },
                  });
                }}
                disabled={players.length < 2}
              >
                ▶️ Spiel starten
              </Button>
            )}
          </div>
        </div>
      </header>
    </div>
  );
}
