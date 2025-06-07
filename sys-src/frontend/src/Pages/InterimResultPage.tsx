import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Container, Row, Col, Card } from "react-bootstrap";
import "../mixins.scss";
import "../App.css";
import Button from "react-bootstrap/Button";
import { useNavigate } from "react-router-dom";
import { QuestionData } from "../types/question";
import { EstimationResultProps } from "../interfaces/EstimationResultProps";


function EstimationResult({ answers, correct }: EstimationResultProps) {
    const allValues = [...answers.map((a) => a.answer), correct];
    const minValue = Math.min(...allValues);
    const maxValue = Math.max(...allValues) * 1.1;
    const range = maxValue - minValue;
    const extendedMin = minValue - range * 0.1;
    const extendedMax = maxValue + range * 0.1;

    const getPercent = (value: number) =>
        ((value - extendedMin) / (extendedMax - extendedMin)) * 100;
        return (
    
    <div style={{ width: "90%", margin: "30px auto", position: "relative" }}>
      {/* Balken */}
      <div
        style={{
          position: "relative",
          height: "max(10px, 1vh)",
          backgroundColor: "#ddd",
          borderRadius: 5,
        }}
      >
        
      {/* Spielerantworten Ball*/}
      {answers.map(({ playerId, answer }) => {
        const leftPercent = getPercent(answer);
        return (
          <div
            key={playerId}
            style={{
              position: "absolute",
              top: "50%",
              transform: "translate(-50%, -50%)",
              left: `calc(${leftPercent}%)`,
            }}
          >
            <div
              style={{
                width: "10px",
                height: "20px",
                backgroundColor: "blue",
                borderRadius: "50%",
              }}
            />
          </div>
        );
      })}
      
      {/* Richtige Antwort Ball*/}
      <div
        style={{
          position: "absolute",
              top: "50%",
              transform: "translate(-50%, -50%)",
              left: `calc(${getPercent(correct)}%)`,
              color: "green",
        }}
      >
        
        <div
          style={{
            width: "10px",
            height: "20px",
            backgroundColor: "green",
            borderRadius: "50%",
          }}
        />
        </div>
      </div>
      {/* Spielerantworten Text*/}
      {answers.map(({ playerId, answer }) => {
        const leftPercent = getPercent(answer);
        return (
          <div
            key={playerId}
            style={{
              position: "absolute",
              top: "200%",
              transform: "translateX(-50%)",
              left: `calc(${leftPercent}%)`,
            }}
          >
            <div  style={{ fontSize: 12, height: "10%" }}>{playerId}</div>
          </div>
        );
      })}
      
      {/* Richtige Antwort Text */}
      <div
        style={{
          position: "absolute",
              top: "200%",
              transform: "translateX(-50%)",
              left: `calc(${getPercent(correct)}%)`,
              color: "green",
        }}
      >
        <div style={{ fontSize: 12 }}>{correct}</div>
        </div>
    </div>
  );
}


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
        </div>
      </header>
    </div>
  );
}
