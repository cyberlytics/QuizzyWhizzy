import React from "react";
import logo from "../logo.svg";
import "../App.css";
import { Button, Container } from "react-bootstrap";

function HomePage() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <Container className="mt-5 text-center">
          <h1>Willkommen bei QuizzyWhizzy 🎉</h1>
          <Button variant="primary">Session starten</Button>
        </Container>
      </header>
    </div>
  );
}

export default HomePage;
