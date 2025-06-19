import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { useNavigate } from "react-router-dom";
import "../mixins.scss";
import "../App.css";
import { Col, Row } from "react-bootstrap";
import { QuestionData, getTypeString } from "../types/question";
import TimerBar from "../components/TimerBar";
import socket from "../socket";
import { useLocation } from "react-router-dom";

export default function QuestionPage() {
  const navigate = useNavigate();
  const [question, setQuestion] = useState<QuestionData | null>(null);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [userInput, setUserInput] = useState("");
  const [players, setPlayers] = useState<string[]>([]);

  const location = useLocation();
  const sessionId = localStorage.getItem("sessionId");
  const playerId = location.state?.playerId;

  type PlayerResult = {
    name: string;
    points: number;
  };

  useEffect(() => {
    const storedPlayers = localStorage.getItem("players");
    if (storedPlayers) {
      setPlayers(JSON.parse(storedPlayers));
    }
    // Frage vom Server erhalten
    socket.on("question", (dataFromBackend) => {
      const mappedQuestion: QuestionData = {
        ID: dataFromBackend._id,
        Question: dataFromBackend.questionText,
        Type: dataFromBackend.type,
        TypeString: getTypeString(dataFromBackend.type),
        Options:
          dataFromBackend.options
            ?.map((opt: { text: any }) => opt.text)
            .join(";") || "",
        "Correct Answer": dataFromBackend.correctAnswers?.[0] || "",
      };

      setQuestion(mappedQuestion);
    });
    
    // Wenn Ergebnisse vom Backend erhalten, dann navigiere zu den Zwischenergebnissen
    socket.on("results", (results) => {
      navigate("/interimResult", { state: { results, question } });
    });
    socket.on("finalresults", (data: { players: PlayerResult[] }) => {
      // Spieler nach Punkten absteigend sortieren
      const sortedResults = data.players.sort(
        (a: PlayerResult, b: PlayerResult) => b.points - a.points
      );
      navigate("/resultPage", { state: { sessionId, results: sortedResults } });
    });

    // Cleanup, wenn Komponente entladen wird
    return () => {
      socket.off("results");
      socket.off("question");
      socket.off("finalresults");
    };
  }, [navigate, question, sessionId]);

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
              socket.emit("answer", {
                sessionId,
                playerId,
                answer: selectedOption || userInput,
              });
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
                    socket.emit("answer", {
                      sessionId,
                      playerId,
                      answer: selectedOption,
                    });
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
                    socket.emit("answer", {
                      sessionId,
                      playerId,
                      answer: selectedOption,
                    });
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
                    socket.emit("answer", {
                      sessionId,
                      playerId,
                      answer: selectedOption,
                    });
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
                    socket.emit("answer", {
                      sessionId,
                      playerId,
                      answer: userInput,
                    });
                  }}
                >
                  ✅ Absenden
                </Button>
              </div>
            )}

            {/* free-input */}
            {question?.Type === "freetext" && (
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
                    socket.emit("answer", {
                      sessionId,
                      playerId,
                      answer: userInput,
                    });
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
                    socket.emit("answer", {
                      sessionId,
                      playerId,
                      answer: userInput,
                    });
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
