import { WRITING_TASK_FAYEZ } from './examModels';
import type { WritingFactItem } from '../../types/leakedExam';

export type AnatomyPart = 'all' | 'topic' | 'support' | 'connector' | 'concluding';

export interface AnatomySegment {
  text: string;
  role: Exclude<AnatomyPart, 'all'>;
}

export interface AnatomyRoleDetail {
  id: AnatomyPart;
  buttonLabel: string;
  legendLabel?: string;
  titleEn: string;
  titleAr: string;
  accentClass: string;
  descriptionAr: string;
  examRuleAr: string;
}

export interface GoldenRuleItem {
  id: string;
  number: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  bulletsAr: string[];
  wrongExample: string;
  rightExample: string;
  whyAr: string;
}

export interface ConnectorRow {
  functionAr: string;
  functionEn: string;
  tools: string;
  exampleEn: string;
  exampleAr: string;
}

export interface WritingBasicsQuizItem {
  id: string;
  prompt: string;
  codePrompt?: string;
  options: string[];
  correctIndex: number;
  explanationAr: string;
}

export interface GuidedFactItem extends WritingFactItem {
  sampleSentence: string;
}

export interface WritingTopicData {
  id: string;
  titleAr: string;
  unitLabel: string;
  writingTypeAr: string;
  skillFocusAr: string;
  promptEn: string;
  promptAr: string;
  minWords: number;
  maxWords: number;
  topicSentences: string[];
  usefulConnectors: string[];
  facts: GuidedFactItem[];
  initialScrambledIds: string[];
  modelParagraph: string;
  modelTranslationAr: string;
  tipsAr: string[];
}

export const PARAGRAPH_ANATOMY_SEGMENTS: AnatomySegment[] = [
  {
    text: 'There are many famous actors around the world, and one of them who I like most is Fayez Almalki. ',
    role: 'topic',
  },
  { text: 'He is a very famous comedy actor ', role: 'support' },
  { text: 'who', role: 'connector' },
  {
    text: ' made many famous shows. He was born in Taif in 1969. He started acting in 1985 in theater, ',
    role: 'support',
  },
  { text: 'but later', role: 'connector' },
  { text: ' he acted in TV shows. He acted in many famous TV shows ', role: 'support' },
  { text: 'like', role: 'connector' },
  { text: ' Menahi, ', role: 'support' },
  { text: 'which', role: 'connector' },
  { text: " was about Saudi people's life. He ", role: 'support' },
  { text: 'also', role: 'connector' },
  { text: ' acted in Tash Ma Tash, ', role: 'support' },
  { text: 'and lastly', role: 'connector' },
  { text: ' he made his own show, ', role: 'support' },
  { text: 'which', role: 'connector' },
  { text: ' stopped playing in 2016. ', role: 'support' },
  { text: 'Really, he is a great, talented man.', role: 'concluding' },
];

export const PARAGRAPH_ANATOMY_DETAILS: Record<AnatomyPart, AnatomyRoleDetail> = {
  all: {
    id: 'all',
    buttonLabel: 'عرض البنية كاملة',
    titleEn: 'Complete Paragraph Structure',
    titleAr: 'البنية الكاملة للفقرة النموذجية',
    accentClass: 'text-slate-900',
    descriptionAr:
      'تتكوّن الفقرة الإنجليزية المتماسكة من جملة افتتاحية تعرّف بالموضوع، تليها جمل داعمة مرتّبة زمنياً أو منطقياً ومربوطة بأدوات ربط واضحة، ثم جملة ختامية تلخّص الانطباع العام.',
    examRuleAr:
      'اكتب الفقرة ككتلة نصية واحدة متصلة من اليسار إلى اليمين دون تقسيمها إلى نقاط أو أسطر منفصلة.',
  },
  topic: {
    id: 'topic',
    buttonLabel: 'الجملة الافتتاحية (الموضوع)',
    legendLabel: 'افتتاحية',
    titleEn: 'Topic Sentence',
    titleAr: 'الجملة الافتتاحية (الموضوع)',
    accentClass: 'text-blue-800',
    descriptionAr:
      'تُمهّد للقارئ موضوع الفقرة العام وتحدّد الشخصية أو الفكرة الرئيسية قبل الدخول في التفاصيل أو التواريخ.',
    examRuleAr:
      'لا تبدأ مباشرة بالتفاصيل مثل (Born in 1969)، بل قدّم الموضوع أو الشخصية بجملة كاملة واضحة.',
  },
  support: {
    id: 'support',
    buttonLabel: 'الجمل الداعمة المرتّبة',
    legendLabel: 'تفاصيل داعمة',
    titleEn: 'Supporting Sentences',
    titleAr: 'الجمل الداعمة المرتّبة',
    accentClass: 'text-slate-800',
    descriptionAr:
      'تحوّل رؤوس الأقلام والنقاط المطلوبة إلى جمل إنجليزية كاملة (فاعل + فعل) مرتّبة زمنياً أو منطقياً.',
    examRuleAr:
      'تأكّد من تغطية جميع النقاط المعطاة في السؤال مع إسناد كل جملة بفاعل وفعل وزمن صحيح.',
  },
  connector: {
    id: 'connector',
    buttonLabel: 'أدوات الربط والتسلسل',
    legendLabel: 'أداة ربط',
    titleEn: 'Connectors & Transitions',
    titleAr: 'أدوات الربط والتسلسل',
    accentClass: 'text-amber-800',
    descriptionAr:
      'تربط الجمل ببعضها وتوضح تسلسل الزمن أو الإضافة أو التناقض أو التمثيل لتبدو الفقرة طبيعية ومتماسكة.',
    examRuleAr:
      'استخدم روابط مثل (and, but later, also, like, who, which, and lastly) بدلاً من تكرار جمل مقطّعة.',
  },
  concluding: {
    id: 'concluding',
    buttonLabel: 'الجملة الختامية',
    legendLabel: 'خاتمة',
    titleEn: 'Concluding Sentence',
    titleAr: 'الجملة الختامية',
    accentClass: 'text-emerald-800',
    descriptionAr:
      'تُنهي الفقرة بانطباع عام أو رأي شخصي يلخّص قيمة الموضوع دون إضافة حقيقة جديدة.',
    examRuleAr:
      'تبدأ غالباً بعبارات ختامية قصيرة مثل (Really, ... / In short, ... / Overall, ...).',
  },
};

