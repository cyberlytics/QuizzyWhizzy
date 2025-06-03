import React from "react";
import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import QuestionPage from "../src/Pages/QuestionPage";
import "react-router-dom";
import "@testing-library/jest-dom";

const mockNavigate = jest.fn();
const mockConfirm = jest.fn(() => true);

jest.mock("react-router-dom", () => ({
  useNavigate: () => mockNavigate,
}));

beforeAll(() => {
  window.confirm = mockConfirm;
});

beforeEach(() => {
  jest.clearAllMocks();
  global.fetch = jest.fn();
});

async function renderWithQuestionOptions(type, options) {
  (global.fetch as jest.Mock).mockResolvedValueOnce({
    text: async () =>
      `Type,TypeString,Question,Options\n${type},${type.replace(
        /-/g,
        " "
      ).toUpperCase()},Testfrage für ${type},"${options || ""}"`,
  });

  render(<QuestionPage />);

  await waitFor(() =>
    expect(screen.getByText(`Testfrage für ${type}`)).toBeInTheDocument()
  );
}

async function renderWithQuestion(type) {
  (global.fetch as jest.Mock).mockResolvedValueOnce({
    text: async () =>
      `Type,TypeString,Question,Options\n${type},${type.replace(
        /-/g,
        " "
      ).toUpperCase()},Testfrage für ${type}`,
  });

  render(<QuestionPage />);

  await waitFor(() =>
    expect(screen.getByText(`Testfrage für ${type}`)).toBeInTheDocument()
  );
}

describe("QuestionPage Tests with fetch mock", () => {
  test("loads question data via fetch", async () => {
    await renderWithQuestionOptions("multiple-choice", "A;B;C");
    expect(global.fetch).toHaveBeenCalledWith("/data/questions.csv");
  });

  test("renders multiple-choice UI and reacts to selection", async () => {
    await renderWithQuestionOptions("multiple-choice", "Option1;Option2;Option3");

    const options = ["Option1", "Option2", "Option3"];
    options.forEach((opt) => expect(screen.getByText(opt)).toBeInTheDocument());

    const submitBtn = screen.getByRole("button", { name: /absenden/i });
    expect(submitBtn).toBeDisabled();
    await waitFor(() => {
            fireEvent.click(screen.getByText("Option2"));
        });
    expect(submitBtn).toBeEnabled();

    await waitFor(() => {
        fireEvent.click(submitBtn);
    });
    expect(mockConfirm).toHaveBeenCalledWith('Antwort "Option2" absenden');
    expect(mockNavigate).toHaveBeenCalledWith("/interimResult");
  });

  test("renders who-would-rather UI and reacts to selection", async () => {
    await renderWithQuestion("who-would-rather",);

   
    const submitBtn = screen.getByRole("button", { name: /absenden/i });
    expect(submitBtn).toBeDisabled();
    await waitFor(() => {
        fireEvent.click(screen.getByText("Lisa"));
    });
    expect(submitBtn).toBeEnabled();
    await waitFor(() => {
        fireEvent.click(submitBtn);
    });
    expect(mockConfirm).toHaveBeenCalledWith('Antwort "Lisa" absenden');
  });

  test("renders opinion-choice UI and reacts to selection", async () => {
    await renderWithQuestionOptions("opinion-choice", "Ja;Nein;Vielleicht");

    ["Ja", "Nein", "Vielleicht"].forEach((opt) =>
      expect(screen.getByText(opt)).toBeInTheDocument()
    );

    const submitBtn = screen.getByRole("button", { name: /absenden/i });
    expect(submitBtn).toBeDisabled();
    await waitFor(() => {
        fireEvent.click(screen.getByText("Ja"));
    });
    expect(submitBtn).toBeEnabled();
    await waitFor(() => {
        fireEvent.click(submitBtn);
    });
    expect(mockConfirm).toHaveBeenCalledWith('Antwort "Ja" absenden');
  });

  test("renders estimation UI and reacts to input", async () => {
    await renderWithQuestion("estimation");

    const input = screen.getByPlaceholderText("Deine Schätzung");
    expect(input).toBeInTheDocument();

    const submitBtn = screen.getByRole("button", { name: /absenden/i });
    expect(submitBtn).toBeDisabled();
    await waitFor(() => {
        fireEvent.change(input, { target: { value: "123" } });
    });
    expect(submitBtn).toBeEnabled();
    await waitFor(() => {
        fireEvent.click(submitBtn);
    });
    expect(mockConfirm).toHaveBeenCalledWith('Antwort "123" absenden');
  });

  test("renders free-input UI and reacts to input", async () => {
    await renderWithQuestion("free-input");

    const input = screen.getByPlaceholderText("Deine Antwort");
    expect(input).toBeInTheDocument();

    const submitBtn = screen.getByRole("button", { name: /absenden/i });
    expect(submitBtn).toBeDisabled();
    await waitFor(() => {
        fireEvent.change(input, { target: { value: "Testantwort" } });
    });
    expect(submitBtn).toBeEnabled();
    await waitFor(() => {
        fireEvent.click(submitBtn);
        });
    expect(mockConfirm).toHaveBeenCalledWith('Antwort "Testantwort" absenden');
    expect(mockNavigate).toHaveBeenCalledWith("/interimResult");
  });

  test("renders emoji-guess UI and reacts to input", async () => {
    await renderWithQuestion("emoji-guess");

    const input = screen.getByPlaceholderText("Deine Antwort");
    expect(input).toBeInTheDocument();

    const submitBtn = screen.getByRole("button", { name: /absenden/i });
    expect(submitBtn).toBeDisabled();
    await waitFor(() => {
        fireEvent.change(input, { target: { value: "😀" } });
    });
    expect(submitBtn).toBeEnabled();
    await waitFor(() => {
        fireEvent.click(submitBtn);
    });
    expect(mockConfirm).toHaveBeenCalledWith('Antwort "😀" absenden');
    expect(mockNavigate).toHaveBeenCalledWith("/interimResult");
  });
});
