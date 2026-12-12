export interface VocabItem {
  id: string;
  term: string;
  translation: string;
  phonetic: string;
  partOfSpeech: string;
  definitionAr: string;
  example: string;
  exampleAr: string;
  synonyms: string[];
}

export interface KeyExpression {
  expression: string;
  meaningAr: string;
}

export interface ReadingQuestion {
  question: string;
  answer: string;
}

export interface ReadingSection {
  title: string;
  titleEn: string;
  isOfficialReading?: boolean;
  bookPage?: string;
  summaryAr: string;
  passage: string;
  mainIdeas: string[];
  keyExpressions: KeyExpression[];
  questions: ReadingQuestion[];
}

export interface DialogueLine {
  speaker: string;
  text: string;
  translationAr: string;
}

export interface ListeningPhrase {
  phrase: string;
  meaningAr: string;
}

export interface ListeningQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanationAr: string;
}

export interface ListeningSection {
  title: string;
  titleEn: string;
  contextAr: string;
  speakers: string[];
  dialogue: DialogueLine[];
  keyPhrases: ListeningPhrase[];
  comprehensionQuestions: ListeningQuestion[];
}

export interface Lesson {
  id: string;
  number: number;
  title: string;
  titleEn: string;
  objective: string;
  grammarFocusAr?: string;
  pronunciationFocusAr?: string;
  vocabulary: VocabItem[];
  reading: ReadingSection;
  listening: ListeningSection;
}

export interface Unit {
  id: string;
  number: number;
  title: string;
  titleEn: string;
  overview: string;
  lessons: Lesson[];
}

export interface BookSummary {
  id: string;
  title: string;
  subtitle: string;
  level: string;
  sourceLanguage: string;
  overview: string;
  isSample?: boolean;
  isBuiltIn?: boolean;
  pdfUrl?: string;
  createdAt: string;
  units: Unit[];
}

export interface StudyProgress {
  masteredVocabIds: Record<string, boolean>;
  completedLessonIds: Record<string, boolean>;
  answeredListening: Record<string, number>;
}

export interface GrammarExample {
  en: string;
  ar: string;
  note?: string;
}

export interface GrammarTable {
  headers: string[];
  rows: string[][];
}

export interface GrammarRuleDetail {
  id: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  formula?: string;
  points: string[];
  table?: GrammarTable;
  examples: GrammarExample[];
  commonMistake?: {
    wrong: string;
    right: string;
    reasonAr: string;
  };
}

export interface GrammarPracticeItem {
  id: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanationAr: string;
}

export interface UnitGrammarGuide {
  unitNumber: number;
  rules: GrammarRuleDetail[];
  quickCheck: GrammarPracticeItem[];
}

