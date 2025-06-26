import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import QuestionPage from "../Pages/QuestionPage";
import React from "react";

// 👇 globale Variable für useLocation-Mock
let locationState: any = {
  question: null,
  role: "player",
};

const mockNavigate = jest.fn();

// Mock für react-router-dom
jest.mock("react-router-dom", () => {
  const actual = jest.requireActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    useLocation: () => ({ state: locationState }),
  };
});

// Mock für TimerBar-Komponente
jest.mock("../components/TimerBar", () => ({
  __esModule: true,
  default: ({ onComplete }: { onComplete: () => void }) => {
    React.useEffect(() => {
      onComplete();
    }, [onComplete]);
    return <div>TimerBar</div>;
  },
}));

// Mock für ForwardButton-Komponente
jest.mock("../components/ForwardButton", () => ({
  SubmitAnswerButton: ({ onSubmit, answer }: any) => (
    <button onClick={() => onSubmit(answer)}>Absenden</button>
  ),
}));

// Hilfsfunktion fürs Rendern mit Router
function renderWithRouter(ui: React.ReactElement) {
  return render(<MemoryRouter>{ui}</MemoryRouter>);
}

// Basisfrage zur Wiederverwendung
const baseQuestion = {
  ID: "1",
  Question: "Was ist 2+2?",
  Type: "",
  TypeString: "Rechnen",
  Options: "4;5;6",
  "Correct Answer": "4",
};

describe("QuestionPage", () => {
  beforeEach(() => {
    localStorage.setItem("players", JSON.stringify(["Alice", "Bob"]));
    localStorage.setItem("sessionId", "abc123");
  });

  test("zeigt Multiple-Choice-Frage und erlaubt Antwortauswahl", () => {
    locationState = {
      question: { ...baseQuestion, Type: "multiple-choice" },
      role: "player",
    };

    renderWithRouter(<QuestionPage />);
    fireEvent.click(screen.getByText("4"));
    fireEvent.click(screen.getByText("Absenden"));
    expect(screen.getByText("Warte auf alle Antworten…")).toBeInTheDocument();
  });

  test("zeigt Who-Would-Rather-Frage und erlaubt Antwortauswahl", () => {
    locationState = {
      question: { ...baseQuestion, Type: "who-would-rather", Options: "" },
      role: "player",
    };

    renderWithRouter(<QuestionPage />);
    fireEvent.click(screen.getByText("Alice"));
    fireEvent.click(screen.getByText("Absenden"));
    expect(screen.getByText("Warte auf alle Antworten…")).toBeInTheDocument();
  });

  test("zeigt Opinion-Choice-Frage und erlaubt Antwortauswahl", () => {
    locationState = {
      question: { ...baseQuestion, Type: "opinion-choice" },
      role: "player",
    };

    renderWithRouter(<QuestionPage />);
    fireEvent.click(screen.getByText("5"));
    fireEvent.click(screen.getByText("Absenden"));
    expect(screen.getByText("Warte auf alle Antworten…")).toBeInTheDocument();
  });

  test("zeigt Estimation-Frage und erlaubt Texteingabe", () => {
    locationState = {
      question: { ...baseQuestion, Type: "estimation" },
      role: "player",
    };

    renderWithRouter(<QuestionPage />);
    fireEvent.change(screen.getByPlaceholderText("Deine Schätzung"), {
      target: { value: "42" },
    });
    fireEvent.click(screen.getByText("Absenden"));
    expect(screen.getByText("Warte auf alle Antworten…")).toBeInTheDocument();
  });

  test("zeigt FreeText-Frage und erlaubt Texteingabe", () => {
    locationState = {
      question: { ...baseQuestion, Type: "freetext" },
      role: "player",
    };

    renderWithRouter(<QuestionPage />);
    fireEvent.change(screen.getByPlaceholderText("Deine Antwort"), {
      target: { value: "Antwort" },
    });
    fireEvent.click(screen.getByText("Absenden"));
    expect(screen.getByText("Warte auf alle Antworten…")).toBeInTheDocument();
  });

  test("zeigt Emoji-Guess-Frage und erlaubt Texteingabe", () => {
    locationState = {
      question: { ...baseQuestion, Type: "emoji-guess" },
      role: "player",
    };

    renderWithRouter(<QuestionPage />);
    fireEvent.change(screen.getByPlaceholderText("Deine Antwort"), {
      target: { value: "😀" },
    });
    fireEvent.click(screen.getByText("Absenden"));
    expect(screen.getByText("Warte auf alle Antworten…")).toBeInTheDocument();
  });
});
