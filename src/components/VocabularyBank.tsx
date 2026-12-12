import React, { useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  Check,
  Loader2,
  Printer,
  Search,
  Volume2,
} from 'lucide-react';
import { synthesizeAudio } from '../services/api';
import type { BookSummary, StudyProgress, VocabItem } from '../types/book';

interface VocabularyBankProps {
  book: BookSummary;
  progress: StudyProgress;
  onToggleMastered: (vocabId: string) => void;
  onJumpToLesson: (unitId: string, lessonId: string) => void;
}

interface FlatVocabEntry {
  item: VocabItem;
  unitId: string;
  unitNumber: number;
  unitTitle: string;
  lessonId: string;
  lessonNumber: number;
  lessonTitle: string;
}

export const VocabularyBank: React.FC<VocabularyBankProps> = ({
  book,
  progress,
  onToggleMastered,
  onJumpToLesson,
}) => {
  const [query, setQuery] = useState('');
  const [selectedUnitId, setSelectedUnitId] = useState<string>('all');
  const [masteryFilter, setMasteryFilter] = useState<'all' | 'mastered' | 'review'>('all');
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [audioError, setAudioError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const allEntries: FlatVocabEntry[] = useMemo(() => {
    const list: FlatVocabEntry[] = [];
    for (const unit of book.units) {
      for (const lesson of unit.lessons) {
        for (const item of lesson.vocabulary) {
          list.push({
            item,
            unitId: unit.id,
            unitNumber: unit.number,
            unitTitle: unit.title,
            lessonId: lesson.id,
            lessonNumber: lesson.number,
            lessonTitle: lesson.title,
          });
        }
      }
    }
    return list;
  }, [book]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allEntries.filter((entry) => {
      if (selectedUnitId !== 'all' && entry.unitId !== selectedUnitId) {
        return false;
      }
      const isMastered = Boolean(progress.masteredVocabIds[entry.item.id]);
      if (masteryFilter === 'mastered' && !isMastered) return false;
      if (masteryFilter === 'review' && isMastered) return false;

      if (!q) return true;
      return (
        entry.item.term.toLowerCase().includes(q) ||
        entry.item.translation.toLowerCase().includes(q) ||
        entry.item.definitionAr.toLowerCase().includes(q) ||
        entry.item.example.toLowerCase().includes(q)
      );
    });
  }, [allEntries, query, selectedUnitId, masteryFilter, progress.masteredVocabIds]);

  const masteredCount = allEntries.filter(
    (e) => progress.masteredVocabIds[e.item.id]
  ).length;

  const handlePronounce = async (item: VocabItem) => {
    setAudioError(null);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setSpeakingId(item.id);
    try {
      const url = await synthesizeAudio({
        cacheKey: `${book.id}:vocab:${item.id}`,
        text: `${item.term}. ${item.example}`,
      });
      const audio = new Audio(url);
      audioRef.current = audio;
      audio.onended = () => setSpeakingId(null);
      audio.onerror = () => {
        setSpeakingId(null);
        setAudioError('تعذّر تشغيل الصوت في المتصفح.');
      };
      await audio.play();
    } catch (err: unknown) {
      setSpeakingId(null);
      setAudioError(err instanceof Error ? err.message : 'تعذّر تشغيل النطق الصوتي.');
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-bold text-slate-900 tabular-nums">
          المفردات ({allEntries.length}) · مُتقَن ({masteredCount})
        </p>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 no-print cursor-pointer"
        >
          <Printer className="w-3.5 h-3.5" aria-hidden="true" />
          <span>طباعة</span>
        </button>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 space-y-4 no-print">
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ابحث بالكلمة أو المعنى العربي أو المثال..."
              className="w-full pr-10 pl-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-blue-600"
            />
          </div>

          {/* Mastery Filter Segmented Control */}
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
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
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

        {/* Unit Filter Row */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => setSelectedUnitId('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
              selectedUnitId === 'all'
                ? 'bg-blue-700 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70'
            }`}
          >
            جميع الوحدات ({allEntries.length})
          </button>
          {book.units.map((unit) => {
            const count = unit.lessons.reduce((acc, l) => acc + l.vocabulary.length, 0);
            return (
              <button
                key={unit.id}
                type="button"
                onClick={() => setSelectedUnitId(unit.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors tabular-nums cursor-pointer ${
                  selectedUnitId === unit.id
                    ? 'bg-blue-700 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200/70'
                }`}
              >
                الوحدة {unit.number}: {unit.title} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {audioError && (
        <div
          role="alert"
          className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-800 text-xs flex items-center gap-2 no-print"
        >
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{audioError}</span>
        </div>
      )}

      {/* Results Table */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-12 text-center space-y-2">
            <p className="text-sm font-semibold text-slate-800">
              لا توجد مفردات مطابقة لمعايير البحث الحالية
            </p>
            <p className="text-xs text-slate-500">
              جرّب تغيير كلمة البحث أو إعادة ضبط الفلاتر لعرض جميع الكلمات.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                  <th className="py-3.5 px-5">المفردة والنطق</th>
                  <th className="py-3.5 px-5">المعنى والشرح</th>
                  <th className="py-3.5 px-5 hidden lg:table-cell">مثال سياقي</th>
                  <th className="py-3.5 px-5">الوحدة والدرس</th>
                  <th className="py-3.5 px-5 text-left no-print">الحالة</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filtered.map((entry) => {
                  const isMastered = Boolean(progress.masteredVocabIds[entry.item.id]);
                  return (
                    <tr
                      key={entry.item.id}
                      className="hover:bg-slate-50/60 transition-colors align-top"
                    >
                      <td className="py-4 px-5 min-w-[180px]">
                        <div className="flex items-center gap-2">
                          <span dir="ltr" className="font-bold text-slate-900">
                            {entry.item.term}
                          </span>
                          <button
                            type="button"
                            onClick={() => handlePronounce(entry.item)}
                            aria-label={`نطق ${entry.item.term}`}
                            className="p-1 text-blue-700 hover:bg-blue-50 rounded no-print cursor-pointer"
                          >
                            {speakingId === entry.item.id ? (
                              <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            ) : (
                              <Volume2 className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                        <p className="mt-1 text-xs text-slate-500">
                          {entry.item.partOfSpeech}
                          {entry.item.phonetic && (
                            <>
                              <span aria-hidden="true"> · </span>
                              <span dir="ltr" className="font-mono">
                                {entry.item.phonetic}
                              </span>
                            </>
                          )}
                        </p>
                      </td>

                      <td className="py-4 px-5 max-w-xs">
                        <p className="font-semibold text-blue-800">{entry.item.translation}</p>
                        <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                          {entry.item.definitionAr}
                        </p>
                      </td>

                      <td className="py-4 px-5 max-w-sm hidden lg:table-cell">
                        <p dir="ltr" className="text-xs text-slate-800 text-right leading-relaxed">
                          “{entry.item.example}”
                        </p>
                        <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                          {entry.item.exampleAr}
                        </p>
                      </td>

                      <td className="py-4 px-5 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onJumpToLesson(entry.unitId, entry.lessonId)}
                          className="text-xs text-slate-600 hover:text-blue-700 hover:underline text-right cursor-pointer"
                        >
                          <span className="font-mono tabular-nums">
                            و{entry.unitNumber} · د{entry.lessonNumber}
                          </span>
                          <span className="block text-slate-500 max-w-[160px] truncate">
                            {entry.lessonTitle}
                          </span>
                        </button>
                      </td>

                      <td className="py-4 px-5 text-left whitespace-nowrap no-print">
                        <button
                          type="button"
                          onClick={() => onToggleMastered(entry.item.id)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md border transition-colors cursor-pointer ${
                            isMastered
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>{isMastered ? 'مُتقَن' : 'مراجعة'}</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
