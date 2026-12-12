import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Printer,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import type { LeakedExamSet, LeakedQuestion } from '../../types/leakedExam';

interface MrMahmoudReplicaProps {
  exam: LeakedExamSet;
  onExit: () => void;
  onComplete?: (score: number, total: number) => void;
}

const OPTION_LETTERS = ['A.', 'B.', 'C.', 'D.'];

export const MrMahmoudReplica: React.FC<MrMahmoudReplicaProps> = ({
  exam,
  onExit,
  onComplete,
}) => {
  const [mode, setMode] = useState<'solve' | 'key'>('solve');
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showExplanations, setShowExplanations] = useState(false);

  const vocabQuestions = useMemo(
    () => exam.questions.filter((q) => q.section === 'vocabulary'),
    [exam.questions]
  );
  const grammarQuestions = useMemo(
    () => exam.questions.filter((q) => q.section === 'grammar'),
    [exam.questions]
  );

  const answeredCount = exam.questions.filter((q) => answers[q.id] !== undefined).length;
  const correctCount = exam.questions.filter((q) => answers[q.id] === q.correctIndex).length;
  const scorePercent =
    exam.questions.length > 0 ? Math.round((correctCount / exam.questions.length) * 100) : 0;
  const revealAnswers = mode === 'key' || isSubmitted;

  const handleSubmit = () => {
    setIsSubmitted(true);
    setShowExplanations(true);
    onComplete?.(correctCount, exam.questions.length);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPageHeader = () => (
    <div className="flex flex-wrap items-center justify-between gap-2 pb-1.5 border-b-2 border-[#1D4ED8]">
      <span className="text-sm sm:text-base font-extrabold tracking-tight text-[#B91C1C]">
        EVOLVE (2)-TESTS
      </span>
      <span className="font-serif italic text-base sm:text-lg font-bold tracking-wider text-[#1D4ED8]">
        MR. NAWAF
      </span>
      <span className="text-xs sm:text-sm font-extrabold text-[#1D4ED8]">
        T/ Mr. Nawaf
      </span>
    </div>
  );

  const renderGridQuestion = (q: LeakedQuestion, borderColorClass: string, displayNum: number) => {
    const picked = answers[q.id];
    const isRight = picked === q.correctIndex;

    return (
      <div
        key={q.id}
        className={`border-[1.5px] ${borderColorClass} p-2.5 sm:p-3 bg-white flex flex-col justify-between print-break-inside-avoid`}
      >
        <div>
          <p className="text-[13px] sm:text-[13.5px] font-medium text-black leading-snug mb-1.5">
            {displayNum}) {q.prompt}
          </p>

          <div className="space-y-0.5 pl-4">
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
                  className={`inline-flex w-full text-left items-center gap-2 px-2 py-0.5 text-[13px] transition-colors cursor-pointer disabled:cursor-default ${
                    showRedBox
                      ? 'border-2 border-red-600 bg-red-50/40 font-bold text-black'
                      : showWrongMark
                        ? 'border border-red-400 bg-red-50 text-red-900 line-through'
                        : isSelected
                          ? 'bg-blue-50 ring-1 ring-blue-700 font-semibold text-blue-950'
                          : 'hover:bg-slate-100 text-black'
                  }`}
                >
                  <span className="font-semibold shrink-0">{OPTION_LETTERS[optIdx]}</span>
                  <span className="flex-1">{opt}</span>
                  {showRedBox && isSubmitted && isRight && (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 no-print" />
                  )}
                  {showWrongMark && (
                    <XCircle className="w-3.5 h-3.5 text-red-700 shrink-0 no-print" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {showExplanations && (
          <p
            dir="rtl"
            className="mt-2 pt-1.5 border-t border-dashed border-slate-300 text-[11px] text-slate-700 text-right leading-relaxed no-print"
          >
            <strong className="text-slate-900">التوضيح:</strong> {q.explanationAr}
          </p>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-[1040px] mx-auto px-3 sm:px-6 py-6 space-y-5">
      {/* Control Toolbar */}
      <div className="no-print bg-white border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onExit}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
              <span>رجوع</span>
            </button>
            <div>
              <h2 className="text-sm sm:text-base font-bold text-slate-900">{exam.title}</h2>
              <p className="text-xs text-slate-500 tabular-nums">
                {exam.questions.length} سؤالاً · أُجيب على {answeredCount}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>طباعة</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setIsSubmitted(false);
                setMode('solve');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>إعادة</span>
            </button>
            {mode === 'solve' && !isSubmitted && (
              <button
                type="button"
                onClick={handleSubmit}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>تصحيح الاختبار ({answeredCount}/{exam.questions.length})</span>
              </button>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-slate-100">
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
              نسخة Quiz3 غير المحلولة (تفاعلي)
            </button>
            <button
              type="button"
              onClick={() => setMode('key')}
              className={`px-3 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                mode === 'key' ? 'bg-white text-red-700 shadow-xs' : 'text-slate-600'
              }`}
            >
              نسخة Quiz2 المحلولة (المربعات الحمراء)
            </button>
          </div>

          <button
            type="button"
            onClick={() => setShowExplanations((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100/70 cursor-pointer"
          >
            {showExplanations ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>{showExplanations ? 'إخفاء الشرح العربي' : 'إظهار الشرح العربي'}</span>
          </button>
        </div>

        {isSubmitted && (
          <div className="p-3.5 rounded-lg bg-blue-50/60 border border-blue-200 flex items-center justify-between">
            <span className="text-sm font-bold text-blue-950 tabular-nums">
              النتيجة: {correctCount} / {exam.questions.length} ({scorePercent}%)
            </span>
            <span className="text-xs text-blue-900">تم تمييز الإجابات الصحيحة بالمربعات الحمراء</span>
          </div>
        )}
      </div>

      {/* ─── PAGE 1: VOCABULARY (Royal Blue Outer Frame & Grid Borders) ─── */}
      {vocabQuestions.length > 0 && (
        <article
          dir="ltr"
          className="bg-white text-black border-4 border-[#1D4ED8] p-4 sm:p-6 space-y-3 shadow-sm"
        >
          {renderPageHeader()}

          {/* Exam Title Bar */}
          <div className="border-2 border-[#1D4ED8] px-3 py-1.5 text-center text-[13px] sm:text-[15px] font-bold text-black">
            {exam.paperHeaderTitle ||
              `First Semester Final Exam Version A Total Questions: ${exam.questions.length} Time: ${exam.durationMinutes} Minutes`}
          </div>

          {/* Vocabulary Section Banner */}
          <div className="border-2 border-[#1D4ED8] px-3 py-1.5 text-[14px] sm:text-[16px] font-serif font-semibold text-black">
            (Vocabulary) Read the questions and choose the best option A, B, C or D.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-2 border-[#1D4ED8]">
            {vocabQuestions.map((q, idx) => renderGridQuestion(q, 'border-[#1D4ED8]', idx + 1))}
          </div>

          <p className="text-center text-xs font-semibold pt-2">1</p>
        </article>
      )}

      {/* ─── PAGE 2: GRAMMAR (Royal Blue Outer Frame & Grid Borders) ─── */}
      {grammarQuestions.length > 0 && (
        <article
          dir="ltr"
          className="bg-white text-black border-4 border-[#1D4ED8] p-4 sm:p-6 space-y-3 shadow-sm"
        >
          {renderPageHeader()}

          {/* Grammar Section Banner */}
          <div className="border-2 border-[#1D4ED8] px-3 py-1.5 text-[14px] sm:text-[16px] font-serif font-semibold text-black">
            (Grammar) Read the questions and choose the best option A, B, C or D.
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-2 border-[#1D4ED8]">
            {grammarQuestions.map((q, idx) => renderGridQuestion(q, 'border-[#1D4ED8]', idx + 1))}
          </div>

          <p className="text-center text-xs font-semibold pt-2">2</p>
        </article>
      )}
    </div>
  );
};
