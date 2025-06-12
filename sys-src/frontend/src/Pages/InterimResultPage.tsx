import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Container, Row, Col, Card } from "react-bootstrap";
import "../mixins.scss";
import "../App.css";
import Button from "react-bootstrap/Button";
import { useNavigate } from "react-router-dom";
import { QuestionData } from "../types/question";
import EstimationResult from "../components/EstimationResult";




export default function InterimResultsPage() {
  const correctAnswer = "Japan";
  const correctPlayers = ["Anna", "Peter"];
  const wrongPlayers = ["Lisa", "Jonas", "Tim"];
  const mockAnswers = [
    { playerId: "Anna", answer: -1 },
    { playerId: "Peter", answer: 20 },
    { playerId: "Lisa", answer: 10 },
    { playerId: "Jonas", answer: 25 },
  ];
  const correctAnswerEstimation = 40;
  const navigate = useNavigate();
  const [question, setQuestion] = useState<QuestionData | null>(null); //save random question for testing
  //const location = useLocation();
  //const { question, type, correctAnswer, playerAnswers } = location.state;

  return (
    <div className="App">
      <header className="App-header">
        <div className="app-wrapper text-center">
          <div className="app-wrapper-header"></div>
          <h3>Richtige Antwort:</h3>
          <h3 className="text-success fw-bold">{correctAnswerEstimation}</h3>
        {/* 
        { question?.Type !== "multiple-choice" && (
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
          )}
          */}
          {question?.Type === "multiple-choice" && (
            <div className="app-wrapper-center"><div className="results-column mt-3"></div>
              <h2 style={{ textAlign: "center" }}>Ergebnisse multiple-choice</h2>
              <Button
                className="submit-button button-class mt-4"
                onClick={() => {
                    navigate("/question");
                }}
                >
                ⏭️ Weiter
              </Button>
            </div>
          )}
          {question?.Type === "who-would-rather" && (
            <div className="app-wrapper-center"><div className="results-column mt-3"></div>
              <h2 style={{ textAlign: "center" }}>Ergebnisse Who-Would-Rather</h2>
              <Button
                className="submit-button button-class mt-4"
                onClick={() => {
                    navigate("/question");
                }}
                >
                ⏭️ Weiter
              </Button>
            </div>
          )}
          {question?.Type === "opinion-choice" && (
            <div className="app-wrapper-center"><div className="results-column mt-3"></div>
              <h2 style={{ textAlign: "center" }}>Ergebnisse Opinion-Choice</h2>
              <Button
                className="submit-button button-class mt-4"
                onClick={() => {
                    navigate("/question");
                }}
                >
                ⏭️ Weiter
              </Button>
            </div>
          )}
          {question?.Type === "estimation" && (
            <div className="app-wrapper-center"><div className="results-column mt-3"></div>
              <h2 style={{ textAlign: "center" }}>Schätzungs-Ergebnis</h2>
              <EstimationResult answers={mockAnswers} correct={correctAnswerEstimation} />
              <Button
                className="submit-button button-class mt-4"
                onClick={() => {
                    navigate("/question");
                }}
                >
                ⏭️ Weiter
              </Button>
            </div>
          )}
          {question?.Type === "free-input" && (
            <div className="app-wrapper-center"><div className="results-column mt-3"></div>
              <h2 style={{ textAlign: "center" }}>Ergebnisse Free-Input</h2>
              <Button
                className="submit-button button-class mt-4"
                onClick={() => {
                    navigate("/question");
                }}
                >
                ⏭️ Weiter
              </Button>
            </div>
          )}
          {question?.Type === "emoji-guess" && (
            <div className="app-wrapper-center"><div className="results-column mt-3"></div>
              <h2 style={{ textAlign: "center" }}>Ergebnisse Emoji-Guess</h2>
              <Button
                className="submit-button button-class mt-4"
                onClick={() => {
                    navigate("/question");
                }}
                >
                ⏭️ Weiter
              </Button>
            </div>
          )}
        </div>
      </header>
    </div>
  );
}
