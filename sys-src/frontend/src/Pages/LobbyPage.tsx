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

  return (
    <div className="App">
      <header className="App-header">
        <div className="app-wrapper mb-5 text-center">
          <Form className="w-100 shadow" style={{ maxWidth: "500px" }}>
            <Form.Group>
              <h2 className="text-center mb-4">Lobby</h2>
              <h5>Lobby-Code:</h5>
              <div className="text-center mb-4">
                123456
              </div>
              <h5>Spieler in der Lobby:</h5>
              <ListGroup className="mb-4">
                <ListGroup.Item className="text-center">
                  <strong>Spieler 1</strong>
                </ListGroup.Item>
              </ListGroup>
              <Button variant="success" className="w-100 mb-2" onClick={() => {}}>
                Spiel starten
              </Button>
              <Button
                variant="secondary"
                className="w-100 mt-2"
                onClick={() => navigate("/")}
              >
                Zurück zur Hauptseite
              </Button>
            </Form.Group>
          </Form>
        </div>
      </header> 
    </div>
  );
}
