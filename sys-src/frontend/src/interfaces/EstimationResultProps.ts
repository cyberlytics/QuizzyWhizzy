import {
  EstimationAnswer,
  MultipleChoiceAnswer,
  WhoWouldRatherAnswer,
  OpinionChoiceAnswer,
  FreeInputAnswer,
} from "./Answer";

export interface EstimationResultProps {
  playerAnswers: EstimationAnswer[];
  correct: number;
}

export interface MultipleChoiceResultProps {
  playerAnswers: MultipleChoiceAnswer[];
  optionsstring: string;
  correct: string;
}

export interface WhoWouldRatherProps {
  playerAnswers: WhoWouldRatherAnswer[];
}

export interface OpinionChoiceProps {
  playerAnswers: OpinionChoiceAnswer[];
  optionsstring: string;
}

export interface FreeInputProps {
  correct: string;
  playerAnswers: FreeInputAnswer[];
}
