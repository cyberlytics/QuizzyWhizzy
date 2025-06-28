import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import MultipleChoiceResult from "../components/MultipleChoiceResult";
import WhoWouldRatherResult from "../components/WhoWouldRatherResult";
import OpinionChoiceResult from "../components/OpinionChoiceResult";
import EstimationResult from "../components/EstimationResult";
import InputResult from "../components/InputResult";
import socket from "../socket";
import { QuestionData, getTypeString } from "../types/question";
import { ForwardButton } from "../components/ForwardButton";
import { Answer } from "../interfaces/Answer";

export default function InterimResultsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [, setCurrentQuestion] = useState<QuestionData | null>(null);
  const playerName =
    location.state?.playerName || localStorage.getItem("playerName");
  const sessionId = localStorage.getItem("sessionId");
  const role = location.state?.role || localStorage.getItem("role");
  const finalResults = location.state?.finalResults;

  useEffect(() => {
    socket.on("resultPage", () => {
      if (finalResults) {
        navigate("/lobby/results", {
          state: {
            sessionId,
            results: finalResults,
            role,
          },
        });
      }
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
      socket.off("resultPage");
    };
  });
  const state = location.state as
    | {
        results: Answer[];
        question: QuestionData;
        role: string;
      }
    | undefined;

  if (!state) {
    return <div>Keine Daten übergeben.</div>;
  }
  const { results, question } = state;

  function handleNext() {
    if (finalResults) {
      socket.emit("resultPage");
    } else {
      requestQuestion();
      navigate("/lobby/question", {
        state: {
          sessionId,
          playerName,
          role,
        },
      });
    }
  }

  function getMostVotedAnswer(
    question: QuestionData | null,
    results: { answer: string | null }[]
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

      const maxVotes = Math.max(...Object.values(voteCounts));

      const topAnswers = Object.entries(voteCounts).filter(
        ([_, count]) => count === maxVotes
      );

      // Wenn es mehr als eine Antwort mit den meisten Stimmen gibt → Unentschieden
      if (topAnswers.length > 1) {
        return "Unentschieden";
      }

      // Ansonsten Antwort mit den meisten Stimmen zurückgeben
      return topAnswers[0][0];
    }

    return null;
  }

  function requestQuestion() {
    if (sessionId) socket.emit("nextQuestion");
  }

  const mostVotedAnswer = getMostVotedAnswer(question, results);

  return (
    <div className="App">
      <header className="App-header">
        <div className="app-wrapper text-center">
          <div className="app-wrapper-center">
            {question?.Type === "multiple-choice" && (
              <>
                <div className="answer-container">
                  <h3 className="answer-label mt-2">Richtige Antwort:</h3>
                  <h3 className="answer-value fw-bold">
                    {question["Correct Answer"]}
                  </h3>
                </div>

                <MultipleChoiceResult playerAnswers={results} />
                {role === "host" && <ForwardButton onNext={handleNext} />}
              </>
            )}

            {question?.Type === "who-would-rather" && (
              <>
                <div className="answer-container">
                  <h3 className="answer-label mt-2">Am meisten gewählt:</h3>
                  <h3 className="answer-value fw-bold">{mostVotedAnswer}</h3>
                </div>

                <WhoWouldRatherResult playerAnswers={results} />
                {role === "host" && <ForwardButton onNext={handleNext} />}
              </>
            )}

            {question?.Type === "opinion-choice" && (
              <>
                <div className="answer-container">
                  <h3 className="answer-label mt-2">Am meisten gewählt:</h3>
                  <h3 className="answer-value fw-bold">{mostVotedAnswer}</h3>
                </div>

                <OpinionChoiceResult
                  optionsstring={question.Options}
                  playerAnswers={results}
                />
                {role === "host" && <ForwardButton onNext={handleNext} />}
              </>
            )}

            {question?.Type === "estimation" && (
              <>
                <div className="answer-container">
                  <h3 className="answer-label">Richtige Antwort:</h3>
                  <h3 className="answer-value">{question["Correct Answer"]}</h3>
                </div>
                <EstimationResult
                  correct={Number(question["Correct Answer"])}
                  playerAnswers={results.map(
                    ({ playerId, name, answer, isCorrect, points }) => ({
                      playerId,
                      name,
                      answer: answer ?? null,
                      isCorrect: isCorrect ?? false,
                      points,
                    })
                  )}
                />
                {role === "host" && <ForwardButton onNext={handleNext} />}
              </>
            )}

            {question?.Type === "freetext" && (
              <>
                <div className="answer-container">
                  <h3 className="answer-label mt-2">Richtige Antwort:</h3>
                  <h3 className="answer-value fw-bold">
                    {question["Correct Answer"]}
                  </h3>
                </div>

                <InputResult
                  correct={question["Correct Answer"]}
                  playerAnswers={results.map(
                    ({ playerId, name, answer, isCorrect, points }) => ({
                      playerId,
                      name,
                      answer,
                      isCorrect: isCorrect ?? false,
                      points: points,
                    })
                  )}
                />
                {role === "host" && <ForwardButton onNext={handleNext} />}
              </>
            )}

            {question?.Type === "emoji-guess" && (
              <>
                <div className="answer-container">
                  <h3 className="answer-label mt-2">Richtige Antwort:</h3>
                  <h3 className="answer-value fw-bold">
                    {question["Correct Answer"]}
                  </h3>
                </div>

                <InputResult
                  correct={question["Correct Answer"]}
                  playerAnswers={results.map(
                    ({ playerId, name, answer, isCorrect, points }) => ({
                      playerId,
                      name,
                      answer,
                      isCorrect: isCorrect ?? false,
                      points: points ?? 0,
                    })
                  )}
                />
                {role === "host" && <ForwardButton onNext={handleNext} />}
              </>
            )}
          </div>
        </div>
      </header>
    </div>
  );
}
