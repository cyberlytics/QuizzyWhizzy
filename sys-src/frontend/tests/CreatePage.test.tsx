import CreatePage from '../src/Pages/CreatePage';
import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { MemoryRouter, useNavigate } from "react-router-dom";
import '@testing-library/jest-dom';


jest.mock("react-router-dom", () => {
    const actual = jest.requireActual("react-router-dom");
    return {
        ...actual,
        useNavigate: jest.fn(),
    };
});


describe("CreatePage", () => {
  
    let mockNavigate: jest.Mock;

    beforeEach(() => {
        mockNavigate = jest.fn();
        (useNavigate as jest.Mock).mockReturnValue(mockNavigate);
    });

    test("renders the heading", () => {
        render(
            <MemoryRouter>
                <CreatePage />
            </MemoryRouter>
        );

    expect(screen.getByText(/📝 Spiel erstellen/i)).toBeInTheDocument();
    });

    test("submit button disabled when nickname empty", () => {
        render(
      <MemoryRouter>
        <CreatePage />
      </MemoryRouter>
    );

        const button = screen.getByText(/✅ Erstellen/i);
        expect(button).toBeDisabled();
    });

    test("submit button enabled when nickname filled", async() => {
        render(
            <MemoryRouter>
                <CreatePage />
            </MemoryRouter>
        );


    const input = screen.getByPlaceholderText(/dein nickname/i);
    const button = screen.getByText(/✅ Erstellen/i);
    await waitFor(() => {
        fireEvent.change(input, { target: { value: "Tester" } });
    });
    expect(button).not.toBeDisabled();
  });

  test("navigate to /lobby", async() => {

    render(
      <MemoryRouter>
        <CreatePage />
      </MemoryRouter>
    );

    const input = screen.getByPlaceholderText(/dein nickname/i);
    const button = screen.getByText(/✅ Erstellen/i);
    await waitFor(() => {
      fireEvent.change(input, { target: { value: "Tester" } });
      fireEvent.click(button);
    });

    expect(mockNavigate).toHaveBeenCalledWith("/lobby");
  });

  test("back button navigates to /", async() => {
    render(
      <MemoryRouter>
        <CreatePage />
      </MemoryRouter>
    );

    const backButton = screen.getByRole("button", { name: "" });
    await waitFor(() => {
        fireEvent.click(backButton);
    });

    expect(mockNavigate).toHaveBeenCalledWith("/");
  });
});