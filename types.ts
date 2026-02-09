
export enum Difficulty {
  BEGINNER = 'Principiante',
  INTERMEDIATE = 'Intermedio',
  ADVANCED = 'Avanzado',
  EXPERT = 'Experto'
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: Difficulty;
}

export interface GameState {
  userName: string;
  score: number;
  questions: Question[];
  currentQuestionIndex: number;
  isGameOver: boolean;
  isLoading: boolean;
  isRegistered: boolean;
  history: {
    question: string;
    isCorrect: boolean;
  }[];
}
