import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import QuestionPage from "../Pages/QuestionPage";


beforeAll(() => {
  jest.spyOn(console, "warn").mockImplementation((msg, ...args) => {
    if (
      typeof msg === "string" &&
      msg.includes("React Router Future Flag Warning")
    ) return;
    console.warn(msg, ...args);
  });
});

function renderWithState(mockState: any) {
  return render(
    <MemoryRouter initialEntries={[{ pathname: "/question", state: mockState }]}>
      <Routes>
        <Route path="/question" element={<QuestionPage />} />
      </Routes>
    </MemoryRouter>
  );
}

beforeEach(() => {
  localStorage.setItem("players", JSON.stringify(["Alice", "Bob"]));
  localStorage.setItem("sessionId", "abc123");
});

test("Multiple-Choice Frage", () => {
  renderWithState({
    question: {
      ID: "1",
      Question: "Was ist 9+10?",
      Type: "multiple-choice",
      TypeString: "Rechnen",
      Options: "19;20;21",
      "Correct Answer": "21",
    },
    role: "player",
  });

  fireEvent.click(screen.getByText("21"));
  fireEvent.click(screen.getByRole("button", { name: /Absenden/i }));
  expect(screen.getByText("Warte auf alle Antworten…")).toBeInTheDocument();
});

test("Who-Would-Rather Frage", () => {
  renderWithState({
    question: {
      ID: "2",
      Question: "Wer würde eher auswandern?",
      Type: "who-would-rather",
      TypeString: "Einschätzen",
      Options: "Alice;Bob",
      "Correct Answer": "",
    },
    role: "player",
  });

  fireEvent.click(screen.getByText("Alice"));
  fireEvent.click(screen.getByRole("button", { name: /Absenden/i }));
  expect(screen.getByText("Warte auf alle Antworten…")).toBeInTheDocument();
});

test("Opinion-Choice Frage", () => {
  renderWithState({
    question: {
      ID: "3",
      Question: "Was ist besser?",
      Type: "opinion-choice",
      TypeString: "Meinung",
      Options: "Pizza;Burger",
      "Correct Answer": "",
    },
    role: "player",
  });

  fireEvent.click(screen.getByText("Pizza"));
  fireEvent.click(screen.getByRole("button", { name: /Absenden/i }));
  expect(screen.getByText("Warte auf alle Antworten…")).toBeInTheDocument();
});

test("Estimation Frage", () => {
  renderWithState({
    question: {
      ID: "4",
      Question: "Welche Note bekommen wir in WAE?",
      Type: "estimation",
      TypeString: "Schätzen",
      Options: "",
      "Correct Answer": "1",
    },
    role: "player",
  });

  fireEvent.change(screen.getByPlaceholderText("Deine Schätzung"), { target: { value: "1" } });
  fireEvent.click(screen.getByRole("button", { name: /Absenden/i }));
  expect(screen.getByText("Warte auf alle Antworten…")).toBeInTheDocument();
});

test("Free-Input Frage", () => {
  renderWithState({
    question: {
      ID: "5",
      Question: "Was ist das beste Bundesland?",
      Type: "freetext",
      TypeString: "Freitext",
      Options: "",
      "Correct Answer": "Bayern",
    },
    role: "player",
  });
  fireEvent.change(screen.getByRole("textbox"), { target: { value: "Bayern" } });
  fireEvent.click(screen.getByRole("button", { name: /Absenden/i }));
  expect(screen.getByText("Warte auf alle Antworten…")).toBeInTheDocument();
});

test("Emoji-Guess Frage", () => {
  renderWithState({
    question: {
      ID: "6",
      Question: "Stadt 🐺🏰",
      Type: "emoji-guess",
      TypeString: "Emoji-Raten",
      Options: "",
      "Correct Answer": "Wolfsburg",
    },
    role: "player",
  });

  fireEvent.change(screen.getByRole("textbox"), { target: { value: "Wolfsburg" } });
  fireEvent.click(screen.getByRole("button", { name: /Absenden/i }));
  expect(screen.getByText("Warte auf alle Antworten…")).toBeInTheDocument();
});
