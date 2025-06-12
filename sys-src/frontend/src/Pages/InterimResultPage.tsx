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
  const correctPlayers = ["Anna", "Peter"];
  const wrongPlayers = ["Lisa", "Jonas", "Tim"];
  
  const correctAnswerEstimation = 40;
  const mostPicked = "Tim";
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as
    | { question: QuestionData; selectedOption: string | null; userInput: string }
    | undefined;

  if (!state) {
    return <div>Keine Daten übergeben.</div>;
  }

  const { question, selectedOption, userInput } = state;

  const answerToShow = selectedOption ?? (userInput || "Keine Antwort abgegeben");
  const mockNumericAnswers = [
    { playerId: "Anna", answer: -1 },
    { playerId: "Peter", answer: 20 },
    { playerId: "Lisa", answer: 10 },
    { playerId: "Jonas", answer: 25 },
  ];
  const myNumericAnswer = { playerId: "ME", answer: Number(userInput) || -1 };
  const mostVotedAnswer = getMostVotedAnswer(question, selectedOption);
  
    function getMostVotedAnswer(
  question: QuestionData | null,
  selectedOption: string | null
): string | null {
  
  if(question?.Type === "multiple-choice" || question?.Type === "who-would-rather" || question?.Type === "opinion-choice"){
  const options = question.Options.split(";").map((opt) => opt.trim());
  const firstOption = options[0];

  const mockSelectedAnswers = [
    { playerId: "Anna", answer: firstOption },
    { playerId: "Peter", answer: firstOption },
    { playerId: "Lisa", answer: firstOption },
    { playerId: "Jonas", answer: firstOption },
  ];

  const mySelectedAnswer = {
    playerId: "ME",
    answer: selectedOption,
  };

  const validAnswers = [...mockSelectedAnswers, mySelectedAnswer].filter(
    (entry): entry is { playerId: string; answer: string } =>
      typeof entry.answer === "string" && entry.answer.trim() !== ""
  );

  const voteCounts: Record<string, number> = {};
  validAnswers.forEach(({ answer }) => {
    voteCounts[answer] = (voteCounts[answer] || 0) + 1;
  });

  if (Object.keys(voteCounts).length === 0) return null;

  const [mostVoted, _] = Object.entries(voteCounts).reduce((a, b) =>
    b[1] > a[1] ? b : a
  );
  console.log("mostvoted: ", mostVoted);
  console.log("first: ", firstOption);

  return mostVoted;
}
  return null;
}
  

  return (
    <div className="App">
      <header className="App-header">
        <div className="app-wrapper text-center">
          <div className="app-wrapper-header"></div>
          {question?.Type === "multiple-choice" && (
            <div className="app-wrapper-center"><div className="results-column mt-3"></div>
              <h2 style={{ textAlign: "center" }}>Ergebnisse multiple-choice</h2>
              <h3>Richtige Antwort:</h3>
              <h3 className="text-success fw-bold">{question["Correct Answer"]}</h3>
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
              <h3>Am meisten gewählt:</h3>
              <h3 className="text-success fw-bold">{mostVotedAnswer}</h3>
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
              <h3>Am meisten gewählt:</h3>
              <h3 className="text-success fw-bold">{mostVotedAnswer}</h3>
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
              <h3>Richtige Antwort:</h3>
              <h3 className="text-success fw-bold">{question["Correct Answer"]}</h3>
              <EstimationResult answers={[...mockNumericAnswers, myNumericAnswer]} correct={Number(question["Correct Answer"])} />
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
              <h3>Richtige Antwort:</h3>
              <h3 className="text-success fw-bold">{question["Correct Answer"]}</h3>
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
              <h3>Richtige Antwort:</h3>
              <h3 className="text-success fw-bold">{question["Correct Answer"]}</h3>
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
