import { render, screen, fireEvent } from "@testing-library/react";
import LobbyPage from "../Pages/LobbyPage";
const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
  useNavigate: () => mockNavigate,
  useLocation: () => ({
    state: {
      sessionId: "session123",
      playerName: "Marvin",
      playerId: "player123",
      role: "host",
    },
  }),
}));

describe("LobbyPage Component", () => {
  beforeEach(() => {
    mockNavigate.mockClear();
    localStorage.clear();
  });

  test("renders LobbyPage with sessionId", () => {
    render(<LobbyPage />);
    expect(screen.getByText(/lobby/i)).toBeInTheDocument();
    expect(screen.getByDisplayValue("session123")).toBeInTheDocument();
  });

  test("clicking back button navigates to homepage", () => {
    render(<LobbyPage />);
    const backButton = screen.getByRole("button", { name: "" }); // the button has only an icon
    fireEvent.click(backButton);
    expect(mockNavigate).toHaveBeenCalledWith("/");
  });

  test("renders start game button", () => {
    render(<LobbyPage />);
    const startButton = screen.getByRole("button", { name: /spiel starten/i });
    expect(startButton).toBeInTheDocument();
  });
});
