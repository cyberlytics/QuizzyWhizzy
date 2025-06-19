export interface NextButtonProps {
  onNext: () => void;
}
export interface SubmitAnswerButtonProps {
  answer: string | null;
  onSubmit: (playerAnswer: string | null) => void;
}