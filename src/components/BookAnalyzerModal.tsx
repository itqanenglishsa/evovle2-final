import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  FileText,
  Image as ImageIcon,
  Loader2,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { analyzeBook, fileToBase64, type UploadedFilePayload } from '../services/api';
import type { BookSummary } from '../types/book';

interface BookAnalyzerModalProps {
  isOpen: boolean;
  initialMode: 'new' | 'append';
  activeBookTitle: string;
  onClose: () => void;
  onBookCreated: (book: Omit<BookSummary, 'id' | 'createdAt'>, mode: 'new' | 'append') => void;
}

const MAX_TOTAL_BYTES = 28 * 1024 * 1024; // ~28MB raw files safe for 50MB base64 JSON limit

export const BookAnalyzerModal: React.FC<BookAnalyzerModalProps> = ({
  isOpen,
  initialMode,
  activeBookTitle,
  onClose,
  onBookCreated,
}) => {
  const [mode, setMode] = useState<'new' | 'append'>(initialMode);
  const [bookTitle, setBookTitle] = useState('');
  const [textContent, setTextContent] = useState('');
  const [instructions, setInstructions] = useState('');
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  React.useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setError(null);
    }
  }, [isOpen, initialMode]);

  if (!isOpen) return null;

  const addFiles = (incoming: FileList | File[]) => {
    setError(null);
    const list = Array.from(incoming);
    const allowed = list.filter((f) => {
      const type = f.type.toLowerCase();
      const name = f.name.toLowerCase();
      return (
        type === 'application/pdf' ||
        type.startsWith('image/') ||
        type.startsWith('text/') ||
        name.endsWith('.pdf') ||
        name.endsWith('.txt') ||
        name.endsWith('.md')
      );
    });

    if (allowed.length === 0) {
      setError('يرجى اختيار ملفات بصيغة PDF أو صور صفحات (PNG / JPG / WEBP) أو ملفات نصية TXT.');
      return;
    }

    const next = [...selectedFiles, ...allowed];
    const totalSize = next.reduce((acc, f) => acc + f.size, 0);
    if (totalSize > MAX_TOTAL_BYTES) {
      setError(
        'حجم الملفات المحددة كبير جداً للدفعة الواحدة (الحد الأقصى 28 ميجابايت). يمكنك رفع الوحدات على دفعات واستخدام خيار "إضافة وحدات للكتاب الحالي".'
      );
      return;
    }

    setSelectedFiles(next);
  };

  const removeFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (selectedFiles.length === 0 && textContent.trim().length === 0) {
      setError('يرجى رفع ملف PDF أو صور صفحات من الكتاب، أو لصق نص الوحدات والدروس في المربع أدناه.');
      return;
    }

    setIsAnalyzing(true);
    try {
      const filesPayload: UploadedFilePayload[] = [];
      let extraText = textContent.trim();

      for (const file of selectedFiles) {
        if (file.type.startsWith('text/') || file.name.endsWith('.txt') || file.name.endsWith('.md')) {
          const txt = await file.text();
          extraText = extraText ? `${extraText}\n\n--- ${file.name} ---\n${txt}` : txt;
        } else {
          const base64 = await fileToBase64(file);
          filesPayload.push({
            name: file.name,
            mimeType: file.type || (file.name.endsWith('.pdf') ? 'application/pdf' : 'image/jpeg'),
            data: base64,
          });
        }
      }

      const result = await analyzeBook({
        bookTitle: bookTitle.trim() || undefined,
        instructions: instructions.trim() || undefined,
        textContent: extraText || undefined,
        files: filesPayload.length > 0 ? filesPayload : undefined,
      });

      onBookCreated(result, mode);
      setBookTitle('');
      setTextContent('');
      setInstructions('');
      setSelectedFiles([]);
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'حدث خطأ أثناء تحليل الكتاب.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="analyzer-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-xs overflow-y-auto"
    >
      <div className="w-full max-w-2xl bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden my-8">
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between gap-4">
          <div>
            <h2 id="analyzer-modal-title" className="font-editorial text-2xl font-bold text-slate-900">
              تحليل وتلخيص كتابك الدراسي
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              ارفع ملف PDF للكتاب، أو صوراً لصفحات الوحدات، أو الصق النص لاستخراج المفردات والقراءة والاستماع تلقائياً.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={isAnalyzing}
            aria-label="إغلاق النافذة"
            className="p-2 text-slate-500 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer disabled:opacity-40"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5 max-h-[80vh] overflow-y-auto">
          {/* Mode Segmented Selector */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => setMode('new')}
              disabled={isAnalyzing}
              className={`flex-1 py-2 px-3 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                mode === 'new'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              إنشاء ملخص كتاب جديد
            </button>
            <button
              type="button"
              onClick={() => setMode('append')}
              disabled={isAnalyzing}
              className={`flex-1 py-2 px-3 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                mode === 'append'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              إضافة وحدات إلى «{activeBookTitle.slice(0, 26)}»
            </button>
          </div>

          {/* Drag & Drop File Zone */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-2">
              ملفات الكتاب (PDF أو صور الصفحات أو TXT)
            </label>
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                if (e.dataTransfer.files.length > 0) {
                  addFiles(e.dataTransfer.files);
                }
              }}
              onClick={() => fileInputRef.current?.click()}
              className={`border border-dashed rounded-xl p-6 text-center transition-colors cursor-pointer ${
                isDragging
                  ? 'border-blue-600 bg-blue-50/60'
                  : 'border-slate-300 bg-slate-50/70 hover:border-blue-400 hover:bg-slate-50'
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".pdf,.txt,.md,image/*"
                onChange={(e) => {
                  if (e.target.files && e.target.files.length > 0) {
                    addFiles(e.target.files);
                    e.target.value = '';
                  }
                }}
                className="hidden"
              />
              <Upload className="w-7 h-7 text-blue-700 mx-auto mb-2.5" aria-hidden="true" />
              <p className="text-sm font-semibold text-slate-800">
                اسحب ملف الكتاب هنا أو انقر للاختيار من جهازك
              </p>
              <p className="mt-1 text-xs text-slate-500">
                يدعم PDF، صور صفحات الكتاب (JPG / PNG)، والملفات النصية حتى 28 ميجابايت للدفعة
              </p>
            </div>

            {selectedFiles.length > 0 && (
              <ul className="mt-3 divide-y divide-slate-100 border border-slate-200 rounded-lg bg-white">
                {selectedFiles.map((file, idx) => (
                  <li
                    key={`${file.name}-${idx}`}
                    className="px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      {file.type.startsWith('image/') ? (
                        <ImageIcon className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
                      ) : (
                        <FileText className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
                      )}
                      <span className="font-medium text-slate-800 truncate">{file.name}</span>
                      <span className="text-slate-400 tabular-nums shrink-0">
                        {(file.size / (1024 * 1024)).toFixed(2)} MB
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFile(idx)}
                      disabled={isAnalyzing}
                      aria-label={`إزالة ${file.name}`}
                      className="p-1 text-slate-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Book Title */}
          {mode === 'new' && (
            <div>
              <label htmlFor="book-title-input" className="block text-xs font-semibold text-slate-700 mb-1.5">
                اسم الكتاب (اختياري — يُستخرج تلقائياً إذا تُرك فارغاً)
              </label>
              <input
                id="book-title-input"
                type="text"
                value={bookTitle}
                onChange={(e) => setBookTitle(e.target.value)}
                disabled={isAnalyzing}
                placeholder="مثال: Mega Goal 2.1 أو كتاب اللغة الإنجليزية للصف الثاني الثانوي"
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
              />
            </div>
          )}

          {/* Optional Pasted Text */}
          <div>
            <label htmlFor="book-text-input" className="block text-xs font-semibold text-slate-700 mb-1.5">
              أو الصق نص الكتاب / فهرس الوحدات والدروس مباشرة
            </label>
            <textarea
              id="book-text-input"
              rows={4}
              value={textContent}
              onChange={(e) => setTextContent(e.target.value)}
              disabled={isAnalyzing}
              placeholder="الصق هنا نصوص الوحدات أو الدروس أو الكلمات التي تريد تلخيصها وتنظيمها..."
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600 resize-y"
            />
          </div>

          {/* Custom Instructions */}
          <div>
            <label htmlFor="book-instructions-input" className="block text-xs font-semibold text-slate-700 mb-1.5">
              توجيهات إضافية للتلخيص (اختياري)
            </label>
            <input
              id="book-instructions-input"
              type="text"
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              disabled={isAnalyzing}
              placeholder="مثال: ركّز على جميع مفردات الاختبار النهائي وأضف أسئلة استيعاب إضافية"
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-blue-600"
            />
          </div>

          {/* Error Banner */}
          {error && (
            <div
              role="alert"
              className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-red-800 text-xs flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          {/* Progress Message */}
          {isAnalyzing && (
            <div className="p-4 rounded-lg bg-blue-50 border border-blue-200 text-blue-900 text-xs flex items-center gap-3">
              <Loader2 className="w-5 h-5 animate-spin shrink-0 text-blue-700" aria-hidden="true" />
              <div>
                <p className="font-semibold">جارٍ قراءة الكتاب واستخراج الوحدات والدروس...</p>
                <p className="mt-0.5 text-blue-700">
                  يتم تنظيم الكلمات والمفردات، وملخصات القراءة، ونصوص الاستماع التفاعلية. قد يستغرق ذلك بضع ثوانٍ حسب حجم الملف.
                </p>
              </div>
            </div>
          )}

          {/* Footer Actions */}
          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isAnalyzing}
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer disabled:opacity-50"
            >
              إلغاء
            </button>
            <button
              type="submit"
              disabled={isAnalyzing}
              className="inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer disabled:opacity-60"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>جارٍ التلخيص...</span>
                </>
              ) : (
                <span>بدء التلخيص الشامل</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
