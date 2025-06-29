import { render, screen, fireEvent } from "@testing-library/react";
import ResultPage from "../Pages/ResultPage";
import { MemoryRouter } from "react-router-dom";

beforeAll(() => {
  jest.spyOn(console, "warn").mockImplementation((msg, ...args) => {
    if (
      typeof msg === "string" &&
      msg.includes("React Router Future Flag Warning")
    ) return;
    console.warn(msg, ...args);
  });
});

describe("ResultPage", () => {
  test("zeigt Spielergebnisse korrekt an", () => {
    render(
      <MemoryRouter
        initialEntries={[
          {
            pathname: "/lobby/result",
            state: {
              sessionId: "abc",
              playerName: "Host",
              results: [
                { name: "Clara", points: 100 },
                { name: "Leo", points: 50 },
              ],
              role: "host",
            },
          },
        ]}
      >
        <ResultPage />
      </MemoryRouter>
    );

    expect(screen.getByText("🏆 Ergebnisse")).toBeInTheDocument();

    expect(screen.getByText((_, e) => e?.textContent === "1. Clara")).toBeInTheDocument();
    expect(screen.getByText((_, e) => e?.textContent === "100 🏅")).toBeInTheDocument();

    expect(screen.getByText((_, e) => e?.textContent === "2. Leo")).toBeInTheDocument();
    expect(screen.getByText((_, e) => e?.textContent === "50 🏅")).toBeInTheDocument();
  });

  test("zeigt Buttons für den Host an", () => {
    render(
      <MemoryRouter
        initialEntries={[
          {
            pathname: "/lobby/result",
            state: {
              sessionId: "abc",
              playerName: "Host",
              results: [],
              role: "host",
            },
          },
        ]}
      >
        <ResultPage />
      </MemoryRouter>
    );

    expect(screen.getByRole("button", { name: /nächste runde/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /spiel beenden/i })).toBeInTheDocument();
  });

  test("zeigt keine Buttons an wenn nicht host", () => {
    render(
      <MemoryRouter
        initialEntries={[
          {
            pathname: "/lobby/result",
            state: {
              sessionId: "abc",
              playerName: "Spieler",
              results: [],
              role: "player",
            },
          },
        ]}
      >
        <ResultPage />
      </MemoryRouter>
    );

    expect(screen.queryByRole("button", { name: /nächste runde/i })).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /spiel beenden/i })).not.toBeInTheDocument();
  });
});
