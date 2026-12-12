import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Eye,
  EyeOff,
  Lock,
  RotateCcw,
} from 'lucide-react';
import type { LeakedExamSet, LeakedQuestion } from '../../types/leakedExam';

interface BlackboardReplicaProps {
  exam: LeakedExamSet;
  onExit: () => void;
  onComplete?: (score: number, total: number) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export const BlackboardReplica: React.FC<BlackboardReplicaProps> = ({
  exam,
  onExit,
  onComplete,
}) => {
  const [layoutStyle, setLayoutStyle] = useState<'single' | 'all'>('single');
  const [mode, setMode] = useState<'solve' | 'key'>('solve');
  const [showArabicNotes, setShowArabicNotes] = useState(false);
  const [statusOpen, setStatusOpen] = useState(true);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(exam.durationMinutes * 60);
  const [saveToast, setSaveToast] = useState(false);

  useEffect(() => {
    setAnswers({});
    setSavedIds({});
    setIsSubmitted(false);
    setCurrentIdx(0);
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

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const answeredCount = exam.questions.filter((q) => answers[q.id] !== undefined).length;
  const correctCount = exam.questions.filter((q) => answers[q.id] === q.correctIndex).length;
  const scorePercent =
    exam.questions.length > 0 ? Math.round((correctCount / exam.questions.length) * 100) : 0;

  const revealAnswers = mode === 'key' || isSubmitted;

  const handleSaveAll = () => {
    const next: Record<string, boolean> = {};
    for (const q of exam.questions) {
      if (answers[q.id] !== undefined) next[q.id] = true;
    }
    setSavedIds(next);
    setSaveToast(true);
    window.setTimeout(() => setSaveToast(false), 1800);
  };

  const handleSubmit = () => {
    handleSaveAll();
    setIsSubmitted(true);
    setShowArabicNotes(true);
    onComplete?.(correctCount, exam.questions.length);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setAnswers({});
    setSavedIds({});
    setIsSubmitted(false);
    setCurrentIdx(0);
    setMode('solve');
    setSecondsLeft(exam.durationMinutes * 60);
  };

  const renderBlackboardQuestion = (q: LeakedQuestion, index: number) => {
    const picked = answers[q.id];
    const isSaved = savedIds[q.id];

    return (
      <div
        key={q.id}
        className="border-b border-[#d4d4d4] last:border-b-0 bg-white px-5 sm:px-8 py-6 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#e5e5e5]">
          <span className="text-[12px] font-bold tracking-wide text-[#333333] uppercase">
            QUESTION {index + 1}
          </span>
          <div className="flex items-center gap-3">
            <span className="text-[11px] text-[#555555]">1 points</span>
            <button
              type="button"
              disabled={revealAnswers}
              onClick={() => setSavedIds((prev) => ({ ...prev, [q.id]: true }))}
              className="px-2.5 py-1 text-[11px] font-semibold border border-[#bdbdbd] bg-[#f4f4f4] hover:bg-[#e8e8e8] text-[#333333] rounded-xs cursor-pointer disabled:opacity-60"
            >
              {isSaved ? 'Saved' : 'Save Answer'}
            </button>
          </div>
        </div>

        <p className="text-[15px] sm:text-[16px] font-semibold text-[#111111] leading-relaxed">
          {q.prompt}
        </p>

        <div className="space-y-2.5 pl-2">
          {q.options.map((opt, optIdx) => {
            const isSelected = picked === optIdx;
            const isCorrectOpt = optIdx === q.correctIndex;
            const showGreenTick = revealAnswers && isCorrectOpt;
            const showWrong = isSubmitted && isSelected && !isCorrectOpt;

            return (
              <label
                key={optIdx}
                onClick={() => {
                  if (revealAnswers) return;
                  setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                }}
                className={`flex items-center gap-2.5 px-3 py-2 rounded transition-colors select-none ${
                  revealAnswers ? 'cursor-default' : 'cursor-pointer hover:bg-[#f5f7fa]'
                } ${
                  showGreenTick
                    ? 'bg-emerald-50 ring-2 ring-emerald-500 font-semibold text-black'
                    : showWrong
                      ? 'bg-red-50 ring-1 ring-red-400 text-red-900 line-through'
                      : isSelected
                        ? 'bg-[#eaf2f8] ring-1 ring-[#3b82f6]'
                        : ''
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                    showGreenTick
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : isSelected
                        ? 'border-[#1d4ed8] bg-white'
                        : 'border-[#777777] bg-white'
                  }`}
                >
                  {showGreenTick ? (
                    <Check className="w-3 h-3 stroke-[3]" />
                  ) : isSelected ? (
                    <span className="w-2 h-2 rounded-full bg-[#1d4ed8]" />
                  ) : null}
                </span>

                <span className="text-[14px] text-[#222222]">
                  <span className="font-medium mr-1">{OPTION_LETTERS[optIdx]}.</span>
                  {opt}
                </span>
              </label>
            );
          })}
        </div>

        {/* Handwritten-Style Arabic Teacher Note (Inspired by Final__987cbae9.pdf) */}
        {showArabicNotes && (
          <div
            dir="rtl"
            className="mt-3 p-3 rounded-lg bg-[#fff8eb] border border-[#f5d08a] text-xs sm:text-[13px] text-[#1e3a8a] leading-relaxed text-right"
          >
            <span className="font-bold text-[#b91c1c] ml-1.5">شرح التسريب:</span>
            {q.explanationAr}
          </div>
        )}
      </div>
    );
  };

  const visibleQuestions =
    layoutStyle === 'single'
      ? exam.questions[currentIdx]
        ? [{ q: exam.questions[currentIdx], idx: currentIdx }]
        : []
      : exam.questions.map((q, idx) => ({ q, idx }));

  return (
    <div className="max-w-[1060px] mx-auto px-3 sm:px-6 py-6 space-y-5">
      {/* External Helper Controls (Arabic) */}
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
            <h2 className="text-sm sm:text-base font-bold text-slate-900">{exam.title}</h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>إعادة الاختبار</span>
            </button>
            <button
              type="button"
              onClick={() => setShowArabicNotes((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100/70 cursor-pointer"
            >
              {showArabicNotes ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>{showArabicNotes ? 'إخفاء شرح المعلم' : 'إظهار شرح المعلم (نسخة الشرح)'}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-slate-100">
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
                محاكاة الاختبار (تفاعلي)
              </button>
              <button
                type="button"
                onClick={() => setMode('key')}
                className={`px-3 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                  mode === 'key' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-600'
                }`}
              >
                عرض الحلول بعلامة الصح الخضراء
              </button>
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => setLayoutStyle('single')}
                className={`px-3 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                  layoutStyle === 'single' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                سؤال بسؤال (Session 5)
              </button>
              <button
                type="button"
                onClick={() => setLayoutStyle('all')}
                className={`px-3 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                  layoutStyle === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                كل الأسئلة متتالية (Session 2)
              </button>
            </div>
          </div>

          <span className="text-xs text-slate-500 tabular-nums">
            أُجيب على {answeredCount} من {exam.questions.length}
          </span>
        </div>
      </div>

      <div
        dir="ltr"
        className="rounded-lg overflow-hidden border border-[#bdbdbd] shadow-md bg-[#f2f2f2] font-sans"
      >
        {/* Simulated Browser URL Strip */}
        <div className="bg-[#e8eaed] border-b border-[#cccccc] px-3 py-1.5 flex items-center gap-2 text-[11px] text-[#444444]">
          <Lock className="w-3 h-3 text-[#555555] shrink-0" />
          <span className="font-mono truncate">
            https://lms.practice.local/webapps/assessment/take/launch.jsp
          </span>
        </div>

        {/* LMS Top Charcoal Navigation Bar */}
        <div className="bg-[#222222] text-white px-4 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-bold tracking-wide">
            <span className="text-base leading-none">☰</span>
            <span>Courses</span>
          </div>
          <span className="text-[11px] text-neutral-300">Online Assessment LMS</span>
        </div>

        {/* Blackboard Sub-Header Title Strip */}
        <div className="bg-[#e5e5e5] border-b border-[#cccccc] px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="w-6 h-6 rounded-full border border-[#666666] flex items-center justify-center text-[#333333] bg-white">
              <ChevronRight className="w-3.5 h-3.5" />
            </span>
            <h3 className="text-[13.5px] sm:text-[15px] font-semibold text-[#222222]">
              {exam.paperHeaderTitle || 'Take Test: Final_exam_1st term_Session_5_Monday_2022'}
            </h3>
          </div>
          <span className="text-[12px] font-semibold text-[#333333] tabular-nums">
            Remaining Time: {mins} minutes, {secs} seconds.
          </span>
        </div>

        {/* Graded Summary Inside Blackboard */}
        {isSubmitted && (
          <div className="bg-[#edf7ed] border-b border-[#b7dfb9] px-6 py-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-[#1b5e20] uppercase">Test Submitted</p>
              <p className="text-lg font-bold text-[#111111] tabular-nums">
                Attempt Score: {correctCount} out of {exam.questions.length} points ({scorePercent}%)
              </p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="px-3.5 py-1.5 text-xs font-semibold text-white bg-[#333333] hover:bg-black rounded-xs cursor-pointer"
            >
              Start New Attempt
            </button>
          </div>
        )}

        {/* Question Completion Status Collapsible Panel */}
        <div className="bg-[#f8f9fa] border-b border-[#cccccc] px-4 py-2.5">
          <button
            type="button"
            onClick={() => setStatusOpen((o) => !o)}
            className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#1f628e] hover:underline cursor-pointer"
          >
            {statusOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
            <span>Question Completion Status:</span>
          </button>

          {statusOpen && (
            <div className="mt-2.5 flex flex-wrap gap-1">
              {exam.questions.map((q, idx) => {
                const isAnswered = answers[q.id] !== undefined;
                const isRight = answers[q.id] === q.correctIndex;
                const isCurrent = layoutStyle === 'single' && idx === currentIdx;

                let tileCls = 'bg-white border-[#bdbdbd] text-[#333333]';
                if (isSubmitted) {
                  tileCls = isRight
                    ? 'bg-emerald-600 border-emerald-700 text-white font-bold'
                    : 'bg-red-600 border-red-700 text-white font-bold';
                } else if (isCurrent) {
                  tileCls = 'bg-[#1f628e] border-[#154566] text-white font-bold';
                } else if (isAnswered) {
                  tileCls = 'bg-[#d9e7f2] border-[#6699bb] text-[#111111] font-bold';
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      setCurrentIdx(idx);
                      if (layoutStyle === 'all') setLayoutStyle('single');
                    }}
                    className={`w-7 h-6 text-[11px] border rounded-xs tabular-nums cursor-pointer transition-colors ${tileCls}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Question Canvas */}
        <div className="bg-white min-h-[260px]">
          {visibleQuestions.map(({ q, idx }) => renderBlackboardQuestion(q, idx))}
        </div>

        {/* Single-Question Step Controls */}
        {layoutStyle === 'single' && (
          <div className="bg-[#f7f7f7] border-t border-[#e0e0e0] px-6 py-3 flex items-center justify-between">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="px-3.5 py-1.5 text-xs font-semibold border border-[#bdbdbd] bg-white hover:bg-[#eeeeee] text-[#333333] rounded-xs disabled:opacity-40 cursor-pointer disabled:cursor-default"
            >
              ‹ Previous Question
            </button>
            <span className="text-xs text-[#555555] tabular-nums">
              Question {currentIdx + 1} of {exam.questions.length}
            </span>
            <button
              type="button"
              disabled={currentIdx + 1 >= exam.questions.length}
              onClick={() => setCurrentIdx((i) => Math.min(exam.questions.length - 1, i + 1))}
              className="px-3.5 py-1.5 text-xs font-semibold border border-[#bdbdbd] bg-white hover:bg-[#eeeeee] text-[#333333] rounded-xs disabled:opacity-40 cursor-pointer disabled:cursor-default"
            >
              Next Question ›
            </button>
          </div>
        )}

        {/* Authentic Blackboard Footer Bar */}
        <div className="bg-[#f2f2f2] border-t border-[#cccccc] px-5 sm:px-8 py-4 space-y-3">
          <p className="italic text-[13px] text-[#333333] font-serif">
            Click Save and Submit to save and submit. Click Save All Answers to save all answers.
          </p>

          <div className="flex flex-wrap items-center justify-end gap-2.5">
            {saveToast && (
              <span className="text-xs font-semibold text-emerald-700 mr-auto">
                All answers saved.
              </span>
            )}
            <button
              type="button"
              onClick={handleSaveAll}
              className="px-4 py-1.5 text-xs font-semibold border border-[#bdbdbd] bg-[#f8f8f8] hover:bg-[#e9e9e9] text-[#222222] rounded-xs cursor-pointer"
            >
              Save All Answers
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="px-4 py-1.5 text-xs font-semibold bg-[#333333] hover:bg-black text-white rounded-xs cursor-pointer"
            >
              Save and Submit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
