import { ListGroup } from "react-bootstrap";
import "../mixins.scss";
import "../App.css";
import Button from "react-bootstrap/Button";
import { useNavigate } from "react-router-dom";
import socket from "../socket";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { QuestionData } from "../types/question";
import { getTypeString } from "../types/question";
import { useState } from "react";

export default function ResultPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [, setCurrentQuestion] = useState<QuestionData | null>(null);
  const sessionId = location.state?.sessionId;
  const results: PlayerResult[] = location.state?.results;
  const playerName =
    location.state?.playerName || localStorage.getItem("playerName");
  const role = location.state?.role;

  type PlayerResult = {
    name: string;
    points: number;
  };
  useEffect(() => {
    socket.on("homePage", () => {
      navigate("/");
    });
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

      setCurrentQuestion(mappedQuestion);
      navigate("/lobby/question", {
        state: {
          sessionId,
          playerName,
          question: mappedQuestion,
          role,
        },
      });
    });
    return () => {
      socket.off("question");
    };
  });
  return (
    <div className="App">
      <header className="App-header">
        <div className="app-wrapper text-center">
          <div className="app-wrapper-header"></div>
          <h1>🏆 Ergebnisse</h1>

          <div className="app-wrapper-center">
            <div className="results-column mt-3">
              <div className="scrollable-listgroup">
                <ListGroup className="custom-listgroup">
                  {results.map((player: PlayerResult, index: number) => (
                    <ListGroup.Item
                      key={player.name}
                      className="text-start d-flex justify-content-between align-items-center"
                    >
                      <div>
                        <strong>{index + 1}.</strong> {player.name}
                      </div>
                      <span className="fw-semibold">{player.points} 🏅</span>
                    </ListGroup.Item>
                  ))}
                </ListGroup>
              </div>
            </div>
            {role === "host" && (
              <>
                <Button
                  className="submit-button button-class mt-4 mb-2"
                  onClick={() => {
                    if (sessionId) {
                      socket.emit("nextQuestion");
                    } else console.log("keine Session Id vorhanden");
                  }}
                >
                  ⏭️ Nächste Runde
                </Button>
                <Button
                  className="end-button button-class"
                  onClick={() => {
                    if (sessionId) {
                      socket.emit("homePage");
                      socket.emit("deleteGame", { sessionId });
                    }
                    navigate("/");
                  }}
                >
                  🛑 Spiel beenden
                </Button>
              </>
            )}
          </div>
        </div>
      </header>
    </div>
  );
}
