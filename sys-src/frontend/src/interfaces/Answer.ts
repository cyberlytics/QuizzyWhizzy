export interface Answer {
  playerId: string;
  answer: string | null;
  isCorrect?: boolean;
  points: number;
  _id?: string;
  name: string;
}
