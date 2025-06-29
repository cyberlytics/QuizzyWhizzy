const mockNavigate = jest.fn();

jest.mock("react-router-dom", () => {
  const actual = jest.requireActual("react-router-dom");
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import HomePage from "../Pages/HomePage";

beforeAll(() => {
  jest.spyOn(console, "warn").mockImplementation((msg, ...args) => {
    if (
      typeof msg === "string" &&
      msg.includes("React Router Future Flag Warning")
    ) return;
    console.warn(msg, ...args);
  });
});

afterAll(() => {
  jest.restoreAllMocks();
});

describe("HomePage Component", () => {
  test("render title and buttons correct", () => {
    render(
      <BrowserRouter>
        <HomePage />
      </BrowserRouter>
    );

    expect(screen.getByText(/QuizzyWhizzy/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /spiel erstellen/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /spiel beitreten/i })).toBeInTheDocument();
  });

  test("navigate to CreatePage on Spiel erstellen click", () => {
    render(
      <BrowserRouter>
        <HomePage />
      </BrowserRouter>
    );

    const createButton = screen.getByRole("button", { name: /spiel erstellen/i });
    fireEvent.click(createButton);

    expect(mockNavigate).toHaveBeenCalledTimes(1);
    expect(mockNavigate).toHaveBeenCalledWith("/create");
  });

  test("navigate to JoinPage on Spiel beitreten click", () => {
    render(
      <BrowserRouter>
        <HomePage />
      </BrowserRouter>
    );

    const joinButton = screen.getByRole("button", { name: /spiel beitreten/i });
    fireEvent.click(joinButton);

    expect(mockNavigate).toHaveBeenCalledTimes(1);
    expect(mockNavigate).toHaveBeenCalledWith("/join");
  });
});
