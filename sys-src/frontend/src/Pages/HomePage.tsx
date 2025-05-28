import React from "react";
import logo from "../logo.svg";
import "../App.css";
import { Button, Container } from "react-bootstrap";
import "../mixins.scss";
import { useNavigate } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";

function HomePage() {
  const navigate = useNavigate();

  const handleStartGame = () => {
    navigate("/create");
  };

  const handleJoinGame = () => {
    navigate("/join");
  };

  return (
    <div className="App">
      <header className="App-header">
        <div className="app-wrapper mb-5 text-center">
          <div className="app-wrapper-center">
            <div className="header">
              <h1>🎉 Willkommen bei</h1>
              <h1 className="mb-5">QuizzyWhizzy! 🎉</h1>
              <h3 className="mb-5">Das interaktive Multiplayer- <p><h3>Quizspiel 🎲🥳</h3></p></h3>
              
            </div>
            <div className="buttons">
              <Button
                variant="primary"
                style={{ paddingTop: "1.2rem", paddingBottom: "1.2rem" }}
                size="lg"
                className="button-class fw-semibold d-block w-100 my-3"
                onClick={handleStartGame}
              >
                <i className="bi bi-plus me-2"></i>
                Spiel erstellen
              </Button>
              <Button
                variant="secondary"
                style={{ paddingTop: "1.2rem", paddingBottom: "1.2rem" }}
                size="lg"
                className="button-class fw-semibold d-block w-100 my-2"
                onClick={handleJoinGame}
              >
                <i className="bi bi-person-plus me-2"></i>
                Spiel beitreten
              </Button>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}

export default HomePage;
