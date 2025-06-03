import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import LobbyPage from "../src/Pages/LobbyPage";
import { BrowserRouter } from "react-router-dom";
import "react-router-dom";
import "@testing-library/jest-dom";

const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

const renderWithRouter = (ui: React.ReactElement) => {
  return render(<BrowserRouter>{ui}</BrowserRouter>);
};

describe("LobbyPage", () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  test("renders join code", () => {
    renderWithRouter(<LobbyPage />);

    expect(screen.getByText(/beitrittscode/i)).toBeInTheDocument();
  });

  test("applies scrollable-listgroup class if there are more than 5 players", () => {
    renderWithRouter(<LobbyPage />);
    const container = screen.getByTestId("players-container");
    expect(container).toHaveClass("scrollable-listgroup");
  });

  test("navigates to / when back button is clicked", async() => {
    renderWithRouter(<LobbyPage />);
    const backButton = screen.getByTitle("back-button");
    await waitFor(() => {
        fireEvent.click(backButton);
    });
    expect(mockNavigate).toHaveBeenCalledWith("/");
  });

  test("navigates to /question when game is started", async() => {
    renderWithRouter(<LobbyPage />);
    const startButton = screen.getByText(/spiel starten/i);
    await waitFor(() => {
        fireEvent.click(startButton);
    });
    expect(mockNavigate).toHaveBeenCalledWith("/question");
  });
});
