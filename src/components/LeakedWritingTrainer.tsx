import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Layers,
  Lightbulb,
  Pause,
  PenTool,
  Play,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  CONNECTORS_BANK_ROWS,
  GOLDEN_WRITING_RULES,
  PARAGRAPH_ANATOMY_DETAILS,
  PARAGRAPH_ANATOMY_SEGMENTS,
  WRITING_BASICS_QUIZ,
  WRITING_TOPICS,
  type AnatomyPart,
  type WritingTopicData,
} from '../data/leaked/writingCurriculum';

type LearningStage = 'basics' | 'steps' | 'build';

const DRAFTS_STORAGE_KEY = 'manhaj_writing_drafts_v1';
const COMPLETED_TOPICS_KEY = 'manhaj_writing_completed_v1';

const CONNECTOR_PATTERN =
  /\b(and|but|so|also|too|as well|however|whereas|both|first|next|then|later|after that|finally|lastly|because|therefore|in short|to conclude|for example|from my point of view|it seems to me|who|which|like)\b/i;

function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function saveStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors gracefully
  }
}

function formatTimer(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const LeakedWritingTrainer: React.FC = () => {
  const [stage, setStage] = useState<LearningStage>('basics');

  // Stage 1 state
  const [selectedAnatomy, setSelectedAnatomy] = useState<AnatomyPart>('all');
  const [selectedRuleId, setSelectedRuleId] = useState<string>(GOLDEN_WRITING_RULES[0].id);
  const [basicsQuizAnswers, setBasicsQuizAnswers] = useState<Record<string, number>>({});

  // Stage 2 & 3 topic state
  const [selectedTopicId, setSelectedTopicId] = useState<string>(WRITING_TOPICS[0].id);
  const [reviewedPromptByTopic, setReviewedPromptByTopic] = useState<Record<string, boolean>>({});
  const [orderedIdsByTopic, setOrderedIdsByTopic] = useState<Record<string, string[]>>(() => {
    const init: Record<string, string[]> = {};
    for (const t of WRITING_TOPICS) {
      init[t.id] = t.initialScrambledIds;
    }
    return init;
  });
  const [checkedOrderByTopic, setCheckedOrderByTopic] = useState<Record<string, boolean>>({});
  const [selectedTopicSentenceIdx, setSelectedTopicSentenceIdx] = useState<Record<string, number>>(
    {}
  );
  const [sentenceDraftsByTopic, setSentenceDraftsByTopic] = useState<
    Record<string, Record<string, string>>
  >({});
  const [revealedSampleFactIds, setRevealedSampleFactIds] = useState<Record<string, boolean>>({});
  const [mergedByTopic, setMergedByTopic] = useState<Record<string, boolean>>({});

  // Stage 3 free exam sheet + timer
  const [draftsByTopic, setDraftsByTopic] = useState<Record<string, string>>(() =>
    loadStorage<Record<string, string>>(DRAFTS_STORAGE_KEY, {})
  );
  const [completedTopics, setCompletedTopics] = useState<Record<string, boolean>>(() =>
    loadStorage<Record<string, boolean>>(COMPLETED_TOPICS_KEY, {})
  );
  const [showHelpers, setShowHelpers] = useState(true);
  const [showModel, setShowModel] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(15 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    saveStorage(DRAFTS_STORAGE_KEY, draftsByTopic);
  }, [draftsByTopic]);

  useEffect(() => {
    saveStorage(COMPLETED_TOPICS_KEY, completedTopics);
  }, [completedTopics]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const activeRule =
    GOLDEN_WRITING_RULES.find((r) => r.id === selectedRuleId) || GOLDEN_WRITING_RULES[0];
  const activeAnatomyDetail = PARAGRAPH_ANATOMY_DETAILS[selectedAnatomy];

  const activeTopic: WritingTopicData =
    WRITING_TOPICS.find((t) => t.id === selectedTopicId) || WRITING_TOPICS[0];

  const orderedIds =
    orderedIdsByTopic[activeTopic.id] || activeTopic.initialScrambledIds;
  const checkedOrder = Boolean(checkedOrderByTopic[activeTopic.id]);
  const draftText = draftsByTopic[activeTopic.id] || '';
  const sentenceDrafts = sentenceDraftsByTopic[activeTopic.id] || {};
  const chosenTopicSentenceIdx = selectedTopicSentenceIdx[activeTopic.id];

  const factsById = useMemo(() => {
    const map: Record<string, WritingTopicData['facts'][number]> = {};
    for (const f of activeTopic.facts) {
      map[f.id] = f;
    }
    return map;
  }, [activeTopic]);

  const basicsQuizScore = useMemo(() => {
    let correct = 0;
    let answered = 0;
    for (const q of WRITING_BASICS_QUIZ) {
      if (basicsQuizAnswers[q.id] !== undefined) {
        answered += 1;
        if (basicsQuizAnswers[q.id] === q.correctIndex) correct += 1;
      }
    }
    return { correct, answered, total: WRITING_BASICS_QUIZ.length };
  }, [basicsQuizAnswers]);

  const correctPositionCount = orderedIds.filter(
    (id, idx) => factsById[id]?.correctOrder === idx + 1
  ).length;

  const draftedSentenceCount = activeTopic.facts.filter((f) =>
    Boolean((sentenceDrafts[f.id] || '').trim())
  ).length;

  // 5 Methodological steps tracking for active topic
  const stepsDoneCount = useMemo(() => {
    let count = 0;
    if (reviewedPromptByTopic[activeTopic.id]) count += 1;
    if (checkedOrder && correctPositionCount === activeTopic.facts.length) count += 1;
    if (chosenTopicSentenceIdx !== undefined) count += 1;
    if (draftedSentenceCount > 0) count += 1;
    if (mergedByTopic[activeTopic.id] || draftText.trim().length > 0) count += 1;
    return count;
  }, [
    reviewedPromptByTopic,
    activeTopic.id,
    activeTopic.facts.length,
    checkedOrder,
    correctPositionCount,
    chosenTopicSentenceIdx,
    draftedSentenceCount,
    mergedByTopic,
    draftText,
  ]);

  const moveItem = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= orderedIds.length) return;
    setOrderedIdsByTopic((prev) => {
      const current = prev[activeTopic.id] || activeTopic.initialScrambledIds;
      const next = [...current];
      [next[index], next[target]] = [next[target], next[index]];
      return { ...prev, [activeTopic.id]: next };
    });
    setCheckedOrderByTopic((prev) => ({ ...prev, [activeTopic.id]: false }));
  };

  const wordCount = useMemo(() => {
    const cleaned = draftText.trim();
    if (!cleaned) return 0;
    return cleaned.split(/\s+/).filter(Boolean).length;
  }, [draftText]);

  const coveredFactIds = useMemo(() => {
    const lower = draftText.toLowerCase();
    const set = new Set<string>();
    for (const fact of activeTopic.facts) {
      const hasMatch = fact.keywords.some((kw) => lower.includes(kw.toLowerCase()));
      if (hasMatch) set.add(fact.id);
    }
    return set;
  }, [draftText, activeTopic.facts]);

  const writingChecks = useMemo(() => {
    const trimmed = draftText.trim();
    const startsWithCapital = /^[A-Z]/.test(trimmed);
    const endsWithPunctuation = /[.!?]$/.test(trimmed);
    const sentenceMatches = trimmed
      .split(/[.!?]+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 3);
    const hasEnoughSentences = sentenceMatches.length >= 3;
    const usesConnectors = CONNECTOR_PATTERN.test(trimmed);
    const inWordRange =
      wordCount >= activeTopic.minWords && wordCount <= activeTopic.maxWords;

    return {
      hasText: trimmed.length > 0,
      startsWithCapital,
      endsWithPunctuation,
      sentenceCount: sentenceMatches.length,
      hasEnoughSentences,
      usesConnectors,
      inWordRange,
    };
  }, [draftText, wordCount, activeTopic.minWords, activeTopic.maxWords]);

  const handleTopicChange = (topicId: string) => {
    setSelectedTopicId(topicId);
    setShowModel(false);
  };

  const setActiveDraft = (value: string) => {
    setDraftsByTopic((prev) => ({ ...prev, [activeTopic.id]: value }));
  };

  const handleAssembleToBuild = () => {
    const topicSentence =
      activeTopic.topicSentences[chosenTopicSentenceIdx ?? 0] || activeTopic.topicSentences[0] || '';
    const bodySentences = orderedIds
      .map((id) => (sentenceDrafts[id] || '').trim())
      .filter(Boolean);

    const combined = [topicSentence, ...bodySentences]
      .filter(Boolean)
      .map((s) => (/[.!?]$/.test(s) ? s : `${s}.`))
      .join(' ');

    if (combined.trim()) {
      setActiveDraft(combined.trim());
    }
    setMergedByTopic((prev) => ({ ...prev, [activeTopic.id]: true }));
    setStage('build');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const insertPhraseAtCursor = (phrase: string) => {
    const current = draftText;
    const el = textareaRef.current;
    if (!el) {
      const sep = current && !current.endsWith(' ') ? ' ' : '';
      setActiveDraft(`${current}${sep}${phrase} `);
      return;
    }

    const start = el.selectionStart ?? current.length;
    const end = el.selectionEnd ?? current.length;
    const before = current.slice(0, start);
    const after = current.slice(end);
    const needsLeadingSpace = before.length > 0 && !/\s$/.test(before);
    const insertion = `${needsLeadingSpace ? ' ' : ''}${phrase} `;
    const updated = `${before}${insertion}${after}`;
    setActiveDraft(updated);

    requestAnimationFrame(() => {
      el.focus();
      const pos = before.length + insertion.length;
      el.setSelectionRange(pos, pos);
    });
  };

  const getSegmentClass = (role: Exclude<AnatomyPart, 'all'>): string => {
    if (selectedAnatomy === 'all') {
      if (role === 'topic') return 'bg-blue-100/80 text-blue-950 rounded px-1 py-0.5';
      if (role === 'connector') return 'bg-amber-100/80 text-amber-950 rounded px-1 py-0.5 font-medium';
      if (role === 'concluding') return 'bg-emerald-100/80 text-emerald-950 rounded px-1 py-0.5';
      return 'text-slate-800';
    }
    if (selectedAnatomy === role) {
      if (role === 'topic') return 'bg-blue-100/90 text-blue-950 rounded px-1 py-0.5';
      if (role === 'connector') return 'bg-amber-100/90 text-amber-950 rounded px-1 py-0.5 font-semibold';
      if (role === 'concluding') return 'bg-emerald-100/90 text-emerald-950 rounded px-1 py-0.5';
      return 'bg-slate-200/80 text-slate-950 rounded px-1 py-0.5';
    }
    return 'text-slate-400 transition-opacity';
  };

  return (
    <div className="space-y-6">
      {/* Header & 3-Stage Path Selector */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div className="space-y-1">
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-slate-900 headline-balance">
              مسار إتقان الكتابة الإنجليزية
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              تعلّم الأساسيات أولاً، ثم تدرّب على خطوات بناء الفقرة، وأخيراً اكتبها لوحدك وقيّم جاهزيتك للاختبار.
            </p>
          </div>
          <span className="text-xs text-slate-500 tabular-nums">
            {WRITING_TOPICS.length} مواضيع من المنهج والاختبار
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => setStage('basics')}
            className={`p-4 rounded-xl border text-right transition-colors cursor-pointer space-y-2 ${
              stage === 'basics'
                ? 'bg-blue-50/80 border-blue-600 text-blue-950'
                : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-mono font-bold tabular-nums ${
                  stage === 'basics' ? 'text-blue-700' : 'text-slate-500'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>المرحلة 01</span>
              </span>
              <span className="text-[11px] text-slate-500 tabular-nums">
                {basicsQuizScore.correct}/{basicsQuizScore.total} في اختبار الأساسيات
              </span>
            </div>
            <div>
              <p className="text-sm sm:text-base font-bold text-slate-900">تعلّم الأساسيات</p>
              <p className="mt-0.5 text-xs text-slate-500 leading-relaxed">
                تشريح الفقرة · القواعد · الروابط · اختبار سريع
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setStage('steps')}
            className={`p-4 rounded-xl border text-right transition-colors cursor-pointer space-y-2 ${
              stage === 'steps'
                ? 'bg-blue-50/80 border-blue-600 text-blue-950'
                : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-mono font-bold tabular-nums ${
                  stage === 'steps' ? 'text-blue-700' : 'text-slate-500'
                }`}
              >
                <Layers className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>المرحلة 02</span>
              </span>
              <span className="text-[11px] text-slate-500 tabular-nums">
                {stepsDoneCount}/5 خطوات مكتملة
              </span>
            </div>
            <div>
              <p className="text-sm sm:text-base font-bold text-slate-900">الخطوات المنهجية</p>
              <p className="mt-0.5 text-xs text-slate-500 leading-relaxed">
                ترتيب الأفكار · بناء الجمل · دمج الفقرة
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setStage('build')}
            className={`p-4 rounded-xl border text-right transition-colors cursor-pointer space-y-2 ${
              stage === 'build'
                ? 'bg-blue-50/80 border-blue-600 text-blue-950'
                : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-mono font-bold tabular-nums ${
                  stage === 'build' ? 'text-blue-700' : 'text-slate-500'
                }`}
              >
                <PenTool className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>المرحلة 03</span>
              </span>
              <span className="text-[11px] text-slate-500 tabular-nums">اختبار ذاتي كامل</span>
            </div>
            <div>
              <p className="text-sm sm:text-base font-bold text-slate-900">ابنِ الفقرة لوحدك</p>
              <p className="mt-0.5 text-xs text-slate-500 leading-relaxed">
                ورقة اختبار حرة · مؤقت · تقييم ومقارنة فورية
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* STAGE 01: LEARN THE BASICS                                             */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {stage === 'basics' && (
        <div className="space-y-6">
          {/* 1. Paragraph Anatomy */}
          <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-slate-100">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-blue-700">
                  الأساس الأول · بنية الفقرة الإنجليزية
                </p>
                <h2 className="font-editorial text-xl sm:text-2xl font-bold text-slate-900">
                  مِمَّ تتكوّن الفقرة النموذجية؟
                </h2>
              </div>
              <p className="text-xs text-slate-500">
                اختر أي عنصر لتمييز موضعه الفعلي داخل فقرة الاختبار
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {(
                ['all', 'topic', 'support', 'connector', 'concluding'] as const
              ).map((partId) => {
                const detail = PARAGRAPH_ANATOMY_DETAILS[partId];
                const active = selectedAnatomy === partId;
                let activeCls = 'bg-slate-900 text-white border-slate-900';
                if (partId === 'topic') activeCls = 'bg-blue-700 text-white border-blue-700';
                if (partId === 'connector') activeCls = 'bg-amber-600 text-white border-amber-600';
                if (partId === 'concluding') activeCls = 'bg-emerald-700 text-white border-emerald-700';

                return (
                  <button
                    key={partId}
                    type="button"
                    onClick={() => setSelectedAnatomy(partId)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? activeCls
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {detail.buttonLabel}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 bg-slate-50 border border-slate-200/90 rounded-xl p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="font-semibold text-slate-700">
                    نموذج فايز المالكي (مُقسّم وظيفياً)
                  </span>
                  <span dir="ltr" className="font-mono tabular-nums">
                    Paragraph Anatomy · 93 words
                  </span>
                </div>

                <p
                  dir="ltr"
                  className="text-sm sm:text-base text-slate-900 leading-9 text-left font-normal"
                >
                  {PARAGRAPH_ANATOMY_SEGMENTS.map((seg, idx) => (
                    <span key={idx} className={getSegmentClass(seg.role)}>
                      {seg.text}
                    </span>
                  ))}
                </p>

                <div className="pt-3 border-t border-slate-200/80 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-slate-600">
                  {(
                    [
                      { id: 'topic', label: 'افتتاحية', color: 'bg-blue-600' },
                      { id: 'support', label: 'تفاصيل داعمة', color: 'bg-slate-500' },
                      { id: 'connector', label: 'أداة ربط', color: 'bg-amber-500' },
                      { id: 'concluding', label: 'خاتمة', color: 'bg-emerald-600' },
                    ] as const
                  ).map((leg) => (
                    <button
                      key={leg.id}
                      type="button"
                      onClick={() => setSelectedAnatomy(leg.id)}
                      className="inline-flex items-center gap-1.5 hover:text-slate-900 cursor-pointer"
                    >
                      <span
                        aria-hidden="true"
                        className={`inline-block w-2.5 h-2.5 rounded-xs ${leg.color}`}
                      />
                      <span className={selectedAnatomy === leg.id ? 'font-bold text-slate-900' : ''}>
                        {leg.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 space-y-3">
                <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-5 space-y-3">
                  <div>
                    <p dir="ltr" className="text-xs font-mono text-slate-500 text-right">
                      {activeAnatomyDetail.titleEn}
                    </p>
                    <h3 className={`mt-0.5 text-base font-bold ${activeAnatomyDetail.accentClass}`}>
                      {activeAnatomyDetail.titleAr}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-700 leading-7">
                    {activeAnatomyDetail.descriptionAr}
                  </p>
                  <div className="pt-3 border-t border-slate-200/80 space-y-1">
                    <p className="text-xs font-bold text-slate-900">قاعدة التطبيق في الاختبار</p>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {activeAnatomyDetail.examRuleAr}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Four Golden Rules */}
          <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-5">
            <div className="pb-4 border-b border-slate-100 space-y-1">
              <p className="text-xs font-semibold text-blue-700">
                الأساس الثاني · القواعد الذهبية لتجنّب أخطاء الاختبار
              </p>
              <h2 className="font-editorial text-xl sm:text-2xl font-bold text-slate-900">
                أربع قواعد تضمن لك الدرجة الكاملة
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              {GOLDEN_WRITING_RULES.map((rule) => {
                const selected = rule.id === activeRule.id;
                return (
                  <button
                    key={rule.id}
                    type="button"
                    onClick={() => setSelectedRuleId(rule.id)}
                    className={`px-3.5 py-3 text-right rounded-lg border transition-colors cursor-pointer ${
                      selected
                        ? 'bg-blue-50 border-blue-600 text-blue-950'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <p className="text-[11px] font-mono font-bold text-blue-700 tabular-nums">
                      {rule.number}
                    </p>
                    <p className="mt-0.5 text-xs sm:text-sm font-bold leading-snug">
                      {rule.titleAr}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 space-y-5">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    {activeRule.number} {activeRule.titleAr}
                  </h3>
                  <span dir="ltr" className="text-xs font-mono text-slate-500">
                    {activeRule.titleEn}
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-7">{activeRule.summaryAr}</p>
              </div>

              <ul className="space-y-2 text-sm text-slate-700">
                {activeRule.bulletsAr.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 leading-7">
                    <span
                      aria-hidden="true"
                      className="text-blue-700 font-bold mt-0.5 shrink-0"
                    >
                      •
                    </span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
                <div className="rounded-lg border border-red-200 bg-red-50/40 p-4 space-y-1.5">
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold text-red-700">
                    <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>خطأ شائع (يُنقص الدرجة)</span>
                  </p>
                  <p
                    dir="ltr"
                    className="text-sm text-red-950 font-medium text-left whitespace-pre-line leading-relaxed"
                  >
                    {activeRule.wrongExample}
                  </p>
                </div>

                <div className="rounded-lg border border-emerald-200 bg-emerald-50/40 p-4 space-y-1.5">
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>الصياغة الصحيحة</span>
                  </p>
                  <p
                    dir="ltr"
                    className="text-sm text-emerald-950 font-semibold text-left whitespace-pre-line leading-relaxed"
                  >
                    {activeRule.rightExample}
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 bg-slate-50 border border-slate-200/80 rounded-lg px-4 py-3 leading-relaxed">
                <span className="font-bold text-slate-900 ml-1">لماذا؟</span>
                {activeRule.whyAr}
              </p>
            </div>
          </section>

          {/* 3. Connectors Bank Table */}
          <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-4">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-blue-700">الأساس الثالث · أدوات الربط</p>
              <h2 className="font-editorial text-xl sm:text-2xl font-bold text-slate-900">
                بنك أدوات الربط والتسلسل الزمني
              </h2>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-lg">
              <table className="w-full text-right border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-semibold">
                    <th className="py-2.5 px-3.5 whitespace-nowrap">الوظيفة</th>
                    <th className="py-2.5 px-3.5 whitespace-nowrap">الأدوات الأكثر استخداماً</th>
                    <th className="py-2.5 px-3.5">مثال تطبيقي</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {CONNECTORS_BANK_ROWS.map((row, idx) => (
                    <tr key={idx} className="align-top hover:bg-slate-50/50">
                      <td className="py-3 px-3.5 whitespace-nowrap">
                        <p className="font-bold text-slate-900">{row.functionAr}</p>
                        <p dir="ltr" className="text-[11px] font-mono text-slate-400 text-right">
                          {row.functionEn}
                        </p>
                      </td>
                      <td
                        dir="ltr"
                        className="py-3 px-3.5 font-mono text-xs font-semibold text-blue-800 text-left"
                      >
                        {row.tools}
                      </td>
                      <td className="py-3 px-3.5 space-y-0.5">
                        <p dir="ltr" className="text-slate-900 font-medium text-left">
                          {row.exampleEn}
                        </p>
                        <p className="text-xs text-slate-500">{row.exampleAr}</p>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* 4. Quick 5-Question Understanding Check */}
          <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-blue-700">التحقق من الفهم</p>
                <h2 className="font-editorial text-xl font-bold text-slate-900">
                  اختبار سريع على أساسيات الكتابة ({WRITING_BASICS_QUIZ.length} أسئلة)
                </h2>
              </div>
              <div className="flex items-center gap-3">
                {basicsQuizScore.answered > 0 && (
                  <>
                    <span className="text-xs font-mono font-bold text-blue-700 tabular-nums">
                      النتيجة: {basicsQuizScore.correct} / {basicsQuizScore.total}
                    </span>
                    <button
                      type="button"
                      onClick={() => setBasicsQuizAnswers({})}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>إعادة</span>
                    </button>
                  </>
                )}
              </div>
            </div>

            <div className="space-y-4">
              {WRITING_BASICS_QUIZ.map((q, qIdx) => {
                const picked = basicsQuizAnswers[q.id];
                const answered = picked !== undefined;
                const isRight = picked === q.correctIndex;

                return (
                  <div
                    key={q.id}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50/40 space-y-3"
                  >
                    <div className="space-y-1.5">
                      <p className="text-sm font-bold text-slate-900">
                        <span className="font-mono text-xs text-slate-400 ml-2 tabular-nums">
                          {qIdx + 1}.
                        </span>
                        {q.prompt}
                      </p>
                      {q.codePrompt && (
                        <p
                          dir="ltr"
                          className="text-sm font-mono font-semibold text-blue-900 bg-white border border-slate-200 rounded-lg px-3.5 py-2 text-left"
                        >
                          {q.codePrompt}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, optIdx) => {
                        const isSelected = picked === optIdx;
                        const isCorrectOpt = optIdx === q.correctIndex;
                        let cls =
                          'border-slate-200 bg-white text-slate-800 hover:border-blue-400';
                        if (answered) {
                          if (isCorrectOpt) {
                            cls =
                              'border-emerald-300 bg-emerald-50 text-emerald-950 font-semibold';
                          } else if (isSelected) {
                            cls = 'border-red-300 bg-red-50 text-red-900';
                          }
                        }

                        return (
                          <button
                            key={optIdx}
                            type="button"
                            onClick={() =>
                              setBasicsQuizAnswers((prev) => ({
                                ...prev,
                                [q.id]: optIdx,
                              }))
                            }
                            className={`px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border transition-colors flex items-center justify-between gap-2 cursor-pointer ${cls}`}
                          >
                            <span dir="auto" className="text-right">
                              {opt}
                            </span>
                            {answered && isCorrectOpt && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                            )}
                            {answered && isSelected && !isCorrectOpt && (
                              <XCircle className="w-4 h-4 text-red-700 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {answered && (
                      <p
                        className={`text-xs leading-relaxed px-3 py-2 rounded-lg ${
                          isRight
                            ? 'bg-emerald-50 text-emerald-900'
                            : 'bg-amber-50 text-amber-950'
                        }`}
                      >
                        <strong className="ml-1">{isRight ? 'صحيح:' : 'التوضيح:'}</strong>
                        {q.explanationAr}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="pt-3 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
              <p className="text-xs text-slate-500">
                بعد فهم البنية والقواعد، انتقل لتطبيق خطوات البناء عملياً خطوة بخطوة.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStage('steps');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>الانتقال إلى المرحلة 2: الخطوات المنهجية</span>
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </section>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* TOPIC SELECTOR (Shared across Stage 02 & Stage 03)                     */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {(stage === 'steps' || stage === 'build') && (
        <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              مواضيع الكتابة من المنهج والاختبار ({WRITING_TOPICS.length} مواضيع)
            </h2>
            <span className="text-xs text-slate-500">
              {activeTopic.unitLabel} · {activeTopic.writingTypeAr}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {WRITING_TOPICS.map((topic) => {
              const active = topic.id === activeTopic.id;
              const isDone = Boolean(completedTopics[topic.id]);
              const hasDraft = Boolean((draftsByTopic[topic.id] || '').trim());

              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => handleTopicChange(topic.id)}
                  className={`p-3 rounded-lg border text-right transition-colors flex flex-col justify-between gap-1.5 cursor-pointer ${
                    active
                      ? 'border-blue-600 bg-blue-50/70 text-blue-950'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">
                    <span className="truncate">{topic.unitLabel}</span>
                    {isDone ? (
                      <CheckCircle2
                        className="w-3.5 h-3.5 text-emerald-700 shrink-0"
                        aria-label="مكتمل"
                      />
                    ) : hasDraft ? (
                      <span className="text-[10px] font-semibold text-blue-700 shrink-0">
                        مسودة
                      </span>
                    ) : null}
                  </div>
                  <p className="text-xs sm:text-sm font-bold leading-snug line-clamp-2">
                    {topic.titleAr}
                  </p>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* STAGE 02: 5 METHODOLOGICAL STEPS                                       */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {stage === 'steps' && (
        <div className="space-y-5">
          {/* Step 1: Understand Prompt & Target Words */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-0.5">
                <span className="text-xs font-mono font-bold text-blue-700">الخطوة 1 من 5</span>
                <h3 className="text-sm sm:text-base font-bold text-slate-900">
                  فهم المطلوب وتحديد المهارة ونطاق الكلمات
                </h3>
              </div>
              <span className="text-xs font-mono font-semibold text-slate-500 tabular-nums">
                {activeTopic.minWords}–{activeTopic.maxWords} words
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {activeTopic.promptAr}
            </p>
            <p className="text-xs font-semibold text-blue-800">
              القاعدة المستهدفة: {activeTopic.skillFocusAr}
            </p>
            <p
              dir="ltr"
              className="text-xs sm:text-sm text-slate-900 bg-slate-50 border border-slate-200/80 rounded-lg p-3.5 leading-relaxed text-left font-medium"
            >
              {activeTopic.promptEn}
            </p>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() =>
                  setReviewedPromptByTopic((prev) => ({
                    ...prev,
                    [activeTopic.id]: !prev[activeTopic.id],
                  }))
                }
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
                  reviewedPromptByTopic[activeTopic.id]
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>
                  {reviewedPromptByTopic[activeTopic.id]
                    ? 'تم فهم المطلوب'
                    : 'تأكيد فهم المطلوب'}
                </span>
              </button>
            </div>
          </section>

          {/* Step 2: Ordering Ideas */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-0.5">
                <span className="text-xs font-mono font-bold text-blue-700">الخطوة 2 من 5</span>
                <div className="flex items-center gap-3">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900">
                    ترتيب الأفكار منطقياً (1–{activeTopic.facts.length})
                  </h3>
                  {checkedOrder && (
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-mono font-bold tabular-nums ${
                        correctPositionCount === activeTopic.facts.length
                          ? 'text-emerald-700'
                          : 'text-amber-700'
                      }`}
                    >
                      {correctPositionCount === activeTopic.facts.length ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : (
                        <AlertCircle className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {correctPositionCount} / {activeTopic.facts.length}
                      </span>
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setCheckedOrderByTopic((prev) => ({ ...prev, [activeTopic.id]: true }))
                  }
                  className="px-3.5 py-1.5 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 cursor-pointer whitespace-nowrap"
                >
                  تحقق
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOrderedIdsByTopic((prev) => ({
                      ...prev,
                      [activeTopic.id]: activeTopic.facts.map((f) => f.id),
                    }));
                    setCheckedOrderByTopic((prev) => ({ ...prev, [activeTopic.id]: true }));
                  }}
                  className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 cursor-pointer whitespace-nowrap"
                >
                  الترتيب الصحيح
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setOrderedIdsByTopic((prev) => ({
                      ...prev,
                      [activeTopic.id]: activeTopic.initialScrambledIds,
                    }));
                    setCheckedOrderByTopic((prev) => ({ ...prev, [activeTopic.id]: false }));
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>خلط</span>
                </button>
              </div>
            </div>

            <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg overflow-hidden">
              {orderedIds.map((id, idx) => {
                const fact = factsById[id];
                if (!fact) return null;
                const isCorrectPos = fact.correctOrder === idx + 1;

                return (
                  <div
                    key={id}
                    className={`px-3.5 py-2.5 flex items-center justify-between gap-3 ${
                      checkedOrder
                        ? isCorrectPos
                          ? 'bg-emerald-50/50'
                          : 'bg-red-50/50'
                        : 'bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-6 h-6 rounded bg-slate-100 text-slate-800 text-xs font-mono font-bold flex items-center justify-center shrink-0 tabular-nums">
                        {idx + 1}
                      </span>
                      <div className="min-w-0">
                        <p
                          dir="ltr"
                          className="text-sm font-semibold text-slate-900 text-right sm:text-left"
                        >
                          {fact.promptText}
                        </p>
                        <p className="text-xs text-slate-500">{fact.hintAr}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {checkedOrder && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold">
                          {isCorrectPos ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                          ) : (
                            <span className="inline-flex items-center gap-1 text-red-700 tabular-nums">
                              <XCircle className="w-4 h-4" />
                              <span>{fact.correctOrder}</span>
                            </span>
                          )}
                        </span>
                      )}

                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => moveItem(idx, -1)}
                          aria-label="أعلى"
                          className="p-1.5 rounded border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-30 cursor-pointer disabled:cursor-default"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === orderedIds.length - 1}
                          onClick={() => moveItem(idx, 1)}
                          aria-label="أسفل"
                          className="p-1.5 rounded border border-slate-200 text-slate-600 hover:bg-slate-100 disabled:opacity-30 cursor-pointer disabled:cursor-default"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Step 3: Topic Sentence Selection */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-3">
            <div className="space-y-0.5">
              <span className="text-xs font-mono font-bold text-blue-700">الخطوة 3 من 5</span>
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                اختيار الجملة الافتتاحية (Topic Sentence)
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {activeTopic.topicSentences.map((ts, idx) => {
                const selected = chosenTopicSentenceIdx === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      setSelectedTopicSentenceIdx((prev) => ({
                        ...prev,
                        [activeTopic.id]: idx,
                      }))
                    }
                    dir="ltr"
                    className={`p-3.5 rounded-lg border text-left text-xs sm:text-sm leading-relaxed transition-colors cursor-pointer ${
                      selected
                        ? 'border-blue-600 bg-blue-50/70 text-blue-950 font-semibold'
                        : 'border-slate-200 bg-slate-50/60 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {ts}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Step 4: Sentence-by-Sentence Guided Building */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-0.5">
                <span className="text-xs font-mono font-bold text-blue-700">الخطوة 4 من 5</span>
                <h3 className="text-sm sm:text-base font-bold text-slate-900">
                  بناء الجمل الداعمة فكرةً بفكرة
                </h3>
              </div>
              <span className="text-xs font-mono font-bold text-slate-600 tabular-nums">
                {draftedSentenceCount} / {activeTopic.facts.length} جمل
              </span>
            </div>

            <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
              {orderedIds.map((id, idx) => {
                const fact = factsById[id];
                if (!fact) return null;
                const sampleOpen = Boolean(revealedSampleFactIds[`${activeTopic.id}:${id}`]);
                const currentVal = sentenceDrafts[id] || '';

                return (
                  <div key={id} className="p-3.5 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-xs font-mono font-bold text-blue-700 tabular-nums shrink-0">
                          {idx + 1}.
                        </span>
                        <span dir="ltr" className="text-xs sm:text-sm font-semibold text-slate-900">
                          {fact.promptText}
                        </span>
                        <span className="text-xs text-slate-500 hidden sm:inline">
                          ({fact.hintAr})
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setRevealedSampleFactIds((prev) => ({
                            ...prev,
                            [`${activeTopic.id}:${id}`]: !sampleOpen,
                          }))
                        }
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md cursor-pointer whitespace-nowrap"
                      >
                        <Lightbulb className="w-3 h-3 text-amber-600" />
                        <span>{sampleOpen ? 'إخفاء المثال' : 'مثال مقترح'}</span>
                      </button>
                    </div>

                    <input
                      dir="ltr"
                      type="text"
                      value={currentVal}
                      onChange={(e) =>
                        setSentenceDraftsByTopic((prev) => ({
                          ...prev,
                          [activeTopic.id]: {
                            ...(prev[activeTopic.id] || {}),
                            [id]: e.target.value,
                          },
                        }))
                      }
                      placeholder="Write a complete English sentence for this idea..."
                      className="w-full px-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none text-left"
                    />

                    {sampleOpen && fact.sampleSentence && (
                      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg bg-amber-50/70 border border-amber-200/80 text-xs">
                        <p dir="ltr" className="text-slate-900 font-medium text-left">
                          {fact.sampleSentence}
                        </p>
                        <button
                          type="button"
                          onClick={() =>
                            setSentenceDraftsByTopic((prev) => ({
                              ...prev,
                              [activeTopic.id]: {
                                ...(prev[activeTopic.id] || {}),
                                [id]: fact.sampleSentence,
                              },
                            }))
                          }
                          className="text-blue-700 font-semibold hover:underline cursor-pointer whitespace-nowrap shrink-0"
                        >
                          استخدم الجملة
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Step 5: Merge & Advance to Solo Test */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-0.5">
              <span className="text-xs font-mono font-bold text-blue-700">الخطوة 5 من 5</span>
              <h3 className="text-sm sm:text-base font-bold text-slate-900">
                دمج الجمل في فقرة واحدة والانتقال للاختبار الحر
              </h3>
              <p className="text-xs text-slate-500">
                سيتم تجميع الجملة الافتتاحية والجمل التي كتبتها لنقلها إلى ورقة البناء الحر لتنقيحها أو إعادة كتابتها لوحدك.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setStage('build');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer whitespace-nowrap"
              >
                اكتب من الصفر لوحدك
              </button>
              <button
                type="button"
                onClick={handleAssembleToBuild}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4" />
                <span>دمج ونقل إلى المرحلة 3</span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>
          </section>
        </div>
      )}

      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {/* STAGE 03: BUILD IT YOURSELF (FREE EXAM SHEET + TIMER + EVALUATION)     */}
      {/* ═══════════════════════════════════════════════════════════════════════ */}
      {stage === 'build' && (
        <div className="space-y-5">
          {/* Exam Sheet Header & Timer */}
          <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-0.5">
                <h3 className="text-sm sm:text-base font-bold text-slate-900">
                  {activeTopic.titleAr}
                </h3>
                <p className="text-xs text-blue-800 font-medium">
                  المهارة المستهدفة: {activeTopic.skillFocusAr}
                </p>
              </div>

              {/* Exam Timer */}
              <div className="flex items-center gap-2">
                <div
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono font-bold tabular-nums ${
                    timerSeconds <= 180
                      ? 'bg-red-50 border-red-200 text-red-700'
                      : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{formatTimer(timerSeconds)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setTimerRunning((r) => !r)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                >
                  {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{timerRunning ? 'إيقاف' : 'بدء المؤقت'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTimerRunning(false);
                    setTimerSeconds(15 * 60);
                  }}
                  aria-label="إعادة ضبط المؤقت"
                  className="p-1.5 text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <p
              dir="ltr"
              className="text-xs sm:text-sm text-slate-900 bg-slate-50 border border-slate-200/80 rounded-lg p-3.5 leading-relaxed text-left font-medium"
            >
              {activeTopic.promptEn}
            </p>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Free Writing Canvas */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm sm:text-base font-bold text-slate-900">ورقة الكتابة الحرة</h4>
                <span
                  className={`inline-flex items-center gap-1 font-mono text-xs font-bold tabular-nums ${
                    writingChecks.inWordRange ? 'text-emerald-700' : 'text-slate-600'
                  }`}
                >
                  {writingChecks.inWordRange && <CheckCircle2 className="w-3.5 h-3.5" />}
                  <span>
                    {wordCount} / {activeTopic.minWords}–{activeTopic.maxWords} words
                  </span>
                </span>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setShowHelpers((prev) => !prev)}
                    className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
                  >
                    {showHelpers ? 'إخفاء مساعد الروابط' : 'إظهار مساعد الروابط'}
                  </button>
                  <span className="text-[11px] text-slate-400">اضغط على أي رابط لإدراجه</span>
                </div>

                {showHelpers && (
                  <div dir="ltr" className="flex flex-wrap items-center gap-1.5">
                    {activeTopic.usefulConnectors.map((phrase) => (
                      <button
                        key={phrase}
                        type="button"
                        onClick={() => insertPhraseAtCursor(phrase)}
                        className="px-2.5 py-1 text-xs font-mono font-medium text-slate-700 bg-slate-100 hover:bg-blue-50 hover:text-blue-800 border border-slate-200 rounded-md transition-colors cursor-pointer whitespace-nowrap"
                      >
                        + {phrase}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <textarea
                ref={textareaRef}
                dir="ltr"
                rows={9}
                value={draftText}
                onChange={(e) => setActiveDraft(e.target.value)}
                placeholder="Write your complete paragraph here in English..."
                className="w-full p-3.5 text-sm sm:text-base text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-blue-600 leading-relaxed resize-y text-left"
              />

              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setCompletedTopics((prev) => ({
                      ...prev,
                      [activeTopic.id]: !prev[activeTopic.id],
                    }))
                  }
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                    completedTopics[activeTopic.id]
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>
                    {completedTopics[activeTopic.id] ? 'تم إتقان الموضوع' : 'تحديد كمُنجز'}
                  </span>
                </button>

                <div className="flex items-center gap-2">
                  {draftText && (
                    <button
                      type="button"
                      onClick={() => setActiveDraft('')}
                      className="px-3 py-1.5 text-xs font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer whitespace-nowrap"
                    >
                      مسح
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setShowModel((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 cursor-pointer whitespace-nowrap"
                  >
                    {showModel ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>{showModel ? 'إخفاء النموذج' : 'النموذج المحلول'}</span>
                  </button>
                </div>
              </div>

              {showModel && (
                <div className="pt-3 border-t border-slate-100 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-slate-700">الفقرة النموذجية:</span>
                    <button
                      type="button"
                      onClick={() => setActiveDraft(activeTopic.modelParagraph)}
                      className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
                    >
                      نسخ للمحرر للمقارنة
                    </button>
                  </div>
                  <p
                    dir="ltr"
                    className="p-3.5 rounded-lg bg-blue-50/60 border border-blue-200/70 text-sm text-slate-900 leading-relaxed text-left"
                  >
                    {activeTopic.modelParagraph}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {activeTopic.modelTranslationAr}
                  </p>
                </div>
              )}
            </div>

            {/* Instant Self-Assessment & Checklist */}
            <aside className="lg:col-span-5 space-y-4">
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
                  <h4 className="text-sm font-bold text-slate-900">تقييم الأساسيات الفوري</h4>
                  <span className="text-xs text-slate-500">تلقائي أثناء الكتابة</span>
                </div>

                <ul className="space-y-2 text-xs">
                  {[
                    {
                      ok: writingChecks.startsWithCapital,
                      label: 'تبدأ الفقرة بحرف كبير (Capital Letter)',
                    },
                    {
                      ok: writingChecks.endsWithPunctuation,
                      label: 'تنتهي الفقرة بنقطة أو علامة ترقيم (. / !)',
                    },
                    {
                      ok: writingChecks.hasEnoughSentences,
                      label: `3 جمل مكتملة على الأقل (الحالي: ${writingChecks.sentenceCount})`,
                    },
                    {
                      ok: writingChecks.usesConnectors,
                      label: 'استخدام أدوات الربط (and / but / so / also / later...)',
                    },
                    {
                      ok: writingChecks.inWordRange,
                      label: `عدد الكلمات ضمن النطاق (${activeTopic.minWords}–${activeTopic.maxWords})`,
                    },
                  ].map((check, idx) => (
                    <li
                      key={idx}
                      className={`px-3 py-2 rounded-lg border flex items-center justify-between gap-2 ${
                        !writingChecks.hasText
                          ? 'bg-slate-50/60 border-slate-200/80 text-slate-600'
                          : check.ok
                          ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                          : 'bg-amber-50/60 border-amber-200 text-amber-950'
                      }`}
                    >
                      <span className="font-medium">{check.label}</span>
                      {!writingChecks.hasText ? (
                        <span className="text-[11px] text-slate-400 shrink-0">بانتظار الكتابة</span>
                      ) : check.ok ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 shrink-0">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>متحقق</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-800 shrink-0">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>ينقصك</span>
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
                  <h4 className="text-sm font-bold text-slate-900">تغطية النقاط المطلوبة</h4>
                  <span className="text-xs font-mono font-bold text-blue-700 tabular-nums">
                    {coveredFactIds.size} / {activeTopic.facts.length}
                  </span>
                </div>

                <div className="space-y-2">
                  {activeTopic.facts.map((fact) => {
                    const covered = coveredFactIds.has(fact.id);
                    return (
                      <div
                        key={fact.id}
                        className={`px-3 py-2 rounded-lg border text-xs flex items-center justify-between gap-2 ${
                          covered
                            ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                            : 'bg-slate-50/60 border-slate-200/80 text-slate-700'
                        }`}
                      >
                        <div className="min-w-0">
                          <p dir="ltr" className="font-semibold text-left">
                            {fact.correctOrder}. {fact.promptText}
                          </p>
                          <p className="text-[11px] text-slate-500">{fact.hintAr}</p>
                        </div>
                        <CheckCircle2
                          className={`w-4 h-4 shrink-0 ${
                            covered ? 'text-emerald-700' : 'text-slate-300'
                          }`}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </aside>
          </section>
        </div>
      )}
    </div>
  );
};
