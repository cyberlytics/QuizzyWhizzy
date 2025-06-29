import { render, screen, fireEvent, cleanup } from "@testing-library/react";
import { ForwardButton, SubmitAnswerButton } from "../components/ForwardButton";

describe("ForwardButton Component", () => {
  test("calls onNext when clicked", () => {
    const onNextMock = jest.fn();

    render(<ForwardButton onNext={onNextMock} />);
    const button = screen.getByRole("button", { name: /weiter/i });
    fireEvent.click(button);

    expect(onNextMock).toHaveBeenCalledTimes(1);
  });
});

describe("SubmitAnswerButton Component", () => {
    afterEach(() => {
    cleanup();
    });
    test("is disabled when answer is empty", () => {
    const onSubmitMock = jest.fn();

    render(<SubmitAnswerButton answer="" onSubmit={onSubmitMock} />);
    const buttonEmpty = screen.getByRole("button", { name: /absenden/i });

    expect(buttonEmpty).toBeDisabled();
  });

  test("is enabled when answer is not empty", () => {
    const onSubmitMock = jest.fn();
    render(<SubmitAnswerButton answer="some answer" onSubmit={onSubmitMock} />);
    const button = screen.getByRole("button", { name: /absenden/i });

    expect(button).toBeEnabled();
  });

  test("calls onSubmit with answer on click", () => {
    const onSubmitMock = jest.fn();
    const answer = "my answer";
    render(<SubmitAnswerButton answer={answer} onSubmit={onSubmitMock} />);
    const button = screen.getByRole("button", { name: /absenden/i });

    fireEvent.click(button);

    expect(onSubmitMock).toHaveBeenCalledTimes(1);
    expect(onSubmitMock).toHaveBeenCalledWith(answer);
  });
});
