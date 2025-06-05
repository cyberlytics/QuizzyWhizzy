import React, { useEffect, useState } from "react";
import { Button, Form, ListGroup } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "../mixins.scss";
import socket from "../socket";
import { useLocation } from "react-router-dom"; //so that the state from JoinPage can be received here

/*interface LobbyPageProps {
  players: string[];
  isHost: boolean;
  onStartGame: () => void;
}*/

export default function LobbyPage() {
  const navigate = useNavigate();
  const [players, setPlayers] = useState<string[]>([]);
  const location = useLocation();
  const sessionId = location.state?.sessionId;
  const playerName = location.state?.playerName;
  const [playerId] = useState(
    () => Math.random().toString(36).substring(2, 8).toUpperCase() //random playerId erzeugen
  );

  useEffect(() => {
    //wird nur einmal aufgerufen, wenn die Komponente geladen wird

    socket.emit("join", { sessionId, playerId, playerName });

    socket.on("updatePlayerList", (players: string[]) => {
      setPlayers(players);
      localStorage.setItem("players", JSON.stringify(players)); // Spielerliste im localStorage speichern, da man sie bei der QuestionPage noch braucht
    });

    return () => {
      socket.off("updatePlayerList"); //alte Socket-Listener entfernen
    };
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <div className="app-wrapper mb-5">
          <div className="app-wrapper-header mb-0">
            <Button
              className="button-class rounded-circle d-flex align-items-center justify-content-center"
              style={{
                width: "60px",
                height: "60px",
                WebkitTextStroke: "1px white",
              }}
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
                  value={"18343"} // hier muss der Beitrittscode noch dynamisch reingeladen werden
                  readOnly
                  plaintext
                  className="text-center text-end text-white"
                />
              </Form.Group>
            </Form>

            <h4 className="mt-3">👋 Spieler*innen:</h4>
            <div className={players.length > 5 ? "scrollable-listgroup" : ""}>
              <ListGroup
                className="custom-listgroup"
                style={{
                  backgroundColor: "#1c1920",
                }}
              >
                {players.map((name) => (
                  <ListGroup.Item className="text-start">{name}</ListGroup.Item>
                ))}
              </ListGroup>
            </div>

            <Button
              variant="primary"
              className="button-class"
              style={{
                fontWeight: "550",
              }}
              onClick={() => {
                socket.emit("startGame", { sessionId });
                navigate("/question", {
                  state: {
                    sessionId: sessionId,
                    playerId: playerId,
                  },
                });
              }}
            >
              ▶️ Spiel starten
            </Button>
          </div>
        </div>
      </header>
    </div>
  );
}
