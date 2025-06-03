import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import InterimResultPage from "../src/Pages/InterimResultPage";
import "@testing-library/jest-dom";

const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => ({
  useNavigate: () => mockNavigate,
}));

describe("InterimResultPage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("renders answers", () => {
    render(<InterimResultPage />);

    expect(screen.getByText("Richtige Antwort:")).toBeInTheDocument();

    expect(screen.getByText("✅ Richtig erraten")).toBeInTheDocument();

    expect(screen.getByText("❌ Nicht erraten")).toBeInTheDocument();
  });

  test("Weiter button navigates to /question", async() => {
    render(<InterimResultPage />);
    const button = screen.getByRole("button", { name: /⏭️ Weiter/i });

    expect(button).toBeInTheDocument();
    await waitFor(() => {
      fireEvent.click(button);
    });
    expect(mockNavigate).toHaveBeenCalledWith("/question");
  });
});
