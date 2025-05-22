import React from "react";
import "./App.css";
import "./mixins.scss";
import { Button, Container } from "react-bootstrap";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <div className="app-wrapper mb-5 text-center">
          <div className="header">
            <h1>🎉 Willkommen bei</h1>
            <h1 className="mb-5">QuizzyWhizzy! 🎉</h1>
            <p className="mb-5">Das interaktive Multiplayer Quizspiel</p>
          </div>
          <div className="buttons">
            <Button
              variant="primary"
              style={{ paddingTop: "1.2rem", paddingBottom: "1.2rem" }}
              size="lg"
              className="fw-semibold d-block w-100 my-3"
            >
              Spiel starten
            </Button>
            <Button
              variant="secondary"
              style={{ paddingTop: "1.2rem", paddingBottom: "1.2rem" }}
              size="lg"
              className="fw-semibold d-block w-100 my-2"
            >
              Spiel beitreten
            </Button>
          </div>
        </div>
      </header>
    </div>
  );
}

export default App;
