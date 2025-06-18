import "../mixins.scss";
import "../App.css";
import Button from "react-bootstrap/Button";
import { useLocation, useNavigate } from "react-router-dom";
import { QuestionData } from "../types/question";
import EstimationResult from "../components/EstimationResult";
import MultipleChoiceResult from "../components/MultipleChoiceResult";
import WhoWouldRatherResult from "../components/WhoWouldRatherResult";
import OpinionChoiceResult from "../components/OpinionChoiceResult";
import InputResult from "../components/InputResult";
import socket from "../socket";

export default function InterimResultsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as
    | {
        results: {
          playerId: string;
          playerName: string;
          answer: string;
          isCorrect?: boolean;
        }[];
        question: QuestionData;
      }
    | undefined;

  if (!state) {
    return <div>Keine Daten übergeben.</div>;
  }

  const { results, question } = state;
  const sessionId = localStorage.getItem("sessionId");
  const mostVotedAnswer = getMostVotedAnswer(question, results);
  console.log("results =", results, "typeof =", typeof results);

  function getMostVotedAnswer(
    question: QuestionData | null,
    results: { playerId: string; playerName: string; answer: string | number }[]
  ): string | null {
    if (
      question?.Type === "who-would-rather" ||
      question?.Type === "multiple-choice" ||
      question?.Type === "opinion-choice"
    ) {
      const voteCounts: Record<string, number> = {};
      console.log("results =", results, "typeof =", typeof results);

      results.forEach(({ answer }) => {
        const key = String(answer).trim();
        if (key !== "") {
          voteCounts[key] = (voteCounts[key] || 0) + 1;
        }
      });

      if (Object.keys(voteCounts).length === 0) return null;

      const [mostVoted] = Object.entries(voteCounts).reduce((a, b) =>
        b[1] > a[1] ? b : a
      );

      return mostVoted;
    }

    return null;
  }

  function requestQuestion() {
    console.log("Sessionid : " + sessionId);
    socket.emit('nextQuestion', { sessionId: sessionId });
  }

  return (
    <div className="App">
      <header className="App-header">
        <div className="app-wrapper text-center">
          <div className="app-wrapper-header"></div>
          {question?.Type === "multiple-choice" && (
            <div className="app-wrapper-center">
              <div className="results-column mt-3"></div>
              <h3>Richtige Antwort:</h3>
              <h3 className="text-success fw-bold">
                {question["Correct Answer"]}
              </h3>
              <MultipleChoiceResult
                correct={question["Correct Answer"]}
                optionsstring={question.Options}
                playerAnswers={[
                  ...results.map(({ playerId, playerName, answer }) => ({
                    playerId,
                    playerName,
                    answer,
                  })),
                ]}
              />
              <Button
                className="submit-button button-class mb-1"
                onClick={() => {
                  requestQuestion();
                  navigate("/lobby/question");
                }}
              >
                ⏭️ Weiter
              </Button>
            </div>
          )}
          {question?.Type === "who-would-rather" && (
            <div className="app-wrapper-center">
              <div className="results-column mt-3"></div>
              <h3>Am meisten gewählt:</h3>
              <h3 className="text-success fw-bold">{mostVotedAnswer}</h3>
              <WhoWouldRatherResult playerAnswers={results} />
              <Button
                className="submit-button button-class mb-1"
                onClick={() => {
                  requestQuestion();
                  navigate("/lobby/question");
                }}
              >
                ⏭️ Weiter
              </Button>
            </div>
          )}
          {question?.Type === "opinion-choice" && (
            <div className="app-wrapper-center">
              <div className="results-column mt-3"></div>
              <h3>Am meisten gewählt:</h3>
              <h3 className="text-success fw-bold">{mostVotedAnswer}</h3>
              <OpinionChoiceResult
                optionsstring={question.Options}
                playerAnswers={results}
              />
              <Button
                className="submit-button button-class mb-1"
                onClick={() => {
                  requestQuestion();
                  navigate("/lobby/question");
                }}
              >
                ⏭️ Weiter
              </Button>
            </div>
          )}
          {question?.Type === "estimation" && (
            <div className="app-wrapper-center">
              <div className="results-column mt-3"></div>
              <h3>Richtige Antwort:</h3>
              <h3 className="text-success fw-bold">
                {question["Correct Answer"]}
              </h3>
              <EstimationResult
                playerAnswers={results.map(
                  ({ playerId, playerName, answer }) => ({
                    playerId,
                    playerName,
                    answer: Number(answer),
                  })
                )}
                correct={Number(question["Correct Answer"])}
              />
              <Button
                className="submit-button button-class mb-1"
                onClick={() => {
                  requestQuestion();
                  navigate("/lobby/question");
                }}
              >
                ⏭️ Weiter
              </Button>
            </div>
          )}
          {question?.Type === "freetext" && (
            <div className="app-wrapper-center">
              <div className="results-column mt-3"></div>
              <h3>Richtige Antwort:</h3>
              <h3 className="text-success fw-bold">
                {question["Correct Answer"]}
              </h3>
              <InputResult
                correct={question["Correct Answer"]}
                playerAnswers={results.map(
                  ({ playerId, playerName, answer }) => ({
                    playerId,
                    playerName,
                    answer,
                  })
                )}
              />

              <Button
                className="submit-button button-class mb-1"
                onClick={() => {
                  requestQuestion();
                  navigate("/lobby/question");
                }}
              >
                ⏭️ Weiter
              </Button>
            </div>
          )}
          {question?.Type === "emoji-guess" && (
            <div className="app-wrapper-center">
              <div className="results-column mt-3"></div>
              <h3>Richtige Antwort:</h3>
              <h3 className="text-success fw-bold">
                {question["Correct Answer"]}
              </h3>
              <InputResult
                correct={question["Correct Answer"]}
                playerAnswers={results.map(
                  ({ playerId, playerName, answer }) => ({
                    playerId,
                    playerName,
                    answer,
                  })
                )}
              />

              <Button
                className="submit-button button-class mb-1"
                onClick={() => {
                  requestQuestion();
                  navigate("/lobby/question");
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
