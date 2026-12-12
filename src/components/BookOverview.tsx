import React from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ClipboardCheck,
  FilePlus2,
  FileText,
  Printer,
  Trash2,
} from 'lucide-react';
import type { BookSummary, StudyProgress } from '../types/book';

interface BookOverviewProps {
  books: BookSummary[];
  activeBook: BookSummary;
  progress: StudyProgress;
  onSelectBook: (bookId: string) => void;
  onDeleteBook: (bookId: string) => void;
  onOpenLesson: (unitId: string, lessonId: string) => void;
  onOpenAnalyzer: (mode?: 'new' | 'append') => void;
  onNavigateVocab: () => void;
  onNavigateQuiz: () => void;
  onNavigateLeaks: () => void;
}

export const BookOverview: React.FC<BookOverviewProps> = ({
  books,
  activeBook,
  progress,
  onSelectBook,
  onDeleteBook,
  onOpenLesson,
  onOpenAnalyzer,
  onNavigateLeaks,
}) => {
  const allLessons = activeBook.units.flatMap((u) => u.lessons);
  const allVocab = allLessons.flatMap((l) => l.vocabulary);

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Compact Book Header & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200 no-print">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            {books.length > 1 ? (
              <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
                {books.map((book) => (
                  <button
                    key={book.id}
                    type="button"
                    onClick={() => onSelectBook(book.id)}
                    className={`px-3 py-1 text-xs font-semibold rounded-md whitespace-nowrap cursor-pointer ${
                      book.id === activeBook.id
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {book.title}
                  </button>
                ))}
              </div>
            ) : (
              <h1 className="text-xl font-bold text-slate-900">{activeBook.title}</h1>
            )}
          </div>
          <p className="text-xs text-slate-500 tabular-nums">
            {activeBook.units.length} وحدات · {allLessons.length} درساً · {allVocab.length} مفردة
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {activeBook.pdfUrl && (
            <a
              href={activeBook.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-blue-800 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>PDF</span>
            </a>
          )}

          <button
            type="button"
            onClick={onNavigateLeaks}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 cursor-pointer"
          >
            <ClipboardCheck className="w-3.5 h-3.5" />
            <span>الاختبارات</span>
          </button>

          <button
            type="button"
            onClick={() => onOpenAnalyzer('append')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
          >
            <FilePlus2 className="w-3.5 h-3.5" />
            <span>إضافة وحدات</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>طباعة</span>
          </button>

          {!activeBook.isSample && !activeBook.isBuiltIn && (
            <button
              type="button"
              onClick={() => onDeleteBook(activeBook.id)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-red-700 bg-white border border-slate-200 rounded-lg hover:bg-red-50 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>حذف</span>
            </button>
          )}
        </div>
      </div>

      {/* Units & Lessons Directory */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {activeBook.units.map((unit) => {
          const unitVocabCount = unit.lessons.reduce(
            (acc, l) => acc + l.vocabulary.length,
            0
          );
          const unitCompletedLessons = unit.lessons.filter(
            (l) => progress.completedLessonIds[l.id]
          ).length;
          const unitPercent =
            unit.lessons.length > 0
              ? Math.round((unitCompletedLessons / unit.lessons.length) * 100)
              : 0;

          return (
            <article
              key={unit.id}
              className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between print-break-inside-avoid"
            >
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    {String(unit.number).padStart(2, '0')}. {unit.title}
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                    {unit.lessons.length} دروس · {unitVocabCount} مفردة
                  </p>
                </div>
                <span className="text-xs font-mono font-semibold text-slate-600 tabular-nums shrink-0">
                  {unitPercent}%
                </span>
              </div>

              <div className="divide-y divide-slate-100 pt-1">
                {unit.lessons.map((lesson) => {
                  const isDone = Boolean(progress.completedLessonIds[lesson.id]);
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => onOpenLesson(unit.id, lesson.id)}
                      className="w-full py-2.5 last:pb-0 flex items-center justify-between gap-3 text-right group cursor-pointer"
                    >
                      <div className="min-w-0 flex items-center gap-2">
                        <span className="text-xs font-mono text-slate-400 tabular-nums shrink-0">
                          {unit.number}.{lesson.number}
                        </span>
                        <span className="text-sm font-semibold text-slate-800 group-hover:text-blue-700 transition-colors truncate">
                          {lesson.title}
                        </span>
                      </div>

                      <div className="shrink-0">
                        {isDone ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                        ) : (
                          <ArrowLeft className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-700" />
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
