import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card, ListGroup } from "react-bootstrap";
import "../mixins.scss";
import "../App.css";
import Button from "react-bootstrap/Button";
import { useNavigate } from "react-router-dom";
import socket from "../socket";

export default function ResultPage() {
  const navigate = useNavigate();

  type PlayerResult = {
    name: string;
    points: number;
  };

  const [results, setResults] = useState<PlayerResult[]>([]);

  useEffect(() => {
    socket.on("endGame", (data: { players: PlayerResult[] }) => {
      // Spieler nach Punkten absteigend sortieren
      const sortedResults = data.players.sort(
        (a: PlayerResult, b: PlayerResult) => b.points - a.points
      );
      setResults(sortedResults);
    });

    return () => {
      socket.off("endGame");
    };
  }, []);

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
                  {results.map((player, index) => (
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
            <Button
              className="submit-button button-class mt-4"
              onClick={() => {
                navigate("/question");
              }}
            >
              ⏭️ Noch eine Runde
            </Button>
            <Button
              className="end-button button-class"
              onClick={() => {
                navigate("");
              }}
            >
              🛑 Spiel beenden
            </Button>
          </div>
        </div>
      </header>
    </div>
  );
}
