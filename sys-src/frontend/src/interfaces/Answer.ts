export interface EstimationAnswer {
  playerId: string;
  answer: number;
}
export interface MultipleChoiceAnswer {
  playerId: string;
  answer: string | null;
}
export interface WhoWouldRatherAnswer {
  playerId: string;
  answer: string | null;
};
export interface OpinionChoiceAnswer {
  playerId: string;
  answer: string | null;
}
export interface FreeInputAnswer {
  playerId: string;
  answer: string | null;
}