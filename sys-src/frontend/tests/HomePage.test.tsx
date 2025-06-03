import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import HomePage from "../src/Pages/HomePage";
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

describe("HomePage", () => {
  beforeEach(() => {
    mockNavigate.mockClear();
  });

  test("renders buttons", () => {
    renderWithRouter(<HomePage />);

    expect(screen.getByText(/spiel erstellen/i)).toBeInTheDocument();
    expect(screen.getByText(/spiel beitreten/i)).toBeInTheDocument();
  });

  test("navigate to /create when button is clicked", async() => {
    renderWithRouter(<HomePage />);

    const createButton = screen.getByText(/spiel erstellen/i);
    await waitFor(() => {
        fireEvent.click(createButton);
    });

    expect(mockNavigate).toHaveBeenCalledWith("/create");
  });

  test("navigates to /join when button is clicked", async() => {
    renderWithRouter(<HomePage />);

    const joinButton = screen.getByText(/spiel beitreten/i);
    await waitFor(() => {
        fireEvent.click(joinButton);
    });

    expect(mockNavigate).toHaveBeenCalledWith("/join");
  });
});
