import { render, screen, within } from "@testing-library/react";
import EstimationResult from "../components/EstimationResult";
import { EstimationResultProps } from "../interfaces/EstimationResultProps";

describe("EstimationResult Component", () => {
  const mockAnswers: EstimationResultProps["playerAnswers"] = [
    {
      playerId: "1",
      name: "Anna",
      answer: "10",
      isCorrect: true,
      points: 5,
    },
    {
      playerId: "2",
      name: "Peter",
      answer: "20",
      isCorrect: false,
      points: 0,
    },
    {
      playerId: "3",
      name: "Lisa",
      answer: null,
      isCorrect: false,
      points: 0,
    },
  ];

  const correctAnswer = 15;

  test("renders heading and list entries correct", () => {
    const props: EstimationResultProps = {
      playerAnswers: mockAnswers,
      correct: correctAnswer,
    };

    render(<EstimationResult {...props} />);

    expect(screen.getByText("Spielerantworten")).toBeInTheDocument();

    mockAnswers.forEach(({ name, answer, isCorrect, points }) => {
      const row = screen.getAllByText(name).find((el) => el.tagName.toLowerCase() === "span")?.closest(".list-group-item");
      expect(row).toBeTruthy();
      const utils = within(row as HTMLElement);

      expect(utils.getByText(name)).toBeInTheDocument();
      if (answer !== null) {
        expect(utils.getByText(answer)).toBeInTheDocument();
      }
      expect(utils.getByText(`${points} P`)).toBeInTheDocument();

      const statusText = isCorrect ? "✅ Richtig" : "❌ Falsch";
      const statusElement = utils.getByText(statusText);
      expect(statusElement).toBeInTheDocument();
      expect(statusElement).toHaveStyle(`color: ${isCorrect ? "green" : "red"}`);
    });
  });
});
