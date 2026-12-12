import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  FilePlus2,
  Loader2,
  Printer,
  RotateCcw,
  Search,
  Volume2,
  XCircle,
} from 'lucide-react';
import { EVOLVE2_UNIT_GRAMMAR_GUIDES } from '../data/evolve2/unitGrammarGuides';
import { synthesizeAudio } from '../services/api';
import type {
  BookSummary,
  ReadingSection,
  StudyProgress,
  Unit,
  UnitGrammarGuide,
  VocabItem,
} from '../types/book';

type UnitViewTab = 'all' | 'grammar' | 'vocabulary' | 'reading';

interface LessonWorkspaceProps {
  book: BookSummary;
  selectedUnitId: string;
  progress: StudyProgress;
  onSelectUnit: (unitId: string) => void;
  onToggleVocabMastered: (vocabId: string) => void;
  onToggleUnitCompleted: (unitId: string) => void;
  onOpenAppendModal: () => void;
}

interface UnitReadingEntry {
  key: string;
  reading: ReadingSection;
}

function getUnitVocabulary(unit: Unit): VocabItem[] {
  const seen = new Set<string>();
  const list: VocabItem[] = [];
  for (const lesson of unit.lessons) {
    for (const item of lesson.vocabulary) {
      if (!seen.has(item.id)) {
        seen.add(item.id);
        list.push(item);
      }
    }
  }
  return list;
}

function getUnitGrammarRules(unit: Unit): string[] {
  const seen = new Set<string>();
  const rules: string[] = [];
  for (const lesson of unit.lessons) {
    const text = lesson.grammarFocusAr?.trim();
    if (text && !seen.has(text)) {
      seen.add(text);
      rules.push(text);
    }
  }
  return rules;
}

function getUnitPronunciationNotes(unit: Unit): string[] {
  const seen = new Set<string>();
  const notes: string[] = [];
  for (const lesson of unit.lessons) {
    const text = lesson.pronunciationFocusAr?.trim();
    if (text && !seen.has(text)) {
      seen.add(text);
      notes.push(text);
    }
  }
  return notes;
}

function getUnitReadings(unit: Unit): UnitReadingEntry[] {
  return unit.lessons
    .filter((l) => Boolean(l.reading?.passage?.trim()))
    .map((l) => ({ key: l.id, reading: l.reading }));
}

