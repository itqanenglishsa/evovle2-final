import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Play,
  RotateCcw,
  Search,
  XCircle,
} from 'lucide-react';
import { ALL_LEAKED_PASSAGES, UNIFIED_LEAKS_BANK } from '../data/leaked/unifiedBank';
import type {
  LeakedExamSet,
  LeakedPassage,
  LeakedQuestionSection,
  ReplicaTemplateId,
  UnifiedBankQuestion,
} from '../types/leakedExam';

interface LeaksQuestionBankProps {
  bookmarkedIds: Record<string, boolean>;
  onToggleBookmark: (id: string) => void;
  onLaunchExam: (exam: LeakedExamSet) => void;
}

type SourceFilter = 'all' | 'uqu' | 'blackboard' | 'mr-mahmoud' | 'cambridge';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];
const BANK_QUESTIONS = UNIFIED_LEAKS_BANK.filter((q) => q.section !== 'listening');

const SECTION_LABELS: Record<LeakedQuestionSection, string> = {
  vocabulary: 'مفردات',
  grammar: 'قواعد',
  reading: 'قراءة',
  listening: 'استماع',
};

function matchesSourceFilter(q: UnifiedBankQuestion, filter: SourceFilter): boolean {
  if (filter === 'all') return true;
  if (filter === 'uqu') return q.sources.some((s) => s.includes('الورقي') || s.includes('Model'));
  if (filter === 'blackboard') return q.sources.some((s) => s.includes('بلاكبورد'));
  if (filter === 'mr-mahmoud') return q.sources.some((s) => s.includes('نواف'));
  if (filter === 'cambridge') {
    return q.sources.some((s) => s.includes('كامبريدج') || s.includes('الوحدة'));
  }
  return true;
}

