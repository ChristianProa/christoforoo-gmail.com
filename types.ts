
export interface Question {
  id: string;
  section: string;
  subsection: string;
  difficulty: 'easy' | 'medium' | 'hard';
  tags: string[];
  question_es: string;
  question_nl: string;
  options: {
    label: 'A' | 'B' | 'C' | 'D';
    text_es: string;
    text_nl: string;
  }[];
  correct_option: 'A' | 'B' | 'C' | 'D';
  explanation_es: string;
  explanation_nl: string;
  refs?: string;
}

export interface Subsection {
  id: string;
  name_es: string;
  name_nl: string;
  questions: Question[];
}

export interface Section {
  id: string;
  name_es: string;
  name_nl: string;
  subsections: Subsection[];
}

export enum QuizMode {
  PRACTICE_SUBSECTION = 'PRACTICE_SUBSECTION',
  EXAM_SECTION = 'EXAM_SECTION',
  FULL_EXAM = 'FULL_EXAM',
}

export interface Answer {
  questionId: string;
  selectedOption: 'A' | 'B' | 'C' | 'D' | null;
  isCorrect: boolean;
}
