export interface EstimationAnswer {
  playerId: string;
  playerName: string;
  answer: number;
}

export interface MultipleChoiceAnswer {
  playerId: string;
  playerName: string;
  answer: string | null;
}

export interface WhoWouldRatherAnswer {
  playerId: string;
  playerName: string;
  answer: string | null;
}

export interface OpinionChoiceAnswer {
  playerId: string;
  playerName: string;
  answer: string | null;
}

export interface FreeInputAnswer {
  playerId: string;
  playerName: string;
  answer: string | null;
}
