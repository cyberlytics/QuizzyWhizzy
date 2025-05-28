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

export default function QuestionPage() {
  const navigate = useNavigate();
  const [question, setQuestion] = useState<QuestionData | null>(null); //hier wird aktuell zufällig ausgewählte Frage gespeichert

  // zum Testen werden Fragen zufällig aus dem Datensatz ausgewählt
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
        <div className="app-wrapper mb-5 text-center">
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
          <div className="app-wrapper-center">
            {/* UI für Multiple-Choice Fragen */}
            {question?.Type === "multiple-choice" && question.Options && (
              <div className="button-grid">
                {question.Options.split(";").map((option, index) => (
                  <button
                    key={index}
                    className="mc-btn fw-normal"
                    onClick={() => console.log("Antwort gewählt:", option)}
                  >
                    {option.trim()}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>
    </div>
  );
}