export const GOLDEN_WRITING_RULES: GoldenRuleItem[] = [
  {
    id: 'sentence-structure',
    number: '01.',
    titleAr: 'بناء الجملة الإنجليزية السليمة (S + V + O)',
    titleEn: 'Complete Sentence Structure',
    summaryAr:
      'أهم قاعدة في الكتابة الإنجليزية أن كل جملة كاملة يجب أن تحتوي على فاعل (Subject) وفعل (Verb)؛ لا يجوز كتابة كلمات متقطعة كما وردت في رؤوس الأقلام بالسؤال.',
    bulletsAr: [
      'حوّل الملاحظة المختصرة (Born - Taif - 1969) إلى جملة كاملة بفاعل وفعل: He was born in Taif in 1969.',
      'تجنّب حذف الضمير (He / She / It / I) أو الفعل المساعد (is / was) عند ترجمة الأفكار من العربية.',
      'ابدأ كل جملة جديدة بفكرة واضحة وتوقّف عند نقطة (.) قبل الانتقال للفكرة التالية.',
    ],
    wrongExample: 'Born in Taif 1969. Started acting 1985.',
    rightExample: 'He was born in Taif in 1969. He started acting in 1985.',
    whyAr: 'أضفنا الفاعل (He) والفعل المساعد (was) وحرف الجر (in) قبل المكان والسنة.',
  },
  {
    id: 'tense-selection',
    number: '02.',
    titleAr: 'اختيار الزمن الصحيح (المضارع مقابل الماضي)',
    titleEn: 'Present vs. Past Tense Consistency',
    summaryAr:
      'تحديد زمن الفقرة يحافظ على تناسق الجمل: نستخدم الماضي البسيط للتواريخ والأحداث المنتهية، والمضارع البسيط للحقائق العامة والعادات ووصف الحاضر.',
    bulletsAr: [
      'مع السنوات الماضية (in 1969 / in 1985 / in 2016) استخدم الماضي البسيط: started, acted, made, was born.',
      'للتعريف بالحقائق الثابتة أو النصائح العامة والمقارنات استخدم المضارع البسيط: is, has, helps, save.',
      'في الرسائل الرسمية اطلب العمل بصيغة مهذبة: I would like to apply for...',
    ],
    wrongExample: 'He start acting in 1985 and act in TV shows later.',
    rightExample: 'He started acting in 1985, and later he acted in TV shows.',
    whyAr: 'لأن الحدث وقع في عام 1985، يجب تصريف الفعلين (started / acted) إلى الماضي البسيط.',
  },
  {
    id: 'capitalization-punctuation',
    number: '03.',
    titleAr: 'الأحرف الكبيرة وعلامات الترقيم',
    titleEn: 'Capitalization & Punctuation',
    summaryAr:
      'الالتزام بالحروف الكبيرة والنقاط والفواصل يرفع درجة جودة الصياغة ويمنع الأخطاء الشكلية الشائعة في الاختبار.',
    bulletsAr: [
      'ابدأ كل جملة بحرف كبير، واكتب الضمير (I) وأسماء الأشخاص والمدن والبلدان والجنسيات والأيام بحرف كبير دائماً.',
      'أنهِ كل جملة مكتملة بنقطة (.)، وتجنّب وضع نقطة قبل جملة غير مكتملة تبدأ بـ (which) أو (who).',
      'ضع فاصلة (,) قبل (but / so) عند ربط جملتين مكتملتين، وبعد أدوات الترتيب مثل (First, / Later, / Finally,).',
    ],
    wrongExample: 'he acted in menahi. Which was about saudi people life',
    rightExample: "He acted in Menahi, which was about Saudi people's life.",
    whyAr: 'بدأنا بحرف كبير في (He) و(Menahi) و(Saudi)، ووصلنا جملة (which) بفاصلة بدلاً من فصلها بنقطة، ووضعنا نقطة في النهاية.',
  },
  {
    id: 'paragraph-format',
    number: '04.',
    titleAr: 'شكل الفقرة الواحدة ونطاق الكلمات (60–80 كلمة)',
    titleEn: 'Single Paragraph Format & Word Count',
    summaryAr:
      'في أسئلة الاختبار يُطلب غالباً كتابة فقرة واحدة متصلة ضمن نطاق محدد (مثل 60–80 كلمة) تشمل جميع المعلومات المعطاة دون إسهاب أو نقص.',
    bulletsAr: [
      'لا تكتب الأفكار في قائمة مرقّمة أو سطر مستقل لكل جملة؛ ادمجها في فقرة واحدة متصلة.',
      'راقب عدد الكلمات بحيث يبقى قريباً من النطاق المطلوب وتأكّد من تضمين كل النقاط المطلوبة في السؤال.',
      'تجنّب تكرار الأسماء نفسها في كل جملة؛ استعمل الضمائر المرجعية (he / it / one / them).',
    ],
    wrongExample: '1. Fayez is famous.\n2. He was born in Taif.\n3. He acted in 1985.',
    rightExample:
      'Fayez Almalki is a famous actor. He was born in Taif in 1969, and he started acting in 1985.',
    whyAr: 'الفقرة المتصلة المدمجة بالروابط هي الشكل المطلوب في اختبارات الكتابة بدلاً من النقاط المرقّمة.',
  },
];

export const CONNECTORS_BANK_ROWS: ConnectorRow[] = [
  {
    functionAr: 'الترتيب الزمني والتسلسل',
    functionEn: 'Time & Sequence',
    tools: 'First, · Then, · Later, · After that, · Finally, · and lastly',
    exampleEn: 'First, he acted in theater, and later he moved to TV shows.',
    exampleAr: 'أولاً مثّل في المسرح، ولاحقاً انتقل إلى البرامج التلفزيونية.',
  },
  {
    functionAr: 'الإضافة وربط الأفكار',
    functionEn: 'Adding Information',
    tools: 'and · also · too · as well · in addition',
    exampleEn: 'He also acted in Tash Ma Tash and made his own show.',
    exampleAr: 'كما مثّل في طاش ما طاش وأنتج برنامجه الخاص.',
  },
  {
    functionAr: 'المقابلة والتحوّل',
    functionEn: 'Contrast & Shift',
    tools: 'but · but later · however · whereas',
    exampleEn: 'He started in theater, but later he became famous on TV.',
    exampleAr: 'بدأ في المسرح، ولكن لاحقاً اشتهر على التلفزيون.',
  },
  {
    functionAr: 'الوصل وإعطاء الأمثلة',
    functionEn: 'Relative & Examples',
    tools: 'who · which · like · for example · such as · one / them',
    exampleEn: "He acted in shows like Menahi, which was about Saudi people's life.",
    exampleAr: 'مثّل في أعمال مثل مناحي الذي كان يدور حول حياة الناس في السعودية.',
  },
];

