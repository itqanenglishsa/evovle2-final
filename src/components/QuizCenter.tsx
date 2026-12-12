import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { EVOLVE2_UNIT_GRAMMAR_GUIDES } from '../data/evolve2/unitGrammarGuides';
import { EVOLVE2_UNIT_READING_QUIZZES } from '../data/evolve2/unitReadingQuizzes';
import type { BookSummary, VocabItem } from '../types/book';

type QuizCategory = 'grammar' | 'vocab' | 'reading';
type QuizMode = 'mixed' | QuizCategory;

interface QuizQuestion {
  id: string;
  category: QuizCategory;
  categoryLabel: string;
  prompt: string;
  subPrompt?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

interface QuizCenterProps {
  book: BookSummary;
}

const TOTAL_QUIZ_QUESTIONS = 12;

function deterministicShuffle<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  let s = Math.abs(seed) || 1;
  for (let i = arr.length - 1; i > 0; i--) {
    s = (s * 9301 + 49297) % 233280;
    const j = Math.floor((s / 233280) * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function shuffleOptionsWithAnswer(
  options: string[],
  correctIndex: number,
  seed: number
): { options: string[]; correctIndex: number } {
  const indexed = options.map((text, idx) => ({ text, isCorrect: idx === correctIndex }));
  const shuffled = deterministicShuffle(indexed, seed);
  return {
    options: shuffled.map((item) => item.text),
    correctIndex: shuffled.findIndex((item) => item.isCorrect),
  };
}

function buildBalancedMix(
  pools: QuizQuestion[][],
  limit: number,
  seed: number
): QuizQuestion[] {
  const shuffledPools = pools
    .filter((p) => p.length > 0)
    .map((p, idx) => deterministicShuffle(p, seed * 31 + idx * 17));

  if (shuffledPools.length === 0) return [];

  const picked: QuizQuestion[] = [];
  const cursors = shuffledPools.map(() => 0);

  // Round-robin pick so Grammar, Vocabulary, and Reading are evenly represented
  while (picked.length < limit) {
    let addedInRound = false;
    for (let i = 0; i < shuffledPools.length && picked.length < limit; i++) {
      const pool = shuffledPools[i];
      if (cursors[i] < pool.length) {
        picked.push(pool[cursors[i]]);
        cursors[i] += 1;
        addedInRound = true;
      }
    }
    if (!addedInRound) break;
  }

  return deterministicShuffle(picked, seed * 53);
}

export const QuizCenter: React.FC<QuizCenterProps> = ({ book }) => {
  const [unitFilter, setUnitFilter] = useState<string>('all');
  const [quizType, setQuizType] = useState<QuizMode>('mixed');
  const [seed, setSeed] = useState(1);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [isFinished, setIsFinished] = useState(false);

  const questions: QuizQuestion[] = useMemo(() => {
    const targetUnits =
      unitFilter === 'all'
        ? book.units
        : book.units.filter((u) => u.id === unitFilter);

    const allBookVocab: VocabItem[] = book.units.flatMap((u) =>
      u.lessons.flatMap((l) => l.vocabulary)
    );

    const allBookReadingExpressions = book.units.flatMap((u) =>
      u.lessons.flatMap((l) => l.reading?.keyExpressions ?? [])
    );

    const grammarPool: QuizQuestion[] = [];
    const vocabPool: QuizQuestion[] = [];
    const readingPool: QuizQuestion[] = [];

    for (const unit of targetUnits) {
      // 1. Unit Grammar Questions
      if (quizType === 'mixed' || quizType === 'grammar') {
        if (book.isBuiltIn) {
          const guide = EVOLVE2_UNIT_GRAMMAR_GUIDES[unit.number];
          if (guide) {
            guide.quickCheck.forEach((gq, gIdx) => {
              const shuffled = shuffleOptionsWithAnswer(
                gq.options,
                gq.correctIndex,
                seed * 19 + unit.number * 7 + gIdx * 13
              );
              grammarPool.push({
                id: `g-${unit.id}-${gq.id}`,
                category: 'grammar',
                categoryLabel: `قواعد · الوحدة ${unit.number}`,
                prompt: gq.prompt,
                subPrompt: `قواعد الوحدة ${unit.number}: ${unit.title}`,
                options: shuffled.options,
                correctIndex: shuffled.correctIndex,
                explanation: gq.explanationAr,
              });
            });
          }
        }
      }

      // 2. Unit Vocabulary Questions (unified per unit, deduplicated)
      if (quizType === 'mixed' || quizType === 'vocab') {
        const seenTerms = new Set<string>();
        for (const lesson of unit.lessons) {
          for (const vocab of lesson.vocabulary) {
            const key = vocab.term.trim().toLowerCase();
            if (seenTerms.has(key)) continue;
            seenTerms.add(key);

            const distractors = deterministicShuffle(
              allBookVocab.filter(
                (other) =>
                  other.id !== vocab.id &&
                  other.translation.trim() !== vocab.translation.trim()
              ),
              seed + vocab.term.length * 13 + unit.number * 5
            )
              .reduce<string[]>((acc, item) => {
                if (!acc.includes(item.translation) && acc.length < 3) {
                  acc.push(item.translation);
                }
                return acc;
              }, []);

            if (distractors.length >= 2) {
              const rawOptions = [vocab.translation, ...distractors];
              const shuffledOptions = deterministicShuffle(
                rawOptions,
                seed + vocabPool.length * 17 + unit.number * 11
              );
              const correctIndex = shuffledOptions.indexOf(vocab.translation);

              vocabPool.push({
                id: `v-${unit.id}-${vocab.id}`,
                category: 'vocab',
                categoryLabel: `مفردات · الوحدة ${unit.number}`,
                prompt: `ما المعنى العربي الأدق للمفردة «${vocab.term}»؟`,
                subPrompt: `السياق: “${vocab.example}”`,
                options: shuffledOptions,
                correctIndex,
                explanation: `${vocab.term} (${vocab.partOfSpeech}) تعني «${vocab.translation}»: ${vocab.definitionAr}`,
              });
            }
          }
        }
      }

      // 3. Unit Reading Questions (covering ALL reading passages in every unit)
      if (quizType === 'mixed' || quizType === 'reading') {
        if (book.isBuiltIn) {
          const curatedReadingQuizzes = EVOLVE2_UNIT_READING_QUIZZES[unit.number];
          if (curatedReadingQuizzes) {
            curatedReadingQuizzes.forEach((rq, rIdx) => {
              const shuffled = shuffleOptionsWithAnswer(
                rq.options,
                rq.correctIndex,
                seed * 23 + unit.number * 11 + rIdx * 17
              );
              readingPool.push({
                id: `r-${unit.id}-${rq.id}`,
                category: 'reading',
                categoryLabel: `قراءة · الوحدة ${unit.number}`,
                prompt: rq.prompt,
                subPrompt: `النص القرائي: ${rq.readingTitle}`,
                options: shuffled.options,
                correctIndex: shuffled.correctIndex,
                explanation: rq.explanationAr,
              });
            });
          }
        }

        const seenExpressions = new Set<string>();
        for (const lesson of unit.lessons) {
          if (!lesson.reading?.passage?.trim()) continue;
          for (const expr of lesson.reading.keyExpressions) {
            const exprKey = expr.expression.trim().toLowerCase();
            if (seenExpressions.has(exprKey)) continue;
            seenExpressions.add(exprKey);

            const distractors = deterministicShuffle(
              allBookReadingExpressions.filter(
                (other) => other.meaningAr.trim() !== expr.meaningAr.trim()
              ),
              seed + expr.expression.length * 19 + unit.number * 7
            )
              .reduce<string[]>((acc, item) => {
                if (!acc.includes(item.meaningAr) && acc.length < 3) {
                  acc.push(item.meaningAr);
                }
                return acc;
              }, []);

            if (distractors.length >= 2) {
              const rawOptions = [expr.meaningAr, ...distractors];
              const shuffledOptions = deterministicShuffle(
                rawOptions,
                seed + readingPool.length * 29 + unit.number * 13
              );
              readingPool.push({
                id: `r-expr-${unit.id}-${lesson.id}-${exprKey}`,
                category: 'reading',
                categoryLabel: `قراءة · الوحدة ${unit.number}`,
                prompt: `ما المقصود بالتعبير القرائي «${expr.expression}» في النص؟`,
                subPrompt: `النص القرائي: ${lesson.reading.title}`,
                options: shuffledOptions,
                correctIndex: shuffledOptions.indexOf(expr.meaningAr),
                explanation: `وردت العبارة «${expr.expression}» في نص «${lesson.reading.title}» وتعني: ${expr.meaningAr}`,
              });
            }
          }
        }
      }
    }

    if (quizType === 'grammar') {
      return deterministicShuffle(grammarPool, seed * 31).slice(0, TOTAL_QUIZ_QUESTIONS);
    }
    if (quizType === 'vocab') {
      return deterministicShuffle(vocabPool, seed * 31).slice(0, TOTAL_QUIZ_QUESTIONS);
    }
    if (quizType === 'reading') {
      return deterministicShuffle(readingPool, seed * 31).slice(0, TOTAL_QUIZ_QUESTIONS);
    }

    return buildBalancedMix(
      [grammarPool, vocabPool, readingPool],
      TOTAL_QUIZ_QUESTIONS,
      seed
    );
  }, [book, unitFilter, quizType, seed]);

  const handleRestart = (nextUnit = unitFilter, nextType = quizType) => {
    setUnitFilter(nextUnit);
    setQuizType(nextType);
    setSeed((s) => s + 1);
    setCurrentIdx(0);
    setAnswers({});
    setIsFinished(false);
  };

  const currentQuestion = questions[currentIdx];
  const selectedOption = currentQuestion ? answers[currentQuestion.id] : undefined;
  const hasAnsweredCurrent = selectedOption !== undefined;

  const correctCount = questions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-5">
      {/* Scope & Mode Controls */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <label htmlFor="quiz-unit-select" className="text-xs font-semibold text-slate-600">
            نطاق الاختبار:
          </label>
          <select
            id="quiz-unit-select"
            value={unitFilter}
            onChange={(e) => handleRestart(e.target.value, quizType)}
            className="px-3 py-1.5 text-xs font-medium bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
          >
            <option value="all">كل الوحدات ({book.units.length})</option>
            {book.units.map((u) => (
              <option key={u.id} value={u.id}>
                الوحدة {u.number}: {u.title}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
          {(
            [
              { id: 'mixed', label: 'شامل' },
              { id: 'grammar', label: 'القواعد' },
              { id: 'vocab', label: 'المفردات' },
              { id: 'reading', label: 'القراءة' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleRestart(unitFilter, tab.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                quizType === tab.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Quiz Body */}
      {questions.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center space-y-4">
          <div className="space-y-1.5">
            <p className="text-sm font-semibold text-slate-800">
              لا توجد أسئلة كافية في هذا النطاق حالياً
            </p>
            <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
              جرّب اختيار «كل الوحدات» أو «شامل» لإنشاء مجموعة أسئلة جديدة.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => handleRestart('all', quizType)}
              className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
            >
              عرض كل الوحدات
            </button>
            <button
              type="button"
              onClick={() => handleRestart(unitFilter, 'mixed')}
              className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer"
            >
              الانتقال إلى شامل
            </button>
          </div>
        </div>
      ) : isFinished ? (
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div className="pb-6 border-b border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs text-slate-500">نتيجة اختبار المراجعة</p>
              <h2 className="mt-1 font-editorial text-3xl font-bold text-slate-900 tabular-nums">
                {correctCount} من {questions.length} إجابة صحيحة (
                {Math.round((correctCount / questions.length) * 100)}%)
              </h2>
            </div>

            <button
              type="button"
              onClick={() => handleRestart()}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>اختبار جديد</span>
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {questions.map((q, idx) => {
              const userPick = answers[q.id];
              const ok = userPick === q.correctIndex;
              return (
                <div key={q.id} className="py-4 space-y-1.5">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-semibold text-slate-900">
                      <span className="font-mono text-xs text-slate-400 ml-2 tabular-nums">
                        {idx + 1}.
                      </span>
                      {q.prompt}
                    </p>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                        ok ? 'text-emerald-700' : 'text-red-700'
                      }`}
                    >
                      {ok ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>صحيح</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4" />
                          <span>يحتاج مراجعة</span>
                        </>
                      )}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    <span className="font-semibold text-slate-800 ml-1">الإجابة الصحيحة:</span>
                    {q.options[q.correctIndex]} — {q.explanation}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        currentQuestion && (
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
            {/* Progress Bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-500 tabular-nums">
                <span>{currentQuestion.categoryLabel}</span>
                <span>
                  السؤال {currentIdx + 1} من {questions.length}
                </span>
              </div>
              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-700 rounded-full transition-all duration-300"
                  style={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
                />
              </div>
            </div>

            {/* Prompt */}
            <div className="space-y-2">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-relaxed">
                {currentQuestion.prompt}
              </h2>
              {currentQuestion.subPrompt && (
                <p dir="auto" className="text-sm text-slate-600 bg-slate-50 rounded-lg p-3.5">
                  {currentQuestion.subPrompt}
                </p>
              )}
            </div>

            {/* Options */}
            <div className="space-y-2.5">
              {currentQuestion.options.map((opt, optIdx) => {
                const isPicked = selectedOption === optIdx;
                const isRight = optIdx === currentQuestion.correctIndex;

                let cls =
                  'border-slate-200 bg-white text-slate-800 hover:border-blue-300 hover:bg-slate-50';
                if (hasAnsweredCurrent) {
                  if (isRight) {
                    cls = 'border-emerald-300 bg-emerald-50 text-emerald-900 font-semibold';
                  } else if (isPicked) {
                    cls = 'border-red-300 bg-red-50 text-red-900';
                  }
                }

                return (
                  <button
                    key={optIdx}
                    type="button"
                    disabled={hasAnsweredCurrent}
                    onClick={() =>
                      setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optIdx }))
                    }
                    className={`w-full px-4 py-3 text-right text-sm rounded-lg border transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${cls}`}
                  >
                    <span>{opt}</span>
                    {hasAnsweredCurrent && isRight && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                    )}
                    {hasAnsweredCurrent && isPicked && !isRight && (
                      <XCircle className="w-4 h-4 text-red-700 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Immediate Feedback */}
            {hasAnsweredCurrent && (
              <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700 leading-relaxed">
                <span className="font-bold text-slate-900 ml-1">التوضيح:</span>
                {currentQuestion.explanation}
              </div>
            )}

            {/* Next Button */}
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                disabled={!hasAnsweredCurrent}
                onClick={() => {
                  if (currentIdx + 1 < questions.length) {
                    setCurrentIdx((i) => i + 1);
                  } else {
                    setIsFinished(true);
                  }
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors disabled:opacity-40 cursor-pointer"
              >
                <span>
                  {currentIdx + 1 < questions.length ? 'السؤال التالي' : 'عرض النتيجة النهائية'}
                </span>
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>
          </div>
        )
      )}
    </div>
  );
};
