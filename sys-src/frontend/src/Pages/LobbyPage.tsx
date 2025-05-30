import React from "react";
import { Button, Form, ListGroup } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import "../mixins.scss";

interface LobbyPageProps {
  players: string[];
  isHost: boolean;
  onStartGame: () => void;
}

export default function LobbyPage() {
  const navigate = useNavigate();
  const players = ["Anna", "Peter", "Lisa", "Jonas", "Lena", "Tim", "Annalena"];

  return (
    <div className="App">
      <header className="App-header">
        <div className="app-wrapper mb-5">
          <div className="app-wrapper-header mb-0">
            <Button
              className="button-class rounded-circle d-flex align-items-center justify-content-center"
              title="back-button"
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
            <div 
              data-testid="players-container"
              className={players.length > 5 ? "scrollable-listgroup" : ""}>
              <ListGroup
                className="custom-listgroup"
                style={{
                  backgroundColor: "#1c1920",
                }}
              >
                {players.map((name, index) => (
                  <ListGroup.Item key={index} className="text-start">{name}</ListGroup.Item>
                ))}   {/* Hier muss für jeden player eine playerID anstatt index rein*/ }
              </ListGroup>
            </div>  

            <Button
              variant="primary"
              className="button-class"
              style={{
                fontWeight: "550",
              }}
              onClick={() => navigate("/question")}
            >
              ▶️ Spiel starten
            </Button>
          </div>
        </div>
      </header>
    </div>
  );
}
