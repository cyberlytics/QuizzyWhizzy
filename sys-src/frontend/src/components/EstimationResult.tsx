import { EstimationResultProps } from "../interfaces/EstimationResultProps";
import { ListGroup } from "react-bootstrap";

export default function EstimationResult({ playerAnswers: answers, correct }: EstimationResultProps) {
    const allValues = [...answers.map((a) => a.answer), correct];
    const minValue = Math.min(...allValues);
    const maxValue = Math.max(...allValues);
    const range = maxValue - minValue;
    const extendedMin = minValue - range * 0.1;
    const extendedMax = maxValue + range * 0.1;

    const getPercent = (value: number) =>
        ((value - extendedMin) / (extendedMax - extendedMin)) * 100;
        return (
          <div>
            <div style={{ width: "90%", margin: "30px auto", position: "relative" }}>
              {/* Balken */}
              <div
                style={{
                  position: "relative",
                  height: "max(10px, 1vh)",
                  backgroundColor: "#ddd",
                  borderRadius: 5,
                }}
              >
              
                {/* Spielerantworten Ball*/}
                {answers.map(({ playerName, answer }) => {
                  const leftPercent = getPercent(answer);
                  return (
                    <div
                      key={playerName}
                      style={{
                        position: "absolute",
                        top: "50%",
                        transform: "translate(-50%, -50%)",
                        left: `calc(${leftPercent}%)`,
                      }}
                    >
                      <div
                        style={{
                          width: "10px",
                          height: "20px",
                          backgroundColor: "blue",
                          borderRadius: "50%",
                        }}
                      />
                    </div>
                  );
                })}

                {/* Richtige Antwort Ball*/}
                <div
                  style={{
                    position: "absolute",
                        top: "50%",
                        transform: "translate(-50%, -50%)",
                        left: `calc(${getPercent(correct)}%)`,
                        color: "green",
                  }}
                >
                
                  <div
                    style={{
                      width: "10px",
                      height: "20px",
                      backgroundColor: "green",
                      borderRadius: "50%",
                    }}
                  />
                </div>
              </div>
              {/* Spielerantworten Text*/}
              {answers.map(({ playerName, answer }) => {
                const leftPercent = getPercent(answer);
                return (
                  <div
                    key={playerName}
                    style={{
                      position: "absolute",
                      top: "200%",
                      transform: "translateX(-50%)",
                      left: `calc(${leftPercent}%)`,
                    }}
                  >
                    <div  style={{ fontSize: 12, height: "10%" }}>{playerName}</div>
                  </div>
                );
              })}

              {/* Richtige Antwort Text */}
              <div
                style={{
                  position: "absolute",
                      top: "200%",
                      transform: "translateX(-50%)",
                      left: `calc(${getPercent(correct)}%)`,
                      color: "green",
                }}
              >
                <div style={{ fontSize: 12 }}>{correct}</div>
              </div>
            </div>
              
            <div>
              
              <h5 className="mt-5">Spielerantworten</h5>
              <ListGroup className="custom-listgroup mb-4">
                {answers.map(({ playerName, answer }, index) => {
                  const isCorrect = answer === correct;
                  return (
                    <ListGroup.Item
                      key={index}
                      className="d-flex justify-content-between align-items-center"
                    >
                      <span className="text-start" style={{ width: "33%" }}>{playerName}</span>
                      <span className="text-center" style={{ width: "33%" }}>{answer}</span>
                      <span className="text-end" style={{ width: "33%", color: isCorrect ? "green" : "red" }}>
                        {isCorrect ? "✅ Richtig" : "❌ Falsch"}
                      </span>
                    </ListGroup.Item>
                  );
                })}
              </ListGroup>
            </div>
          </div>
        );
}