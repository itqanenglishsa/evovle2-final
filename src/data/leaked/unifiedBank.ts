import type {
  LeakedExamSet,
  LeakedPassage,
  LeakedQuestion,
  ReplicaTemplateId,
  UnifiedBankQuestion,
} from '../../types/leakedExam';
import { BLACKBOARD_EXAM_SET } from './blackboardQuestions';
import { CAMBRIDGE_FLATTENED_QUESTIONS, CAMBRIDGE_PASSAGES } from './cambridgeQuizzes';
import { FINAL_MODEL_A, FINAL_MODEL_B, QUIZ1_MODEL_A } from './examModels';
import {
  NAWAF_FINAL_TEST_A_FLATTENED_QUESTIONS,
  NAWAF_FINAL_TEST_A_PASSAGES,
} from './nawafFinalTestA';

// ─── All Reading Passages across all exam sources ─────────────────────────────

export const ALL_LEAKED_PASSAGES: LeakedPassage[] = [
  ...FINAL_MODEL_A.passages,
  ...FINAL_MODEL_B.passages,
  ...QUIZ1_MODEL_A.passages,
  ...CAMBRIDGE_PASSAGES,
  ...NAWAF_FINAL_TEST_A_PASSAGES,
];

const PASSAGE_BY_ID = new Map<string, LeakedPassage>(
  ALL_LEAKED_PASSAGES.map((p) => [p.id, p])
);

