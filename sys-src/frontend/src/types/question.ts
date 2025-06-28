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
  Type: "freetext";
  "Correct Answer": string;
}

export interface EmojiGuessQuestion extends BaseQuestion {
  Type: "emoji-guess";
  QuestionMedia: string, 
  "Correct Answer": string;
}

export type QuestionData =   
  | MultipleChoiceQuestion 
  | WhoWouldRatherQuestion
  | EstimationQuestion
  | OpinionChoiceQuestion
  | FreeInputQuestion
  | EmojiGuessQuestion;

export function getTypeString(type: string): string {
  const typeMap: Record<string, string> = {
    "multiple-choice": "Multiple Choice",
    "emoji-guess": "Emoji-Raten",
    "opinion-choice": "Meinung",
    "estimation": "Schätz-Frage",
    "who-would-rather": "Wer würde eher",
    "freetext": "Freitext"
  };
  return typeMap[type] || "";
}
