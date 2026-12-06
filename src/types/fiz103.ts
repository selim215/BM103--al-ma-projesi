export type Fiz103Lang = 'tr' | 'en';

export interface BiText {
  tr: string;
  en: string;
}

export function bt(val: BiText, lang: Fiz103Lang): string {
  return lang === 'en' ? val.en : val.tr;
}

export type FIZ103TopMode =
  | 'learn'
  | 'midterms'
  | 'study-questions'
  | 'slides'
  | 'a4'
  | 'videos';

export type FIZ103SubTab = 'interactive' | 'hap' | 'quiz' | 'a4' | 'slides';

export type FIZ103MidtermScope = 'full' | 'partial' | 'after-midterm';

export interface FIZ103HapBilgi {
  badge: BiText;
  q: BiText;
  a: BiText;
  pdfPage: number;
  afterMidterm?: boolean;
}

export interface FIZ103A4Section {
  h: BiText;
  items: BiText[];
  afterMidterm?: boolean;
}

export interface FIZ103QuizQuestion {
  q: BiText;
  opts: BiText[];
  ans: number;
  expSteps: BiText[];
  keyTakeaway: BiText;
  pdfPage?: number;
  afterMidterm?: boolean;
}

export interface FIZ103SlideItem {
  n: number; // 1-based page inside serway_ing_1-8__nite_c0fa08cc.pdf
  t: BiText;
  hasVisual: boolean;
  visualCaption?: BiText;
  explanation: BiText;
  summaryPoints: BiText[];
  keyFormula?: string;
  isMidtermCutoff?: boolean;
  isExcludedFromMidterm?: boolean;
  afterMidterm?: boolean;
}

export interface FIZ103Module {
  id: string;
  tag: BiText;
  title: BiText;
  chapterLabel: BiText;
  pageRange: string;
  pdfFile: string;
  pdfUrl: string;
  pageOffset?: number;
  desc: BiText;
  midtermScope: FIZ103MidtermScope;
  midtermScopeNote?: BiText;
  hapBilgiler: FIZ103HapBilgi[];
  summaryA4: FIZ103A4Section[];
  quiz: FIZ103QuizQuestion[];
  slides: FIZ103SlideItem[];
}

export interface FIZ103PastQuestion {
  num: number;
  type: 'mcq' | 'classical';
  topicTag: BiText;
  questionLatex: BiText;
  options?: BiText[]; // A..E
  correctIndex?: number; // 0..4
  correctLabel: BiText;
  questionPage: number;
  officialPdfFile?: string;
  officialPdfLabel?: string;
  stepByStepSolution: BiText[];
  keyTakeaway: BiText;
  officialNote?: BiText;
}

export interface FIZ103PastMidtermPaper {
  id: string;
  yearLabel: BiText;
  groupLabel: BiText;
  examDate: string;
  durationMin: number;
  pdfFile: string;
  pdfUrl: string;
  pdfLabel: string;
  enPdfFile?: string;
  enPdfUrl?: string;
  enPdfLabel?: string;
  summaryNote: BiText;
  questions: FIZ103PastQuestion[];
}

export interface FIZ103StudySubPart {
  label: string;
  promptLatex: BiText;
  finalAnswerLatex: BiText;
  steps: BiText[];
  note?: BiText;
}

export interface FIZ103StudyQuestion {
  id: string;
  num: number;
  topicTag: BiText;
  title: BiText;
  questionPage: number;
  pdfFile: string;
  pdfUrl?: string;
  pdfLabel: string;
  overviewLatex?: BiText;
  parts: FIZ103StudySubPart[];
  keyTakeaway: BiText;
}

export interface FIZ103StudySet {
  id: 'baskent-quiz-1' | 'serway-ch1-4-classics' | 'serway-ch5-7-work-energy';
  title: BiText;
  badge: BiText;
  subtitle: BiText;
  moduleRange: string;
  pdfFile: string;
  pdfUrl: string;
  pdfLabel: string;
  questions: FIZ103StudyQuestion[];
}
