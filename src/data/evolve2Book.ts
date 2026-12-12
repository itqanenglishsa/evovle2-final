import type { BookSummary } from '../types/book';
import { EVOLVE2_UNITS_1_TO_4 } from './evolve2/units1to4';
import { EVOLVE2_UNITS_5_TO_6 } from './evolve2/units5to6';
import { EVOLVE2_UNITS_7_TO_8 } from './evolve2/units7to8';
import { EVOLVE2_UNITS_9_TO_10 } from './evolve2/units9to10';
import { EVOLVE2_UNITS_11_TO_12 } from './evolve2/units11to12';

export const EVOLVE_2_BOOK: BookSummary = {
  id: 'cambridge-evolve-2',
  title: 'ملخص كتاب Cambridge EVOLVE 2 الشامل',
  subtitle: "Cambridge EVOLVE 2 — Student's Book (CEFR A2)",
  level: 'المستوى التأسيسي المتقدم (CEFR A2)',
  sourceLanguage: 'الإنجليزية — شرح وتلخيص بالعربية',
  overview:
    'مرجع دراسي متكامل يغطي جميع الوحدات الاثنتي عشرة والدروس الستين (1.1 إلى 12.5) من كتاب Cambridge EVOLVE 2 Student’s Book؛ يضم الكلمات والمفردات مع النطق الصوتي والأمثلة المترجمة، وخلاصة القواعد والنطق، وملخصات ونصوص القراءة بأسئلتها النموذجية، وحوارات الاستماع التفاعلية الصوتية مع اختبارات الفهم.',
  isBuiltIn: true,
  isSample: false,
  pdfUrl: '/assets/aistudio/Evolve_2_Student_s_Book__www.languagecentre.ir__83c282e8.pdf',
  createdAt: '2026-01-01T00:00:00.000Z',
  units: [
    ...EVOLVE2_UNITS_1_TO_4,
    ...EVOLVE2_UNITS_5_TO_6,
    ...EVOLVE2_UNITS_7_TO_8,
    ...EVOLVE2_UNITS_9_TO_10,
    ...EVOLVE2_UNITS_11_TO_12,
  ],
};
