import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Printer,
  RotateCcw,
} from 'lucide-react';
import type {
  CambridgeQuizSheet,
  CambridgeWorksheetSection,
} from '../../types/leakedExam';

interface CambridgeSheetReplicaProps {
  sheet: CambridgeQuizSheet;
  onExit: () => void;
  onComplete?: (score: number, total: number) => void;
  frameBorderClass?: string;
}

const OPTION_LETTERS_LOWER = ['a', 'b', 'c', 'd'];

function normalizeAnswer(val: string): string {
  return val.trim().toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, ' ');
}

function isWordAnswerMatch(
  userVal: string,
  item: { answer: string; alternateAnswers?: string[] }
): boolean {
  const norm = normalizeAnswer(userVal);
  if (!norm) return false;
  if (norm === normalizeAnswer(item.answer)) return true;
  if (item.alternateAnswers) {
    return item.alternateAnswers.some((alt) => norm === normalizeAnswer(alt));
  }
  return false;
}

export const CambridgeSheetReplica: React.FC<CambridgeSheetReplicaProps> = ({
  sheet,
  onExit,
  onComplete,
  frameBorderClass,
}) => {
  const [mode, setMode] = useState<'solve' | 'key'>('solve');
  const [studentName, setStudentName] = useState(sheet.defaultStudentName || '');
  const [studentClass, setStudentClass] = useState('');
  const [studentDate, setStudentDate] = useState('');

  // Unified answer stores by item id
  const [choiceAnswers, setChoiceAnswers] = useState<Record<string, number>>({});
  const [textAnswers, setTextAnswers] = useState<Record<string, string>>({});
  const [tfdAnswers, setTfdAnswers] = useState<Record<string, string>>({});
  const [matchAnswers, setMatchAnswers] = useState<Record<string, string>>({});
  const [categoryAnswers, setCategoryAnswers] = useState<Record<string, string[]>>({});
  const [selectedBankWord, setSelectedBankWord] = useState<string | null>(null);

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showExplanations, setShowExplanations] = useState(false);

  useEffect(() => {
    setChoiceAnswers({});
    setTextAnswers({});
    setTfdAnswers({});
    setMatchAnswers({});
    setCategoryAnswers({});
    setSelectedBankWord(null);
    setIsSubmitted(false);
    setMode('solve');
    setStudentName(sheet.defaultStudentName || '');
  }, [sheet.id, sheet.defaultStudentName]);

  const revealKey = mode === 'key' || isSubmitted;

  // Compute score per section & total
  const computeSectionScore = (sec: CambridgeWorksheetSection): { earned: number; possible: number } => {
    let earned = 0;
    let possible = 0;

    if (sec.kind === 'mcq') {
      for (const item of sec.items) {
        possible += sec.pointsPerItem;
        if (choiceAnswers[item.id] === item.correctIndex) earned += sec.pointsPerItem;
      }
    } else if (sec.kind === 'inline-circle') {
      for (const item of sec.items) {
        possible += sec.pointsPerItem;
        if (choiceAnswers[item.id] === item.correctIndex) earned += sec.pointsPerItem;
      }
    } else if (sec.kind === 'word-bank' || sec.kind === 'verb-form') {
      for (const item of sec.items) {
        possible += sec.pointsPerItem;
        if (isWordAnswerMatch(textAnswers[item.id] || '', item)) {
          earned += sec.pointsPerItem;
        }
      }
    } else if (sec.kind === 'paragraph-circle') {
      for (const para of sec.paragraphs) {
        for (const part of para) {
          if (part.type === 'choice' && part.id && part.correctIndex !== undefined) {
            possible += sec.pointsPerItem;
            if (choiceAnswers[part.id] === part.correctIndex) earned += sec.pointsPerItem;
          }
        }
      }
    } else if (sec.kind === 'tfd') {
      for (const item of sec.items) {
        possible += sec.pointsPerItem;
        if (tfdAnswers[item.id] === item.answer) earned += sec.pointsPerItem;
      }
    } else if (sec.kind === 'matching') {
      for (const item of sec.items) {
        possible += sec.pointsPerItem;
        if (matchAnswers[item.id] === item.answerLetter) earned += sec.pointsPerItem;
      }
    } else if (sec.kind === 'categorize') {
      for (const cat of sec.categories) {
        possible += cat.validWords.length * sec.pointsPerItem;
        const userWords = categoryAnswers[cat.id] || [];
        const matched = userWords.filter((w) => cat.validWords.includes(w));
        earned += new Set(matched).size * sec.pointsPerItem;
      }
    }

    return { earned, possible };
  };

  const totals = sheet.sections.reduce(
    (acc, sec) => {
      const s = computeSectionScore(sec);
      return { earned: acc.earned + s.earned, possible: acc.possible + s.possible };
    },
    { earned: 0, possible: 0 }
  );

  const handleSubmit = () => {
    setIsSubmitted(true);
    setShowExplanations(true);
    onComplete?.(totals.earned, totals.possible);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setChoiceAnswers({});
    setTextAnswers({});
    setTfdAnswers({});
    setMatchAnswers({});
    setCategoryAnswers({});
    setSelectedBankWord(null);
    setIsSubmitted(false);
    setMode('solve');
  };

  return (
    <div className="max-w-[960px] mx-auto px-3 sm:px-6 py-6 space-y-5">
      {/* Interactive Toolbar */}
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
              <h2 className="text-sm sm:text-base font-bold text-slate-900">{sheet.titleAr}</h2>
              <p className="text-xs text-slate-500">{sheet.sourceFilesLabel}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>طباعة الورقة</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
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
                <span>تصحيح الورقة</span>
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
              نسخة الطالب التفاعلية (غير محلول)
            </button>
            <button
              type="button"
              onClick={() => setMode('key')}
              className={`px-3 py-1 text-xs font-semibold rounded-md cursor-pointer ${
                mode === 'key' ? 'bg-white text-red-700 shadow-xs' : 'text-slate-600'
              }`}
            >
              نسخة الحل بالأحمر (Solved Key)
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
          <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 flex items-center justify-between">
            <span className="text-sm font-bold text-emerald-950 tabular-nums">
              {totals.earned} / {totals.possible} (
              {totals.possible > 0 ? Math.round((totals.earned / totals.possible) * 100) : 0}%)
            </span>
          </div>
        )}
      </div>

      {/* ─── EXACT CAMBRIDGE EVOLVE 2 PHOTOCOPIABLE EXAM SHEET (LTR) ─── */}
      <article
        dir="ltr"
        className={`bg-white text-black ${frameBorderClass || 'border border-slate-300'} shadow-sm p-6 sm:p-10 space-y-8 font-sans`}
      >
        {/* EVOLVE 2 Header + Name/Class/Date Capsule */}
        <header className="space-y-2.5">
          <div className="flex items-baseline justify-between">
            <div className="tracking-[0.06em] text-3xl sm:text-4xl font-light text-neutral-500 select-none">
              EVOLVE <span className="font-extrabold text-neutral-600">2</span>
            </div>
            <span className="text-xs font-semibold text-neutral-500">
              {sheet.headerBadge || `Unit ${sheet.unitNumber} Quiz`}
            </span>
          </div>

          <div className="border border-neutral-500 rounded-full px-5 py-2 grid grid-cols-1 sm:grid-cols-12 gap-3 text-xs text-black items-center">
            <label className="sm:col-span-6 flex items-center gap-2">
              <span className="font-semibold shrink-0">Name</span>
              <input
                type="text"
                value={mode === 'key' && !studentName ? 'Mr. Nawaf' : studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="................................................"
                className="w-full border-b border-dotted border-neutral-500 focus:outline-none text-sm font-medium text-red-700 bg-transparent"
              />
            </label>
            <label className="sm:col-span-3 flex items-center gap-2">
              <span className="font-semibold shrink-0">Class</span>
              <input
                type="text"
                value={studentClass}
                onChange={(e) => setStudentClass(e.target.value)}
                placeholder="..............."
                className="w-full border-b border-dotted border-neutral-500 focus:outline-none text-xs bg-transparent"
              />
            </label>
            <label className="sm:col-span-3 flex items-center gap-2">
              <span className="font-semibold shrink-0">Date</span>
              <input
                type="text"
                value={studentDate}
                onChange={(e) => setStudentDate(e.target.value)}
                placeholder="..............."
                className="w-full border-b border-dotted border-neutral-500 focus:outline-none text-xs bg-transparent"
              />
            </label>
          </div>
        </header>

        {/* Render Every Section Faithfully */}
        {sheet.sections.map((sec) => {
          const secScore = computeSectionScore(sec);

          return (
            <React.Fragment key={sec.id}>
              {sec.groupBanner && (
                <div
                  dir="rtl"
                  className="pt-4 first:pt-0 print-break-inside-avoid"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-lg bg-[#EFF6FF] border-r-4 border-[#1D4ED8] border-y border-l border-[#1D4ED8]/20">
                    <div className="flex flex-wrap items-baseline gap-2">
                      <span className="text-xs font-bold text-[#1D4ED8]">
                        {sec.groupBanner.partNumberAr}
                      </span>
                      <span className="text-sm sm:text-base font-extrabold text-slate-900">
                        {sec.groupBanner.titleAr}
                      </span>
                      <span
                        dir="ltr"
                        className="text-xs font-mono font-bold tracking-wider text-[#1D4ED8]/80 uppercase"
                      >
                        {sec.groupBanner.titleEn}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-[#1D4ED8] tabular-nums">
                      {sec.groupBanner.rangeLabel} · {sec.groupBanner.pointsLabel}
                    </span>
                  </div>
                </div>
              )}

              <section
                className={`space-y-3.5 pt-2 ${
                  sec.groupBanner ? 'border-t-0' : 'border-t border-neutral-100 first:border-t-0'
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[14px] sm:text-[15px] font-bold text-black">
                    {sec.letter}. {sec.title}
                  </h3>
                  <span className="text-[13px] font-bold text-black tabular-nums ml-auto">
                    {isSubmitted
                      ? `${secScore.earned} / ${secScore.possible} (${sec.pointsPerItem} pt${sec.pointsPerItem > 1 ? 's' : ''} each)`
                      : sec.pointsLabel}
                  </span>
                </div>

              {/* 1. MCQ Section (Listening A / Verb Patterns E / Reading F) */}
              {sec.kind === 'mcq' && (
                <div className="space-y-4">
                  {sec.example && (
                    <p className="text-[13.5px] text-black">{sec.example}</p>
                  )}

                  {sec.articleTitle && sec.articleParagraphs && (
                    <div className="space-y-3 pb-2">
                      <h4 className="text-[14px] font-bold uppercase tracking-wide text-black">
                        {sec.articleTitle}
                      </h4>
                      {sec.articleParagraphs.map((para, idx) => (
                        <p key={idx} className="text-[13.5px] leading-relaxed text-black">
                          {para}
                        </p>
                      ))}
                    </div>
                  )}

                  <div className="space-y-4">
                    {sec.items.map((item) => {
                      const picked = choiceAnswers[item.id];
                      return (
                        <div key={item.id} className="space-y-1.5 print-break-inside-avoid">
                          <p className="text-[13.5px] sm:text-[14px] text-black">
                            {item.number}. {item.prompt}
                          </p>
                          <div className="pl-5 space-y-1">
                            {item.options.map((opt, optIdx) => {
                              const isSelected = picked === optIdx;
                              const isCorrectOpt = optIdx === item.correctIndex;
                              const showKeyMark = revealKey && isCorrectOpt;
                              const showWrong = isSubmitted && isSelected && !isCorrectOpt;
                              const prefix =
                                sec.optionStyle === 'paren'
                                  ? `${OPTION_LETTERS_LOWER[optIdx]})`
                                  : `${OPTION_LETTERS_LOWER[optIdx]}.`;

                              return (
                                <button
                                  key={optIdx}
                                  type="button"
                                  disabled={revealKey}
                                  onClick={() =>
                                    setChoiceAnswers((prev) => ({ ...prev, [item.id]: optIdx }))
                                  }
                                  className={`flex items-center gap-2 text-left text-[13.5px] px-2 py-0.5 rounded transition-colors cursor-pointer disabled:cursor-default ${
                                    showKeyMark
                                      ? 'border-2 border-red-600 rounded-full px-3 font-semibold text-black bg-red-50/30'
                                      : showWrong
                                        ? 'border border-red-400 bg-red-50 text-red-900 line-through'
                                        : isSelected
                                          ? 'border-2 border-blue-700 rounded-full px-3 font-semibold text-blue-950 bg-blue-50/40'
                                          : 'hover:bg-slate-100 text-black'
                                  }`}
                                >
                                  <span className="font-medium shrink-0">{prefix}</span>
                                  <span>{opt}</span>
                                </button>
                              );
                            })}
                          </div>

                          {(showExplanations || (revealKey && item.errataWarningAr)) && (
                            <div dir="rtl" className="mr-2 mt-1 space-y-1 no-print">
                              {showExplanations && (
                                <p className="text-[11.5px] text-slate-700 bg-slate-50 px-2.5 py-1.5 rounded text-right">
                                  <strong>التوضيح:</strong> {item.explanationAr}
                                </p>
                              )}
                              {item.errataWarningAr && (
                                <p className="text-[11.5px] text-amber-950 bg-amber-50 border border-amber-200 px-2.5 py-1.5 rounded text-right flex items-start gap-1.5">
                                  <AlertTriangle className="w-3.5 h-3.5 text-amber-700 shrink-0 mt-0.5" />
                                  <span>{item.errataWarningAr}</span>
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 2. Inline Circle Section (e.g., "I saw a proud / strange animal...") */}
              {sec.kind === 'inline-circle' && (
                <div className="space-y-3">
                  {sec.articleParagraphs && sec.articleParagraphs.length > 0 && (
                    <div className="p-4 rounded border border-neutral-300 bg-neutral-50/60 space-y-2.5 text-[13.5px] leading-relaxed text-black">
                      {sec.articleTitle && (
                        <h4 className="font-bold text-[14.5px]">{sec.articleTitle}</h4>
                      )}
                      {sec.articleParagraphs.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                      ))}
                    </div>
                  )}
                  {sec.example && (
                    <p className="text-[13.5px] text-black leading-relaxed">
                      <span className="font-semibold">EXAMPLE: </span>
                      {sec.example.before}{' '}
                      {sec.example.choices.map((ch, idx) => (
                        <React.Fragment key={ch}>
                          {idx > 0 && ' / '}
                          <span
                            className={
                              idx === sec.example!.correctIndex
                                ? 'font-bold italic underline decoration-2'
                                : 'italic'
                            }
                          >
                            {ch}
                          </span>
                        </React.Fragment>
                      ))}
                      {sec.example.after}
                    </p>
                  )}

                  <div className="space-y-2.5">
                    {sec.items.map((item) => {
                      const picked = choiceAnswers[item.id];
                      return (
                        <div key={item.id} className="space-y-1 print-break-inside-avoid">
                          <p className="text-[13.5px] sm:text-[14px] text-black leading-loose">
                            <span>{item.number}. </span>
                            {item.before && <span>{item.before} </span>}
                            {item.choices.map((ch, idx) => {
                              const isSelected = picked === idx;
                              const isCorrectOpt = idx === item.correctIndex;
                              const showRedBox = revealKey && isCorrectOpt;
                              const showWrong = isSubmitted && isSelected && !isCorrectOpt;

                              return (
                                <React.Fragment key={ch}>
                                  {idx > 0 && <span className="mx-1 text-neutral-500">/</span>}
                                  <button
                                    type="button"
                                    disabled={revealKey}
                                    onClick={() =>
                                      setChoiceAnswers((prev) => ({ ...prev, [item.id]: idx }))
                                    }
                                    className={`inline-block italic px-1.5 py-0.5 transition-all cursor-pointer disabled:cursor-default ${
                                      showRedBox
                                        ? 'border-2 border-red-600 font-semibold text-black bg-red-50/30'
                                        : showWrong
                                          ? 'border border-red-400 bg-red-50 text-red-800 line-through'
                                          : isSelected
                                            ? 'border-2 border-blue-700 rounded-md font-semibold text-blue-950 bg-blue-50/40'
                                            : 'hover:bg-slate-100 rounded'
                                    }`}
                                  >
                                    {ch}
                                  </button>
                                </React.Fragment>
                              );
                            })}
                            {item.after && <span> {item.after}</span>}
                          </p>
                          {showExplanations && (
                            <p
                              dir="rtl"
                              className="text-[11.5px] text-slate-700 bg-slate-50 px-2.5 py-1 rounded text-right no-print"
                            >
                              <strong>التوضيح:</strong> {item.explanationAr}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 3. Word Bank Fill-in-the-Blank Section */}
              {sec.kind === 'word-bank' && (
                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[13.5px] text-black py-1.5 border-y border-neutral-200">
                    {sec.wordBank.map((entry, idx) => (
                      <React.Fragment key={`${entry.word}-${idx}`}>
                        {idx > 0 && <span className="text-neutral-400">|</span>}
                        <button
                          type="button"
                          disabled={entry.crossedOut || revealKey}
                          onClick={() =>
                            setSelectedBankWord((prev) =>
                              prev === entry.word ? null : entry.word
                            )
                          }
                          className={`px-1.5 py-0.5 rounded transition-colors cursor-pointer disabled:cursor-default ${
                            entry.crossedOut
                              ? 'line-through text-neutral-500'
                              : selectedBankWord === entry.word
                                ? 'bg-blue-700 text-white font-semibold'
                                : 'hover:bg-slate-100 text-black'
                          }`}
                        >
                          {entry.word}
                        </button>
                      </React.Fragment>
                    ))}
                  </div>

                  {sec.example && (
                    <p className="text-[13.5px] text-black">
                      <span className="font-semibold">EXAMPLE: </span>
                      {sec.example.before}{' '}
                      <span className="font-bold italic underline decoration-2">
                        {sec.example.answer}
                      </span>{' '}
                      {sec.example.after}
                    </p>
                  )}

                  <div className="space-y-3">
                    {sec.items.map((item) => {
                      const userVal = textAnswers[item.id] || '';
                      const isRight = isWordAnswerMatch(userVal, item);
                      const displayVal = mode === 'key' ? item.answer : userVal;

                      return (
                        <div key={item.id} className="space-y-1 print-break-inside-avoid">
                          <div className="text-[13.5px] sm:text-[14px] text-black leading-loose flex flex-wrap items-baseline gap-1.5">
                            <span>
                              {item.number}. {item.before}
                            </span>
                            <input
                              type="text"
                              value={displayVal}
                              disabled={revealKey}
                              onFocus={() => {
                                if (selectedBankWord && !revealKey) {
                                  setTextAnswers((prev) => ({
                                    ...prev,
                                    [item.id]: selectedBankWord,
                                  }));
                                  setSelectedBankWord(null);
                                }
                              }}
                              onChange={(e) =>
                                setTextAnswers((prev) => ({
                                  ...prev,
                                  [item.id]: e.target.value,
                                }))
                              }
                              placeholder="______________"
                              className={`w-40 sm:w-44 text-center border-b-2 px-1.5 py-0.5 focus:outline-none bg-transparent ${
                                mode === 'key'
                                  ? 'border-black text-red-700 font-semibold text-base'
                                  : isSubmitted
                                    ? isRight
                                      ? 'border-emerald-600 text-emerald-800 font-semibold'
                                      : 'border-red-600 text-red-700 line-through'
                                    : 'border-black text-blue-900 font-medium focus:border-blue-600'
                              }`}
                            />
                            {isSubmitted && !isRight && (
                              <span className="text-sm font-bold text-red-700 px-1">
                                ({item.answer})
                              </span>
                            )}
                            <span>{item.after}</span>
                          </div>
                          {showExplanations && (
                            <p
                              dir="rtl"
                              className="text-[11.5px] text-slate-700 bg-slate-50 px-2.5 py-1 rounded text-right no-print"
                            >
                              <strong>التوضيح:</strong> {item.explanationAr}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 4. Verb Form in Parentheses Section */}
              {sec.kind === 'verb-form' && (
                <div className="space-y-3">
                  {sec.example && (
                    <p className="text-[13.5px] text-black">
                      <span className="font-semibold">EXAMPLE: </span>
                      {sec.example.before}{' '}
                      <span className="font-bold underline decoration-2">
                        {sec.example.answer}
                      </span>{' '}
                      {sec.example.after} ({sec.example.verb})
                    </p>
                  )}

                  <div className="space-y-3">
                    {sec.items.map((item) => {
                      const userVal = textAnswers[item.id] || '';
                      const isRight = isWordAnswerMatch(userVal, item);
                      const displayVal = mode === 'key' ? item.answer : userVal;

                      return (
                        <div key={item.id} className="space-y-1 print-break-inside-avoid">
                          <div className="text-[13.5px] sm:text-[14px] text-black leading-loose flex flex-wrap items-baseline gap-1.5">
                            <span>
                              {item.number}. {item.before}
                            </span>
                            <input
                              type="text"
                              value={displayVal}
                              disabled={revealKey}
                              onChange={(e) =>
                                setTextAnswers((prev) => ({
                                  ...prev,
                                  [item.id]: e.target.value,
                                }))
                              }
                              placeholder="________________"
                              className={`w-44 sm:w-52 text-center border-b-2 px-1.5 py-0.5 focus:outline-none bg-transparent ${
                                mode === 'key'
                                  ? 'border-black text-red-700 font-semibold text-base'
                                  : isSubmitted
                                    ? isRight
                                      ? 'border-emerald-600 text-emerald-800 font-semibold'
                                      : 'border-red-600 text-red-700 line-through'
                                    : 'border-black text-blue-900 font-medium focus:border-blue-600'
                              }`}
                            />
                            {isSubmitted && !isRight && (
                              <span className="text-sm font-bold text-red-700">
                                ({item.answer})
                              </span>
                            )}
                            <span>
                              {item.after}{' '}
                              <span className="font-semibold text-neutral-700">({item.verb})</span>
                            </span>
                          </div>
                          {showExplanations && (
                            <p
                              dir="rtl"
                              className="text-[11.5px] text-slate-700 bg-slate-50 px-2.5 py-1 rounded text-right no-print"
                            >
                              <strong>التوضيح:</strong> {item.explanationAr}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 5. Continuous Paragraph Inline Circle (Unit 7 Section E) */}
              {sec.kind === 'paragraph-circle' && (
                <div className="space-y-3.5 text-[13.5px] sm:text-[14px] leading-[2] text-black">
                  {sec.paragraphs.map((para, pIdx) => (
                    <p key={pIdx}>
                      {para.map((part, idx) => {
                        if (part.type === 'text') {
                          return <span key={idx}>{part.text}</span>;
                        }
                        if (!part.id || !part.choices || part.correctIndex === undefined) {
                          return null;
                        }
                        const picked = choiceAnswers[part.id];
                        return (
                          <span key={part.id} className="inline-flex items-baseline gap-0.5 mx-0.5">
                            <sup className="text-[10px] font-bold text-neutral-600 mr-0.5">
                              {part.number}
                            </sup>
                            {part.choices.map((ch, cIdx) => {
                              const isSelected = picked === cIdx;
                              const isCorrectOpt = cIdx === part.correctIndex;
                              const showRedBox = revealKey && isCorrectOpt;
                              const showWrong = isSubmitted && isSelected && !isCorrectOpt;

                              return (
                                <React.Fragment key={ch}>
                                  {cIdx > 0 && <span className="text-neutral-500">/</span>}
                                  <button
                                    type="button"
                                    disabled={revealKey}
                                    onClick={() =>
                                      setChoiceAnswers((prev) => ({
                                        ...prev,
                                        [part.id!]: cIdx,
                                      }))
                                    }
                                    className={`italic px-1 py-0 transition-colors cursor-pointer disabled:cursor-default ${
                                      showRedBox
                                        ? 'border-2 border-red-600 font-semibold text-black bg-red-50/30'
                                        : showWrong
                                          ? 'border border-red-400 bg-red-50 text-red-800 line-through'
                                          : isSelected
                                            ? 'border-2 border-blue-700 rounded font-semibold text-blue-950 bg-blue-50/40'
                                            : 'hover:bg-slate-100 rounded'
                                    }`}
                                  >
                                    {ch}
                                  </button>
                                </React.Fragment>
                              );
                            })}
                          </span>
                        );
                      })}
                    </p>
                  ))}
                </div>
              )}

              {/* 6. Blog Post + True / False / Doesn't Say (Unit 7 Section F) */}
              {sec.kind === 'tfd' && (
                <div className="space-y-4">
                  <div className="space-y-2.5 text-[13.5px] leading-relaxed text-black">
                    <div>
                      <p className="font-bold text-[14.5px]">{sec.articleTitle}</p>
                      {sec.articleAuthor && <p>{sec.articleAuthor}</p>}
                    </div>
                    {sec.articleParagraphs.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>

                  <div className="space-y-3 pt-2">
                    {sec.items.map((item) => {
                      const picked = tfdAnswers[item.id];
                      const options: Array<'True' | 'False' | "Doesn't Say"> = [
                        'True',
                        'False',
                        "Doesn't Say",
                      ];
                      return (
                        <div key={item.id} className="space-y-1 print-break-inside-avoid">
                          <div className="flex flex-wrap items-center justify-between gap-3 text-[13.5px]">
                            <span className="max-w-md">
                              {item.number}. {item.statement}
                            </span>
                            <div className="flex items-center gap-1.5">
                              {options.map((opt, idx) => {
                                const isSelected = picked === opt;
                                const isCorrectOpt = opt === item.answer;
                                const showRedBox = revealKey && isCorrectOpt;
                                const showWrong = isSubmitted && isSelected && !isCorrectOpt;

                                return (
                                  <React.Fragment key={opt}>
                                    {idx > 0 && <span className="text-neutral-500">/</span>}
                                    <button
                                      type="button"
                                      disabled={revealKey}
                                      onClick={() =>
                                        setTfdAnswers((prev) => ({ ...prev, [item.id]: opt }))
                                      }
                                      className={`px-2 py-0.5 text-[13px] transition-colors cursor-pointer disabled:cursor-default ${
                                        showRedBox
                                          ? 'border-2 border-red-600 font-bold text-black bg-red-50/30'
                                          : showWrong
                                            ? 'border border-red-400 bg-red-50 text-red-800 line-through'
                                            : isSelected
                                              ? 'border-2 border-blue-700 rounded font-semibold text-blue-950 bg-blue-50'
                                              : 'hover:bg-slate-100 rounded'
                                      }`}
                                    >
                                      {opt}
                                    </button>
                                  </React.Fragment>
                                );
                              })}
                            </div>
                          </div>
                          {showExplanations && (
                            <p
                              dir="rtl"
                              className="text-[11.5px] text-slate-700 bg-slate-50 px-2.5 py-1 rounded text-right no-print"
                            >
                              <strong>التوضيح:</strong> {item.explanationAr}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 7. Categorize Food Words (Unit 8 Section B) */}
              {sec.kind === 'categorize' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-[13.5px] py-1.5 border-y border-neutral-200">
                    {sec.wordBank.map((entry, idx) => (
                      <React.Fragment key={entry.word}>
                        {idx > 0 && <span className="text-neutral-400">|</span>}
                        <button
                          type="button"
                          disabled={entry.crossedOut || revealKey}
                          onClick={() =>
                            setSelectedBankWord((prev) =>
                              prev === entry.word ? null : entry.word
                            )
                          }
                          className={`px-1.5 py-0.5 rounded transition-colors cursor-pointer disabled:cursor-default ${
                            entry.crossedOut
                              ? 'line-through text-neutral-500'
                              : selectedBankWord === entry.word
                                ? 'bg-blue-700 text-white font-semibold'
                                : 'hover:bg-slate-100 text-black'
                          }`}
                        >
                          {entry.word}
                        </button>
                      </React.Fragment>
                    ))}
                  </div>
                  {!revealKey && (
                    <p dir="rtl" className="text-xs text-slate-500 text-right no-print">
                      اضغط على أي كلمة من الصندوق بالأعلى ثم اضغط على التصنيف المناسب لها بالأسفل.
                    </p>
                  )}

                  <div className="space-y-3">
                    {sec.categories.map((cat) => {
                      const assigned = categoryAnswers[cat.id] || [];
                      return (
                        <div
                          key={cat.id}
                          onClick={() => {
                            if (!selectedBankWord || revealKey) return;
                            if (assigned.includes(selectedBankWord)) return;
                            if (assigned.length >= cat.slots) return;
                            setCategoryAnswers((prev) => ({
                              ...prev,
                              [cat.id]: [...assigned, selectedBankWord],
                            }));
                            setSelectedBankWord(null);
                          }}
                          className={`flex flex-wrap items-baseline gap-2.5 text-[13.5px] p-2 rounded border transition-colors ${
                            selectedBankWord && !revealKey && assigned.length < cat.slots
                              ? 'border-blue-300 bg-blue-50/40 cursor-pointer hover:bg-blue-50'
                              : 'border-transparent'
                          }`}
                        >
                          <span className="font-semibold min-w-[130px]">
                            {cat.number}. {cat.label}
                          </span>
                          {cat.exampleWord && (
                            <span className="italic underline font-semibold text-neutral-700">
                              {cat.exampleWord}
                            </span>
                          )}
                          {mode === 'key'
                            ? cat.validWords.map((w) => (
                                <span
                                  key={w}
                                  className="border-b-2 border-black px-3 text-red-700 font-semibold"
                                >
                                  {w}
                                </span>
                              ))
                            : Array.from({ length: cat.slots }).map((_, slotIdx) => {
                                const w = assigned[slotIdx];
                                const ok = w && cat.validWords.includes(w);
                                return (
                                  <button
                                    key={slotIdx}
                                    type="button"
                                    disabled={revealKey || !w}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      if (!w || revealKey) return;
                                      setCategoryAnswers((prev) => ({
                                        ...prev,
                                        [cat.id]: assigned.filter((x) => x !== w),
                                      }));
                                    }}
                                    className={`min-w-[100px] border-b-2 px-2 py-0.5 text-center ${
                                      isSubmitted
                                        ? ok
                                          ? 'border-emerald-600 text-emerald-800 font-semibold'
                                          : 'border-red-600 text-red-700'
                                        : 'border-black text-blue-900 font-medium'
                                    }`}
                                  >
                                    {w || '\u00A0'}
                                  </button>
                                );
                              })}
                          {isSubmitted && (
                            <span className="text-xs text-red-700 font-semibold">
                              [Answer: {cat.validWords.join(', ')}]
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 8. Matching Section (with or without Reading Article) */}
              {sec.kind === 'matching' && (
                <div className="space-y-4">
                  {sec.articleTitle && (
                    <h4 className="text-[14.5px] font-bold text-black">{sec.articleTitle}</h4>
                  )}
                  {sec.articleSections && sec.articleSections.length > 0 && (
                    <div className="space-y-3 text-[13.5px] leading-relaxed text-black">
                      {sec.articleSections.map((art) => (
                        <div key={art.heading}>
                          <p className="font-bold">{art.heading}</p>
                          <p>{art.text}</p>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 pt-2 border-t border-neutral-200">
                    <div className="sm:col-span-7 space-y-2.5">
                      {sec.items.map((item) => {
                        const picked = matchAnswers[item.id] || '';
                        const isRight = picked === item.answerLetter;
                        const displayVal = mode === 'key' ? item.answerLetter : picked;

                        return (
                          <div key={item.id} className="space-y-1">
                            <div className="flex items-baseline gap-2 text-[13.5px]">
                              <span>{item.number}.</span>
                              <select
                                value={displayVal}
                                disabled={revealKey}
                                onChange={(e) =>
                                  setMatchAnswers((prev) => ({
                                    ...prev,
                                    [item.id]: e.target.value,
                                  }))
                                }
                                className={`w-14 border-b-2 text-center font-bold bg-transparent focus:outline-none ${
                                  mode === 'key'
                                    ? 'border-black text-red-700'
                                    : isSubmitted
                                      ? isRight
                                        ? 'border-emerald-600 text-emerald-800'
                                        : 'border-red-600 text-red-700'
                                      : 'border-black text-blue-900'
                                }`}
                              >
                                <option value="">__</option>
                                {sec.matchOptions.map((o) => (
                                  <option key={o.letter} value={o.letter}>
                                    {o.letter}
                                  </option>
                                ))}
                              </select>
                              <span>{item.description}</span>
                              {isSubmitted && !isRight && (
                                <span className="text-xs font-bold text-red-700">
                                  ({item.answerLetter})
                                </span>
                              )}
                            </div>
                            {showExplanations && (
                              <p
                                dir="rtl"
                                className="text-[11.5px] text-slate-700 bg-slate-50 px-2.5 py-1 rounded text-right no-print"
                              >
                                <strong>التوضيح:</strong> {item.explanationAr}
                              </p>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="sm:col-span-5 space-y-1.5 text-[13.5px] sm:border-l sm:border-neutral-200 sm:pl-4">
                      {sec.matchOptions.map((o) => (
                        <p key={o.letter}>
                          <span className="font-semibold">{o.letter}.</span> {o.label}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              </section>
            </React.Fragment>
          );
        })}

        <footer className="pt-4 border-t border-neutral-300 flex flex-wrap items-center justify-between gap-2 text-[11px] text-neutral-600">
          <span>{sheet.headerBadge || `EVOLVE 2 · Unit ${sheet.unitNumber}`}</span>
          <span>Practice Worksheet</span>
        </footer>
      </article>
    </div>
  );
};
