import React from "react";
import { Button, Card, Form, ListGroup } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

interface LobbyPageProps {
  players: string[];
  isHost: boolean;
  onStartGame: () => void;
}

export default function LobbyPage() {
  const navigate = useNavigate();

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <Card className="w-100 shadow" style={{ maxWidth: "500px" }}>
        <Card.Body>
          <Card.Title className="text-center mb-4">Lobby</Card.Title>
        <h5>Lobby-Code:</h5>
            <Card.Text className="text-center mb-6">
                123456
            </Card.Text>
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
        </Card.Body>
      </Card>
    </div>
  );
}
