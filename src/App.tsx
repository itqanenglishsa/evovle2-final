import React, { useEffect, useState } from 'react';
import { BookAnalyzerModal } from './components/BookAnalyzerModal';
import { BookOverview } from './components/BookOverview';
import { LeakedExamCenter } from './components/LeakedExamCenter';
import { LessonWorkspace } from './components/LessonWorkspace';
import { QuizCenter } from './components/QuizCenter';
import { TopBar, type ActiveView } from './components/TopBar';
import { VocabularyBank } from './components/VocabularyBank';
import { EVOLVE_2_BOOK } from './data/evolve2Book';
import { SAMPLE_BOOK } from './data/sampleBook';
import type { BookSummary, StudyProgress } from './types/book';

const BOOKS_STORAGE_KEY = 'manhaj_books_v2';
const LEGACY_BOOKS_STORAGE_KEY = 'manhaj_books_v1';
const ACTIVE_BOOK_STORAGE_KEY = 'manhaj_active_book_v2';
const PROGRESS_STORAGE_KEY = 'manhaj_progress_v1';

const EMPTY_PROGRESS: StudyProgress = {
  masteredVocabIds: {},
  completedLessonIds: {},
  answeredListening: {},
};

function loadSavedBooks(): BookSummary[] {
  try {
    const raw =
      localStorage.getItem(BOOKS_STORAGE_KEY) ||
      localStorage.getItem(LEGACY_BOOKS_STORAGE_KEY);
    if (!raw) return [EVOLVE_2_BOOK];
    const parsed = JSON.parse(raw) as BookSummary[];
    if (!Array.isArray(parsed) || parsed.length === 0) return [EVOLVE_2_BOOK];

    // Keep user-created books while always injecting the latest built-in EVOLVE 2 edition
    const userBooks = parsed.filter(
      (b) => b && b.id !== EVOLVE_2_BOOK.id && b.id !== SAMPLE_BOOK.id
    );
    return [EVOLVE_2_BOOK, ...userBooks];
  } catch {
    return [EVOLVE_2_BOOK];
  }
}

function loadSavedProgress(): StudyProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return EMPTY_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudyProgress>;
    return {
      masteredVocabIds: parsed.masteredVocabIds || {},
      completedLessonIds: parsed.completedLessonIds || {},
      answeredListening: parsed.answeredListening || {},
    };
  } catch {
    return EMPTY_PROGRESS;
  }
}

