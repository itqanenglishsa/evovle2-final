import React, { useState } from 'react';
import {
  BookOpen,
  Database,
  ExternalLink,
  FileSpreadsheet,
  FileText,
  Layers,
  Monitor,
  PenTool,
} from 'lucide-react';
import { BLACKBOARD_EXAM_SET } from '../data/leaked/blackboardQuestions';
import {
  CAMBRIDGE_UNIT6_SHEET,
  CAMBRIDGE_UNIT7_SHEET,
  CAMBRIDGE_UNIT8_SHEET,
} from '../data/leaked/cambridgeQuizzes';
import {
  FINAL_MODEL_A,
  FINAL_MODEL_B,
  MINDMAP_GROUPS,
  SOURCE_PDF_FILES,
} from '../data/leaked/examModels';
import { NAWAF_FINAL_TEST_A_SHEET } from '../data/leaked/nawafFinalTestA';
import type {
  CambridgeQuizSheet,
  LeakedExamSet,
  LeakedExamStatsMap,
  SourcePdfFile,
} from '../types/leakedExam';
import { ExamModelDesigner } from './ExamModelDesigner';
import { LeakedWritingTrainer } from './LeakedWritingTrainer';
import { LeaksQuestionBank } from './LeaksQuestionBank';
import { BlackboardReplica } from './replicas/BlackboardReplica';
import { CambridgeSheetReplica } from './replicas/CambridgeSheetReplica';
import { MrMahmoudReplica } from './replicas/MrMahmoudReplica';
import { UquPaperReplica } from './replicas/UquPaperReplica';

const LEAKED_STATS_STORAGE_KEY = 'manhaj_leaked_exam_stats_v1';
const BOOKMARKS_STORAGE_KEY = 'manhaj_leaks_bookmarks_v1';
const CUSTOM_MODELS_STORAGE_KEY = 'manhaj_custom_exam_models_v1';

type CenterTab = 'replicas' | 'bank' | 'writing' | 'reference';
type PdfCategoryFilter = 'all' | SourcePdfFile['category'];

const UQU_PAPER_EXAMS: LeakedExamSet[] = [FINAL_MODEL_A, FINAL_MODEL_B];
const CAMBRIDGE_SHEETS: CambridgeQuizSheet[] = [
  CAMBRIDGE_UNIT6_SHEET,
  CAMBRIDGE_UNIT7_SHEET,
  CAMBRIDGE_UNIT8_SHEET,
];

function loadJsonStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function saveJsonStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

const PDF_CATEGORY_LABELS: Record<PdfCategoryFilter, string> = {
  all: 'الكل',
  official: 'النماذج الورقية',
  blackboard: 'البلاكبورد',
  cambridge: 'كامبريدج',
  teacher: 'أستاذ نواف',
};

