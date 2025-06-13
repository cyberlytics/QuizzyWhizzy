import { MultipleChoiceQuestion } from "../types/question";
import { OpinionChoiceQuestion } from "../types/question";

type FormattedQuestion = {
  correctAnswers: string[];
  options: { value: string }[];
};

export function formatQuestion(question: MultipleChoiceQuestion | OpinionChoiceQuestion): FormattedQuestion {
  const correctAnswers = question["Correct Answer"]
    .split(";")
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  const options = question.Options
    .split(";")
    .map((s) => s.trim())
    .filter((s) => s.length > 0)
    .map((value) => ({ value }));

  return {
    correctAnswers,
    options,
  };
}
