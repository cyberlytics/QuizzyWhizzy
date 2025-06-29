import { render, screen } from "@testing-library/react";
import OpinionChoiceResult from "../components/OpinionChoiceResult";
import { Answer } from "../interfaces/Answer";

describe("OpinionChoiceResult", () => {
    test("zeigt leere gruppe korrekt an", () => {
      const answers: Answer[] = [
        { playerId: "1", name: "Clara", answer: "Pizza", isCorrect: false, points: 20 },
      ];

      render(<OpinionChoiceResult optionsstring="Pizza;Burger" playerAnswers={answers} />);

      expect(screen.getByText("Clara")).toBeInTheDocument();
      expect(screen.queryByText("Leo")).not.toBeInTheDocument();
      expect(screen.getByText("Keine Antworten für Burger.")).toBeInTheDocument();
    });

    test("zeigt Fehlermeldung bei nicht 2 Optionen", () => {
      const answers: Answer[] = [
        { playerId: "1", name: "Clara", answer: "Pizza", isCorrect: false, points: 10 },
      ];

      render(<OpinionChoiceResult optionsstring="NurEineOption" playerAnswers={answers} />);

      expect(
        screen.getByText("Fehler: Opinion-Choice-Fragen benötigen genau zwei Optionen.")
      ).toBeInTheDocument();
    });
});