export const LeakedExamCenter: React.FC = () => {
  const [centerTab, setCenterTab] = useState<CenterTab>('replicas');
  const [pdfFilter, setPdfFilter] = useState<PdfCategoryFilter>('all');

  const [activeExam, setActiveExam] = useState<LeakedExamSet | null>(null);
  const [activeCambridge, setActiveCambridge] = useState<CambridgeQuizSheet | null>(null);
  const [isNawafExamOpen, setIsNawafExamOpen] = useState(false);

  const [stats, setStats] = useState<LeakedExamStatsMap>(() =>
    loadJsonStorage<LeakedExamStatsMap>(LEAKED_STATS_STORAGE_KEY, {})
  );
  const [bookmarkedIds, setBookmarkedIds] = useState<Record<string, boolean>>(() =>
    loadJsonStorage<Record<string, boolean>>(BOOKMARKS_STORAGE_KEY, {})
  );
  const [customModels, setCustomModels] = useState<LeakedExamSet[]>(() =>
    loadJsonStorage<LeakedExamSet[]>(CUSTOM_MODELS_STORAGE_KEY, [])
  );

  const recordCompletion = (examId: string, score: number, total: number) => {
    if (total <= 0) return;
    const percent = Math.round((score / total) * 100);
    setStats((prev) => {
      const existing = prev[examId];
      const next: LeakedExamStatsMap = {
        ...prev,
        [examId]: {
          attempts: (existing?.attempts || 0) + 1,
          bestScore: Math.max(existing?.bestScore || 0, score),
          bestPercent: Math.max(existing?.bestPercent || 0, percent),
          lastPlayedAt: new Date().toISOString(),
        },
      };
      saveJsonStorage(LEAKED_STATS_STORAGE_KEY, next);
      return next;
    });
  };

  const handleToggleBookmark = (questionId: string) => {
    setBookmarkedIds((prev) => {
      const next = { ...prev, [questionId]: !prev[questionId] };
      if (!next[questionId]) delete next[questionId];
      saveJsonStorage(BOOKMARKS_STORAGE_KEY, next);
      return next;
    });
  };

  const handleSaveCustomModel = (model: LeakedExamSet) => {
    setCustomModels((prev) => {
      const next = [model, ...prev];
      saveJsonStorage(CUSTOM_MODELS_STORAGE_KEY, next);
      return next;
    });
  };

  const handleDeleteCustomModel = (modelId: string) => {
    setCustomModels((prev) => {
      const next = prev.filter((m) => m.id !== modelId);
      saveJsonStorage(CUSTOM_MODELS_STORAGE_KEY, next);
      return next;
    });
  };

  const openExam = (exam: LeakedExamSet) => {
    setIsNawafExamOpen(false);
    setActiveCambridge(null);
    setActiveExam(exam);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCambridge = (sheet: CambridgeQuizSheet) => {
    setIsNawafExamOpen(false);
    setActiveExam(null);
    setActiveCambridge(sheet);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openNawafExam = () => {
    setActiveExam(null);
    setActiveCambridge(null);
    setIsNawafExamOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeActiveReplica = () => {
    setIsNawafExamOpen(false);
    setActiveExam(null);
    setActiveCambridge(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Mr. Nawaf Exam View — Final Test A (Units 1–12, 100 points) with Itqan blue border
  if (isNawafExamOpen) {
    return (
      <CambridgeSheetReplica
        sheet={NAWAF_FINAL_TEST_A_SHEET}
        frameBorderClass="border-4 border-[#1D4ED8]"
        onExit={closeActiveReplica}
        onComplete={(score, total) =>
          recordCompletion(NAWAF_FINAL_TEST_A_SHEET.id, score, total)
        }
      />
    );
  }

  // Full-focus exact replica views
  if (activeCambridge) {
    return (
      <CambridgeSheetReplica
        sheet={activeCambridge}
        onExit={closeActiveReplica}
        onComplete={(score, total) => recordCompletion(activeCambridge.id, score, total)}
      />
    );
  }

  if (activeExam) {
    if (activeExam.template === 'blackboard-lms') {
      return (
        <BlackboardReplica
          exam={activeExam}
          onExit={closeActiveReplica}
          onComplete={(score, total) => recordCompletion(activeExam.id, score, total)}
        />
      );
    }

    if (activeExam.template === 'mr-mahmoud') {
      return (
        <MrMahmoudReplica
          exam={activeExam}
          onExit={closeActiveReplica}
          onComplete={(score, total) => recordCompletion(activeExam.id, score, total)}
        />
      );
    }

    return (
      <UquPaperReplica
        exam={activeExam}
        onExit={closeActiveReplica}
        onComplete={(score, total) => recordCompletion(activeExam.id, score, total)}
      />
    );
  }

  const filteredPdfs =
    pdfFilter === 'all'
      ? SOURCE_PDF_FILES
      : SOURCE_PDF_FILES.filter((f) => f.category === pdfFilter);

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Direct Content Tabs — zero intro filler */}
      <nav
        aria-label="أقسام الاختبارات"
        className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg w-fit max-w-full"
      >
        {(
          [
            { id: 'replicas', label: 'النماذح', icon: FileSpreadsheet },
            { id: 'bank', label: 'بنك الاسئلة', icon: Database },
            { id: 'writing', label: 'الكتابة', icon: PenTool },
            { id: 'reference', label: `الملفات (${SOURCE_PDF_FILES.length})`, icon: BookOpen },
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = centerTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCenterTab(tab.id)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                active
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </nav>

      {/* TAB 1: All 8 Exact Replicas */}
      {centerTab === 'replicas' && (
        <div className="space-y-7">
          {/* Printed Exam Papers */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-900">
              النماذج الورقية (ELCE 1201)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {UQU_PAPER_EXAMS.map((exam) => {
                const record = stats[exam.id];
                return (
                  <button
                    key={exam.id}
                    type="button"
                    onClick={() => openExam(exam)}
                    className="text-right bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-slate-900 transition-colors flex flex-col justify-between cursor-pointer group"
                  >
                    <div className="px-4 py-2.5 bg-slate-900 text-white flex items-center justify-between gap-2 w-full">
                      <span dir="ltr" className="text-[11px] font-serif font-bold tracking-wide">
                        ENGLISH PRACTICE EXAM
                      </span>
                      <span dir="ltr" className="text-[11px] font-mono text-slate-300">
                        {exam.paperFooterVersion || 'ELCE 1201'}
                      </span>
                    </div>

                    <div className="p-4 space-y-3 w-full">
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-blue-700 transition-colors leading-snug">
                        {exam.shortTitle}
                      </h3>
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 tabular-nums">
                        <span>
                          {exam.questions.length} سؤالاً · {exam.durationMinutes} د
                        </span>
                        {record && (
                          <span className="font-semibold text-emerald-700">
                            {record.bestPercent}%
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Mr. Nawaf & Blackboard LMS */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-900">
              اختبار أستاذ نواف والبلاكبورد
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {(() => {
                const nawafBest = stats[NAWAF_FINAL_TEST_A_SHEET.id]?.bestPercent;
                return (
                  <button
                    type="button"
                    onClick={openNawafExam}
                    className="text-right bg-white border-2 border-[#1D4ED8]/30 rounded-xl overflow-hidden hover:border-[#1D4ED8] transition-colors flex flex-col justify-between cursor-pointer group"
                  >
                    <div className="px-4 py-2.5 bg-[#1D4ED8] text-white flex items-center justify-between gap-2 w-full">
                      <span dir="ltr" className="inline-flex items-center gap-2 text-xs font-bold">
                        <Layers className="w-3.5 h-3.5 text-blue-200" />
                        <span>UNITS 1–12 · FINAL TEST A</span>
                      </span>
                      <span className="text-[11px] font-mono text-blue-100 tabular-nums">
                        {NAWAF_FINAL_TEST_A_SHEET.totalPoints} درجة
                      </span>
                    </div>

                    <div className="p-4 space-y-3 w-full">
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-[#1D4ED8] transition-colors leading-snug">
                        اختبار أستاذ نواف
                      </h3>
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 tabular-nums">
                        <span>
                          Final Test A — الوحدات 1–12 · الأقسام C–N ({NAWAF_FINAL_TEST_A_SHEET.durationMinutes} د)
                        </span>
                        {nawafBest !== undefined && (
                          <span className="font-semibold text-emerald-700 shrink-0">
                            {nawafBest}%
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })()}

              <button
                type="button"
                onClick={() => openExam(BLACKBOARD_EXAM_SET)}
                className="text-right bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-blue-600 transition-colors flex flex-col justify-between cursor-pointer group"
              >
                <div className="px-4 py-2.5 bg-[#222222] text-white flex items-center justify-between gap-2 w-full">
                  <span dir="ltr" className="inline-flex items-center gap-2 text-xs font-semibold">
                    <Monitor className="w-3.5 h-3.5 text-sky-400" />
                    <span>Blackboard LMS · Online Test</span>
                  </span>
                  <span dir="ltr" className="text-[11px] font-mono text-neutral-300">
                    Session 2 &amp; 5
                  </span>
                </div>

                <div className="p-4 space-y-3 w-full">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-blue-700 transition-colors leading-snug">
                    {BLACKBOARD_EXAM_SET.shortTitle}
                  </h3>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 tabular-nums">
                    <span>
                      {BLACKBOARD_EXAM_SET.questions.length} سؤالاً · {BLACKBOARD_EXAM_SET.durationMinutes} د
                    </span>
                    {stats[BLACKBOARD_EXAM_SET.id] && (
                      <span className="font-semibold text-emerald-700">
                        {stats[BLACKBOARD_EXAM_SET.id].bestPercent}%
                      </span>
                    )}
                  </div>
                </div>
              </button>
            </div>
          </section>

          {/* Cambridge EVOLVE 2 Units 6, 7, 8 */}
          <section className="space-y-3">
            <h2 className="text-base font-bold text-slate-900">
              كويزات كامبريدج (EVOLVE 2 — Units 6, 7, 8)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {CAMBRIDGE_SHEETS.map((sheet) => {
                const record = stats[sheet.id];
                return (
                  <button
                    key={sheet.id}
                    type="button"
                    onClick={() => openCambridge(sheet)}
                    className="text-right bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-blue-600 transition-colors flex flex-col justify-between cursor-pointer group"
                  >
                    <div className="px-4 py-2.5 bg-slate-100 border-b border-slate-200 flex items-center justify-between gap-2 w-full">
                      <span dir="ltr" className="text-xs font-black tracking-wider text-slate-900">
                        EVOLVE 2 · UNIT {sheet.unitNumber}
                      </span>
                      <span dir="ltr" className="text-[11px] font-mono text-slate-600 tabular-nums">
                        / {sheet.totalPoints} pts
                      </span>
                    </div>

                    <div className="p-4 space-y-3 w-full">
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-blue-700 transition-colors">
                        {sheet.shortTitle}
                      </h3>
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 tabular-nums">
                        <span>
                          A–{sheet.sections[sheet.sections.length - 1]?.letter} · {sheet.totalPoints} درجة
                        </span>
                        {record && (
                          <span className="font-semibold text-emerald-700">
                            {record.bestPercent}%
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Merged: Bank-Assembled Ready Models (Model C – H) & Custom Builder */}
          <div className="pt-2 border-t border-slate-200/80">
            <ExamModelDesigner
              stats={stats}
              bookmarkedIds={bookmarkedIds}
              customModels={customModels}
              onSaveCustomModel={handleSaveCustomModel}
              onDeleteCustomModel={handleDeleteCustomModel}
              onLaunchExam={openExam}
            />
          </div>
        </div>
      )}

      {/* TAB 2: Unified Leaks Question Bank */}
      {centerTab === 'bank' && (
        <LeaksQuestionBank
          bookmarkedIds={bookmarkedIds}
          onToggleBookmark={handleToggleBookmark}
          onLaunchExam={openExam}
        />
      )}

      {/* TAB 3: Writing */}
      {centerTab === 'writing' && <LeakedWritingTrainer />}

      {/* TAB 5: Source PDFs & Vocabulary Mindmap */}
      {centerTab === 'reference' && (
        <div className="space-y-6">
          <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-bold text-slate-900">الملفات الأصلية (PDF)</h2>
              <div className="flex flex-wrap items-center gap-1.5">
                {(Object.keys(PDF_CATEGORY_LABELS) as PdfCategoryFilter[]).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setPdfFilter(cat)}
                    className={`px-3 py-1 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                      pdfFilter === cat
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {PDF_CATEGORY_LABELS[cat]}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {filteredPdfs.map((file) => (
                <a
                  key={file.id}
                  href={file.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-lg border border-slate-200 hover:border-blue-500 hover:bg-blue-50/20 transition-colors flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <FileText className="w-4 h-4 text-slate-500 group-hover:text-blue-700 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-semibold text-slate-900 group-hover:text-blue-700 truncate">
                        {file.title}
                      </p>
                      <p className="text-[11px] text-slate-400 tabular-nums">{file.pagesLabel}</p>
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-700 shrink-0" />
                </a>
              ))}
            </div>
          </section>

          {MINDMAP_GROUPS.map((group) => (
            <section
              key={group.id}
              className="bg-white border border-slate-200 rounded-xl p-5 space-y-4"
            >
              <div className="pb-2.5 border-b border-slate-100 flex items-baseline justify-between gap-2">
                <h2 className="text-base font-bold text-slate-900">{group.titleAr}</h2>
                <span dir="ltr" className="text-xs font-mono text-slate-500">
                  {group.titleEn}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {group.columns.map((col) => (
                  <div
                    key={col.heading}
                    className="rounded-lg bg-slate-50 border border-slate-200/80 p-3.5 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200/70">
                      <span dir="ltr" className="text-sm font-bold text-blue-800 font-mono">
                        {col.heading}
                      </span>
                      <span className="text-xs text-slate-500">{col.headingAr}</span>
                    </div>
                    <ul className="divide-y divide-slate-200/60">
                      {col.items.map((item) => (
                        <li
                          key={item.en}
                          className="py-1.5 first:pt-0 last:pb-0 flex items-center justify-between gap-3 text-xs"
                        >
                          <span dir="ltr" className="font-semibold text-slate-900">
                            {item.en}
                          </span>
                          <span className="text-slate-600 shrink-0">{item.ar}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};
