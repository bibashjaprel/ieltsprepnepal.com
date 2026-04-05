export type TfngAnswer = "TRUE" | "FALSE" | "NOT GIVEN";

export type QuestionTFNG = {
  id: string;
  type: "tfng";
  text: string;
  correct: TfngAnswer;
};

export type QuestionMCQ = {
  id: string;
  type: "mcq";
  text: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
};

export type ReadingQuestion = QuestionTFNG | QuestionMCQ;

export type ReadingMock = {
  id: string;
  title: string;
  timeMinutes: number;
  passageTitle: string;
  passage: string;
  questions: ReadingQuestion[];
};

export type ListeningPart = {
  id: string;
  title: string;
  instructions: string;
  /** Replace with your own MP3 in production. */
  audioUrl: string;
  transcript: string;
  questions: QuestionMCQ[];
};

export type ListeningMock = {
  id: string;
  title: string;
  timeMinutes: number;
  parts: ListeningPart[];
};

export type WritingMock = {
  id: string;
  title: string;
  task1Minutes: number;
  task2Minutes: number;
  task1Title: string;
  task1Prompt: string;
  task2Title: string;
  task2Prompt: string;
};

export type SpeakingPart = {
  id: string;
  title: string;
  durationMinutes: number;
  prompts: string[];
  notes?: string;
};

export type SpeakingMock = {
  id: string;
  title: string;
  parts: SpeakingPart[];
};
