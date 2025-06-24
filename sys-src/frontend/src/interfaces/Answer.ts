export interface EstimationAnswer {
  playerId: string;
  isCorrect: boolean;
  points: number;
  playerName: string;
  answer: number;
}

export interface MultipleChoiceAnswer {
  playerId: string;
  playerName: string;
  answer: string | null;
}
export interface Answer {
  playerId: string;
  answer: string | null;
  isCorrect?: boolean;
  points: number;
  _id?: string;
  name: string;
}
export interface WhoWouldRatherAnswer {
  playerId: string;
  playerName: string;
  answer: string | null;
}

export interface OpinionChoiceAnswer {
  playerId: string;
  playerName: string;
  points: number;
  answer: string | null;
}

export interface FreeInputAnswer {
  playerId: string;
  playerName: string;
  isCorrect: boolean;
  points: number;
  answer: string;
}
