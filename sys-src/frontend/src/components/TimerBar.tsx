import { useEffect, useState } from "react";
import ProgressBar from "react-bootstrap/ProgressBar";

interface TimerBarProps {
  duration?: number;
  onComplete?: () => void;
}

export default function TimerBar({ duration = 15, onComplete }: TimerBarProps) {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    if (timeLeft <= 0) {
      onComplete?.();
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, onComplete]);

  const progress = (timeLeft / duration) * 100;

  return (
    <div className="mb-3 w-100">
      <ProgressBar now={progress} variant="info" style={{ height: "20px" }} />
    </div>
  );
}
