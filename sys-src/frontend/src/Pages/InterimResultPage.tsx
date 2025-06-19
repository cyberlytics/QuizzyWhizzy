// InterimResultsPage.tsx
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";
import MultipleChoiceResult, { ResultEntry } from "../components/MultipleChoiceResult";
import WhoWouldRatherResult from "../components/WhoWouldRatherResult";
import OpinionChoiceResult from "../components/OpinionChoiceResult";
import EstimationResult from "../components/EstimationResult";
import InputResult from "../components/InputResult";
import socket from "../socket";
import { QuestionData } from "../types/question";

export default function InterimResultsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as
    | {
        results: ResultEntry[];
        question: QuestionData;
      }
    | undefined;

  if (!state) {
    return <div>Keine Daten übergeben.</div>;
  }

  const { results, question } = state;
  const sessionId = localStorage.getItem("sessionId");
  const role = localStorage.getItem("role");

  function getMostVotedAnswer(
    question: QuestionData | null,
    results: { answer: string | number }[]
  ): string | null {
    if (
      question?.Type === "who-would-rather" ||
      question?.Type === "multiple-choice" ||
      question?.Type === "opinion-choice"
    ) {
      const voteCounts: Record<string, number> = {};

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
    if (sessionId) socket.emit("nextQuestion", { sessionId });
  }

  const mostVotedAnswer = getMostVotedAnswer(question, results);

  return (
    <div className="App">
      <header className="App-header">
        <div className="app-wrapper text-center">
          {question?.Type === "multiple-choice" && (
            <>
              <h3>Richtige Antwort:</h3>
              <h3 className="text-success fw-bold">{question["Correct Answer"]}</h3>
              <MultipleChoiceResult results={results} />
              {role === "host" && (
              <Button
                className="submit-button mb-1"
                onClick={() => {
                  requestQuestion();
                  navigate("/lobby/question");
                }}
              >
                ⏭️ Weiter
              </Button>
              )}
            </>
          )}

          {question?.Type === "who-would-rather" && (
            <>
              <h3>Am meisten gewählt:</h3>
              <h3 className="text-success fw-bold">{mostVotedAnswer}</h3>
              <WhoWouldRatherResult playerAnswers={results} />
              {role === "host" && (
              <Button
                className="submit-button mb-1"
                onClick={() => {
                  requestQuestion();
                  navigate("/lobby/question");
                }}
              >
                ⏭️ Weiter
              </Button>
              )}
            </>
          )}

          {question?.Type === "opinion-choice" && (
            <>
              <h3>Am meisten gewählt:</h3>
              <h3 className="text-success fw-bold">{mostVotedAnswer}</h3>
              <OpinionChoiceResult optionsstring={question.Options} playerAnswers={results} />
              {role === "host" && (
              <Button
                className="submit-button mb-1"
                onClick={() => {
                  requestQuestion();
                  navigate("/lobby/question");
                }}
              >
                ⏭️ Weiter
              </Button>
              )}
            </>
          )}

          {question?.Type === "estimation" && (
            <>
              <h3>Richtige Antwort:</h3>
              <h3 className="text-success fw-bold">{question["Correct Answer"]}</h3>
              <EstimationResult
                playerAnswers={results.map(({ playerId, playerName, answer }) => ({
                  playerId,
                  playerName,
                  answer: Number(answer), // number erwartet
                }))}
                correct={Number(question["Correct Answer"])}
              />
              {role === "host" && (
              <Button
                className="submit-button mb-1"
                onClick={() => {
                  requestQuestion();
                  navigate("/lobby/question");
                }}
              >
                ⏭️ Weiter
              </Button>
              )}
            </>
          )}

          {question?.Type === "freetext" && (
            <>
              <h3>Richtige Antwort:</h3>
              <h3 className="text-success fw-bold">{question["Correct Answer"]}</h3>
              <InputResult
                correct={question["Correct Answer"]}
                playerAnswers={results.map(({ playerId, playerName, answer }) => ({
                  playerId,
                  playerName,
                  answer: String(answer), // string erwartet
                }))}
              />
              {role === "host" && (
              <Button
                className="submit-button mb-1"
                onClick={() => {
                  requestQuestion();
                  navigate("/lobby/question");
                }}
              >
                ⏭️ Weiter
              </Button>
              )}
            </>
          )}

          {question?.Type === "emoji-guess" && (
            <>
              <h3>Richtige Antwort:</h3>
              <h3 className="text-success fw-bold">{question["Correct Answer"]}</h3>
              <InputResult
                correct={question["Correct Answer"]}
                playerAnswers={results.map(({ playerId, playerName, answer }) => ({
                  playerId,
                  playerName,
                  answer: String(answer), 
                }))}
              />
              {role === "host" && (
              <Button
                className="submit-button mb-1"
                onClick={() => {
                  requestQuestion();
                  navigate("/lobby/question");
                }}
              >
                ⏭️ Weiter
              </Button>
              )}
            </>
          )}
        </div>
      </header>
    </div>
  );
}
