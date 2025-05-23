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
        <div className="app-wrapper mb-5">
          <div className="app-wrapper-header">
            <Button
              className="rounded-circle d-flex align-items-center justify-content-center"
              style={{
                width: "60px",
                height: "60px",
                WebkitTextStroke: "1px white",
                fontSize: "2rem",
              }}
              variant="primary"
              size="lg"
              onClick={() => navigate("/")}
            >
              <i className="bi bi-chevron-left"></i>
            </Button>
          </div>
          <div className="app-wrapper-center">
            <h2 className="text-center mb-5">Lobby</h2>
            <Form className="joining-code">
              <Form.Group className="px-3 d-flex align-items-center fs-4">
                <Form.Label className="mb-0 me-2">Beitrittscode:</Form.Label>
                <Form.Control
                  type="text"
                  value={"12345"} // hier muss der Code noch dynamisch reingeladen werden
                  readOnly
                  plaintext
                  className="text-end text-white"
                />
              </Form.Group>
            </Form>

            <h4 className="mt-5">Spieler*innen:</h4>
            <ListGroup className="custom-listgroup mt-2 mb-4" style={{
                paddingTop: "1.2rem",
                paddingBottom: "1.2rem",
                fontSize: "25px",
                backgroundColor: "#1c1920",
              }}>
              <ListGroup.Item className="text-start">
                Anna
              </ListGroup.Item>
              <ListGroup.Item className="text-start">
                Peter
              </ListGroup.Item>
              <ListGroup.Item className="text-start">
                Lisa
              </ListGroup.Item>
            </ListGroup>
            <Button
              variant="primary"
              className="w-100 mb-2"
              style={{
                paddingTop: "1.2rem",
                paddingBottom: "1.2rem",
                fontSize: "20px",
                fontWeight: "600",
              }}
              onClick={() => {}}
            >
              Spiel starten
            </Button>
          </div>
        </div>
      </header>
    </div>
  );
}
