import React, { useMemo, useState } from 'react';
import {
  FileText,
  Layers,
  Monitor,
  Play,
  Plus,
  Shuffle,
  Trash2,
} from 'lucide-react';
import {
  ALL_LEAKED_PASSAGES,
  generateExamModelFromBank,
  PRESET_GENERATED_MODELS,
  UNIFIED_LEAKS_BANK,
  type ModelGeneratorConfig,
} from '../data/leaked/unifiedBank';
import type {
  LeakedExamSet,
  LeakedExamStatsMap,
  ReplicaTemplateId,
} from '../types/leakedExam';

interface ExamModelDesignerProps {
  stats: LeakedExamStatsMap;
  bookmarkedIds: Record<string, boolean>;
  customModels: LeakedExamSet[];
  onSaveCustomModel: (model: LeakedExamSet) => void;
  onDeleteCustomModel: (modelId: string) => void;
  onLaunchExam: (exam: LeakedExamSet) => void;
}

const TEMPLATE_LABELS: Record<ReplicaTemplateId, string> = {
  'uqu-paper': 'الورقة الامتحانية',
  'blackboard-lms': 'البلاكبورد',
  'mr-mahmoud': 'اختبار أستاذ نواف',
  'cambridge-evolve': 'كامبريدج',
};

export const ExamModelDesigner: React.FC<ExamModelDesignerProps> = ({
  stats,
  bookmarkedIds,
  customModels,
  onSaveCustomModel,
  onDeleteCustomModel,
  onLaunchExam,
}) => {
  const [title, setTitle] = useState('Model I');
  const [template, setTemplate] = useState<ReplicaTemplateId>('uqu-paper');
  const [sourceFilter, setSourceFilter] =
    useState<ModelGeneratorConfig['sourceFilter']>('all');
  const [vocabCount, setVocabCount] = useState(15);
  const [grammarCount, setGrammarCount] = useState(12);
  const [passageCount, setPassageCount] = useState(2);
  const [durationMinutes, setDurationMinutes] = useState(60);
  const [shuffle, setShuffle] = useState(true);

  const bookmarkedCount = useMemo(
    () => Object.values(bookmarkedIds).filter(Boolean).length,
    [bookmarkedIds]
  );

  const poolAvailability = useMemo(() => {
    let pool = UNIFIED_LEAKS_BANK;
    if (sourceFilter === 'official-bb') {
      pool = pool.filter((q) =>
        q.sources.some(
          (s) => s.includes('الورقي') || s.includes('Model') || s.includes('بلاكبورد') || s.includes('نواف')
        )
      );
    } else if (sourceFilter === 'cambridge') {
      pool = pool.filter((q) =>
        q.sources.some((s) => s.includes('الوحدة') || s.includes('كامبريدج'))
      );
    } else if (sourceFilter === 'bookmarked') {
      const marked = pool.filter((q) => bookmarkedIds[q.id]);
      if (marked.length > 0) pool = marked;
    }

    const vocabAvail = pool.filter((q) => q.section === 'vocabulary').length;
    const grammarAvail = pool.filter((q) => q.section === 'grammar').length;
    const passagesAvail = ALL_LEAKED_PASSAGES.filter((p) =>
      pool.some((q) => q.passageId === p.id)
    ).length;

    return { vocabAvail, grammarAvail, passagesAvail };
  }, [sourceFilter, bookmarkedIds]);

  const effectiveVocab = Math.min(vocabCount, poolAvailability.vocabAvail);
  const effectiveGrammar = Math.min(grammarCount, poolAvailability.grammarAvail);
  const effectivePassages = Math.min(passageCount, poolAvailability.passagesAvail);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = title.trim() || `نموذج #${customModels.length + 1}`;
    const generated = generateExamModelFromBank({
      title: cleanTitle,
      template,
      vocabCount: effectiveVocab,
      grammarCount: effectiveGrammar,
      passageCount: effectivePassages,
      sourceFilter,
      durationMinutes,
      shuffle,
      bookmarkedIds,
    });

    if (generated.questions.length === 0) return;

    onSaveCustomModel(generated);
    onLaunchExam(generated);
  };

  return (
    <div className="space-y-7">
      {/* 6 Ready Models */}
      <section className="space-y-3">
        <h2 className="text-base font-bold text-slate-900">
          النماذج التجميعية الجاهزة (Model C – H)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PRESET_GENERATED_MODELS.map((model) => {
            const record = stats[model.id];
            return (
              <button
                key={model.id}
                type="button"
                onClick={() => onLaunchExam(model)}
                className="text-right bg-white border border-slate-200 rounded-xl p-4 hover:border-blue-600 transition-colors flex flex-col justify-between gap-3 cursor-pointer group"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 tabular-nums">
                    <span className="font-semibold text-blue-700">
                      {TEMPLATE_LABELS[model.template]}
                    </span>
                    <span>
                      {model.questions.length} سؤالاً · {model.durationMinutes} د
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-blue-700 transition-colors leading-snug">
                    {model.shortTitle}
                  </h3>
                  <p className="text-xs text-slate-500">{model.subtitle}</p>
                </div>

                {record && (
                  <p className="text-xs font-semibold text-emerald-700 tabular-nums">
                    أعلى نتيجة: {record.bestPercent}%
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* Custom Model Builder */}
      <section className="bg-white border border-slate-200 rounded-xl p-5 space-y-5">
        <h2 className="text-base font-bold text-slate-900">إنشاء نموذج جديد</h2>

        <form onSubmit={handleGenerate} className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-6 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label htmlFor="custom-model-title" className="block text-xs font-semibold text-slate-600">
                    الاسم
                  </label>
                  <input
                    id="custom-model-title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:bg-white focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label htmlFor="custom-model-source" className="block text-xs font-semibold text-slate-600">
                    المصدر
                  </label>
                  <select
                    id="custom-model-source"
                    value={sourceFilter}
                    onChange={(e) =>
                      setSourceFilter(e.target.value as ModelGeneratorConfig['sourceFilter'])
                    }
                    className="w-full px-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-800 focus:bg-white focus:border-blue-600 focus:outline-none"
                  >
                    <option value="all">الكل (12 ملفاً)</option>
                    <option value="official-bb">النماذج الورقية + البلاكبورد + أستاذ نواف</option>
                    <option value="repeated">الأكثر تكراراً</option>
                    <option value="cambridge">كامبريدج (U6–U8)</option>
                    <option value="bookmarked" disabled={bookmarkedCount === 0}>
                      المحفوظة ({bookmarkedCount})
                    </option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-slate-600">التصميم</p>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'uqu-paper', icon: FileText },
                      { id: 'blackboard-lms', icon: Monitor },
                      { id: 'mr-mahmoud', icon: Layers },
                    ] as const
                  ).map(({ id, icon: Icon }) => {
                    const active = template === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setTemplate(id)}
                        className={`px-3 py-2.5 rounded-lg border text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer ${
                          active
                            ? 'border-blue-600 bg-blue-50 text-blue-800'
                            : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 shrink-0" />
                        <span>{TEMPLATE_LABELS[id]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-semibold text-slate-600 ml-1">المدة:</span>
                  {[30, 45, 60, 90].map((mins) => (
                    <button
                      key={mins}
                      type="button"
                      onClick={() => setDurationMinutes(mins)}
                      className={`px-2.5 py-1 text-xs font-semibold rounded-md border tabular-nums cursor-pointer ${
                        durationMinutes === mins
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      {mins} د
                    </button>
                  ))}
                </div>

                <label className="inline-flex items-center gap-1.5 text-xs text-slate-700 font-medium cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={shuffle}
                    onChange={(e) => setShuffle(e.target.checked)}
                    className="w-3.5 h-3.5 rounded border-slate-300 text-blue-700"
                  />
                  <Shuffle className="w-3.5 h-3.5 text-slate-500" />
                  <span>عشوائي</span>
                </label>
              </div>
            </div>

            <div className="lg:col-span-6 p-4 rounded-lg bg-slate-50 border border-slate-200/80 space-y-3.5">
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs tabular-nums">
                  <label htmlFor="slider-vocab" className="font-semibold text-slate-800">
                    المفردات
                  </label>
                  <span className="font-mono font-bold text-blue-700">
                    {effectiveVocab} / {poolAvailability.vocabAvail}
                  </span>
                </div>
                <input
                  id="slider-vocab"
                  type="range"
                  min={0}
                  max={poolAvailability.vocabAvail}
                  value={effectiveVocab}
                  onChange={(e) => setVocabCount(Number(e.target.value))}
                  className="w-full accent-blue-700"
                />
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs tabular-nums">
                  <label htmlFor="slider-grammar" className="font-semibold text-slate-800">
                    القواعد
                  </label>
                  <span className="font-mono font-bold text-blue-700">
                    {effectiveGrammar} / {poolAvailability.grammarAvail}
                  </span>
                </div>
                <input
                  id="slider-grammar"
                  type="range"
                  min={0}
                  max={poolAvailability.grammarAvail}
                  value={effectiveGrammar}
                  onChange={(e) => setGrammarCount(Number(e.target.value))}
                  className="w-full accent-blue-700"
                />
              </div>

              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs tabular-nums">
                  <label htmlFor="slider-passages" className="font-semibold text-slate-800">
                    قطع القراءة
                  </label>
                  <span className="font-mono font-bold text-blue-700">
                    {effectivePassages} / {poolAvailability.passagesAvail}
                  </span>
                </div>
                <input
                  id="slider-passages"
                  type="range"
                  min={0}
                  max={poolAvailability.passagesAvail}
                  value={effectivePassages}
                  onChange={(e) => setPassageCount(Number(e.target.value))}
                  className="w-full accent-blue-700"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={effectiveVocab + effectiveGrammar + effectivePassages === 0}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 disabled:opacity-40 transition-colors whitespace-nowrap cursor-pointer disabled:cursor-default"
            >
              <Plus className="w-4 h-4" />
              <span>إنشاء وفتح</span>
            </button>
          </div>
        </form>
      </section>

      {/* Saved Custom Models */}
      {customModels.length > 0 && (
        <section className="space-y-3">
          <h3 className="text-base font-bold text-slate-900">
            النماذج المحفوظة ({customModels.length})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {customModels.map((model) => {
              const record = stats[model.id];
              return (
                <div
                  key={model.id}
                  className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 tabular-nums">
                      <span className="font-semibold text-blue-700">
                        {TEMPLATE_LABELS[model.template]}
                      </span>
                      <span>
                        {model.questions.length} سؤالاً · {model.durationMinutes} د
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-900">{model.title}</h4>
                    <p className="text-xs text-slate-500">{model.subtitle}</p>
                  </div>

                  <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-emerald-700 tabular-nums">
                      {record ? `${record.bestPercent}%` : ''}
                    </span>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onDeleteCustomModel(model.id)}
                        aria-label="حذف"
                        className="p-1.5 text-slate-400 hover:text-red-700 rounded-md hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onLaunchExam(model)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-white bg-blue-700 rounded-md hover:bg-blue-800 cursor-pointer"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        <span>فتح</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