function normalizePromptKey(prompt: string): string {
  return prompt
    .toLowerCase()
    .replace(/[_….…\-–—]+/g, ' ')
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// ─── Unified Deduplicated Master Leaks Bank (All 12 PDFs Merged) ──────────────

function buildUnifiedBank(): UnifiedBankQuestion[] {
  const labeledPools: Array<{ sourceLabel: string; questions: LeakedQuestion[] }> = [
    { sourceLabel: 'فاينل ورقي Model A (Quiz1/6/10)', questions: FINAL_MODEL_A.questions },
    { sourceLabel: 'فاينل ورقي Model B (Quiz1/6/10)', questions: FINAL_MODEL_B.questions },
    { sourceLabel: 'ميدتيرم ورقي Model A (Quiz1/6/10)', questions: QUIZ1_MODEL_A.questions },
    { sourceLabel: 'بلاكبورد (Final 56 & 103 ص)', questions: BLACKBOARD_EXAM_SET.questions },
    {
      sourceLabel: 'اختبار أستاذ نواف — Final Test A (Units 1–12)',
      questions: NAWAF_FINAL_TEST_A_FLATTENED_QUESTIONS,
    },
    { sourceLabel: 'كويزات كامبريدج U6–U8 (Quiz4/5/7/8/9)', questions: CAMBRIDGE_FLATTENED_QUESTIONS },
  ];

  const byKey = new Map<string, UnifiedBankQuestion>();

  for (const pool of labeledPools) {
    for (const q of pool.questions) {
      const key = `${q.section}:${normalizePromptKey(q.prompt)}`;
      const existing = byKey.get(key);
      const sourceTag = q.sourceName || pool.sourceLabel;

      if (existing) {
        if (!existing.sources.includes(sourceTag)) {
          existing.sources.push(sourceTag);
          existing.occurrences = existing.sources.length;
        }
        // Prefer richer 4-option version if existing had fewer options
        if (q.options.length > existing.options.length) {
          existing.options = q.options;
          existing.correctIndex = q.correctIndex;
          existing.prompt = q.prompt;
        }
        if (q.errataWarningAr && !existing.errataWarningAr) {
          existing.errataWarningAr = q.errataWarningAr;
        }
      } else {
        byKey.set(key, {
          ...q,
          id: `ub-${byKey.size + 1}`,
          number: byKey.size + 1,
          sources: [sourceTag],
          occurrences: 1,
          passage: q.passageId ? PASSAGE_BY_ID.get(q.passageId) : undefined,
        });
      }
    }
  }

  return Array.from(byKey.values());
}

export const UNIFIED_LEAKS_BANK: UnifiedBankQuestion[] = buildUnifiedBank();

export const TOTAL_RAW_QUESTIONS_ACROSS_ALL_EXAMS =
  FINAL_MODEL_A.questions.length +
  FINAL_MODEL_B.questions.length +
  QUIZ1_MODEL_A.questions.length +
  BLACKBOARD_EXAM_SET.questions.length +
  NAWAF_FINAL_TEST_A_FLATTENED_QUESTIONS.length +
  CAMBRIDGE_FLATTENED_QUESTIONS.length;

// ─── Helper to build a balanced exam set from the Unified Bank ────────────────

export interface ModelGeneratorConfig {
  title: string;
  template: ReplicaTemplateId;
  vocabCount: number;
  grammarCount: number;
  passageCount: number;
  sourceFilter: 'all' | 'official-bb' | 'repeated' | 'cambridge' | 'bookmarked';
  durationMinutes: number;
  shuffle: boolean;
  bookmarkedIds?: Record<string, boolean>;
}

function deterministicOrRandomPick<T>(arr: T[], count: number, shuffle: boolean): T[] {
  const copy = [...arr];
  if (shuffle) {
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
  }
  return copy.slice(0, Math.max(0, Math.min(count, copy.length)));
}

export function generateExamModelFromBank(config: ModelGeneratorConfig): LeakedExamSet {
  let pool = UNIFIED_LEAKS_BANK;

  if (config.sourceFilter === 'official-bb') {
    pool = pool.filter((q) =>
      q.sources.some(
        (s) => s.includes('الورقي') || s.includes('Model') || s.includes('بلاكبورد') || s.includes('نواف')
      )
    );
  } else if (config.sourceFilter === 'repeated') {
    pool = [...pool].sort((a, b) => b.occurrences - a.occurrences);
  } else if (config.sourceFilter === 'cambridge') {
    pool = pool.filter((q) => q.sources.some((s) => s.includes('الوحدة') || s.includes('كامبريدج')));
  } else if (config.sourceFilter === 'bookmarked' && config.bookmarkedIds) {
    const marked = pool.filter((q) => config.bookmarkedIds?.[q.id]);
    if (marked.length > 0) pool = marked;
  }

  const vocabPool = pool.filter((q) => q.section === 'vocabulary');
  const grammarPool = pool.filter((q) => q.section === 'grammar');

  const pickedVocab = deterministicOrRandomPick(vocabPool, config.vocabCount, config.shuffle);
  const pickedGrammar = deterministicOrRandomPick(grammarPool, config.grammarCount, config.shuffle);

  // Pick whole reading passages so every reading question has its passage intact
  const availablePassages = ALL_LEAKED_PASSAGES.filter((p) => {
    const qs = pool.filter((q) => q.passageId === p.id);
    return qs.length > 0;
  });

  const pickedPassages = deterministicOrRandomPick(
    availablePassages,
    config.passageCount,
    config.shuffle
  );

  const pickedReading: LeakedQuestion[] = [];
  for (const passage of pickedPassages) {
    const pQs = pool.filter((q) => q.passageId === passage.id);
    pickedReading.push(...pQs);
  }

  const combined = [...pickedVocab, ...pickedGrammar, ...pickedReading].map((q, idx) => ({
    ...q,
    id: `gen-${Date.now().toString(36)}-${idx + 1}`,
    number: idx + 1,
  }));

  const versionTag = config.title.slice(0, 28);

  return {
    id: `custom-${Date.now().toString(36)}`,
    title: config.title,
    shortTitle: `${config.title} (${combined.length} سؤالاً)`,
    subtitle: `${pickedVocab.length} مفردات · ${pickedGrammar.length} قواعد · ${pickedReading.length} قراءة (${pickedPassages.length} قطع)`,
    sourceLabel: 'نموذج مُصمّم من بنك التسريبات الشامل',
    durationMinutes: config.durationMinutes,
    description: `نموذج اختبار مجمّع من بنك التسريبات الشامل يضم ${combined.length} سؤالاً بمدة ${config.durationMinutes} دقيقة.`,
    template: config.template,
    paperHeaderTitle: `First Semester Practice Exam — ${versionTag}`,
    paperFooterLeft: 'EVOLVE 2 Leaks Bank Model',
    paperFooterVersion: 'Custom',
    passages: pickedPassages,
    questions: combined,
    isCustom: true,
    createdAt: new Date().toISOString(),
  };
}

// ─── 6 Pre-Designed Smart Models Built from the Complete 12-PDF Bank ──────────

function buildStaticModel(
  id: string,
  title: string,
  shortTitle: string,
  description: string,
  template: ReplicaTemplateId,
  durationMinutes: number,
  vocabIdsOrSlice: UnifiedBankQuestion[],
  grammarSlice: UnifiedBankQuestion[],
  passageIds: string[],
  paperHeaderTitle: string
): LeakedExamSet {
  const passages = passageIds
    .map((pid) => PASSAGE_BY_ID.get(pid))
    .filter((p): p is LeakedPassage => Boolean(p));

  const readingQs = passageIds.flatMap((pid) =>
    UNIFIED_LEAKS_BANK.filter((q) => q.passageId === pid)
  );

  const questions: LeakedQuestion[] = [
    ...vocabIdsOrSlice,
    ...grammarSlice,
    ...readingQs,
  ].map((q, idx) => ({
    ...q,
    id: `${id}-q${idx + 1}`,
    number: idx + 1,
  }));

  return {
    id,
    title,
    shortTitle,
    subtitle: `${vocabIdsOrSlice.length} مفردات · ${grammarSlice.length} قواعد · ${readingQs.length} قراءة`,
    sourceLabel: 'نموذج مصمّم من بنك الـ 12 ملفاً',
    durationMinutes,
    description,
    template,
    paperHeaderTitle,
    paperFooterLeft: 'EVOLVE 2 Leaks Bank',
    paperFooterVersion: shortTitle,
    passages,
    questions,
  };
}

const ALL_VOCAB = UNIFIED_LEAKS_BANK.filter((q) => q.section === 'vocabulary');
const ALL_GRAMMAR = UNIFIED_LEAKS_BANK.filter((q) => q.section === 'grammar');
const TOP_REPEATED_VOCAB = [...ALL_VOCAB].sort((a, b) => b.occurrences - a.occurrences);
const TOP_REPEATED_GRAMMAR = [...ALL_GRAMMAR].sort((a, b) => b.occurrences - a.occurrences);
const CAMBRIDGE_VOCAB = ALL_VOCAB.filter((q) =>
  q.sources.some((s) => s.includes('الوحدة') || s.includes('كامبريدج'))
);
const CAMBRIDGE_GRAMMAR = ALL_GRAMMAR.filter((q) =>
  q.sources.some((s) => s.includes('الوحدة') || s.includes('كامبريدج'))
);

export const PRESET_GENERATED_MODELS: LeakedExamSet[] = [
  buildStaticModel(
    'model-c-repeated',
    'نموذج Model C — الأكثر تكراراً في التسريبات',
    'Model C الذهبي (35 سؤالاً)',
    'يجمع أقوى 15 سؤال مفردات و12 سؤال قواعد تكررت في النماذج الورقية والبلاكبورد واختبار أستاذ نواف، مع قطعتي قراءة (Impossible Foods و Comfort Food).',
    'uqu-paper',
    60,
    TOP_REPEATED_VOCAB.slice(0, 15),
    TOP_REPEATED_GRAMMAR.slice(0, 12),
    ['p-comfort-food', 'p-impossible-foods'],
    'First Semester Final Exam Version C (Top Leaks)'
  ),
  buildStaticModel(
    'model-d-blackboard-mix',
    'نموذج Model D — محاكاة البلاكبورد الشاملة',
    'Model D بلاكبورد (40 سؤالاً)',
    'خليط متكامل من أسئلة البلاكبورد غير المتكررة مع أسئلة اختبار أستاذ نواف والوحدات 6–8 في واجهة Blackboard.',
    'blackboard-lms',
    60,
    ALL_VOCAB.slice(15, 35),
    ALL_GRAMMAR.slice(12, 32),
    [],
    'Take Test: Final_exam_Model_D_Comprehensive_Bank'
  ),
  buildStaticModel(
    'model-e-units678',
    'نموذج Model E — شامل الوحدات 6 و 7 و 8',
    'Model E الوحدات 6–8 (40 سؤالاً)',
    'نموذج ورقي شامل مستخرج من كويزات الوحدات 6 و 7 و 8 مع قطعتي Vacation Dangers و Comfort Food Around the World.',
    'uqu-paper',
    60,
    CAMBRIDGE_VOCAB.slice(0, 15),
    CAMBRIDGE_GRAMMAR.slice(0, 15),
    ['p-vacation-dangers', 'p-comfort-world'],
    'EVOLVE 2 Units 6–8 Comprehensive Exam Model E'
  ),
  buildStaticModel(
    'model-f-grammar-master',
    'نموذج Model F — تحدي القواعد الشامل',
    'Model F القواعد (40 سؤالاً)',
    'أقوى 40 سؤال قواعد من كل الملفات الـ 12 (الماضي البسيط، going to، المضارع التام، المقارنة والتفضيل، الشرط، والمحددات) بتصميم اختبار أستاذ نواف.',
    'mr-mahmoud',
    45,
    [],
    ALL_GRAMMAR.slice(0, 40),
    [],
    'EVOLVE 2 Grammar Master Exam — 40 Questions'
  ),
  buildStaticModel(
    'model-g-vocab-master',
    'نموذج Model G — تحدي المفردات الشامل',
    'Model G المفردات (40 سؤالاً)',
    'أقوى 40 سؤال مفردات من كل التسريبات والكويزات (الطعام، السفر، المال، العمل، الإنترنت، والصفات) بتصميم الورقة الامتحانية.',
    'uqu-paper',
    45,
    ALL_VOCAB.slice(0, 40),
    [],
    [],
    'EVOLVE 2 Vocabulary Master Exam — 40 Questions'
  ),
  buildStaticModel(
    'model-h-reading-all',
    'نموذج Model H — جميع قطع القراءة في كل الاختبارات',
    'Model H القراءة (6 قطع / 26 سؤالاً)',
    'يجمع كل قطع القراءة الست الواردة في جميع الملفات الـ 12 في ورقة اختبار واحدة متكاملة للتدريب المركّز على الفهم والاستيعاب.',
    'uqu-paper',
    50,
    [],
    [],
    [
      'p-comfort-food',
      'p-review-stay',
      'p-impossible-foods',
      'p-saudi-family',
      'p-internet',
      'p-vacation-dangers',
    ],
    'EVOLVE 2 All Reading Passages Mastery Exam'
  ),
];
