import { render, screen } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import InterimResultsPage from "../Pages/InterimResultPage";

beforeAll(() => {
  jest.spyOn(console, "warn").mockImplementation((msg, ...args) => {
    if (
      typeof msg === "string" &&
      msg.includes("React Router Future Flag Warning")
    ) return;
    console.warn(msg, ...args);
  });
});

function renderWithState(question: any, role = "player") {
  const mockResults = [
    { playerId: "1", name: "Clara", answer: "4", isCorrect: true, points: 100 },
    { playerId: "2", name: "Leo", answer: "5", isCorrect: false, points: 0 },
  ];

  const locationState = {
    question,
    results: mockResults,
    role,
  };

  render(
    <MemoryRouter initialEntries={[{ pathname: "/interim", state: locationState }]}> 
      <Routes>
        <Route path="/interim" element={<InterimResultsPage />} />
      </Routes>
    </MemoryRouter>
  );
}

test("zeigt Multiple-Choice-Ergebnisse", () => {
  renderWithState({
    ID: "1",
    Question: "Was ist 9 + 10?",
    Type: "multiple-choice",
    TypeString: "Rechnen",
    Options: "19;20;21;22",
    "Correct Answer": "21",
  });

  expect(screen.getByText("Richtige Antwort:")).toBeInTheDocument();
  expect(screen.getByText("21")).toBeInTheDocument();
});

test("Who-Would-Rather Ergebnisse", () => {
  renderWithState({
    ID: "2",
    Question: "Wer würde eher auswandern?",
    Type: "who-would-rather",
    TypeString: "Wer würde eher",
    Options: "Clara;Leo",
    "Correct Answer": "",
  });

  expect(screen.getByText("Am meisten gewählt:")).toBeInTheDocument();
});

test("Opinion-Choice Ergebnisse", () => {
  renderWithState({
    ID: "3",
    Question: "Was ist besser?",
    Type: "opinion-choice",
    TypeString: "Meinung",
    Options: "Pizza;Burger",
    "Correct Answer": "",
  });

  expect(screen.getByText("Am meisten gewählt:")).toBeInTheDocument();
});

test("zeigt Estimation Ergebnisse", () => {
  renderWithState({
    ID: "4",
    Question: "Welche Note bekommen wir in WAE?",
    Type: "estimation",
    TypeString: "Schätzen",
    Options: "",
    "Correct Answer": "1",
  });

  expect(screen.getByText("Richtige Antwort:")).toBeInTheDocument();
  expect(screen.getAllByText("1")).toHaveLength(2);
});

test("Freetext Ergebnisse", () => {
  renderWithState({
    ID: "5",
    Question: "Was ist das beste Bundesland?",
    Type: "freetext",
    TypeString: "Freitext",
    Options: "",
    "Correct Answer": "Bayern",
  });

  expect(screen.getByText("Richtige Antwort:")).toBeInTheDocument();
  expect(screen.getByText("Bayern")).toBeInTheDocument();
});

test("Emoji-Guess Ergebnisse", () => {
  renderWithState({
    ID: "6",
    Question: "Stadt 🐺🏰",
    Type: "emoji-guess",
    TypeString: "Emoji",
    Options: "",
    "Correct Answer": "Wolfsburg",
  });

  expect(screen.getByText("Richtige Antwort:")).toBeInTheDocument();
  expect(screen.getByText("Wolfsburg")).toBeInTheDocument();
});