export const WRITING_BASICS_QUIZ: WritingBasicsQuizItem[] = [
  {
    id: 'bq-1',
    prompt: 'ما الوظيفة الأساسية للجملة الأولى في الفقرة (Topic Sentence)؟',
    options: [
      'التعريف بموضوع الفقرة العام وتمهيد القارئ قبل الدخول في التفاصيل',
      'ذكر آخر تاريخ في حياة الشخصية فقط',
      'تعداد كل التواريخ والأسماء في جملة واحدة',
      'كتابة رأي ختامي يغلق الفقرة مباشرة',
    ],
    correctIndex: 0,
    explanationAr:
      'الجملة الافتتاحية (Topic Sentence) تعرّف القارئ بالموضوع الرئيسي للفقرة قبل الدخول في التفاصيل الداعمة.',
  },
  {
    id: 'bq-2',
    prompt: 'أي جملة تحوّل الملاحظة «Born - Taif - 1969» إلى جملة إنجليزية صحيحة تماماً؟',
    options: [
      'He was born in Taif in 1969.',
      'He born in Taif 1969.',
      'Born in Taif in 1969.',
      'He is born at Taif in 1969.',
    ],
    correctIndex: 0,
    explanationAr:
      'الصياغة الصحيحة تحتاج إلى فاعل (He) والفعل المبني للمجهول في الماضي (was born) وحرف الجر (in) قبل المكان والسنة.',
  },
  {
    id: 'bq-3',
    prompt: 'اختر أداة الربط الأنسب لإكمال الجملة التالية:',
    codePrompt: 'He started acting in theater in 1985, __________ he acted in TV shows.',
    options: ['but later', 'because', 'before', 'or'],
    correctIndex: 0,
    explanationAr:
      'نستخدم (but later) للدلالة على الانتقال الزمني والتحوّل من مرحلة المسرح إلى مرحلة البرامج التلفزيونية.',
  },
  {
    id: 'bq-4',
    prompt: 'أي جملة تخلو تماماً من أخطاء الأحرف الكبيرة وعلامات الترقيم؟',
    options: [
      "He acted in Menahi, which was about Saudi people's life.",
      "he acted in menahi which was about saudi people's life",
      "He acted in Menahi. Which was about saudi people's life.",
      "He Acted In Menahi, Which Was About Saudi People's Life",
    ],
    correctIndex: 0,
    explanationAr:
      'تبدأ الجملة بحرف كبير في (He) وأسماء العلم (Menahi / Saudi)، وتُربط عبارة (which) بفاصلة مع نقطة في نهاية الجملة.',
  },
  {
    id: 'bq-5',
    prompt: 'أي جملة تصلح كجملة ختامية (Concluding Sentence) لفقرة عن فايز المالكي؟',
    options: [
      'Really, he is a great and talented actor.',
      'He was born in Taif in 1969.',
      'First, he started acting in theater.',
      'Born - Taif - 1969.',
    ],
    correctIndex: 0,
    explanationAr:
      'الجملة الختامية تعطي انطباعاً عاماً أو تقييماً نهائياً يلخّص الفقرة دون سرد تفاصيل زمنية جديدة.',
  },
];

// ─── 8 Writing Topics (Exam Expected + 7 Authentic Topics from EVOLVE 2) ───────

const FAYEZ_SAMPLE_SENTENCES: Record<string, string> = {
  f1: 'Fayez Almalki is a very famous Saudi comedy actor who has appeared in many popular shows.',
  f2: 'He was born in Taif in 1969.',
  f3: 'He started his acting career in 1985.',
  f4: 'At first, he worked in theater.',
  f5: 'Later, he moved to acting in television shows.',
  f6: 'He became famous for the character Menahi, which showed the daily life of Saudi people.',
  f7: 'He also acted in the well-known series Tash Ma Tash.',
  f8: 'After that, he made his own TV show.',
  f9: 'However, the show stopped playing in 2016.',
};

