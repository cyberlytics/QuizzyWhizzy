import {
  EstimationAnswer,
  MultipleChoiceAnswer,
  WhoWouldRatherAnswer,
  OpinionChoiceAnswer,
  FreeInputAnswer,
  Answer,
} from "./Answer";

export interface EstimationResultProps {
  playerAnswers: Answer[];
  correct: number;
}

export interface MultipleChoiceResultProps {
  results: String
}

export interface WhoWouldRatherProps {
  playerAnswers: Answer[];
}

export interface OpinionChoiceProps {
  playerAnswers: Answer[];
  optionsstring: string;
}

export interface FreeInputProps {
  correct: string;
  playerAnswers: Answer[];
}
