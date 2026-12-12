import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Printer,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type { LeakedExamSet, LeakedQuestion } from '../../types/leakedExam';

interface UquPaperReplicaProps {
  exam: LeakedExamSet;
  onExit: () => void;
  onComplete?: (score: number, total: number) => void;
}

const CIRCLED_LETTERS = ['Ⓐ', 'Ⓑ', 'Ⓒ', 'Ⓓ'];

function formatClock(sec: number): string {
  const s = Math.max(0, sec);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export const UquPaperReplica: React.FC<UquPaperReplicaProps> = ({
  exam,
  onExit,
  onComplete,
}) => {
  const [mode, setMode] = useState<'solve' | 'key'>('solve');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showExplanations, setShowExplanations] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(exam.durationMinutes * 60);

  // Reset state if exam changes
  useEffect(() => {
    setAnswers({});
    setIsSubmitted(false);
    setMode('solve');
    setSecondsLeft(exam.durationMinutes * 60);
  }, [exam.id, exam.durationMinutes]);

  useEffect(() => {
    if (mode !== 'solve' || isSubmitted) return;
    if (secondsLeft <= 0) {
      handleSubmit();
      return;
    }
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, isSubmitted, secondsLeft]);

  const vocabQuestions = useMemo(
    () => exam.questions.filter((q) => q.section === 'vocabulary'),
    [exam.questions]
  );
  const grammarQuestions = useMemo(
    () => exam.questions.filter((q) => q.section === 'grammar'),
    [exam.questions]
  );
  const readingGroups = useMemo(() => {
    const groups: Array<{ passageId: string; title: string; paragraphs: string[]; questions: LeakedQuestion[] }> = [];
    for (const passage of exam.passages) {
      const qs = exam.questions.filter((q) => q.passageId === passage.id);
      if (qs.length > 0) {
        groups.push({
          passageId: passage.id,
          title: passage.title,
          paragraphs: passage.paragraphs,
          questions: qs,
        });
      }
    }
    return groups;
  }, [exam.passages, exam.questions]);

  const answeredCount = exam.questions.filter((q) => answers[q.id] !== undefined).length;
  const correctCount = exam.questions.filter((q) => answers[q.id] === q.correctIndex).length;
  const scorePercent =
    exam.questions.length > 0 ? Math.round((correctCount / exam.questions.length) * 100) : 0;

  const handleSubmit = () => {
    setIsSubmitted(true);
    setShowExplanations(true);
    onComplete?.(correctCount, exam.questions.length);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setAnswers({});
    setIsSubmitted(false);
    setMode('solve');
    setSecondsLeft(exam.durationMinutes * 60);
  };

  const revealAnswers = mode === 'key' || isSubmitted;

  const renderQuestionCell = (q: LeakedQuestion) => {
    const picked = answers[q.id];
    const isRight = picked === q.correctIndex;

    return (
      <div
        key={q.id}
        className="border border-black p-2.5 sm:p-3 flex flex-col justify-between bg-white print-break-inside-avoid"
      >
        <div>
          <p className="font-bold text-[13px] sm:text-[13.5px] leading-snug text-black mb-1.5">
            {q.number}. {q.prompt}
          </p>

          <div className="space-y-1">
            {q.options.map((opt, optIdx) => {
              const isSelected = picked === optIdx;
              const isCorrectOpt = optIdx === q.correctIndex;
              const showRedBox = revealAnswers && isCorrectOpt;
              const showWrongMark = isSubmitted && isSelected && !isCorrectOpt;

              return (
                <button
                  key={optIdx}
                  type="button"
                  disabled={revealAnswers}
                  onClick={() =>
                    setAnswers((prev) => ({
                      ...prev,
                      [q.id]: optIdx,
                    }))
                  }
                  className={`w-full text-left px-1.5 py-0.5 text-[12.5px] sm:text-[13px] leading-snug flex items-start gap-1.5 transition-colors cursor-pointer disabled:cursor-default ${
                    showRedBox
                      ? 'border-2 border-red-600 bg-red-50/40 font-semibold text-black'
                      : showWrongMark
                        ? 'border border-red-400 bg-red-50 text-red-900 line-through'
                        : isSelected
                          ? 'bg-blue-50 ring-1 ring-blue-700 font-semibold text-blue-950'
                          : 'hover:bg-slate-100/80 text-black'
                  }`}
                >
                  <span
                    className={`shrink-0 font-semibold ${
                      isSelected && !revealAnswers
                        ? 'text-blue-700 font-bold'
                        : 'text-black'
                    }`}
                  >
                    {CIRCLED_LETTERS[optIdx]}
                  </span>
                  <span className="flex-1">{opt}</span>
                  {showRedBox && isSubmitted && isRight && (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5 no-print" />
                  )}
                  {showWrongMark && (
                    <XCircle className="w-3.5 h-3.5 text-red-700 shrink-0 mt-0.5 no-print" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {(showExplanations || (revealAnswers && q.errataWarningAr)) && (
          <div dir="rtl" className="mt-2 pt-1.5 border-t border-dashed border-slate-300 space-y-1 no-print">
            {showExplanations && (
              <p className="text-[11px] text-slate-700 leading-relaxed text-right">
                <strong className="text-slate-900">التوضيح:</strong> {q.explanationAr}
              </p>
            )}
            {q.errataWarningAr && (
              <p className="text-[11px] text-amber-900 bg-amber-50 border border-amber-200 px-2 py-1 rounded text-right flex items-start gap-1">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                <span>{q.errataWarningAr}</span>
              </p>
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-[1060px] mx-auto px-3 sm:px-6 py-6 space-y-5">
      {/* Top Interactive Control Bar (Hidden in Print) */}
      <div className="no-print bg-white border border-slate-200 rounded-xl p-4 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
              <span>رجوع</span>
            </button>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900">{exam.title}</h2>
              <p className="text-xs text-slate-500 tabular-nums">
                {exam.questions.length} سؤالاً · أُجيب على {answeredCount} · {exam.durationMinutes} دقيقة
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {mode === 'solve' && !isSubmitted && (
              <div
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono font-bold tabular-nums ${
                  secondsLeft <= 300
                    ? 'bg-red-50 border-red-200 text-red-700'
                    : 'bg-slate-50 border-slate-200 text-slate-800'
                }`}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>{formatClock(secondsLeft)}</span>
              </div>
            )}

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>طباعة الورقة (A4)</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>مسح الإجابات</span>
            </button>

            {mode === 'solve' && !isSubmitted && (
              <button
                type="button"
                onClick={handleSubmit}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>تصحيح الورقة ({answeredCount}/{exam.questions.length})</span>
              </button>
            )}
          </div>
        </div>

        {/* Mode & Skin Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2.5 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => {
                  setMode('solve');
                  setIsSubmitted(false);
                }}
                className={`px-3 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                  mode === 'solve' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                وضع الحل التفاعلي (غير محلول)
              </button>
              <button
                type="button"
                onClick={() => setMode('key')}
                className={`px-3 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                  mode === 'key' ? 'bg-white text-red-700 shadow-xs' : 'text-slate-600'
                }`}
              >
                نسخة الحل بالمربعات الحمراء
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowExplanations((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100/70 cursor-pointer"
          >
            {showExplanations ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{showExplanations ? 'إخفاء الشرح العربي' : 'إظهار الشرح العربي أسفل الأسئلة'}</span>
          </button>
        </div>

        {/* Graded Result Banner */}
        {isSubmitted && (
          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-blue-700">نتيجة تصحيح ورقة الاختبار</p>
              <p className="text-xl font-bold text-slate-900 tabular-nums mt-0.5">
                {correctCount} / {exam.questions.length} ({scorePercent}%)
              </p>
            </div>
            <p className="text-xs text-slate-600">
              المربع الأحمر يوضح الإجابة الصحيحة المعتمدة على الورقة أدناه، والخط المشطوب يوضح الأخطاء.
            </p>
          </div>
        )}
      </div>

      <article
        dir="ltr"
        className="bg-white text-black border border-slate-300 shadow-sm p-5 sm:p-8 md:p-10 space-y-5 font-serif"
      >
        <header className="grid grid-cols-3 items-center gap-3 pb-3 border-b-2 border-black">
          <div className="text-left leading-tight">
            <p className="text-[11px] sm:text-[12px] font-bold tracking-wide uppercase">
              ENGLISH LANGUAGE PRACTICE
            </p>
            <p className="text-[11px] sm:text-[12px] italic mt-1">Academic Exam Sheet</p>
          </div>

          <div className="flex flex-col items-center justify-center text-center">
            <p dir="rtl" className="text-[13px] font-bold leading-none">
              مِنهَج
            </p>
            <p className="text-[8px] tracking-widest uppercase mt-1 text-neutral-700">
              PRACTICE ASSESSMENT
            </p>
          </div>

          <div className="text-right leading-tight text-[10.5px] sm:text-[11.5px] font-bold">
            <p>English for General Purposes</p>
            <p>ELCE 1201</p>
            <p>Exam Sheet</p>
          </div>
        </header>

        {/* Exam Metadata Framed Strip */}
        <div className="border-[1.5px] border-black px-3 sm:px-5 py-2 flex flex-wrap items-center justify-between gap-2 text-[13px] sm:text-[15px] font-bold">
          <span>{exam.paperHeaderTitle || exam.title}</span>
          <span>Total Questions: {exam.questions.length}</span>
          <span>Time: {exam.durationMinutes} Minutes</span>
        </div>

        {/* SECTION 1: VOCABULARY */}
        {vocabQuestions.length > 0 && (
          <section className="space-y-2.5">
            <div className="border-[1.5px] border-black px-3 sm:px-4 py-2 text-[14px] sm:text-[16px] font-bold">
              (Vocabulary) Read the questions and choose the best option A, B, C or D.
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 border-collapse">
              {vocabQuestions.map((q) => renderQuestionCell(q))}
            </div>
          </section>
        )}

        {/* SECTION 2: GRAMMAR */}
        {grammarQuestions.length > 0 && (
          <section className="space-y-2.5 pt-2">
            <div className="border-[1.5px] border-black px-3 sm:px-4 py-2 text-[14px] sm:text-[16px] font-bold">
              (Grammar) Read the questions and choose the best option A, B, C or D.
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 border-collapse">
              {grammarQuestions.map((q) => renderQuestionCell(q))}
            </div>
          </section>
        )}

        {/* SECTION 3: READING PASSAGES (Exact 2-Column Split Table: Left Passage / Right 4 Stacked Questions) */}
        {readingGroups.length > 0 && (
          <section className="space-y-5 pt-2">
            {readingGroups.map((group, gIdx) => (
              <div
                key={group.passageId}
                className="grid grid-cols-1 md:grid-cols-2 border border-black"
              >
                {/* Left Column: Passage Text */}
                <div className="p-4 sm:p-5 border-b md:border-b-0 md:border-r border-black space-y-3 bg-white">
                  <p className="font-bold text-[13px] sm:text-[14px] text-black">
                    {gIdx === 0
                      ? 'Read the passage below and choose the best answer to each question.'
                      : `Read the passage (${gIdx + 1}) below and choose the best answer to each question.`}
                  </p>
                  {group.title && !group.title.startsWith('Passage') && (
                    <p className="font-bold text-[14px] text-black">{group.title}</p>
                  )}
                  <div className="space-y-3 text-[13.5px] sm:text-[14.5px] leading-relaxed text-black">
                    {group.paragraphs.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>
                </div>

                {/* Right Column: Stacked Questions */}
                <div className="flex flex-col divide-y divide-black">
                  {group.questions.map((q) => {
                    const picked = answers[q.id];
                    const isRight = picked === q.correctIndex;

                    return (
                      <div key={q.id} className="p-3 bg-white flex-1">
                        <p className="font-bold text-[13px] leading-snug text-black mb-1.5">
                          {q.number}. {q.prompt}
                        </p>
                        <div className="space-y-1">
                          {q.options.map((opt, optIdx) => {
                            const isSelected = picked === optIdx;
                            const isCorrectOpt = optIdx === q.correctIndex;
                            const showRedBox = revealAnswers && isCorrectOpt;
                            const showWrongMark = isSubmitted && isSelected && !isCorrectOpt;

                            return (
                              <button
                                key={optIdx}
                                type="button"
                                disabled={revealAnswers}
                                onClick={() =>
                                  setAnswers((prev) => ({
                                    ...prev,
                                    [q.id]: optIdx,
                                  }))
                                }
                                className={`w-full text-left px-1.5 py-0.5 text-[12.5px] sm:text-[13px] flex items-start gap-1.5 transition-colors cursor-pointer disabled:cursor-default ${
                                  showRedBox
                                    ? 'border-2 border-red-600 bg-red-50/40 font-semibold text-black'
                                    : showWrongMark
                                      ? 'border border-red-400 bg-red-50 text-red-900 line-through'
                                      : isSelected
                                        ? 'bg-blue-50 ring-1 ring-blue-700 font-semibold text-blue-950'
                                        : 'hover:bg-slate-100/80 text-black'
                                }`}
                              >
                                <span
                                  className={`shrink-0 font-semibold ${
                                    isSelected && !revealAnswers
                                      ? 'text-blue-700 font-bold'
                                      : 'text-black'
                                  }`}
                                >
                                  {CIRCLED_LETTERS[optIdx]}
                                </span>
                                <span className="flex-1">{opt}</span>
                                {showRedBox && isSubmitted && isRight && (
                                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5 no-print" />
                                )}
                                {showWrongMark && (
                                  <XCircle className="w-3.5 h-3.5 text-red-700 shrink-0 mt-0.5 no-print" />
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {(showExplanations || (revealAnswers && q.errataWarningAr)) && (
                          <div
                            dir="rtl"
                            className="mt-2 pt-1.5 border-t border-dashed border-slate-300 space-y-1 no-print"
                          >
                            {showExplanations && (
                              <p className="text-[11px] text-slate-700 leading-relaxed text-right">
                                <strong className="text-slate-900">التوضيح:</strong> {q.explanationAr}
                              </p>
                            )}
                            {q.errataWarningAr && (
                              <p className="text-[11px] text-amber-900 bg-amber-50 border border-amber-200 px-2 py-1 rounded text-right flex items-start gap-1">
                                <AlertTriangle className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                                <span>{q.errataWarningAr}</span>
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </section>
        )}

        <footer className="pt-3 border-t-2 border-black flex items-center justify-between text-[11px] sm:text-[12px] font-bold text-black">
          <span>{exam.paperFooterLeft || '1st Semester Practice Exam'}</span>
          <span>{exam.paperFooterVersion || 'Version A'}</span>
          <span>Page 1</span>
        </footer>
      </article>
    </div>
  );
};
