
export interface VisualData {
  type: 'pie' | 'bar' | 'scale' | 'none';
  value: number;
  total: number;
  label: string;
}

export interface MathResponse {
  answer: string;
  explanation: string;
  visualData: VisualData;
}

export enum MathTab {
  FRACTIONS = 'fracciones',
  WEIGHTS = 'pesos',
  AI_TUTOR = 'tutor-ia',
  TRICKS = 'trucos'
}

export interface MathTrick {
  title: string;
  description: string;
  example: string;
  visualHint: string;
}
