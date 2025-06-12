export interface BaseQuestion {
  ID: string;
  Question: string;
  Type: string;
  TypeString: string;
  "Correct Answer": string;
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  Type: "multiple-choice";
  Options: string;
  "Correct Answer": string;
}

export interface WhoWouldRatherQuestion extends BaseQuestion {
  Type: "who-would-rather";
  Options: string;
}

export interface EstimationQuestion extends BaseQuestion {
  Type: "estimation";
  "Correct Answer": string;
}

export interface OpinionChoiceQuestion extends BaseQuestion {
  Type: "opinion-choice";
  Options: string;
}

export interface FreeInputQuestion extends BaseQuestion {
  Type: "free-input";
  "Correct Answer": string;
}

export interface EmojiGuessQuestion extends BaseQuestion {
  Type: "emoji-guess";
  "Correct Answer": string;
}

export type QuestionData =   
  | MultipleChoiceQuestion 
  | WhoWouldRatherQuestion
  | EstimationQuestion
  | OpinionChoiceQuestion
  | FreeInputQuestion
  | EmojiGuessQuestion;
