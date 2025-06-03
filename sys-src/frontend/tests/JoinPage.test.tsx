import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import JoinPage from "../src/Pages/JoinPage";
import { BrowserRouter } from "react-router-dom";
import "@testing-library/jest-dom";

const renderWithRouter = (ui) => {
  return render(<BrowserRouter>{ui}</BrowserRouter>);
};

describe("JoinPage", () => {
  test("renders input fields and join button", () => {
    renderWithRouter(<JoinPage />);
    
    const gameCodeInput = screen.getByPlaceholderText("Enter Game Code");
    const nicknameInput = screen.getByPlaceholderText("Enter Nickname");
    const joinButton = screen.getByRole("button", { name: /beitreten/i });

    expect(gameCodeInput).toBeInTheDocument();
    expect(nicknameInput).toBeInTheDocument();
    expect(joinButton).toBeInTheDocument();
    expect(joinButton).toBeDisabled();
  });

  test("enables the button when both textfields are filled", async() => {
    renderWithRouter(<JoinPage />);

    const gameCodeInput = screen.getByPlaceholderText("Enter Game Code");
    const nicknameInput = screen.getByPlaceholderText("Enter Nickname");
    const joinButton = screen.getByRole("button", { name: /beitreten/i });

    await waitFor(() => {
        fireEvent.change(gameCodeInput, { target: { value: "Code123" } });
        fireEvent.change(nicknameInput, { target: { value: "Marvin" } });
    });
    expect(joinButton).not.toBeDisabled();
  });

  test("disables the button if one of the fields is empty", async() => {
    renderWithRouter(<JoinPage />);

    const gameCodeInput = screen.getByPlaceholderText("Enter Game Code");
    const nicknameInput = screen.getByPlaceholderText("Enter Nickname");
    const joinButton = screen.getByRole("button", { name: /beitreten/i });

    await waitFor(() => {
        fireEvent.change(gameCodeInput, { target: { value: "" } });
        fireEvent.change(nicknameInput, { target: { value: "Test" } });
    });
    expect(joinButton).toBeDisabled();
    await waitFor(() => {
        fireEvent.change(gameCodeInput, { target: { value: "Test123" } });
        fireEvent.change(nicknameInput, { target: { value: "" } });
    });
    expect(joinButton).toBeDisabled();
    await waitFor(() => {
        fireEvent.change(gameCodeInput, { target: { value: "" } });
        fireEvent.change(nicknameInput, { target: { value: "" } });
    });
    expect(joinButton).toBeDisabled();
  });

    
});
