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
  const playerName = location.state?.playerName || localStorage.getItem("playerName");
  const sessionId = localStorage.getItem("sessionId");
  const role = location.state?.role || localStorage.getItem("role");
  console.log("locationstate",location.state?.role);

  useEffect(() => {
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

      setCurrentQuestion(mappedQuestion);
      console.log("navigate question", role);
      navigate("/lobby/question", {
        state: {
          sessionId,
          playerName,
          question: mappedQuestion,
          role,
        },
      });
      console.log("navigate question", role);
    });
    return () => {
      socket.off("question");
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
  const { results, question} = state;
  

  function handleNext() {
    requestQuestion();
    navigate("/lobby/question", {
        state: {
          sessionId,
          playerName,
          role,
        },
      });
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

      const [mostVoted] = Object.entries(voteCounts).reduce((a, b) =>
        b[1] > a[1] ? b : a
      );

      return mostVoted;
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
                <h3 className="mt-2">Richtige Antwort:</h3>
                <h3 className="text-success fw-bold">
                  {question["Correct Answer"]}
                </h3>
                <MultipleChoiceResult playerAnswers={results} />
                {role === "host" && <ForwardButton onNext={handleNext} />}
              </>
            )}

            {question?.Type === "who-would-rather" && (
              <>
                <h3 className="mt-2">Am meisten gewählt:</h3>
                <h3 className="text-success fw-bold">{mostVotedAnswer}</h3>
                <WhoWouldRatherResult playerAnswers={results} />
                {role === "host" && <ForwardButton onNext={handleNext} />}
              </>
            )}

            {question?.Type === "opinion-choice" && (
              <>
                <h3 className="mt-2">Am meisten gewählt:</h3>
                <h3 className="text-success fw-bold">{mostVotedAnswer}</h3>
                <OpinionChoiceResult
                  optionsstring={question.Options}
                  playerAnswers={results}
                />
                {role === "host" && <ForwardButton onNext={handleNext} />}
              </>
            )}

            {question?.Type === "estimation" && (
              <>
                <h3 className="mt-2">Richtige Antwort:</h3>
                <h3 className="text-success fw-bold">
                  {question["Correct Answer"]}
                </h3>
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
                <h3 className="mt-2">Richtige Antwort:</h3>
                <h3 className="text-success fw-bold">
                  {question["Correct Answer"]}
                </h3>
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
                <h3 className="mt-2">Richtige Antwort:</h3>
                <h3 className="text-success fw-bold">
                  {question["Correct Answer"]}
                </h3>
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