export const WRITING_TOPICS: WritingTopicData[] = [
  {
    id: 'fayez-almalki',
    titleAr: 'السيرة الذاتية: فايز المالكي (سؤال الاختبار المتوقع)',
    unitLabel: 'نموذج الاختبار المتوقع · مراجعة الوحدة 5',
    writingTypeAr: 'سيرة ذاتية (Biography)',
    skillFocusAr: 'الماضي البسيط والترتيب الزمني للأحداث (in 1969 / At first / Later / also / in 2016)',
    promptEn: WRITING_TASK_FAYEZ.promptEn,
    promptAr:
      'رتّب الأفكار التسع زمنياً ثم اكتب فقرة متماسكة (60–80 كلمة) عن الفنان فايز المالكي تشمل جميع المعلومات المعطاة.',
    minWords: WRITING_TASK_FAYEZ.minWords,
    maxWords: WRITING_TASK_FAYEZ.maxWords,
    topicSentences: [
      'There are many famous actors around the world, and one of the most popular comedy actors in Saudi Arabia is Fayez Almalki.',
      'Fayez Almalki is a well-known Saudi comedy actor who has starred in many successful shows.',
    ],
    usefulConnectors: ['He was born in', 'In 1985, he started', 'At first,', 'Later,', 'He also acted in', 'Finally,'],
    facts: WRITING_TASK_FAYEZ.facts.map((fact) => ({
      ...fact,
      sampleSentence: FAYEZ_SAMPLE_SENTENCES[fact.id] || '',
    })),
    initialScrambledIds: WRITING_TASK_FAYEZ.initialScrambledIds,
    modelParagraph: WRITING_TASK_FAYEZ.modelParagraph,
    modelTranslationAr: WRITING_TASK_FAYEZ.modelTranslationAr,
    tipsAr: WRITING_TASK_FAYEZ.tipsAr,
  },
  {
    id: 'u1-formal-email',
    titleAr: 'رسالة بريد إلكتروني رسمية للتقديم على وظيفة',
    unitLabel: 'الوحدة 1 · درس 1.4',
    writingTypeAr: 'بريد إلكتروني رسمي (Formal Email)',
    skillFocusAr: 'الأسلوب الرسمي (I would like...) والحروف الكبيرة (Capitalization) وخاتمة الرسالة المهذبة',
    promptEn:
      'Write a short formal email (55–75 words) applying for a part-time summer job at a local restaurant or café. Include ALL the following information:',
    promptAr:
      'اكتب رسالة بريد إلكتروني رسمية قصيرة (55–75 كلمة) للتقديم على عمل صيفي بدوام جزئي في مطعم أو مقهى، مع الالتزام بالأسلوب الرسمي والحروف الكبيرة.',
    minWords: 55,
    maxWords: 75,
    topicSentences: [
      'Dear Mr. Cooper, I am writing to apply for the summer job at your restaurant.',
      'Dear Hiring Manager, I would like to apply for a part-time job at your café this summer.',
    ],
    usefulConnectors: ['Dear Mr. Cooper,', 'I would like to', 'I am available', 'For example,', 'Thank you for', 'Best wishes,'],
    facts: [
      {
        id: 'u1-f1',
        correctOrder: 1,
        promptText: 'Formal greeting (Dear Mr./Ms. ...)',
        hintAr: 'التحية الرسمية باسم المدير أو صاحب العمل',
        keywords: ['dear'],
        sampleSentence: 'Dear Mr. Cooper,',
      },
      {
        id: 'u1-f2',
        correctOrder: 2,
        promptText: 'Who you are (student / classmate)',
        hintAr: 'التعريف بنفسك (اسمك ودراستك)',
        keywords: ['name', 'student', 'am'],
        sampleSentence: 'My name is Nawaf Almalki, and I am a university student.',
      },
      {
        id: 'u1-f3',
        correctOrder: 3,
        promptText: 'Polite request (I would like a summer job)',
        hintAr: 'طلب الوظيفة بصيغة مهذبة (I would like...)',
        keywords: ['would like', 'apply', 'job'],
        sampleSentence: 'I would like to apply for a summer job at your restaurant.',
      },
      {
        id: 'u1-f4',
        correctOrder: 4,
        promptText: 'Skills and experience (cooking / friendly / hard-working)',
        hintAr: 'مهاراتك وخبراتك المناسبة للعمل',
        keywords: ['cook', 'experience', 'friendly', 'hard', 'skills'],
        sampleSentence: 'I enjoy cooking, and I am friendly and hard-working with customers.',
      },
      {
        id: 'u1-f5',
        correctOrder: 5,
        promptText: 'When you can work (July and August / evenings)',
        hintAr: 'الأوقات التي يمكنك العمل فيها',
        keywords: ['summer', 'july', 'august', 'available', 'week'],
        sampleSentence: 'I am available every day in July and August.',
      },
      {
        id: 'u1-f6',
        correctOrder: 6,
        promptText: 'Polite closing + full name (Best wishes)',
        hintAr: 'الخاتمة المهذبة متبوعة باسمك الكامل',
        keywords: ['best wishes', 'sincerely', 'all the best', 'regards'],
        sampleSentence: 'Thank you for your time. Best wishes, Nawaf Almalki',
      },
    ],
    initialScrambledIds: ['u1-f3', 'u1-f1', 'u1-f5', 'u1-f2', 'u1-f6', 'u1-f4'],
    modelParagraph:
      'Dear Mr. Cooper, My name is Nawaf Almalki, and I am a university student in Riyadh. I would like to apply for a summer job at your restaurant. I love cooking healthy meals for my family, and I am very friendly and hard-working. I am available to work full-time in July and August. Thank you for considering my application. Best wishes, Nawaf Almalki',
    modelTranslationAr:
      'عزيزي السيد كوبر، اسمي نواف المالكي، وأنا طالب جامعي في الرياض. أود التقدم بطلب للحصول على وظيفة صيفية في مطعمكم. أحب طهي الوجبات الصحية لعائلتي، وأنا ودود ومجتهد جداً في العمل. أنا متاح للعمل بدوام كامل خلال شهري يوليو وأغسطس. شكراً لاهتمامكم بطلبي. أطيب الأمنيات، نواف المالكي.',
    tipsAr: [
      'ابدأ بتحية رسمية تنتهي بفاصلة مثل (Dear Mr. Cooper,).',
      'استبدل عبارة (I want) بعبارة (I would like to apply for...).',
      'انتبه للحروف الكبيرة في الضمير I وأسماء المدن والشهور.',
      'اختم برسالة مهذبة مثل (Best wishes,) متبوعة باسمك الكامل.',
    ],
  },
  {
    id: 'u3-bike-city',
    titleAr: 'التنقل بالدراجة وبرامج اللياقة في مدينتك',
    unitLabel: 'الوحدة 3 · درس 3.4',
    writingTypeAr: 'فقرة وصفية وتعليقات (Descriptive Paragraph)',
    skillFocusAr: 'الروابط الأساسية الثلاثة: الإضافة (and)، التناقض (but)، والنتيجة (so)',
    promptEn:
      'Write a short paragraph (55–75 words) about riding bikes or walking in your city. Use and, but, and so to connect your ideas. Include ALL the following information:',
    promptAr:
      'اكتب فقرة قصيرة (55–75 كلمة) عن ركوب الدراجات أو المشي في مدينتك مستخدماً الروابط (and / but / so) لربط الأفكار.',
    minWords: 55,
    maxWords: 75,
    topicSentences: [
      'Riding a bike is becoming a popular way to move around in my city.',
      'Many people in my city want to stay healthy and avoid heavy traffic.',
    ],
    usefulConnectors: ['and', 'but', 'so', 'For example,', 'In addition,', 'In short,'],
    facts: [
      {
        id: 'u3-f1',
        correctOrder: 1,
        promptText: 'Topic: bikes / walking popular in city',
        hintAr: 'الجملة الافتتاحية: أهمية الدراجات أو المشي في المدينة',
        keywords: ['bike', 'bicycle', 'walk', 'city'],
        sampleSentence: 'Riding a bike is a healthy and popular activity in many cities today.',
      },
      {
        id: 'u3-f2',
        correctOrder: 2,
        promptText: 'Two benefits using "and" (healthy and cheap)',
        hintAr: 'فائدتان باستخدام أداة الإضافة (and)',
        keywords: ['and', 'healthy', 'cheap', 'fast'],
        sampleSentence: 'Bike riding is cheap and good for your health.',
      },
      {
        id: 'u3-f3',
        correctOrder: 3,
        promptText: 'One problem using "but" (hot weather / busy streets)',
        hintAr: 'مشكلة أو تحدٍّ باستخدام أداة التناقض (but)',
        keywords: ['but'],
        sampleSentence: 'It is fun to ride outside, but the summer weather is very hot and streets are busy.',
      },
      {
        id: 'u3-f4',
        correctOrder: 4,
        promptText: 'Solution or result using "so" (ride in the evening / parks)',
        hintAr: 'الحل أو النتيجة باستخدام (so)',
        keywords: ['so'],
        sampleSentence: 'The weather is cool at night, so many people ride their bikes in parks after sunset.',
      },
      {
        id: 'u3-f5',
        correctOrder: 5,
        promptText: 'City bike lanes or fitness clubs',
        hintAr: 'إشارة إلى مسارات الدراجات أو الأندية المجتمعية',
        keywords: ['park', 'lane', 'track', 'path', 'program'],
        sampleSentence: 'Now, the city is building new bike paths for families and students.',
      },
      {
        id: 'u3-f6',
        correctOrder: 6,
        promptText: 'Concluding sentence: good for health and city',
        hintAr: 'جملة ختامية تلخص فائدة الرياضة والتنقل الصحي',
        keywords: ['everyone', 'great', 'better', 'life', 'fitness'],
        sampleSentence: 'In short, cycling makes our city cleaner and helps everyone stay fit.',
      },
    ],
    initialScrambledIds: ['u3-f3', 'u3-f1', 'u3-f5', 'u3-f2', 'u3-f6', 'u3-f4'],
    modelParagraph:
      'Riding a bike is a wonderful way to travel and exercise in my city. It is cheap, fast, and very healthy for the body. Cycling in the afternoon is difficult, but the weather becomes pleasant in the evening. Therefore, many people ride in public parks, so they can enjoy fresh air safely. New bike paths are also opening across neighborhoods. In short, cycling helps everyone stay fit and active.',
    modelTranslationAr:
      'يُعد ركوب الدراجة وسيلة رائعة للتنقل وممارسة الرياضة في مدينتي. فهو رخيص وسريع وصحي جداً للجسم. القيادة في الظهيرة صعبة، لكن الطقس يصبح لطيفاً في المساء. لذلك يركب كثيرون الدراجات في الحدائق العامة كي يستمتعوا بالهواء النقي بأمان. كما تُفتتح مسارات جديدة للدراجات في الأحياء. باختصار، تساعد الدراجات الجميع على البقاء بصحة ونشاط.',
    tipsAr: [
      'احرص على توظيف الروابط الثلاثة (and للإضافة، but للتناقض، so للنتيجة) داخل الفقرة.',
      'ضع فاصلة قبل (but) و(so) عندما تربطان بين جملتين مكتملتين.',
      'تأكد من وجود جملة افتتاحية وجملة ختامية واضحة.',
    ],
  },
  {
    id: 'u5-first-impressions',
    titleAr: 'يوم لا يُنسى وانطباعي الأول في مكان جديد',
    unitLabel: 'الوحدة 5 · درس 5.4 و 5.1',
    writingTypeAr: 'سرد قصة شخصية (Personal Narrative)',
    skillFocusAr: 'الماضي البسيط للأفعال المنتظمة والشاذة + تعبيرات الإضافة (also / too)',
    promptEn:
      'Write a short paragraph (60–80 words) about your first day at university, a new job, or in a new city. Use the simple past tense and include ALL the following information:',
    promptAr:
      'اكتب فقرة قصيرة (60–80 كلمة) عن يومك الأول في الجامعة أو العمل أو في مدينة جديدة باستخدام زمن الماضي البسيط.',
    minWords: 60,
    maxWords: 80,
    topicSentences: [
      'I will never forget my first day at university three years ago.',
      'My first trip to a new city was an unforgettable experience.',
    ],
    usefulConnectors: ['First,', 'When I arrived,', 'At first,', 'Later,', 'also', 'too.', 'In the end,'],
    facts: [
      {
        id: 'u5-f1',
        correctOrder: 1,
        promptText: 'When and where you went (last year / university / city)',
        hintAr: 'تحديد الزمان والمكان في الماضي',
        keywords: ['went', 'first day', 'ago', 'last', 'in'],
        sampleSentence: 'Last September, I had my first day at university in Jeddah.',
      },
      {
        id: 'u5-f2',
        correctOrder: 2,
        promptText: 'First impression and feelings (nervous / strange / crowded)',
        hintAr: 'شعورك وانطباعك الأول عند الوصول',
        keywords: ['nervous', 'afraid', 'strange', 'crowded', 'excited', 'felt'],
        sampleSentence: 'When I arrived in the morning, the campus was huge and I felt a little nervous.',
      },
      {
        id: 'u5-f3',
        correctOrder: 3,
        promptText: 'What happened first (met teacher / got lost / weather)',
        hintAr: 'أول موقف مررت به (لقاء أستاذ، ضياع الطريق، الطقس)',
        keywords: ['met', 'saw', 'walked', 'class', 'lost'],
        sampleSentence: 'At first, I could not find my classroom, and everyone seemed in a hurry.',
      },
      {
        id: 'u5-f4',
        correctOrder: 4,
        promptText: 'Positive change (friendly classmate / helpful person)',
        hintAr: 'نقطة التحول الإيجابية (مساعدة زميل أو شخص ودود)',
        keywords: ['friendly', 'helped', 'smiled', 'student', 'friend'],
        sampleSentence: 'Then a friendly student smiled at me and showed me the way to my room.',
      },
      {
        id: 'u5-f5',
        correctOrder: 5,
        promptText: 'Another good thing using "also" or "too"',
        hintAr: 'تفصيل إيجابي إضافي مع استخدام also أو too',
        keywords: ['also', 'too', 'as well'],
        sampleSentence: 'The teacher was also very kind, and my classmates were helpful too.',
      },
      {
        id: 'u5-f6',
        correctOrder: 6,
        promptText: 'How the day ended (happy / fresh start)',
        hintAr: 'ختام اليوم وشعورك النهائي بالاطمئنان',
        keywords: ['happy', 'great', 'start', 'end', 'relaxed'],
        sampleSentence: 'By the end of the day, I felt happy and ready for a fresh start.',
      },
    ],
    initialScrambledIds: ['u5-f4', 'u5-f1', 'u5-f3', 'u5-f6', 'u5-f2', 'u5-f5'],
    modelParagraph:
      'I will never forget my first day at university last September. When I arrived on campus, everything looked huge and crowded, so I felt nervous. At first, I could not find my English classroom. However, a friendly student smiled and walked with me to the building. My teacher was also very kind, and the lesson was interesting too. By the end of the day, I felt confident and excited about my fresh start.',
    modelTranslationAr:
      'لن أنسى أبداً يومي الأول في الجامعة في سبتمبر الماضي. عندما وصلت إلى الحرم الجامعي بدا كل شيء ضخماً ومزدحماً، لذا شعرت بالتوتر. في البداية لم أستطع العثور على قاعة اللغة الإنجليزية. ولكن طالباً ودوداً ابتسم وسار معي إلى المبنى. كما كان أستاذي لطيفاً جداً، وكان الدرس ممتعاً أيضاً. وفي نهاية اليوم شعرت بالثقة والحماس لبدايتي الجديدة.',
    tipsAr: [
      'حوّل جميع الأفعال إلى الماضي البسيط (arrived / felt / smiled / walked / was).',
      'استخدم التسلسل المنطقي للمشاعر: التوتر في البداية ← التحول الإيجابي ← الارتياح في الخاتمة.',
      'وظّف (also) قبل الفعل أو بعد (was/were) و(too) في نهاية الجملة.',
    ],
  },
  {
    id: 'u6-saving-money',
    titleAr: 'نصائح عملية للتسوق بذكاء وتوفير المال',
    unitLabel: 'الوحدة 6 · درس 6.4',
    writingTypeAr: 'مقال نصائح عملية (Advice List / Paragraph)',
    skillFocusAr: 'تجنب تكرار الأسماء باستخدام الضمائر المرجعية (one / them)',
    promptEn:
      'Write a short paragraph (55–75 words) giving practical tips to students on how to shop smartly and save money. Use "one" and "them" at least once to avoid repeating nouns:',
    promptAr:
      'اكتب فقرة قصيرة (55–75 كلمة) تقدّم فيها نصائح ذكية للطلاب حول التسوق وتوفير المال، مع استخدام الضميرين (one) و(them) لمنع التكرار.',
    minWords: 55,
    maxWords: 75,
    topicSentences: [
      'Students can save a lot of money every month by changing small shopping habits.',
      'Smart shopping helps young people control their budget and save money easily.',
    ],
    usefulConnectors: ['First,', 'Second,', 'Also,', 'Instead,', 'them', 'one', 'Finally,'],
    facts: [
      {
        id: 'u6-f1',
        correctOrder: 1,
        promptText: 'Topic: saving money on everyday shopping',
        hintAr: 'الجملة الافتتاحية حول أهمية التوفير في المشتريات اليومية',
        keywords: ['save', 'money', 'shop', 'student'],
        sampleSentence: 'University students can save a lot of money by shopping smartly every day.',
      },
      {
        id: 'u6-f2',
        correctOrder: 2,
        promptText: 'Tip 1: make a shopping list before going',
        hintAr: 'النصيحة الأولى: إعداد قائمة مشتريات قبل التسوق وعدم الذهاب جائعاً',
        keywords: ['list', 'hungry', 'plan', 'before'],
        sampleSentence: 'First, always write a shopping list before you go to the store.',
      },
      {
        id: 'u6-f3',
        correctOrder: 3,
        promptText: 'Tip 2: use "one" (new shirt / old one, or coffee / make one at home)',
        hintAr: 'النصيحة الثانية مع استخدام (one) للمفرد بدلاً من تكرار الاسم',
        keywords: ['one'],
        sampleSentence: 'If you want a cup of coffee, make one at home instead of buying it every morning.',
      },
      {
        id: 'u6-f4',
        correctOrder: 4,
        promptText: 'Tip 3: use "them" (snacks / clothes / apps — compare prices)',
        hintAr: 'النصيحة الثالثة مع استخدام (them) للجمع لمقارنة الأسعار أو الخصومات',
        keywords: ['them'],
        sampleSentence: 'Compare prices online and wait for sales before you buy them.',
      },
      {
        id: 'u6-f5',
        correctOrder: 5,
        promptText: 'Concluding sentence: small steps save a lot over time',
        hintAr: 'خاتمة توضح أثر الخطوات البسيطة في التوفير على المدى الطويل',
        keywords: ['month', 'year', 'future', 'habit', 'easily'],
        sampleSentence: 'In conclusion, these simple habits will help you save money for your future goals.',
      },
    ],
    initialScrambledIds: ['u6-f3', 'u6-f1', 'u6-f5', 'u6-f2', 'u6-f4'],
    modelParagraph:
      'Students can save a lot of money every month with a few smart shopping habits. First, always make a shopping list and never go to the grocery store hungry. Second, instead of buying an expensive coffee every morning, make one at home. Also, check prices for clothes or snacks online and wait for sales before you buy them. Finally, follow these simple steps to protect your budget.',
    modelTranslationAr:
      'يمكن للطلاب توفير الكثير من المال كل شهر باتباع بعض عادات التسوق الذكية. أولاً، اكتب دائماً قائمة مشتريات ولا تذهب إلى البقالة وأنت جائع. ثانياً، بدلاً من شراء قهوة باهظة الثمن كل صباح، حضّر واحداً (كوباً) في المنزل. كذلك تحقّق من أسعار الملابس أو الوجبات الخفيفة عبر الإنترنت وانتظر التخفيضات قبل شرائها. وأخيراً، اتبع هذه الخطوات البسيطة لحماية ميزانيتك.',
    tipsAr: [
      'استخدم (one) لتشير إلى اسم مفرد ذُكر للتو (مثل: a coffee → make one).',
      'استخدم (them) لتشير إلى اسم جمع ذُكر للتو (مثل: snacks / clothes → buy them).',
      'اجعل الأفعال بصيغة النصيحة المباشرة (make / check / wait).',
    ],
  },
  {
    id: 'u7-food-opinion',
    titleAr: 'رأي أكاديمي: الطعام الصحي ومستقبل الغذاء',
    unitLabel: 'الوحدة 7 · درس 7.4',
    writingTypeAr: 'فقرة إبداء رأي (Opinion Paragraph)',
    skillFocusAr: 'عبارات الرأي الرسمية وشبه الرسمية (From my point of view / It seems to me that) وتقديم الدليل',
    promptEn:
      'Write a short opinion paragraph (60–80 words) about healthy eating or plant-based food like Impossible Foods. Use formal opinion phrases and include ALL the following information:',
    promptAr:
      'اكتب فقرة رأي (60–80 كلمة) حول الطعام الصحي أو بدائل اللحوم النباتية مثل شركة Impossible Foods باستخدام تعبيرات الرأي الرسمية.',
    minWords: 60,
    maxWords: 80,
    topicSentences: [
      'From my point of view, changing how we produce and choose food is very important for our future.',
      'It seems to me that healthy and plant-based foods offer great benefits for both people and the planet.',
    ],
    usefulConnectors: ['From my point of view,', 'It seems to me that', 'First,', 'In addition,', 'However,', 'To conclude,'],
    facts: [
      {
        id: 'u7-f1',
        correctOrder: 1,
        promptText: 'Clear opinion using formal phrase (From my point of view / It seems to me)',
        hintAr: 'إبداء رأيك بعبارة رسمية واضحة في الجملة الأولى',
        keywords: ['point of view', 'seems to me', 'believe', 'opinion'],
        sampleSentence: 'From my point of view, plant-based food is a smart solution for the future.',
      },
      {
        id: 'u7-f2',
        correctOrder: 2,
        promptText: 'Reason 1: environmental impact (land and water)',
        hintAr: 'السبب الأول: تقليل استهلاك الأراضي والمياه وحماية البيئة',
        keywords: ['environment', 'planet', 'water', 'land', 'animal'],
        sampleSentence: 'Raising animals uses a lot of Earth’s land and fresh water, so plant food helps protect nature.',
      },
      {
        id: 'u7-f3',
        correctOrder: 3,
        promptText: 'Reason 2: health and taste (healthy, delicious, heme)',
        hintAr: 'السبب الثاني: الفائدة الصحية والمذاق الجيد',
        keywords: ['health', 'healthy', 'delicious', 'taste', 'burger'],
        sampleSentence: 'In addition, companies like Impossible Foods make delicious burgers that taste like real meat.',
      },
      {
        id: 'u7-f4',
        correctOrder: 4,
        promptText: 'Counter-point or balance using "However"',
        hintAr: 'وجهة نظر متوازنة (السعر أو التعود على الطعم التقليدي) مع However',
        keywords: ['however', 'expensive', 'traditional', 'some people'],
        sampleSentence: 'However, some people still prefer traditional dishes and worry about the price.',
      },
      {
        id: 'u7-f5',
        correctOrder: 5,
        promptText: 'Conclusion: worth trying for a better future',
        hintAr: 'خاتمة تلخص رأيك وتدعو لتجربة الخيارات الصحية',
        keywords: ['future', 'try', 'conclude', 'worth', 'balance'],
        sampleSentence: 'To conclude, adding more plant-based meals to our diet is good for our health and our world.',
      },
    ],
    initialScrambledIds: ['u7-f3', 'u7-f1', 'u7-f4', 'u7-f2', 'u7-f5'],
    modelParagraph:
      'From my point of view, plant-based food is an important step toward a healthier future. First, traditional meat production uses half of our land and a quarter of our fresh water, so plant alternatives protect the environment. It also seems to me that companies like Impossible Foods prove healthy food can still be delicious. However, some people still prefer traditional meals. To conclude, trying more plant-based dishes benefits both our health and our planet.',
    modelTranslationAr:
      'من وجهة نظري، يُعد الغذاء النباتي خطوة مهمة نحو مستقبل أكثر صحة. أولاً، يستهلك إنتاج اللحوم التقليدي نصف أراضينا وربع مياهنا العذبة، لذا تحمي البدائل النباتية البيئة. كما يبدو لي أن شركات مثل Impossible Foods تثبت أن الطعام الصحي يمكن أن يكون لذيذاً أيضاً. ومع ذلك، لا يزال بعض الناس يفضلون الوجبات التقليدية. وختاماً، فإن تجربة المزيد من الأطباق النباتية تفيد صحتنا وكوكبنا معاً.',
    tipsAr: [
      'استخدم عبارات الرأي الرسمية من الدرس 7.4: (From my point of view / It seems to me that).',
      'ادعم رأيك بحقيقة من النص (استهلاك 50% من الأرض و25% من المياه).',
      'أظهر توازناً في الرأي باستخدام (However,) قبل الخاتمة.',
    ],
  },
  {
    id: 'u8-travel-advice',
    titleAr: 'منتدى النصائح: كيف تعيش أو تسافر في بلد جديد',
    unitLabel: 'الوحدة 8 · درس 8.4',
    writingTypeAr: 'مقال نصائح للسفر (Travel & Living Abroad Advice)',
    skillFocusAr: 'صيغ النصيحة المهذبة (Try to... / It’s a good idea to... / Don’t forget to...)',
    promptEn:
      'Write a helpful comment or short paragraph (55–75 words) giving advice to someone moving to a new country or planning a trip abroad. Include ALL the following information:',
    promptAr:
      'اكتب تعليقاً أو فقرة نصائح (55–75 كلمة) لشخص مسافر أو مقبل على العيش في بلد جديد باستخدام أساليب النصيحة من الوحدة الثامنة.',
    minWords: 55,
    maxWords: 75,
    topicSentences: [
      'Moving to a new country can be exciting, and a few simple tips can help you feel at home.',
      'If you are planning to live abroad, there are several helpful steps you should follow.',
    ],
    usefulConnectors: ['First, try to', "It's a good idea to", 'Also,', "Don't forget to", 'Finally,'],
    facts: [
      {
        id: 'u8-f1',
        correctOrder: 1,
        promptText: 'Welcome & topic: living or traveling in a new country',
        hintAr: 'افتتاحية ترحيبية بموضوع السفر أو العيش بالخارج',
        keywords: ['country', 'abroad', 'travel', 'new', 'trip'],
        sampleSentence: 'Living in a new country is an exciting adventure, especially if you prepare well.',
      },
      {
        id: 'u8-f2',
        correctOrder: 2,
        promptText: 'Advice 1: learn basic words and culture before going',
        hintAr: 'النصيحة الأولى: تعلم كلمات أساسية وعادات البلد',
        keywords: ['learn', 'language', 'words', 'culture'],
        sampleSentence: "First, it's a good idea to learn some basic words in the local language.",
      },
      {
        id: 'u8-f3',
        correctOrder: 3,
        promptText: 'Advice 2: join a club / talk to local people',
        hintAr: 'النصيحة الثانية: الانضمام لنادٍ أو التحدث مع السكان المحليين لتكوين صداقات',
        keywords: ['club', 'friends', 'people', 'local', 'join'],
        sampleSentence: 'Try to join a language club or a sports team so you can meet friendly local people.',
      },
      {
        id: 'u8-f4',
        correctOrder: 4,
        promptText: 'Advice 3: try local food and use public transport',
        hintAr: 'النصيحة الثالثة: تجربة الطعام المحلي واستكشاف المدينة بالمواصلات العامة',
        keywords: ['food', 'bus', 'train', 'explore', 'map'],
        sampleSentence: "Also, don't be afraid to try local food and explore neighborhoods by bus or train.",
      },
      {
        id: 'u8-f5',
        correctOrder: 5,
        promptText: 'Closing encouragement: enjoy your stay',
        hintAr: 'جملة تشجيعية ختامية للمسافر',
        keywords: ['enjoy', 'time', 'experience', 'luck', 'home'],
        sampleSentence: 'Be patient with yourself, and you will soon feel right at home!',
      },
    ],
    initialScrambledIds: ['u8-f4', 'u8-f2', 'u8-f1', 'u8-f5', 'u8-f3'],
    modelParagraph:
      "Moving to a new country is a wonderful adventure if you follow a few simple tips. First, it's a good idea to learn basic phrases in the local language before you arrive. Also, try to join a club or volunteer group to make new friends quickly. Don't forget to explore the city by public transport and taste the local food. Be open-minded, and you will soon feel right at home.",
    modelTranslationAr:
      'الانتقال إلى بلد جديد مغامرة رائعة إذا اتبعت بعض النصائح البسيطة. أولاً، من الجيد أن تتعلم عبارات أساسية باللغة المحلية قبل وصولك. كذلك حاول الانضمام إلى نادٍ أو مجموعة تطوعية لتكوين صداقات جديدة بسرعة. ولا تنسَ استكشاف المدينة بالمواصلات العامة وتذوّق الطعام المحلي. كن منفتحاً وستشعر قريباً وكأنك في وطنك.',
    tipsAr: [
      'استخدم تراكيب النصيحة اللطيفة: (It’s a good idea to... / Try to... / Don’t forget to...).',
      'نوّع النصائح بين الجانب اللغوي والاجتماعي واستكشاف المدينة.',
      'اختم بجملة تشجيعية قصيرة.',
    ],
  },
  {
    id: 'u9-compare-cars',
    titleAr: 'مقارنة منظمة: السيارة الكهربائية أم التقليدية',
    unitLabel: 'الوحدة 9 · درس 9.4',
    writingTypeAr: 'فقرة مقارنة (Comparison Paragraph)',
    skillFocusAr: 'روابط المقارنة والتباين (Both / However / Whereas) وصفات المقارنة (-er / more)',
    promptEn:
      'Write a short comparison paragraph (60–80 words) comparing electric cars and traditional gas cars. Use comparison words (both, however, quieter, cheaper) and include ALL the following points:',
    promptAr:
      'اكتب فقرة مقارنة (60–80 كلمة) بين السيارات الكهربائية وسيارات البنزين التقليدية باستخدام روابط المقارنة وصفاتها.',
    minWords: 60,
    maxWords: 80,
    topicSentences: [
      'Both electric cars and traditional gas cars can take you anywhere, but they have clear differences.',
      'Today, drivers often compare electric cars and gas cars before buying a new vehicle.',
    ],
    usefulConnectors: ['Both', 'However,', 'Whereas', 'On the other hand,', 'more expensive', 'In short,'],
    facts: [
      {
        id: 'u9-f1',
        correctOrder: 1,
        promptText: 'Similarity using "Both" (comfortable and popular)',
        hintAr: 'وجه الشبه بين السيارتين باستخدام (Both)',
        keywords: ['both', 'electric', 'gas', 'car'],
        sampleSentence: 'Both electric cars and gas cars are comfortable and useful for daily travel.',
      },
      {
        id: 'u9-f2',
        correctOrder: 2,
        promptText: 'Electric cars: quiet, clean, high-tech screens',
        hintAr: 'مزايا السيارة الكهربائية (هادئة، صديقة للبيئة، تقنيات حديثة)',
        keywords: ['quiet', 'quieter', 'clean', 'environment', 'screen', 'tech'],
        sampleSentence: 'Electric cars are quieter, cleaner for the air, and full of smart screens.',
      },
      {
        id: 'u9-f3',
        correctOrder: 3,
        promptText: 'Contrast using "However / Whereas": price & charging',
        hintAr: 'أوجه الاختلاف باستخدام (However / Whereas): السعر والشحن مقابل سرعة التزود بالبنزين',
        keywords: ['however', 'whereas', 'price', 'charge', 'expensive', 'cheaper'],
        sampleSentence: 'However, electric models are often more expensive and take longer to charge.',
      },
      {
        id: 'u9-f4',
        correctOrder: 4,
        promptText: 'Gas cars: faster to refuel for long trips',
        hintAr: 'ميزة سيارات البنزين في السفر الطويل وسرعة التعبئة',
        keywords: ['gas', 'fuel', 'long', 'trip', 'faster'],
        sampleSentence: 'Whereas gas cars can be refueled in five minutes on long highway trips.',
      },
      {
        id: 'u9-f5',
        correctOrder: 5,
        promptText: 'Conclusion: best choice depends on driver needs',
        hintAr: 'خاتمة: الاختيار الأنسب يعتمد على احتياجات السائق',
        keywords: ['depend', 'choose', 'city', 'future', 'best'],
        sampleSentence: 'In short, the best car depends on whether you drive mostly in the city or on highways.',
      },
    ],
    initialScrambledIds: ['u9-f3', 'u9-f1', 'u9-f4', 'u9-f2', 'u9-f5'],
    modelParagraph:
      'Both electric cars and traditional gas cars are comfortable and reliable for everyday driving, yet they differ in key ways. Electric cars are much quieter, cleaner for the environment, and equipped with modern smart screens. However, they are usually more expensive to buy and need time to charge. Whereas gas cars are cheaper at first and faster to refuel on long trips. In short, electric cars suit city drivers best.',
    modelTranslationAr:
      'تُعد كلٌّ من السيارات الكهربائية وسيارات البنزين التقليدية مريحة وموثوقة للقيادة اليومية، إلا أنها تختلف في جوانب أساسية. فالسيارات الكهربائية أكثر هدوءاً ونظافة للبيئة ومزودة بشاشات ذكية حديثة. ومع ذلك فهي عادةً أغلى ثمناً عند الشراء وتحتاج وقتاً للشحن، بينما سيارات البنزين أرخص في البداية وأسرع في التزود بالوقود خلال الرحلات الطويلة. باختصار، تناسب السيارات الكهربائية سائقي المدن بشكل أفضل.',
    tipsAr: [
      'ابدأ بوجه التشابه باستخدام (Both ... and ...).',
      'استعمل صفات المقارنة الصحيحة: (quieter / cleaner / more expensive / faster).',
      'اربط التباين بـ (However,) و(Whereas).',
    ],
  },
  {
    id: 'u12-step-by-step',
    titleAr: 'تعليمات خطوة بخطوة: الزراعة الحضرية أو حماية الحي',
    unitLabel: 'الوحدة 12 · درس 12.4',
    writingTypeAr: 'نص إرشادي متسلسل (Step-by-Step Instructions)',
    skillFocusAr: 'فعل الأمر المباشر (Choose / Clean / Plant / Water) وأدوات التسلسل (First / Next / Then / Finally)',
    promptEn:
      'Following Unit 12.4, write clear step-by-step instructions (55–75 words) on how to start a small neighborhood garden or clean a local park. Use sequence words and imperative verbs:',
    promptAr:
      'على غرار درس 12.4، اكتب تعليمات منظمة خطوة بخطوة (55–75 كلمة) حول زراعة مساحة خضراء أو تجميل الحي باستخدام أفعال الأمر وأدوات الترتيب.',
    minWords: 55,
    maxWords: 75,
    topicSentences: [
      'Creating a small green garden in your neighborhood is easier than you think if you follow five simple steps.',
      'Anyone can help make their neighborhood greener and prettier by following these clear steps.',
    ],
    usefulConnectors: ['First,', 'Next,', 'Then,', 'After that,', 'Finally,'],
    facts: [
      {
        id: 'u12-f1',
        correctOrder: 1,
        promptText: 'Introduction: anyone can make neighborhood greener',
        hintAr: 'مقدمة تشجع على البدء بخطوات بسيطة',
        keywords: ['garden', 'green', 'neighborhood', 'steps', 'anyone'],
        sampleSentence: 'Anyone can start a small garden in their neighborhood by following a few easy steps.',
      },
      {
        id: 'u12-f2',
        correctOrder: 2,
        promptText: 'Step 1 (First): choose an unused sunny spot and clean it',
        hintAr: 'الخطوة الأولى (First): اختيار مكان مشمس وتنظيفه',
        keywords: ['first', 'choose', 'place', 'spot', 'clean'],
        sampleSentence: 'First, choose a sunny corner near your street and clean away any trash.',
      },
      {
        id: 'u12-f3',
        correctOrder: 3,
        promptText: 'Step 2 (Next): decide on plants (flowers or vegetables)',
        hintAr: 'الخطوة الثانية (Next): اختيار النباتات المناسبة للطقس',
        keywords: ['next', 'decide', 'plant', 'flower', 'seed'],
        sampleSentence: 'Next, decide which flowers or herbs grow well in your local weather.',
      },
      {
        id: 'u12-f4',
        correctOrder: 4,
        promptText: 'Step 3 (Then): dig the soil and put in seeds',
        hintAr: 'الخطوة الثالثة (Then): تجهيز التربة وزراعة البذور',
        keywords: ['then', 'dig', 'soil', 'seed'],
        sampleSentence: 'Then, dig small holes in the soil and plant the seeds carefully.',
      },
      {
        id: 'u12-f5',
        correctOrder: 5,
        promptText: 'Step 4 (Finally): water regularly and invite neighbors',
        hintAr: 'الخطوة الأخيرة (Finally): الري المنتظم ودعوة الجيران للعناية بها',
        keywords: ['finally', 'water', 'care', 'neighbor', 'enjoy'],
        sampleSentence: 'Finally, water the plants regularly and invite your neighbors to care for them together.',
      },
    ],
    initialScrambledIds: ['u12-f3', 'u12-f1', 'u12-f5', 'u12-f2', 'u12-f4'],
    modelParagraph:
      'Anyone can help make their neighborhood greener by following five simple steps. First, choose a small, sunny spot that nobody uses and clean away any litter. Next, decide what plants or flowers grow best in your local weather. Then, dig gently into the soil and plant your seeds. After that, water the young plants every evening. Finally, invite your neighbors to care for the garden and enjoy the beauty together.',
    modelTranslationAr:
      'يمكن لأي شخص المساعدة في جعل حيه أكثر خضرة باتباع خمس خطوات بسيطة. أولاً، اختر بقعة صغيرة مشمسة لا يستخدمها أحد ونظّفها من أي نفايات. ثانياً، قرّر أي النباتات أو الزهور تنمو بشكل أفضل في طقس منطقتك. ثم احفر التربة برفق وازرع البذور. بعد ذلك، اسقِ النباتات الصغيرة كل مساء. وأخيراً، ادعُ جيرانك للعناية بالحديقة والاستمتاع بجمالها معاً.',
    tipsAr: [
      'ابدأ كل خطوة بأداة ترتيب متبوعة بفاصلة: (First, / Next, / Then, / Finally,).',
      'استعمل فعل الأمر المباشر (choose / decide / dig / plant / water / invite).',
      'حافظ على جمل قصيرة وواضحة يسهل تطبيقها.',
    ],
  },
];
