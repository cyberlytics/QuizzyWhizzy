import React from "react";
import Button from "react-bootstrap/Button";
import {
  NextButtonProps,
  SubmitAnswerButtonProps,
} from "../interfaces/IButton";

export function ForwardButton({ onNext }: NextButtonProps) {
  return (
    <Button
      className="submit-button button-class mb-1"
      onClick={onNext}
    >
      ⏭️ Weiter
    </Button>
  );
}
export function SubmitAnswerButton({
  answer,
  onSubmit,
}: SubmitAnswerButtonProps) {
  const isDisabled = !answer || answer.trim() === "";

  return (
    <Button
      className="submit-button button-class"
      disabled={isDisabled}
      onClick={() => onSubmit(answer)}
    >
      ✅ Absenden
    </Button>
  );
}
