import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import CreatePage from "../Pages/CreatePage";

const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
  useNavigate: () => mockNavigate,
}));

describe("CreatePage Component", () => {
  beforeEach(() => {
    mockNavigate.mockClear();
    localStorage.clear();
  });

  test("renders input and disabled submit button initially", () => {
    render(<CreatePage />);

    const input = screen.getByPlaceholderText(/dein nickname/i);
    const button = screen.getByRole("button", { name: /erstellen/i });

    expect(input).toBeInTheDocument();
    expect(button).toBeDisabled();
  });

  test("enables submit button when nickname is entered", async() => {
    render(<CreatePage />);

    const input = screen.getByPlaceholderText(/dein nickname/i);
    const button = screen.getByRole("button", { name: /erstellen/i });
    await waitFor(() => {
      fireEvent.change(input, { target: { value: "Marvin" } });
    });

    expect(button).toBeEnabled();
  });

  test("navigates to /lobby after successful form submission", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve({
            sessionId: "session123",
            playerId: "player123",
            playerName: "Marvin",
            role: "host",
          }),
      })
    ) as jest.Mock;

    render(<CreatePage />);

    const input = screen.getByPlaceholderText(/dein nickname/i);
    const button = screen.getByRole("button", { name: /erstellen/i });
    await waitFor(() => {
      fireEvent.change(input, { target: { value: "Marvin" } });
      fireEvent.click(button);
    });

    await new Promise((r) => setTimeout(r, 0));

    expect(global.fetch).toHaveBeenCalledWith(
      "http://localhost:5000/session/create",
      expect.objectContaining({
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "Marvin" }),
      })
    );

    expect(localStorage.getItem("sessionId")).toBe("session123");
    expect(localStorage.getItem("playerId")).toBe("player123");
    expect(localStorage.getItem("playerName")).toBe("Marvin");
    expect(localStorage.getItem("role")).toBe("host");

    expect(mockNavigate).toHaveBeenCalledWith("/lobby", {
      state: {
        sessionId: "session123",
        playerId: "player123",
        playerName: "Marvin",
        role: "host",
      },
    });
  });
});