export default function App() {
  const [books, setBooks] = useState<BookSummary[]>(loadSavedBooks);
  const [activeBookId, setActiveBookId] = useState<string>(() => {
    try {
      const savedId = localStorage.getItem(ACTIVE_BOOK_STORAGE_KEY);
      const initialBooks = loadSavedBooks();
      if (savedId && initialBooks.some((b) => b.id === savedId)) {
        return savedId;
      }
      return EVOLVE_2_BOOK.id;
    } catch {
      return EVOLVE_2_BOOK.id;
    }
  });
  const [progress, setProgress] = useState<StudyProgress>(loadSavedProgress);
  const [activeView, setActiveView] = useState<ActiveView>('leaks');

  const activeBook = books.find((b) => b.id === activeBookId) || books[0] || EVOLVE_2_BOOK;

  const [selectedUnitId, setSelectedUnitId] = useState<string>(
    activeBook.units[0]?.id || ''
  );
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    activeBook.units[0]?.lessons[0]?.id || ''
  );

  const [isAnalyzerOpen, setIsAnalyzerOpen] = useState(false);
  const [analyzerMode, setAnalyzerMode] = useState<'new' | 'append'>('new');

  // Persist books, active selection, and study progress
  useEffect(() => {
    try {
      localStorage.setItem(BOOKS_STORAGE_KEY, JSON.stringify(books));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [books]);

  useEffect(() => {
    try {
      localStorage.setItem(ACTIVE_BOOK_STORAGE_KEY, activeBook.id);
    } catch {
      // Ignore storage errors
    }
  }, [activeBook.id]);

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage errors
    }
  }, [progress]);

  // Keep selected unit/lesson synchronized when switching books
  useEffect(() => {
    const unitExists = activeBook.units.some((u) => u.id === selectedUnitId);
    if (!unitExists) {
      const firstUnit = activeBook.units[0];
      setSelectedUnitId(firstUnit?.id || '');
      setSelectedLessonId(firstUnit?.lessons[0]?.id || '');
    }
  }, [activeBook.id, activeBook.units, selectedUnitId]);

  const handleOpenLesson = (unitId: string, lessonId: string) => {
    setSelectedUnitId(unitId);
    setSelectedLessonId(lessonId);
    setActiveView('study');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAnalyzer = (mode: 'new' | 'append' = 'new') => {
    setAnalyzerMode(mode);
    setIsAnalyzerOpen(true);
  };

  const handleBookCreated = (
    generated: Omit<BookSummary, 'id' | 'createdAt'>,
    mode: 'new' | 'append'
  ) => {
    const uniqueSuffix = Date.now().toString(36);

    if (mode === 'append') {
      setBooks((prev) =>
        prev.map((book) => {
          if (book.id !== activeBook.id) return book;
          const baseUnitCount = book.units.length;
          const appendedUnits = generated.units.map((unit, uIdx) => {
            const newUnitNumber = baseUnitCount + uIdx + 1;
            const newUnitId = `u-${uniqueSuffix}-${newUnitNumber}`;
            return {
              ...unit,
              id: newUnitId,
              number: newUnitNumber,
              lessons: unit.lessons.map((lesson, lIdx) => {
                const newLessonId = `${newUnitId}-l${lIdx + 1}`;
                return {
                  ...lesson,
                  id: newLessonId,
                  number: lIdx + 1,
                  vocabulary: lesson.vocabulary.map((v, vIdx) => ({
                    ...v,
                    id: `${newLessonId}-v${vIdx + 1}`,
                  })),
                };
              }),
            };
          });

          return {
            ...book,
            units: [...book.units, ...appendedUnits],
          };
        })
      );
      setActiveView('overview');
      return;
    }

    const newBookId = `book-${uniqueSuffix}`;
    const normalizedBook: BookSummary = {
      ...generated,
      id: newBookId,
      isSample: false,
      createdAt: new Date().toISOString(),
      units: generated.units.map((unit, uIdx) => {
        const uid = `${newBookId}-u${uIdx + 1}`;
        return {
          ...unit,
          id: uid,
          number: uIdx + 1,
          lessons: unit.lessons.map((lesson, lIdx) => {
            const lid = `${uid}-l${lIdx + 1}`;
            return {
              ...lesson,
              id: lid,
              number: lIdx + 1,
              vocabulary: lesson.vocabulary.map((v, vIdx) => ({
                ...v,
                id: `${lid}-v${vIdx + 1}`,
              })),
            };
          }),
        };
      }),
    };

    setBooks((prev) => [normalizedBook, ...prev]);
    setActiveBookId(newBookId);
    setSelectedUnitId(normalizedBook.units[0]?.id || '');
    setSelectedLessonId(normalizedBook.units[0]?.lessons[0]?.id || '');
    setActiveView('overview');
  };

  const handleDeleteBook = (bookId: string) => {
    setBooks((prev) => {
      const target = prev.find((b) => b.id === bookId);
      if (target?.isBuiltIn || target?.isSample) return prev;
      const remaining = prev.filter((b) => b.id !== bookId);
      const safeList = remaining.length > 0 ? remaining : [EVOLVE_2_BOOK];
      if (activeBookId === bookId) {
        setActiveBookId(safeList[0].id);
      }
      return safeList;
    });
  };

  const handleToggleVocabMastered = (vocabId: string) => {
    setProgress((prev) => ({
      ...prev,
      masteredVocabIds: {
        ...prev.masteredVocabIds,
        [vocabId]: !prev.masteredVocabIds[vocabId],
      },
    }));
  };

  const handleToggleLessonCompleted = (lessonId: string) => {
    setProgress((prev) => ({
      ...prev,
      completedLessonIds: {
        ...prev.completedLessonIds,
        [lessonId]: !prev.completedLessonIds[lessonId],
      },
    }));
  };

  const handleToggleUnitCompleted = (unitId: string) => {
    const unit = activeBook.units.find((u) => u.id === unitId);
    if (!unit) return;
    setProgress((prev) => {
      const allDone =
        unit.lessons.length > 0 &&
        unit.lessons.every((l) => Boolean(prev.completedLessonIds[l.id]));
      const nextCompleted = { ...prev.completedLessonIds };
      for (const lesson of unit.lessons) {
        nextCompleted[lesson.id] = !allDone;
      }
      return {
        ...prev,
        completedLessonIds: nextCompleted,
      };
    });
  };

  const handleAnswerListening = (questionKey: string, optionIndex: number) => {
    setProgress((prev) => ({
      ...prev,
      answeredListening: {
        ...prev.answeredListening,
        [questionKey]: optionIndex,
      },
    }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-slate-900">
      <TopBar
        activeView={activeView}
        onNavigate={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenAnalyzer={() => handleOpenAnalyzer('new')}
      />

      <div className="flex-1">
        {activeView === 'overview' && (
          <BookOverview
            books={books}
            activeBook={activeBook}
            progress={progress}
            onSelectBook={(id) => setActiveBookId(id)}
            onDeleteBook={handleDeleteBook}
            onOpenLesson={handleOpenLesson}
            onOpenAnalyzer={handleOpenAnalyzer}
            onNavigateVocab={() => setActiveView('vocabulary')}
            onNavigateQuiz={() => setActiveView('quiz')}
            onNavigateLeaks={() => setActiveView('leaks')}
          />
        )}

        {activeView === 'study' && (
          <LessonWorkspace
            book={activeBook}
            selectedUnitId={selectedUnitId}
            progress={progress}
            onSelectUnit={(uId) => {
              const targetUnit = activeBook.units.find((u) => u.id === uId);
              setSelectedUnitId(uId);
              setSelectedLessonId(targetUnit?.lessons[0]?.id || '');
            }}
            onToggleVocabMastered={handleToggleVocabMastered}
            onToggleUnitCompleted={handleToggleUnitCompleted}
            onOpenAppendModal={() => handleOpenAnalyzer('append')}
          />
        )}

        {activeView === 'vocabulary' && (
          <VocabularyBank
            book={activeBook}
            progress={progress}
            onToggleMastered={handleToggleVocabMastered}
            onJumpToLesson={handleOpenLesson}
          />
        )}

        {activeView === 'quiz' && <QuizCenter book={activeBook} />}

        {activeView === 'leaks' && <LeakedExamCenter />}
      </div>

      <BookAnalyzerModal
        isOpen={isAnalyzerOpen}
        initialMode={analyzerMode}
        activeBookTitle={activeBook.title}
        onClose={() => setIsAnalyzerOpen(false)}
        onBookCreated={handleBookCreated}
      />
    </div>
  );
}
