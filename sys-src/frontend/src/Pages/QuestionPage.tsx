import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import "../mixins.scss";
import "../App.css";
import { Col, Container, Row } from "react-bootstrap";
import Papa from "papaparse";
import { QuestionData } from "../types/question";
import TimerBar from "../components/TimerBar";

export default function QuestionPage() {
  const navigate = useNavigate();
  const [question, setQuestion] = useState<QuestionData | null>(null); //save random question for testing
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [userInput, setUserInput] = useState("");

  const players = ["Anna", "Peter", "Lisa", "Jonas", "Lena", "Tim", "Annalena"];

  //randomize questions for testing
  useEffect(() => {
    fetch("/data/questions.csv")
      .then((response) => response.text())
      .then((csvText) => {
        const parsed = Papa.parse<QuestionData>(csvText, {
          header: true,
          skipEmptyLines: true,
        });
        const questions = parsed.data;
        const randomIndex = Math.floor(Math.random() * questions.length);
        setQuestion(questions[randomIndex]);
      });
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <div className="app-wrapper text-center">
          <div className="app-wrapper-header">
            <div className="question-block">
              <Row className="custom-grid-row align-items-center align-items-stretch w-100">
                <Col
                  xs={3}
                  className="custom-grid-cell custom-grid-left text-center"
                >
                  <p>{question?.TypeString}</p>
                </Col>
                <Col xs={9} className="custom-grid-cell">
                  <p>{question?.Question || "Frage wird geladen..."}</p>
                </Col>
              </Row>
            </div>
          </div>
          <TimerBar
            duration={15}
            onComplete={() => {
              console.log("move forward to next question");
            }}
          />
          <div className="app-wrapper-center">
            {/* Multiple-Choice */}
            {question?.Type === "multiple-choice" && question.Options && (
              <>
                <div className="button-grid mb-4">
                  {question.Options.split(";").map((option, index) => {
                    const trimmedOption = option.trim(); //make sure that there are no blank spaces
                    const isSelected = selectedOption === trimmedOption;
                    return (
                      <button
                        key={index}
                        className={`mc-btn fw-normal ${
                          isSelected ? "selected" : ""
                        }`}
                        onClick={() => setSelectedOption(trimmedOption)}
                      >
                        {trimmedOption}
                      </button>
                    );
                  })}
                </div>
                <Button
                  className="button-class submit-button"
                  disabled={!selectedOption}
                  onClick={() => {
                    navigate("/interimResult", { state: { question, selectedOption, userInput } });// Muss geändert werden, zu abfrage ob jeder Spieler geantwortet hat und dann weiter
                    const confirmed = window.confirm(
                      `Antwort "${selectedOption}" absenden`
                    );
                  }}
                >
                  ✅ Absenden
                </Button>
              </>
            )}

            {/* Who would rather */}
            {question?.Type === "who-would-rather" && (
              <>
                <div className="player-grid scrollable-listgroup mb-4">
                  {players.map((name, index) => {
                    const isSelected = selectedOption === name;
                    return (
                      <button
                        key={index}
                        className={`mc-btn ${isSelected ? "selected" : ""}`}
                        onClick={() => setSelectedOption(name)}
                      >
                        {name}
                      </button>
                    );
                  })}
                </div>

                <Button
                  className="button-class submit-button"
                  disabled={!selectedOption}
                  onClick={() => {
                    navigate("/interimResult", { state: { question, selectedOption, userInput } });// Muss geändert werden, zu abfrage ob jeder Spieler geantwortet hat und dann weiter
                    const confirmed = window.confirm(
                      `Antwort "${selectedOption}" absenden`
                    );
                  }}
                >
                  ✅ Absenden
                </Button>
              </>
            )}
            {/* Opinion Choice */}
            {question?.Type === "opinion-choice" && (
              <>
                <div className="button-grid mb-4">
                  {question.Options.split(";").map((option, index) => {
                    const trimmedOption = option.trim();
                    const isSelected = selectedOption === trimmedOption;
                    return (
                      <button
                        key={index}
                        className={`mc-btn fw-normal ${
                          isSelected ? "selected" : ""
                        }`}
                        onClick={() => setSelectedOption(trimmedOption)}
                      >
                        {trimmedOption}
                      </button>
                    );
                  })}
                </div>

                <Button
                  className="button-class submit-button"
                  disabled={!selectedOption}
                  onClick={() => {
                    navigate("/interimResult", { state: { question, selectedOption, userInput } });// Muss geändert werden, zu abfrage ob jeder Spieler geantwortet hat und dann weiter
                    const confirmed = window.confirm(
                      `Antwort "${selectedOption}" absenden`
                    );
                  }}
                >
                  ✅ Absenden
                </Button>
              </>
            )}
            {/* estimation */}
            {question?.Type === "estimation" && (
              <div className="estimation-wrapper">
                <Form.Control
                  type="text"
                  className="input-field estimation-input w-100 mb-4 d-block mx-auto text-center"
                  placeholder="Deine Schätzung"
                  inputMode="decimal" //only allow numbers , .
                  value={userInput}
                  
                  onChange={(e) => setUserInput(e.target.value)}
                />

                <Button
                  className="submit-button button-class mt-4"
                  disabled={!userInput}
                  onClick={() => {
                    navigate("/interimResult", { state: { question, selectedOption, userInput } });// Muss geändert werden, zu abfrage ob jeder Spieler geantwortet hat und dann weiter
                    const confirmed = window.confirm(
                      `Antwort "${userInput}" absenden`
                    );
                  }}
                >
                  ✅ Absenden
                </Button>
              </div>
            )}

            {/* free-input */}
            {question?.Type === "free-input" && (
              <div className="estimation-wrapper">
                <Form.Control
                  type="text"
                  className="input-field free-input w-100 mb-4 d-block mx-auto text-center"
                  placeholder="Deine Antwort"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                />

                <Button
                  className="submit-button button-class mt-4"
                  disabled={!userInput}
                  onClick={() => {
                    navigate("/interimResult", { state: { question, selectedOption, userInput } });// Muss geändert werden, zu abfrage ob jeder Spieler geantwortet hat und dann weiter
                    const confirmed = window.confirm(
                      `Antwort "${userInput}" absenden`
                    );
                  }}
                >
                  ✅ Absenden
                </Button>
              </div>
            )}
            {/* emoji-guess */}
            {question?.Type === "emoji-guess" && (
              <div className="estimation-wrapper">
                <Form.Control
                  type="text"
                  className="input-field free-input w-100 mb-4 d-block mx-auto text-center"
                  placeholder="Deine Antwort"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                />

                <Button
                  className="submit-button button-class mt-4"
                  disabled={!userInput}
                  onClick={() => {
                    navigate("/interimResult", { state: { question, selectedOption, userInput } });// Muss geändert werden, zu abfrage ob jeder Spieler geantwortet hat und dann weiter
                    const confirmed = window.confirm(
                      `Antwort "${userInput}" absenden`
                    );
                  }}
                >
                  ✅ Absenden
                </Button>
              </div>
            )}
          </div>
        </div>
      </header>
    </div>
  );
}
