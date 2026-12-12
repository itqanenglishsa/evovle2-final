export type LeakedQuestionSection = 'vocabulary' | 'grammar' | 'reading' | 'listening';

export type ReplicaTemplateId =
  | 'uqu-paper'
  | 'mr-mahmoud'
  | 'cambridge-evolve'
  | 'blackboard-lms';

export interface LeakedPassage {
  id: string;
  title: string;
  subtitle?: string;
  paragraphs: string[];
}

export interface LeakedQuestion {
  id: string;
  number: number;
  section: LeakedQuestionSection;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanationAr: string;
  passageId?: string;
  errataWarningAr?: string;
  sourceName?: string;
  unitLabel?: string;
}

export interface LeakedExamSet {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  sourceLabel: string;
  durationMinutes: number;
  description: string;
  template: ReplicaTemplateId;
  paperHeaderTitle?: string;
  paperFooterLeft?: string;
  paperFooterVersion?: string;
  passages: LeakedPassage[];
  questions: LeakedQuestion[];
  isCustom?: boolean;
  createdAt?: string;
}

export interface UnifiedBankQuestion extends LeakedQuestion {
  sources: string[];
  occurrences: number;
  passage?: LeakedPassage;
}

// ─── Cambridge EVOLVE 2 Photocopiable Worksheet Types ─────────────────────────

export interface CambridgeMcqItem {
  id: string;
  number: number;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanationAr: string;
  errataWarningAr?: string;
}

export interface CambridgeInlineCircleItem {
  id: string;
  number: number;
  before: string;
  choices: string[];
  after: string;
  correctIndex: number;
  explanationAr: string;
}

export interface CambridgeWordBankItem {
  id: string;
  number: number;
  before: string;
  after: string;
  answer: string;
  alternateAnswers?: string[];
  hint?: string;
  explanationAr: string;
}

export interface CambridgeParagraphCirclePart {
  type: 'text' | 'choice';
  text?: string;
  id?: string;
  number?: number;
  choices?: string[];
  correctIndex?: number;
  explanationAr?: string;
}

export interface CambridgeTfdItem {
  id: string;
  number: number;
  statement: string;
  answer: 'True' | 'False' | "Doesn't Say";
  explanationAr: string;
}

export interface CambridgeMatchingItem {
  id: string;
  number: number;
  description: string;
  answerLetter: string;
  explanationAr: string;
}

export interface CambridgeCategoryRow {
  id: string;
  number: number;
  label: string;
  exampleWord?: string;
  slots: number;
  validWords: string[];
}

export interface CambridgeSectionGroupBanner {
  partNumberAr: string;
  titleAr: string;
  titleEn: string;
  rangeLabel: string;
  pointsLabel: string;
}

export type CambridgeWorksheetSection = {
  groupBanner?: CambridgeSectionGroupBanner;
} & (
  | {
      id: string;
      letter: string;
      title: string;
      pointsLabel: string;
      pointsPerItem: number;
      kind: 'mcq';
      optionStyle: 'dot' | 'paren';
      articleTitle?: string;
      articleParagraphs?: string[];
      example?: string;
      items: CambridgeMcqItem[];
    }
  | {
      id: string;
      letter: string;
      title: string;
      pointsLabel: string;
      pointsPerItem: number;
      kind: 'inline-circle';
      articleTitle?: string;
      articleParagraphs?: string[];
      example?: { before: string; choices: string[]; correctIndex: number; after: string };
      items: CambridgeInlineCircleItem[];
    }
  | {
      id: string;
      letter: string;
      title: string;
      pointsLabel: string;
      pointsPerItem: number;
      kind: 'word-bank';
      wordBank: Array<{ word: string; crossedOut?: boolean }>;
      example?: { before: string; answer: string; after: string };
      items: CambridgeWordBankItem[];
    }
  | {
      id: string;
      letter: string;
      title: string;
      pointsLabel: string;
      pointsPerItem: number;
      kind: 'verb-form';
      example?: { before: string; answer: string; after: string; verb: string };
      items: Array<CambridgeWordBankItem & { verb: string }>;
    }
  | {
      id: string;
      letter: string;
      title: string;
      pointsLabel: string;
      pointsPerItem: number;
      kind: 'paragraph-circle';
      paragraphs: CambridgeParagraphCirclePart[][];
    }
  | {
      id: string;
      letter: string;
      title: string;
      pointsLabel: string;
      pointsPerItem: number;
      kind: 'tfd';
      articleTitle: string;
      articleAuthor?: string;
      articleParagraphs: string[];
      items: CambridgeTfdItem[];
    }
  | {
      id: string;
      letter: string;
      title: string;
      pointsLabel: string;
      pointsPerItem: number;
      kind: 'categorize';
      wordBank: Array<{ word: string; crossedOut?: boolean }>;
      categories: CambridgeCategoryRow[];
    }
  | {
      id: string;
      letter: string;
      title: string;
      pointsLabel: string;
      pointsPerItem: number;
      kind: 'matching';
      articleTitle?: string;
      articleSections?: Array<{ heading: string; text: string }>;
      matchOptions: Array<{ letter: string; label: string }>;
      items: CambridgeMatchingItem[];
    }
);

export interface CambridgeQuizSheet {
  id: string;
  unitNumber: number;
  headerBadge?: string;
  titleAr: string;
  shortTitle: string;
  subtitle: string;
  sourceFilesLabel: string;
  totalPoints: number;
  durationMinutes: number;
  defaultStudentName?: string;
  sections: CambridgeWorksheetSection[];
}

export interface WritingFactItem {
  id: string;
  correctOrder: number;
  promptText: string;
  hintAr: string;
  keywords: string[];
}

export interface WritingTaskData {
  titleAr: string;
  promptEn: string;
  minWords: number;
  maxWords: number;
  facts: WritingFactItem[];
  initialScrambledIds: string[];
  modelParagraph: string;
  modelTranslationAr: string;
  tipsAr: string[];
}

export interface MindmapGroup {
  id: string;
  titleAr: string;
  titleEn: string;
  columns: Array<{
    heading: string;
    headingAr: string;
    items: Array<{ en: string; ar: string }>;
  }>;
}

export interface SourcePdfFile {
  id: string;
  title: string;
  category: 'official' | 'blackboard' | 'cambridge' | 'teacher';
  description: string;
  url: string;
  pagesLabel: string;
}

export interface LeakedExamRecord {
  attempts: number;
  bestScore: number;
  bestPercent: number;
  lastPlayedAt: string;
}

export type LeakedExamStatsMap = Record<string, LeakedExamRecord>;
