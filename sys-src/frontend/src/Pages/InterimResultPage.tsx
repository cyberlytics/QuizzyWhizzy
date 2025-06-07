import React, { useEffect, useState } from "react";

import { Container, Row, Col, Card } from "react-bootstrap";
import "../mixins.scss";
import "../App.css";
import Button from "react-bootstrap/Button";
import { useNavigate } from "react-router-dom";
import { QuestionData } from "../types/question";

export default function InterimResultsPage() {
  const correctAnswer = "Japan";
  const correctPlayers = ["Anna", "Peter"];
  const wrongPlayers = ["Lisa", "Jonas", "Tim"];
  const navigate = useNavigate();
  const [question, setQuestion] = useState<QuestionData | null>(null); //save random question for testing
  return (
    <div className="App">
      <header className="App-header">
        <div className="app-wrapper text-center">
          <div className="app-wrapper-header"></div>
          <h3>Richtige Antwort:</h3>
          <h3 className="text-success fw-bold">{correctAnswer}</h3>
  
          <div className="app-wrapper-center"><div className="results-column mt-3">
            <Card className="p-2 bg-success bg-opacity-25 text-white rounded-5">
              <Card.Body>
                <Card.Title className="fw-bold">✅ Richtig erraten</Card.Title>
                <ul className="mt-3 list-unstyled mb-4">
                  {correctPlayers.map((player) => (
                    <li key={player}>{player}</li>
                  ))}
                </ul>
                <div className="plus-one-circle">+1</div>
              </Card.Body>
            </Card>
                
            <Card className="p-2 bg-danger bg-opacity-25 text-white rounded-5">
              <Card.Body>
                <Card.Title className="fw-bold">❌ Nicht erraten</Card.Title>
                <ul className="mt-3 list-unstyled">
                  {wrongPlayers.map((player) => (
                    <li key={player}>{player}</li>
                  ))}
                </ul>
              </Card.Body>
            </Card>
          </div>
          <Button
            className="submit-button button-class mt-4"
            onClick={() => {
              navigate("/question");
            }}
          >
            ⏭️ Weiter
          </Button></div>
        </div>
      </header>
    </div>
  );
}
