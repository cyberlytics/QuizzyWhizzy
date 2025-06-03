import React from "react";
import { render, waitFor, act } from "@testing-library/react";
import TimerBar from "../src/components/TimerBar";
import "@testing-library/jest-dom";

jest.useFakeTimers();

describe("TimerBar", () => {
  test("initial progress is 100%", () => {
    const { container } = render(<TimerBar duration={15} />);
    const progressBar = container.querySelector(".progress-bar");
    expect(progressBar).toHaveStyle("width: 100%");
  });

  test("progress decreases over time", async() => {
    const { container } = render(<TimerBar duration={10} />);
    const progressBar = container.querySelector(".progress-bar");

    expect(progressBar).toHaveStyle("width: 100%");

    act(() => {
        jest.advanceTimersByTime(1000); // 1 Sekunde vorwärts
    });

    

    // Nach 1s sollten 90% übrig sein (9/10)
    expect(progressBar).toHaveStyle("width: 90%");
    act(() => {
        jest.advanceTimersByTime(9000);
    });

    expect(progressBar).toHaveStyle("width: 0%");
  });

  test("calls onComplete when timer finishes", async() => {
    const onComplete = jest.fn();
    render(<TimerBar duration={3} onComplete={onComplete} />);
    act(() => {
        jest.advanceTimersByTime(3000);
    });

    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  test("clears timer on unmount", () => {
    const { unmount } = render(<TimerBar duration={15} />);
    unmount();

  });
});
