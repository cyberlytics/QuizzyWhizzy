import React from "react";
import logo from "../logo.svg";
import "../App.css";
import { Button, Container } from "react-bootstrap";
import "../mixins.scss";
import { useNavigate } from "react-router-dom";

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
          <h1>🎉Willkommen bei</h1>
          <h1 className="mb-4">QuizzyWhizzy!</h1>
          <p className="mb-5">Das interaktive Multiplayer Quizspiel</p>
          <Button variant="primary" size="lg" className="d-block w-100 my-2" onClick={handleStartGame}>
            Spiel starten
          </Button>
          <Button variant="secondary" size="lg" className="d-block w-100 my-2" onClick={handleJoinGame}>
            Spiel beitreten
          </Button>
        </div>
      </header>
    </div>
  );

}

export default HomePage;
