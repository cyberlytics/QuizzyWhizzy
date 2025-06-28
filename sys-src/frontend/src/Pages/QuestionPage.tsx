import { useRef, useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Form from "react-bootstrap/Form";
import { useNavigate } from "react-router-dom";
import "../mixins.scss";
import "../App.css";
import { Col, Row, Spinner } from "react-bootstrap";
import { QuestionData, getTypeString } from "../types/question";
import TimerBar from "../components/TimerBar";
import socket from "../socket";
import { useLocation } from "react-router-dom";
import { SubmitAnswerButton } from "../components/ForwardButton";

export default function QuestionPage() {
  const navigate = useNavigate();
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [userInput, setUserInput] = useState("");
  const [players, setPlayers] = useState<string[]>([]);
  const [isWaiting, setIsWaiting] = useState(false);
  const finalResultsRef = useRef<PlayerResult[] | null>(null);

  const location = useLocation();
  const sessionId = localStorage.getItem("sessionId");
  const role = location.state?.role || localStorage.getItem("role");
  const questionFromState = location.state?.question as
    | QuestionData
    | undefined;
  const [question, setQuestion] = useState<QuestionData | null>(
    questionFromState || null
  );
  type PlayerResult = {
    name: string;
    points: number;
  };

  useEffect(() => {
    const storedPlayers = localStorage.getItem("players");
    if (storedPlayers) {
      setPlayers(JSON.parse(storedPlayers));
    }
    if (!question) {
      socket.on("question", (dataFromBackend) => {
        const mappedQuestion: QuestionData = {
          ID: dataFromBackend._id,
          Question: dataFromBackend.questionText,
          QuestionMedia: dataFromBackend.questionMedia,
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
    }

    // Wenn Ergebnisse vom Backend erhalten, dann navigiere zu den Zwischenergebnissen

    socket.on("results", (results) => {
      navigate("/lobby/interimResult", {
        state: {
          results,
          question,
          role,
          finalResults: finalResultsRef.current,
        },
      });

      setIsWaiting(false);
    });

    socket.on("finalResults", (data: any[]) => {
      console.log("Data: ", data);

      const results: PlayerResult[] = data.map((p) => ({
        name: p.name,
        points: p.points,
      }));

      const sortedResults = results.sort((a, b) => b.points - a.points);

      // Speichern, aber noch NICHT zur ResultPage navigieren
      finalResultsRef.current = sortedResults;
    });

    return () => {
      socket.off("results");
      socket.off("question");
      socket.off("finalResults");
    };
  }, [navigate, question, sessionId, role]);

  function handleSocketEmit(playerAnswer: string | null) {
    socket.emit("answer", {
      answer: playerAnswer,
    });
    setIsWaiting(true);
  }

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
                  <p>
                    {question?.Question}
                    {question?.Type === "emoji-guess" &&
                      question.QuestionMedia && (
                        <span
                          style={{ fontSize: "2rem", marginLeft: "0.5rem" }}
                        >
                          {question.QuestionMedia}
                        </span>
                      )}
                  </p>
                </Col>
              </Row>
            </div>
          </div>
          <TimerBar
            duration={15}
            onComplete={() => {
              socket.emit("answer", {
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
                <SubmitAnswerButton
                  answer={selectedOption}
                  onSubmit={handleSocketEmit}
                />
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
                <SubmitAnswerButton
                  answer={selectedOption}
                  onSubmit={handleSocketEmit}
                />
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
                <SubmitAnswerButton
                  answer={selectedOption}
                  onSubmit={handleSocketEmit}
                />
              </>
            )}
            {/* estimation */}
            {question?.Type === "estimation" && (
              <div className="estimation-wrapper">
                <Form.Control
                  type="text"
                  className="input-field estimation-input w-100 mb-4 d-block mx-auto text-center"
                  placeholder="Deine Schätzung"
                  inputMode="decimal" //Zahlentastatur anzeigen
                  value={userInput}
                  onChange={(e) => {
                    const value = e.target.value;
                    // Erlaube nur Ziffern und genau ein Komma
                    if (/^\d*(,\d*)?$/.test(value) || value === "") {
                      setUserInput(value);
                    }
                  }}
                />
                <SubmitAnswerButton
                  answer={userInput}
                  onSubmit={handleSocketEmit}
                />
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
                <SubmitAnswerButton
                  answer={userInput}
                  onSubmit={handleSocketEmit}
                />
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
                <SubmitAnswerButton
                  answer={userInput}
                  onSubmit={handleSocketEmit}
                />
              </div>
            )}
            {/* Spinner */}
            {isWaiting && (
              <div className="waiting-overlay">
                <div className="waiting-box text-center">
                  <Spinner
                    style={{ width: "5rem", height: "5rem" }}
                    animation="border"
                    role="status"
                    variant="info"
                    className="mb-3"
                  />
                  <p className="fw-bold fs-5">Warte auf alle Antworten…</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>
    </div>
  );
}
