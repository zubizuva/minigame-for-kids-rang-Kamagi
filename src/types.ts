export type GameStageId = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface StageInfo {
  id: GameStageId;
  title: string;
  subtitle: string;
  stageNumber: string;
  teacherPrompt: string;
}

export interface ChoiceOption {
  id: string;
  title: string;
  description: string;
  isCorrect: boolean;
  tag?: string;
}
