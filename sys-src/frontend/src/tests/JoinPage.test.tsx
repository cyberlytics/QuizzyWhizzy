import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import JoinPage from "../Pages/JoinPage";

const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
  useNavigate: () => mockNavigate,
}));

describe("JoinGame Component", () => {
  beforeEach(() => {
    mockNavigate.mockClear();
    localStorage.clear();
  });

  test("render inputs and disabled submit button", () => {
    render(<JoinPage />);

    const gameCodeInput = screen.getByPlaceholderText(/beitrittscode/i);
    const nicknameInput = screen.getByPlaceholderText(/dein nickname/i);
    const button = screen.getByRole("button", { name: /beitreten/i });

    expect(gameCodeInput).toBeInTheDocument();
    expect(nicknameInput).toBeInTheDocument();
    expect(button).toBeDisabled();
  });

  test("enable submit button when both inputs are filled",async () => {
    render(<JoinPage />);

    const gameCodeInput = screen.getByPlaceholderText(/beitrittscode/i);
    const nicknameInput = screen.getByPlaceholderText(/dein nickname/i);
    const button = screen.getByRole("button", { name: /beitreten/i });
    await waitFor(() => {
      fireEvent.change(gameCodeInput, { target: { value: "ABC123" } });
      fireEvent.change(nicknameInput, { target: { value: "Marvin" } });
    });

    expect(button).toBeEnabled();
  });

  test("navigates to lobby after successful form submission", async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () =>
          Promise.resolve({
            sessionId: "session123",
            playerId: "player123",
            playerName: "Marvin",
            role: "player",
          }),
      })
    ) as jest.Mock;

    render(<JoinPage />);

    const gameCodeInput = screen.getByPlaceholderText(/beitrittscode/i);
    const nicknameInput = screen.getByPlaceholderText(/dein nickname/i);
    const button = screen.getByRole("button", { name: /beitreten/i });
    await waitFor(() => {
      fireEvent.change(gameCodeInput, { target: { value: "ABC123" } });
      fireEvent.change(nicknameInput, { target: { value: "Marvin" } });
      fireEvent.click(button);
    });
    await new Promise((r) => setTimeout(r, 0));

    expect(global.fetch).toHaveBeenCalledWith(
      "http://localhost:5000/session/join",
      expect.objectContaining({
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId: "ABC123", name: "Marvin" }),
      })
    );

    expect(localStorage.getItem("sessionId")).toBe("session123");
    expect(localStorage.getItem("playerId")).toBe("player123");
    expect(localStorage.getItem("playerName")).toBe("Marvin");
    expect(localStorage.getItem("role")).toBe("player");

    expect(mockNavigate).toHaveBeenCalledWith("/lobby", {
      state: {
        sessionId: "session123",
        playerId: "player123",
        playerName: "Marvin",
        role: "player",
      },
    });
  });
});