export const LessonWorkspace: React.FC<LessonWorkspaceProps> = ({
  book,
  selectedUnitId,
  progress,
  onSelectUnit,
  onToggleVocabMastered,
  onToggleUnitCompleted,
  onOpenAppendModal,
}) => {
  const [activeTab, setActiveTab] = useState<UnitViewTab>('all');
  const [vocabView, setVocabView] = useState<'table' | 'flashcards'>('table');
  const [vocabSearch, setVocabSearch] = useState('');
  const [masteryFilter, setMasteryFilter] = useState<'all' | 'review' | 'mastered'>('all');
  const [flashcardIndex, setFlashcardIndex] = useState(0);
  const [isCardFlipped, setIsCardFlipped] = useState(false);

  // Reading Q&A reveal state keyed by `${readingKey}:${qIdx}`
  const [revealedQuestions, setRevealedQuestions] = useState<Record<string, boolean>>({});
  // Quick grammar check answers keyed by question id
  const [grammarAnswers, setGrammarAnswers] = useState<Record<string, number>>({});

  // Audio playback state
  const [speakingKey, setSpeakingKey] = useState<string | null>(null);
  const [audioError, setAudioError] = useState<string | null>(null);
  const quickAudioRef = useRef<HTMLAudioElement | null>(null);

  const currentUnitIndex = Math.max(
    0,
    book.units.findIndex((u) => u.id === selectedUnitId)
  );
  const currentUnit: Unit | undefined = book.units[currentUnitIndex] || book.units[0];
  const prevUnit = currentUnitIndex > 0 ? book.units[currentUnitIndex - 1] : null;
  const nextUnit =
    currentUnitIndex < book.units.length - 1 ? book.units[currentUnitIndex + 1] : null;

  const unitVocab = useMemo(
    () => (currentUnit ? getUnitVocabulary(currentUnit) : []),
    [currentUnit]
  );
  const unitGrammarGuide: UnitGrammarGuide | undefined = useMemo(
    () =>
      book.isBuiltIn && currentUnit
        ? EVOLVE2_UNIT_GRAMMAR_GUIDES[currentUnit.number]
        : undefined,
    [book.isBuiltIn, currentUnit]
  );
  const unitGrammarRules = useMemo(
    () => (currentUnit ? getUnitGrammarRules(currentUnit) : []),
    [currentUnit]
  );
  const unitGrammarCount = unitGrammarGuide
    ? unitGrammarGuide.rules.length
    : unitGrammarRules.length;
  const unitPronunciationNotes = useMemo(
    () => (currentUnit ? getUnitPronunciationNotes(currentUnit) : []),
    [currentUnit]
  );
  const unitReadings = useMemo(
    () => (currentUnit ? getUnitReadings(currentUnit) : []),
    [currentUnit]
  );

  const filteredVocab = useMemo(() => {
    const q = vocabSearch.trim().toLowerCase();
    return unitVocab.filter((item) => {
      const mastered = Boolean(progress.masteredVocabIds[item.id]);
      if (masteryFilter === 'mastered' && !mastered) return false;
      if (masteryFilter === 'review' && mastered) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.translation.toLowerCase().includes(q) ||
        item.definitionAr.toLowerCase().includes(q) ||
        item.example.toLowerCase().includes(q)
      );
    });
  }, [unitVocab, vocabSearch, masteryFilter, progress.masteredVocabIds]);

  const masteredInUnit = useMemo(
    () => unitVocab.filter((v) => progress.masteredVocabIds[v.id]).length,
    [unitVocab, progress.masteredVocabIds]
  );

  // Reset ephemeral state when switching units
  useEffect(() => {
    setFlashcardIndex(0);
    setIsCardFlipped(false);
    setVocabSearch('');
    setMasteryFilter('all');
    setRevealedQuestions({});
    setGrammarAnswers({});
    setAudioError(null);

    if (quickAudioRef.current) {
      quickAudioRef.current.pause();
      quickAudioRef.current = null;
    }
    setSpeakingKey(null);
  }, [currentUnit?.id]);

  // If on reading tab and switching to a unit without reading, fall back to full summary
  useEffect(() => {
    if (activeTab === 'reading' && unitReadings.length === 0) {
      setActiveTab('all');
    }
  }, [activeTab, unitReadings.length]);

  // Keep flashcard index in bounds when filtering
  useEffect(() => {
    if (flashcardIndex >= filteredVocab.length) {
      setFlashcardIndex(0);
      setIsCardFlipped(false);
    }
  }, [filteredVocab.length, flashcardIndex]);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      if (quickAudioRef.current) quickAudioRef.current.pause();
    };
  }, []);

  if (!currentUnit) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-16 text-center">
        <p className="text-slate-600">لا توجد وحدات في هذا الكتاب بعد.</p>
      </div>
    );
  }

  const isUnitCompleted =
    currentUnit.lessons.length > 0 &&
    currentUnit.lessons.every((l) => Boolean(progress.completedLessonIds[l.id]));
  const activeCard = filteredVocab[flashcardIndex] || filteredVocab[0];

  const handleSelectUnitAndScroll = (unitId: string) => {
    onSelectUnit(unitId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickSpeak = async (key: string, text: string, style?: string) => {
    setAudioError(null);
    if (quickAudioRef.current) {
      quickAudioRef.current.pause();
      quickAudioRef.current = null;
    }
    setSpeakingKey(key);
    try {
      const url = await synthesizeAudio({
        cacheKey: `${book.id}:${key}`,
        text,
        style: style || 'Clear language pronunciation for learners',
      });
      const audio = new Audio(url);
      quickAudioRef.current = audio;
      audio.onended = () => setSpeakingKey(null);
      audio.onerror = () => {
        setSpeakingKey(null);
        setAudioError('تعذّر تشغيل الصوت في المتصفح.');
      };
      await audio.play();
    } catch (err: unknown) {
      setSpeakingKey(null);
      setAudioError(err instanceof Error ? err.message : 'تعذّر توليد الصوت.');
    }
  };

  const showGrammar = activeTab === 'all' || activeTab === 'grammar';
  const showVocabulary = activeTab === 'all' || activeTab === 'vocabulary';
  const showReading = (activeTab === 'all' || activeTab === 'reading') && unitReadings.length > 0;

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Right Rail (RTL Sidebar): Units Directory Only */}
        <aside className="lg:col-span-4 xl:col-span-3 bg-white border border-slate-200 rounded-xl overflow-hidden lg:sticky lg:top-20 no-print">
          <div className="p-4 border-b border-slate-200 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs text-slate-500">فهرس الوحدات</p>
              <p className="text-sm font-bold text-slate-900 truncate">{book.title}</p>
            </div>
            <button
              type="button"
              onClick={onOpenAppendModal}
              title="إضافة وحدة جديدة من ملف"
              className="p-2 text-blue-700 hover:bg-blue-50 rounded-lg transition-colors shrink-0 cursor-pointer"
            >
              <FilePlus2 className="w-4 h-4" />
            </button>
          </div>

          <div className="divide-y divide-slate-100 max-h-[72vh] overflow-y-auto">
            {book.units.map((unit) => {
              const isSelected = unit.id === currentUnit.id;
              const uVocabCount = getUnitVocabulary(unit).length;
              const uGuide = book.isBuiltIn
                ? EVOLVE2_UNIT_GRAMMAR_GUIDES[unit.number]
                : undefined;
              const uGrammarCount = uGuide
                ? uGuide.rules.length
                : getUnitGrammarRules(unit).length;
              const uReadingsCount = getUnitReadings(unit).length;
              const uDone =
                unit.lessons.length > 0 &&
                unit.lessons.every((l) => Boolean(progress.completedLessonIds[l.id]));

              return (
                <button
                  key={unit.id}
                  type="button"
                  onClick={() => handleSelectUnitAndScroll(unit.id)}
                  className={`w-full px-4 py-3.5 text-right flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-blue-50/90 text-blue-950'
                      : 'text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500 tabular-nums">
                      <span className={isSelected ? 'font-bold text-blue-700' : 'font-semibold text-slate-600'}>
                        الوحدة {String(unit.number).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{uVocabCount} كلمة</span>
                      {uGrammarCount > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{uGrammarCount} قواعد</span>
                        </>
                      )}
                      {uReadingsCount > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{uReadingsCount} نصوص</span>
                        </>
                      )}
                    </div>
                    <p
                      className={`text-sm truncate ${
                        isSelected ? 'font-bold text-blue-950' : 'font-semibold text-slate-900'
                      }`}
                    >
                      {unit.title}
                    </p>
                  </div>

                  {uDone && (
                    <CheckCircle2
                      className="w-4 h-4 text-emerald-600 shrink-0"
                      aria-label="وحدة مكتملة"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </aside>

        {/* Main Unified Unit Summary Canvas */}
        <main className="lg:col-span-8 xl:col-span-9 space-y-6">
          {/* Unit Header & View Filter */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 tabular-nums">
                  <span className="font-semibold text-blue-700">
                    الوحدة {String(currentUnit.number).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{unitVocab.length} كلمة</span>
                  <span aria-hidden="true">·</span>
                  <span>{unitGrammarCount} قواعد</span>
                  {unitReadings.length > 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{unitReadings.length} نصوص قراءة</span>
                    </>
                  )}
                </div>

                <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-slate-900 leading-snug headline-balance">
                  {currentUnit.title}
                </h1>
                {currentUnit.titleEn && (
                  <p dir="ltr" className="text-xs font-mono text-slate-500 text-right">
                    {currentUnit.titleEn}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0 no-print">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>طباعة الوحدة</span>
                </button>

                <button
                  type="button"
                  onClick={() => onToggleUnitCompleted(currentUnit.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isUnitCompleted
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>{isUnitCompleted ? 'مكتملة' : 'تحديد كمكتملة'}</span>
                </button>
              </div>
            </div>

            {currentUnit.overview && (
              <p className="mt-4 pt-4 border-t border-slate-100 text-sm text-slate-600 leading-relaxed">
                {currentUnit.overview}
              </p>
            )}

            {/* Unified Unit View Tabs */}
            <div className="mt-6 flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg no-print">
              <button
                type="button"
                onClick={() => setActiveTab('all')}
                className={`flex-1 min-w-[120px] py-2 px-3.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'all'
                    ? 'bg-white text-blue-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                الملخص الشامل
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('grammar')}
                className={`flex-1 min-w-[120px] py-2 px-3.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap tabular-nums cursor-pointer ${
                  activeTab === 'grammar'
                    ? 'bg-white text-blue-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                قواعد الوحدة ({unitGrammarCount})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('vocabulary')}
                className={`flex-1 min-w-[120px] py-2 px-3.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap tabular-nums cursor-pointer ${
                  activeTab === 'vocabulary'
                    ? 'bg-white text-blue-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                كلمات الوحدة ({unitVocab.length})
              </button>
              {unitReadings.length > 0 && (
                <button
                  type="button"
                  onClick={() => setActiveTab('reading')}
                  className={`flex-1 min-w-[120px] py-2 px-3.5 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap tabular-nums cursor-pointer ${
                    activeTab === 'reading'
                      ? 'bg-white text-blue-800 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  نصوص القراءة ({unitReadings.length})
                </button>
              )}
            </div>
          </div>

          {audioError && (
            <div
              role="alert"
              className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2 no-print"
            >
              <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{audioError}</span>
            </div>
          )}

          {/* SECTION 1: DETAILED UNIT GRAMMAR GUIDE */}
          {showGrammar && (unitGrammarCount > 0 || unitPronunciationNotes.length > 0) && (
            <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-4 border-b border-slate-100">
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                    الشرح المفصّل لقواعد الوحدة {currentUnit.number}
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500">
                    الصيغ والجداول والأمثلة وتنبيهات الاختبار لجميع قواعد الوحدة
                  </p>
                </div>
                <span className="text-xs text-slate-500 tabular-nums">
                  {unitGrammarCount} قواعد رئيسية
                </span>
              </div>

              {unitGrammarGuide ? (
                <div className="divide-y divide-slate-200/80">
                  {unitGrammarGuide.rules.map((rule, idx) => (
                    <article
                      key={rule.id}
                      className="py-7 first:pt-0 last:pb-0 space-y-5 print-break-inside-avoid"
                    >
                      {/* Rule Heading */}
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-baseline gap-2.5">
                          <span className="text-xs font-mono font-bold text-blue-700 tabular-nums shrink-0">
                            {String(idx + 1).padStart(2, '0')}.
                          </span>
                          <h3 className="text-base sm:text-lg font-bold text-slate-900">
                            {rule.titleAr}
                          </h3>
                        </div>
                        <p dir="ltr" className="text-xs font-mono text-slate-500 text-right">
                          {rule.titleEn}
                        </p>
                      </div>

                      {/* Rule Overview */}
                      <p className="text-sm sm:text-[15px] text-slate-700 leading-8">
                        {rule.summaryAr}
                      </p>

                      {/* Formula / Pattern Bar */}
                      {rule.formula && (
                        <div className="rounded-lg bg-slate-50 border border-slate-200/90 px-4 py-3 space-y-1">
                          <p className="text-[11px] font-semibold text-blue-800">
                            القاعدة والتركيب
                          </p>
                          <p
                            dir="ltr"
                            className="text-xs sm:text-sm font-mono font-semibold text-slate-900 text-left leading-relaxed"
                          >
                            {rule.formula}
                          </p>
                        </div>
                      )}

                      {/* Key Rules & Usage Points */}
                      {rule.points.length > 0 && (
                        <div className="space-y-2.5">
                          <h4 className="text-xs font-bold text-slate-900">
                            تفاصيل الاستخدام والقواعد الدقيقة
                          </h4>
                          <ul className="space-y-2 text-sm text-slate-700">
                            {rule.points.map((pt, pIdx) => (
                              <li key={pIdx} className="flex items-start gap-2.5 leading-7">
                                <span
                                  aria-hidden="true"
                                  className="text-blue-700 font-bold mt-0.5 shrink-0"
                                >
                                  •
                                </span>
                                <span>{pt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Conjugation / Comparison Table */}
                      {rule.table && (
                        <div className="overflow-x-auto border border-slate-200 rounded-lg">
                          <table className="w-full text-right border-collapse text-xs sm:text-sm">
                            <thead>
                              <tr className="bg-slate-50 border-b border-slate-200 text-slate-700 font-semibold">
                                {rule.table.headers.map((head, hIdx) => (
                                  <th key={hIdx} className="py-2.5 px-3.5 whitespace-nowrap">
                                    {head}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                              {rule.table.rows.map((row, rIdx) => (
                                <tr key={rIdx} className="hover:bg-slate-50/50">
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      dir="auto"
                                      className={`py-2.5 px-3.5 leading-relaxed ${
                                        cIdx === 0
                                          ? 'font-semibold text-slate-900'
                                          : 'text-slate-700'
                                      }`}
                                    >
                                      {cell}
                                    </td>
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}

                      {/* Examples with Audio */}
                      {rule.examples.length > 0 && (
                        <div className="space-y-2.5">
                          <h4 className="text-xs font-bold text-slate-900">أمثلة تطبيقية</h4>
                          <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
                            {rule.examples.map((ex, eIdx) => {
                              const exKey = `grammar:${rule.id}:${eIdx}`;
                              const isSpeaking = speakingKey === exKey;
                              return (
                                <div
                                  key={eIdx}
                                  className="px-4 py-3 flex items-start justify-between gap-3"
                                >
                                  <div className="space-y-1 min-w-0 flex-1">
                                    <p
                                      dir="ltr"
                                      className="text-sm font-semibold text-slate-900 text-right leading-relaxed"
                                    >
                                      {ex.en}
                                    </p>
                                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                      {ex.ar}
                                    </p>
                                    {ex.note && (
                                      <p className="text-xs text-blue-700">{ex.note}</p>
                                    )}
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => handleQuickSpeak(exKey, ex.en)}
                                    aria-label="الاستماع إلى المثال"
                                    className="p-2 text-blue-700 hover:bg-blue-50 rounded-lg transition-colors shrink-0 no-print cursor-pointer"
                                  >
                                    {isSpeaking ? (
                                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                    ) : (
                                      <Volume2 className="w-3.5 h-3.5" />
                                    )}
                                  </button>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Common Exam Mistake */}
                      {rule.commonMistake && (
                        <div className="rounded-lg border border-amber-200/90 bg-amber-50/40 p-4 space-y-2.5">
                          <p className="text-xs font-bold text-amber-900">
                            تنبيه مهم للاختبار (خطأ شائع)
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
                            <div className="rounded-md bg-white border border-red-200 px-3 py-2 space-y-0.5">
                              <p className="inline-flex items-center gap-1 text-[11px] font-bold text-red-700">
                                <XCircle className="w-3.5 h-3.5 shrink-0" />
                                <span>خطأ</span>
                              </p>
                              <p dir="ltr" className="text-red-900 line-through text-left font-medium">
                                {rule.commonMistake.wrong}
                              </p>
                            </div>
                            <div className="rounded-md bg-white border border-emerald-200 px-3 py-2 space-y-0.5">
                              <p className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
                                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                                <span>صحيح</span>
                              </p>
                              <p dir="ltr" className="text-emerald-900 text-left font-semibold">
                                {rule.commonMistake.right}
                              </p>
                            </div>
                          </div>
                          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                            <span className="font-semibold text-slate-900 ml-1">السبب:</span>
                            {rule.commonMistake.reasonAr}
                          </p>
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              ) : (
                unitGrammarRules.length > 0 && (
                  <ol className="divide-y divide-slate-100">
                    {unitGrammarRules.map((rule, idx) => (
                      <li
                        key={idx}
                        className="py-4 first:pt-0 last:pb-0 flex items-start gap-3.5 print-break-inside-avoid"
                      >
                        <span className="text-xs font-mono font-bold text-blue-700 tabular-nums mt-1 shrink-0">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        <p className="text-sm sm:text-[15px] text-slate-800 leading-8">
                          {rule}
                        </p>
                      </li>
                    ))}
                  </ol>
                )
              )}

              {/* Unit Pronunciation Notes */}
              {unitPronunciationNotes.length > 0 && (
                <div className="pt-6 border-t border-slate-100 space-y-3">
                  <h3 className="text-sm font-bold text-slate-900">
                    ملاحظات النطق والصوتيات في الوحدة
                  </h3>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                    {unitPronunciationNotes.map((note, idx) => (
                      <li key={idx} className="flex items-start gap-3 leading-relaxed">
                        <span className="text-xs font-mono font-semibold text-slate-400 tabular-nums mt-0.5 shrink-0">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Quick Grammar Self-Check */}
              {unitGrammarGuide && unitGrammarGuide.quickCheck.length > 0 && (
                <div className="pt-6 border-t border-slate-200 space-y-4 no-print">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm sm:text-base font-bold text-slate-900">
                        تدريب سريع على قواعد الوحدة {currentUnit.number}
                      </h3>
                      <p className="text-xs text-slate-500">
                        اختر الإجابة الصحيحة للتحقق الفوري من فهمك للقاعدة
                      </p>
                    </div>
                    {Object.keys(grammarAnswers).length > 0 && (
                      <button
                        type="button"
                        onClick={() => setGrammarAnswers({})}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>إعادة التدريب</span>
                      </button>
                    )}
                  </div>

                  <div className="space-y-4">
                    {unitGrammarGuide.quickCheck.map((item, qIdx) => {
                      const picked = grammarAnswers[item.id];
                      const answered = picked !== undefined;
                      const isRight = picked === item.correctIndex;

                      return (
                        <div
                          key={item.id}
                          className="p-4 rounded-xl border border-slate-200 bg-slate-50/40 space-y-3"
                        >
                          <p dir="ltr" className="text-sm font-semibold text-slate-900 text-left">
                            {qIdx + 1}. {item.prompt}
                          </p>
                          <div dir="ltr" className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {item.options.map((opt, optIdx) => {
                              const isSelected = picked === optIdx;
                              const isCorrectOpt = optIdx === item.correctIndex;
                              let cls =
                                'border-slate-200 bg-white text-slate-800 hover:border-blue-400';
                              if (answered) {
                                if (isCorrectOpt) {
                                  cls =
                                    'border-emerald-300 bg-emerald-50 text-emerald-900 font-semibold';
                                } else if (isSelected) {
                                  cls = 'border-red-300 bg-red-50 text-red-900';
                                }
                              }
                              return (
                                <button
                                  key={optIdx}
                                  type="button"
                                  onClick={() =>
                                    setGrammarAnswers((prev) => ({
                                      ...prev,
                                      [item.id]: optIdx,
                                    }))
                                  }
                                  className={`px-3 py-2 text-left text-xs sm:text-sm rounded-lg border transition-colors flex items-center justify-between gap-2 cursor-pointer ${cls}`}
                                >
                                  <span>{opt}</span>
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
                              <strong className="ml-1">
                                {isRight ? 'صحيح:' : 'توضيح القاعدة:'}
                              </strong>
                              {item.explanationAr}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </section>
          )}

          {/* SECTION 2: ALL UNIT VOCABULARY TOGETHER */}
          {showVocabulary && (
            <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-100">
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    كل كلمات ومفردات الوحدة {currentUnit.number}
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                    إجمالي {unitVocab.length} مفردة · مُتقَن {masteredInUnit} من {unitVocab.length}
                  </p>
                </div>

                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg no-print">
                  <button
                    type="button"
                    onClick={() => setVocabView('table')}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      vocabView === 'table'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    قائمة شاملة
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setVocabView('flashcards');
                      setIsCardFlipped(false);
                    }}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      vocabView === 'flashcards'
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    بطاقات المراجعة
                  </button>
                </div>
              </div>

              {/* Search & Mastery Filter */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 no-print">
                <div className="relative flex-1">
                  <Search
                    className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={vocabSearch}
                    onChange={(e) => setVocabSearch(e.target.value)}
                    placeholder="ابحث داخل كلمات الوحدة..."
                    className="w-full pr-9 pl-3 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-blue-600"
                  />
                </div>

                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg shrink-0">
                  {(
                    [
                      { id: 'all', label: 'الكل' },
                      { id: 'review', label: 'قيد المراجعة' },
                      { id: 'mastered', label: 'مُتقَن' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setMasteryFilter(opt.id)}
                      className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        masteryFilter === opt.id
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {filteredVocab.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-500">
                  لا توجد كلمات مطابقة للبحث في هذه الوحدة.
                </div>
              ) : vocabView === 'table' ? (
                <div className="divide-y divide-slate-100">
                  {filteredVocab.map((item, idx) => {
                    const isMastered = Boolean(progress.masteredVocabIds[item.id]);
                    const isSpeaking = speakingKey === `vocab:${item.id}`;

                    return (
                      <div
                        key={item.id}
                        className="py-5 first:pt-1 last:pb-1 space-y-2.5 print-break-inside-avoid"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-3">
                              <span className="text-xs font-mono text-slate-400 tabular-nums">
                                {String(idx + 1).padStart(2, '0')}.
                              </span>
                              <span
                                dir="ltr"
                                className="text-lg font-bold text-slate-900 tracking-tight"
                              >
                                {item.term}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  handleQuickSpeak(
                                    `vocab:${item.id}`,
                                    `${item.term}. ${item.example}`
                                  )
                                }
                                aria-label={`الاستماع إلى نطق ${item.term}`}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors no-print cursor-pointer"
                              >
                                {isSpeaking ? (
                                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                ) : (
                                  <Volume2 className="w-3.5 h-3.5" />
                                )}
                                <span>استماع</span>
                              </button>
                              <span className="text-xs text-slate-500">
                                {item.partOfSpeech}
                                {item.phonetic ? (
                                  <>
                                    <span aria-hidden="true"> · </span>
                                    <span dir="ltr" className="font-mono text-slate-500">
                                      {item.phonetic}
                                    </span>
                                  </>
                                ) : null}
                              </span>
                            </div>
                            <p className="text-base font-semibold text-blue-800">
                              {item.translation}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => onToggleVocabMastered(item.id)}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 no-print cursor-pointer ${
                              isMastered
                                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                            }`}
                          >
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{isMastered ? 'مُتقَن' : 'قيد المراجعة'}</span>
                          </button>
                        </div>

                        <p className="text-sm text-slate-600 leading-relaxed">
                          {item.definitionAr}
                        </p>

                        <div className="bg-slate-50 rounded-lg p-3.5 space-y-1">
                          <p dir="ltr" className="text-sm text-slate-800 text-right leading-relaxed">
                            “{item.example}”
                          </p>
                          <p className="text-xs text-slate-500 leading-relaxed">
                            {item.exampleAr}
                          </p>
                        </div>

                        {item.synonyms.length > 0 && (
                          <p className="text-xs text-slate-500">
                            <span className="font-medium text-slate-700 ml-1.5">المرادفات:</span>
                            <span dir="ltr" className="font-mono">
                              {item.synonyms.join(' · ')}
                            </span>
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                activeCard && (
                  <div className="max-w-xl mx-auto py-4 space-y-5">
                    <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
                      <span>
                        بطاقة {flashcardIndex + 1} من {filteredVocab.length}
                      </span>
                      <span>
                        {progress.masteredVocabIds[activeCard.id] ? 'الحالة: مُتقَن' : 'الحالة: قيد المراجعة'}
                      </span>
                    </div>

                    <div
                      onClick={() => setIsCardFlipped((f) => !f)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setIsCardFlipped((f) => !f);
                        }
                      }}
                      className="min-h-[260px] p-8 rounded-xl border border-slate-200 bg-slate-50/70 flex flex-col items-center justify-center text-center cursor-pointer transition-colors hover:border-blue-300"
                    >
                      {!isCardFlipped ? (
                        <div className="space-y-3">
                          <p className="text-xs text-slate-500">
                            {activeCard.partOfSpeech}
                            {activeCard.phonetic ? ` · ${activeCard.phonetic}` : ''}
                          </p>
                          <p dir="ltr" className="text-3xl font-bold text-slate-900">
                            {activeCard.term}
                          </p>
                          <p className="text-xs text-blue-700 pt-2">
                            انقر لقلب البطاقة وعرض المعنى والمثال
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-3 max-w-md">
                          <p className="text-2xl font-bold text-blue-800">
                            {activeCard.translation}
                          </p>
                          <p className="text-sm text-slate-700 leading-relaxed">
                            {activeCard.definitionAr}
                          </p>
                          <div className="pt-3 border-t border-slate-200 space-y-1">
                            <p dir="ltr" className="text-sm text-slate-800">
                              “{activeCard.example}”
                            </p>
                            <p className="text-xs text-slate-500">{activeCard.exampleAr}</p>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setFlashcardIndex((i) => Math.max(0, i - 1));
                          setIsCardFlipped(false);
                        }}
                        disabled={flashcardIndex === 0}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                      >
                        <ArrowRight className="w-4 h-4" />
                        <span>السابقة</span>
                      </button>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            handleQuickSpeak(
                              `vocab:${activeCard.id}`,
                              `${activeCard.term}. ${activeCard.example}`
                            )
                          }
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-blue-700 bg-blue-50 rounded-lg hover:bg-blue-100 cursor-pointer"
                        >
                          {speakingKey === `vocab:${activeCard.id}` ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5" />
                          )}
                          <span>نطق</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onToggleVocabMastered(activeCard.id)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border cursor-pointer ${
                            progress.masteredVocabIds[activeCard.id]
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                              : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>
                            {progress.masteredVocabIds[activeCard.id] ? 'تم الإتقان' : 'تحديد كمُتقَن'}
                          </span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setFlashcardIndex((i) => Math.min(filteredVocab.length - 1, i + 1));
                          setIsCardFlipped(false);
                        }}
                        disabled={flashcardIndex >= filteredVocab.length - 1}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                      >
                        <span>التالية</span>
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )
              )}
            </section>
          )}

          {/* SECTION 3: ALL UNIT READING TEXTS & COMPREHENSION */}
          {showReading &&
            unitReadings.map(({ key: readingKey, reading: activeReading }, readingIdx) => {
              const allQuestionsOpen =
                activeReading.questions.length > 0 &&
                activeReading.questions.every((_, idx) => revealedQuestions[`${readingKey}:${idx}`]);

              return (
                <section
                  key={readingKey}
                  className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-8"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-slate-100">
                    <div>
                      <p className="text-xs font-mono text-blue-700 font-semibold tabular-nums">
                        النص القرائي {readingIdx + 1} من {unitReadings.length} · الوحدة {currentUnit.number}
                        {activeReading.isOfficialReading
                          ? ` · 1 READING${activeReading.bookPage ? ` (${activeReading.bookPage})` : ''}`
                          : activeReading.bookPage
                            ? ` · الكتاب (${activeReading.bookPage})`
                            : ''}
                      </p>
                      <h2 className="mt-1 font-editorial text-2xl font-bold text-slate-900">
                        {activeReading.title}
                      </h2>
                      {activeReading.titleEn && (
                        <p dir="ltr" className="mt-0.5 text-xs font-mono text-slate-500 text-right">
                          {activeReading.titleEn}
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        handleQuickSpeak(
                          `reading:${readingKey}`,
                          activeReading.passage,
                          'Warm, articulate academic reading narrator at a steady pace'
                        )
                      }
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors whitespace-nowrap shrink-0 no-print cursor-pointer"
                    >
                      {speakingKey === `reading:${readingKey}` ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Volume2 className="w-4 h-4" />
                      )}
                      <span>استمع إلى نص القراءة</span>
                    </button>
                  </div>

                  {/* Arabic Summary */}
                  <div className="space-y-2.5">
                    <h3 className="text-sm font-bold text-slate-900">الملخص الشامل بالعربية</h3>
                    <p className="text-sm sm:text-base text-slate-700 leading-8">
                      {activeReading.summaryAr}
                    </p>
                  </div>

                  {/* Reading Passage */}
                  <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-6 space-y-2.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                      <BookOpen className="w-4 h-4 text-blue-700" aria-hidden="true" />
                      <span>نص القراءة للوحدة</span>
                    </div>
                    <p
                      dir="auto"
                      className="text-sm sm:text-base text-slate-900 leading-8 whitespace-pre-line"
                    >
                      {activeReading.passage}
                    </p>
                  </div>

                  {/* Main Ideas */}
                  {activeReading.mainIdeas.length > 0 && (
                    <div className="space-y-3">
                      <h3 className="text-sm font-bold text-slate-900">الأفكار الرئيسية</h3>
                      <ol className="space-y-2.5 text-sm text-slate-700">
                        {activeReading.mainIdeas.map((idea, index) => (
                          <li key={index} className="flex items-start gap-3 leading-relaxed">
                            <span className="text-xs font-mono font-semibold text-blue-700 tabular-nums mt-1 shrink-0">
                              {String(index + 1).padStart(2, '0')}.
                            </span>
                            <span>{idea}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                  {/* Key Expressions */}
                  {activeReading.keyExpressions.length > 0 && (
                    <div className="space-y-3 pt-4 border-t border-slate-100">
                      <h3 className="text-sm font-bold text-slate-900">
                        التعبيرات والمصطلحات المحورية في النص
                      </h3>
                      <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg">
                        {activeReading.keyExpressions.map((exp, idx) => (
                          <div
                            key={idx}
                            className="px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-sm"
                          >
                            <span dir="auto" className="font-semibold text-slate-900">
                              {exp.expression}
                            </span>
                            <span className="text-slate-600">{exp.meaningAr}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Comprehension Q&A */}
                  {activeReading.questions.length > 0 && (
                    <div className="space-y-4 pt-4 border-t border-slate-100">
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="text-sm font-bold text-slate-900">
                          أسئلة الفهم والاستيعاب مع الإجابات النموذجية
                        </h3>
                        <button
                          type="button"
                          onClick={() => {
                            const next: Record<string, boolean> = { ...revealedQuestions };
                            activeReading.questions.forEach((_, idx) => {
                              next[`${readingKey}:${idx}`] = !allQuestionsOpen;
                            });
                            setRevealedQuestions(next);
                          }}
                          className="text-xs font-semibold text-blue-700 hover:underline no-print cursor-pointer"
                        >
                          {allQuestionsOpen ? 'إخفاء جميع الإجابات' : 'إظهار جميع الإجابات'}
                        </button>
                      </div>

                      <div className="divide-y divide-slate-100">
                        {activeReading.questions.map((q, idx) => {
                          const qKey = `${readingKey}:${idx}`;
                          const isRevealed = Boolean(revealedQuestions[qKey]);
                          return (
                            <div key={qKey} className="py-4 first:pt-1 last:pb-1 space-y-2.5">
                              <div className="flex items-start justify-between gap-4">
                                <p className="text-sm font-semibold text-slate-900 leading-relaxed">
                                  <span className="font-mono text-xs text-slate-400 ml-2 tabular-nums">
                                    س{idx + 1}:
                                  </span>
                                  {q.question}
                                </p>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setRevealedQuestions((prev) => ({
                                      ...prev,
                                      [qKey]: !prev[qKey],
                                    }))
                                  }
                                  className="text-xs font-medium text-blue-700 hover:text-blue-900 whitespace-nowrap shrink-0 no-print cursor-pointer"
                                >
                                  {isRevealed ? 'إخفاء الإجابة' : 'عرض الإجابة'}
                                </button>
                              </div>

                              {isRevealed && (
                                <p className="text-sm text-slate-700 bg-slate-50 rounded-lg p-3.5 leading-relaxed">
                                  <span className="font-semibold text-emerald-800 ml-1">
                                    الإجابة النموذجية:
                                  </span>
                                  {q.answer}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </section>
              );
            })}

          {/* Previous / Next Unit Navigation */}
          <div className="flex items-center justify-between gap-4 pt-2 no-print">
            {prevUnit ? (
              <button
                type="button"
                onClick={() => handleSelectUnitAndScroll(prevUnit.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
                <span>
                  الوحدة السابقة: {prevUnit.number}. {prevUnit.title}
                </span>
              </button>
            ) : (
              <div />
            )}

            {nextUnit && (
              <button
                type="button"
                onClick={() => handleSelectUnitAndScroll(nextUnit.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
              >
                <span>
                  الوحدة التالية: {nextUnit.number}. {nextUnit.title}
                </span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};