export const LeaksQuestionBank: React.FC<LeaksQuestionBankProps> = ({
  bookmarkedIds,
  onToggleBookmark,
  onLaunchExam,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sectionFilter, setSectionFilter] = useState<'all' | LeakedQuestionSection>('all');
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('all');
  const [repeatedOnly, setRepeatedOnly] = useState(false);
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);
  const [showAllAnswers, setShowAllAnswers] = useState(true);
  const [launchTemplate, setLaunchTemplate] = useState<ReplicaTemplateId>('uqu-paper');
  const [visibleLimit, setVisibleLimit] = useState(30);

  const [pickedAnswers, setPickedAnswers] = useState<Record<string, number>>({});
  const [openPassages, setOpenPassages] = useState<Record<string, boolean>>({});

  const counts = useMemo(() => {
    const repeated = BANK_QUESTIONS.filter((q) => q.occurrences >= 2).length;
    const bookmarked = BANK_QUESTIONS.filter((q) => bookmarkedIds[q.id]).length;
    const bySection: Record<LeakedQuestionSection, number> = {
      vocabulary: 0,
      grammar: 0,
      reading: 0,
      listening: 0,
    };
    for (const q of BANK_QUESTIONS) {
      bySection[q.section] += 1;
    }
    return { repeated, bookmarked, bySection };
  }, [bookmarkedIds]);

  const filteredQuestions = useMemo(() => {
    const needle = searchQuery.trim().toLowerCase();
    return BANK_QUESTIONS.filter((q) => {
      if (sectionFilter !== 'all' && q.section !== sectionFilter) return false;
      if (!matchesSourceFilter(q, sourceFilter)) return false;
      if (repeatedOnly && q.occurrences < 2) return false;
      if (bookmarkedOnly && !bookmarkedIds[q.id]) return false;
      if (needle) {
        const haystack = [
          q.prompt,
          ...q.options,
          q.explanationAr,
          ...q.sources,
          q.passage?.title || '',
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(needle)) return false;
      }
      return true;
    });
  }, [searchQuery, sectionFilter, sourceFilter, repeatedOnly, bookmarkedOnly, bookmarkedIds]);

  const visibleQuestions = useMemo(
    () => filteredQuestions.slice(0, visibleLimit),
    [filteredQuestions, visibleLimit]
  );

  const handleLaunchFilteredExam = () => {
    if (filteredQuestions.length === 0) return;

    const passageIds = new Set(
      filteredQuestions.map((q) => q.passageId).filter((id): id is string => Boolean(id))
    );
    const passages: LeakedPassage[] = ALL_LEAKED_PASSAGES.filter((p) => passageIds.has(p.id));

    const questions = filteredQuestions.map((q, idx) => ({
      ...q,
      id: `bank-run-${idx + 1}`,
      number: idx + 1,
    }));

    const examSet: LeakedExamSet = {
      id: `bank-filtered-${Date.now().toString(36)}`,
      title: `اختبار البنك (${questions.length} سؤالاً)`,
      shortTitle: `اختبار البنك (${questions.length} سؤالاً)`,
      subtitle: `${questions.length} سؤالاً`,
      sourceLabel: 'بنك التسريبات',
      durationMinutes: Math.max(15, Math.min(90, Math.ceil(questions.length * 1.4))),
      description: '',
      template: launchTemplate,
      paperHeaderTitle: `EVOLVE 2 Practice Exam (${questions.length} Questions)`,
      paperFooterLeft: 'EVOLVE 2',
      paperFooterVersion: 'Bank',
      passages,
      questions,
    };

    onLaunchExam(examSet);
  };

  const hasFilters =
    Boolean(searchQuery) ||
    sectionFilter !== 'all' ||
    sourceFilter !== 'all' ||
    repeatedOnly ||
    bookmarkedOnly;

  const resetFilters = () => {
    setSearchQuery('');
    setSectionFilter('all');
    setSourceFilter('all');
    setRepeatedOnly(false);
    setBookmarkedOnly(false);
    setVisibleLimit(30);
  };

  return (
    <div className="space-y-4">
      {/* Compact Filter & Launch Toolbar */}
      <section className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5">
          <div className="lg:col-span-5 relative">
            <Search className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setVisibleLimit(30);
              }}
              placeholder="بحث..."
              className="w-full pr-9 pl-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div className="lg:col-span-3">
            <select
              aria-label="المصدر"
              value={sourceFilter}
              onChange={(e) => {
                setSourceFilter(e.target.value as SourceFilter);
                setVisibleLimit(30);
              }}
              className="w-full py-2 px-3 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:bg-white focus:border-blue-600 focus:outline-none"
            >
              <option value="all">كل المصادر</option>
              <option value="uqu">النماذج الورقية (A / B / Midterm)</option>
              <option value="blackboard">البلاكبورد</option>
              <option value="mr-mahmoud">اختبار أستاذ نواف</option>
              <option value="cambridge">كويزات الوحدات (U6–U8)</option>
            </select>
          </div>

          <div className="lg:col-span-4 flex items-center justify-end gap-2">
            <select
              aria-label="القالب"
              value={launchTemplate}
              onChange={(e) => setLaunchTemplate(e.target.value as ReplicaTemplateId)}
              className="py-2 px-2.5 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-lg text-slate-800"
            >
              <option value="uqu-paper">الورقة الامتحانية</option>
              <option value="blackboard-lms">البلاكبورد</option>
              <option value="mr-mahmoud">اختبار أستاذ نواف</option>
            </select>

            <button
              type="button"
              disabled={filteredQuestions.length === 0}
              onClick={handleLaunchFilteredExam}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 disabled:opacity-40 transition-colors whitespace-nowrap cursor-pointer disabled:cursor-default"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>اختبار ({filteredQuestions.length})</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2.5 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: `الكل (${BANK_QUESTIONS.length})` },
                { id: 'vocabulary', label: `مفردات (${counts.bySection.vocabulary})` },
                { id: 'grammar', label: `قواعد (${counts.bySection.grammar})` },
                { id: 'reading', label: `قراءة (${counts.bySection.reading})` },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSectionFilter(item.id);
                  setVisibleLimit(30);
                }}
                className={`px-2.5 py-1 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap tabular-nums cursor-pointer ${
                  sectionFilter === item.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <label className="inline-flex items-center gap-1.5 text-slate-700 font-medium cursor-pointer select-none">
              <input
                type="checkbox"
                checked={repeatedOnly}
                onChange={(e) => {
                  setRepeatedOnly(e.target.checked);
                  setVisibleLimit(30);
                }}
                className="w-3.5 h-3.5 rounded border-slate-300 text-blue-700"
              />
              <span>المتكررة ({counts.repeated})</span>
            </label>

            <label className="inline-flex items-center gap-1.5 text-slate-700 font-medium cursor-pointer select-none">
              <input
                type="checkbox"
                checked={bookmarkedOnly}
                onChange={(e) => {
                  setBookmarkedOnly(e.target.checked);
                  setVisibleLimit(30);
                }}
                className="w-3.5 h-3.5 rounded border-slate-300 text-blue-700"
              />
              <span>المحفوظة ({counts.bookmarked})</span>
            </label>

            <button
              type="button"
              onClick={() => setShowAllAnswers((prev) => !prev)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-md border cursor-pointer ${
                showAllAnswers
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-white border-slate-200 text-slate-700'
              }`}
            >
              {showAllAnswers ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{showAllAnswers ? 'إخفاء الحل' : 'إظهار الحل'}</span>
            </button>

            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-blue-700 font-semibold hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>مسح</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Questions List */}
      {filteredQuestions.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center">
          <p className="text-sm font-semibold text-slate-700">لا توجد نتائج</p>
        </div>
      ) : (
        <div className="space-y-3">
          {visibleQuestions.map((q) => {
            const isBookmarked = Boolean(bookmarkedIds[q.id]);
            const userPick = pickedAnswers[q.id];
            const reveal = showAllAnswers || userPick !== undefined;
            const isPassageOpen = Boolean(openPassages[q.id]);

            return (
              <article
                key={q.id}
                className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500">
                    <span className="font-mono font-bold text-slate-900 tabular-nums">
                      #{q.number}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-blue-700">
                      {SECTION_LABELS[q.section]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{q.sources.join(' + ')}</span>
                    {q.occurrences >= 2 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-bold text-amber-700 tabular-nums">
                          ×{q.occurrences}
                        </span>
                      </>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleBookmark(q.id)}
                    aria-label={isBookmarked ? 'إزالة من المحفوظات' : 'حفظ'}
                    className={`p-1 transition-colors cursor-pointer shrink-0 ${
                      isBookmarked
                        ? 'text-amber-600'
                        : 'text-slate-300 hover:text-slate-600'
                    }`}
                  >
                    <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
                  </button>
                </div>

                {q.passage && (
                  <div className="rounded-lg border border-slate-200 bg-slate-50/70">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenPassages((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                      }
                      className="w-full px-3 py-2 flex items-center justify-between gap-2 text-xs font-semibold text-slate-700 hover:text-blue-700 cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5 text-blue-700" />
                        <span>{q.passage.title}</span>
                      </span>
                      {isPassageOpen ? (
                        <ChevronUp className="w-4 h-4" />
                      ) : (
                        <ChevronDown className="w-4 h-4" />
                      )}
                    </button>
                    {isPassageOpen && (
                      <div
                        dir="ltr"
                        className="px-4 pb-3.5 pt-2 border-t border-slate-200/80 space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed text-left"
                      >
                        {q.passage.paragraphs.map((para, pIdx) => (
                          <p key={pIdx}>{para}</p>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                <p
                  dir="ltr"
                  className="text-sm sm:text-base font-bold text-slate-900 leading-relaxed text-left"
                >
                  {q.prompt}
                </p>

                <div dir="ltr" className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options.map((opt, idx) => {
                    const isCorrect = idx === q.correctIndex;
                    const isPicked = userPick === idx;

                    let styleCls =
                      'border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-slate-50';
                    if (reveal) {
                      if (isCorrect) {
                        styleCls =
                          'border-emerald-300 bg-emerald-50 text-emerald-950 font-semibold';
                      } else if (isPicked) {
                        styleCls = 'border-red-300 bg-red-50 text-red-900';
                      }
                    }

                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() =>
                          setPickedAnswers((prev) => ({
                            ...prev,
                            [q.id]: idx,
                          }))
                        }
                        className={`px-3 py-2 text-left text-xs sm:text-sm rounded-lg border transition-colors flex items-center justify-between gap-2 cursor-pointer ${styleCls}`}
                      >
                        <span className="flex items-center gap-2 min-w-0">
                          <span className="font-mono font-bold text-slate-500 shrink-0">
                            {OPTION_LETTERS[idx]})
                          </span>
                          <span className="leading-snug">{opt}</span>
                        </span>

                        {reveal && isCorrect && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                        )}
                        {reveal && isPicked && !isCorrect && (
                          <XCircle className="w-4 h-4 text-red-700 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {reveal && (
                  <div className="space-y-1.5">
                    {q.explanationAr && (
                      <p className="text-xs text-slate-700 bg-slate-50 rounded-lg px-3 py-2 leading-relaxed">
                        {q.explanationAr}
                      </p>
                    )}

                    {q.errataWarningAr && (
                      <div className="flex items-start gap-2 px-3 py-2 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-950 leading-relaxed">
                        <AlertTriangle className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                        <span>{q.errataWarningAr}</span>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}

          {visibleLimit < filteredQuestions.length && (
            <div className="pt-2 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setVisibleLimit((prev) => prev + 40)}
                className="px-4 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 cursor-pointer"
              >
                المزيد ({filteredQuestions.length - visibleLimit})
              </button>
              <button
                type="button"
                onClick={() => setVisibleLimit(filteredQuestions.length)}
                className="px-3 py-2 text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
              >
                عرض الكل
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
