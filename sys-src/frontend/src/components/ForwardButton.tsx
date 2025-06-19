import React from "react";
import Button from "react-bootstrap/Button";
import { NextButtonProps } from "../interfaces/IButton";

export default function ForwardButton({ onNext }: NextButtonProps) {
  return (
    <Button
      className="submit-button mb-1"
      onClick={onNext}
    >
      ⏭️ Weiter
    </Button>
  );
}