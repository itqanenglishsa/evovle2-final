import type { BookSummary, DialogueLine } from '../types/book';

export interface UploadedFilePayload {
  name: string;
  mimeType: string;
  data: string;
}

export interface AnalyzeBookRequest {
  bookTitle?: string;
  instructions?: string;
  textContent?: string;
  files?: UploadedFilePayload[];
}

// Cache generated WAV data URLs in memory during the session to avoid duplicate TTS requests
const audioCache = new Map<string, string>();

export async function analyzeBook(payload: AnalyzeBookRequest): Promise<Omit<BookSummary, 'id' | 'createdAt'>> {
  const res = await fetch('/api/analyze-book', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'تعذّر تحليل الكتاب، يرجى المحاولة مرة أخرى.');
  }
  if (!data.book || !Array.isArray(data.book.units)) {
    throw new Error('صيغة البيانات المستلمة غير مكتملة. يرجى المحاولة مرة أخرى.');
  }
  return data.book;
}

export async function synthesizeAudio(params: {
  cacheKey: string;
  text?: string;
  dialogue?: Pick<DialogueLine, 'speaker' | 'text'>[];
  voiceName?: string;
  style?: string;
}): Promise<string> {
  const cached = audioCache.get(params.cacheKey);
  if (cached) {
    return cached;
  }

  const res = await fetch('/api/tts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text: params.text,
      dialogue: params.dialogue,
      voiceName: params.voiceName,
      style: params.style,
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.audioBase64) {
    throw new Error(data.error || 'تعذّر توليد المقطع الصوتي حالياً.');
  }

  const audioUrl = `data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`;
  audioCache.set(params.cacheKey, audioUrl);
  return audioUrl;
}

export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const commaIndex = result.indexOf(',');
      resolve(commaIndex >= 0 ? result.slice(commaIndex + 1) : result);
    };
    reader.onerror = () => reject(new Error(`تعذرت قراءة الملف: ${file.name}`));
    reader.readAsDataURL(file);
  });
}
