export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
}

export type GameStatus = 'idle' | 'playing' | 'ended';

export type PunishmentType = 'slime' | 'garbage' | 'water' | 'banana' | 'pee';
