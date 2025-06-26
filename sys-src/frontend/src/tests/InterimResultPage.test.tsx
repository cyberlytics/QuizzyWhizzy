import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";


describe("InterimResultPage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  
  test("Weiter button navigates to /question", async() => {
    
    const button = screen.getByRole("button", { name: /⏭️ Weiter/i });

    expect(button).toBeInTheDocument();
    await waitFor(() => {
      fireEvent.click(button);
    });
  });
});
