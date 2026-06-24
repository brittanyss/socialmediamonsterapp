export type Framework = 'Care' | 'Justice' | 'Critique' | 'Profession';

export type AnswerLetter = 'A' | 'B';

export interface QuestionOption {
  letter: AnswerLetter;
  text: string;
  type: Framework;
}

export interface Question {
  id: number;
  nodeId: number;
  title: string;
  shortTitle: string;
  scenario: string;
  frameworkPair: [Framework, Framework];
  options: QuestionOption[];
}