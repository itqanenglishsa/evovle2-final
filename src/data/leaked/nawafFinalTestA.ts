import type {
  CambridgeQuizSheet,
  LeakedPassage,
  LeakedQuestion,
} from '../../types/leakedExam';

// ─── UNITS 1–12 FINAL TEST A (100 Points — Sections A through N) ──────────────
// Added to Mr. Nawaf's Exam Collection from 664274364-Evolve-L2-FinalTest-A_cbe36c9e.txt

const LAS_VEGAS_PARAGRAPHS = [
  'Dear Jo,',
  "It's the end of our first week in Las Vegas and we're having a great time. The weather here today is very hot – about 95 degrees every day!",
  'The flight to Las Vegas was really easy and we even had time to have something to drink at the airport before leaving. All the food is delicious and the waiters are all very friendly. We are staying at the Flamingo Hotel which has a good air-conditioning system, luckily, but we have to turn it off at night because it gets too cold.',
  "Yesterday was boiling too, so we decided to spend the whole day at the hotel pool. I wore my fashionable new sunglasses! In the evening, we walked around the city and saw the famous lights and streets. It's very romantic here, but the city is very busy.",
  "Tomorrow we are going to take a helicopter ride over the Grand Canyon and in the evening we're going to a big show. I'm so excited! Then the next day, we are flying to Los Angeles and we're going to stay there for a few days. This vacation is all a dream come true for me! I can't wait!",
  'We are going to have a special dinner for my birthday tonight, so I have to go and get ready.',
  'Love, Michelle',
];

const ALAMO_DRAFTHOUSE_PARAGRAPHS = [
  "I've been to Los Angeles where there are movie theaters with the most technology in the world, but the one that I remember best is the Alamo Drafthouse in Austin, Texas. It has completely changed the way we experience movies.",
  "The Alamo Drafthouse first opened in Austin in 1997 but there are now 22 locations all around the US. The theaters are very comfortable and you can eat and drink inside them. They don't just serve the usual popcorn, but the chef in the restaurant kitchen prepares food after he has watched a film. He invents new dishes to match each film. I recommend going when the movie Murder on the Orient Express is showing because the restaurant serves delicious burgers made with salmon. If you are allergic to fish, they serve the Orient Express chicken burger or vegan burger. For dessert, there is a special strawberry yogurt jam with ice cream.",
  "One thing that the Alamo Drafthouse has that other movie theaters don't, is a store where you can buy posters and 3D glasses for the 3D theater where the seats move with the movie. So, for example, if the screen shows people driving along in a car, your movie theater seat moves around with them. There are also other special effects such as perfumes, wind and smoke, rain and lightning. It makes the film scarier and you might jump out of your seat!",
  'If you go to see a movie here, please leave a comment below with your experience.',
];

export const NAWAF_FINAL_TEST_A_PASSAGES: LeakedPassage[] = [
  {
    id: 'p-las-vegas-email',
    title: "Michelle's Email from Las Vegas",
    subtitle: 'Final Test A · Section M',
    paragraphs: LAS_VEGAS_PARAGRAPHS,
  },
  {
    id: 'p-alamo-drafthouse',
    title: 'The Alamo Drafthouse Movie Theater',
    subtitle: 'Final Test A · Section N',
    paragraphs: ALAMO_DRAFTHOUSE_PARAGRAPHS,
  },
];

export const NAWAF_FINAL_TEST_A_SHEET: CambridgeQuizSheet = {
  id: 'nawaf-final-test-a',
  unitNumber: 12,
  headerBadge: 'UNITS 1–12 · FINAL TEST A',
  titleAr: 'اختبار أستاذ نواف — Final Test A (الوحدات 1–12)',
  shortTitle: 'Final Test A — الوحدات 1–12 (80 درجة)',
  subtitle: 'UNITS 1–12 FINAL TEST A · Sections C–N (Vocabulary, Grammar & Reading)',
  sourceFilesLabel: 'Final Test A (Units 1–12) · Evolve Assessment Material 2 · الأقسام C–N · 80 درجة',
  totalPoints: 80,
  durationMinutes: 75,
  defaultStudentName: 'Mr. Nawaf',
  sections: [
    // ─── SECTION C: Circle the correct answer (5 pts) ────────────────────────
    {
      id: 'fta-c',
      letter: 'C',
      groupBanner: {
        partNumberAr: 'القسم الأول',
        titleAr: 'المفردات',
        titleEn: 'VOCABULARY',
        rangeLabel: 'الأقسام C–G',
        pointsLabel: '30 درجة',
      },
      title: 'Circle the correct answer.',
      pointsLabel: '__ / 5 (1 point each)',
      pointsPerItem: 1,
      kind: 'inline-circle',
      items: [
        {
          id: 'fta-c1',
          number: 1,
          before: 'The',
          choices: ['fog', 'hurricane'],
          after: 'hit the coast of Florida last night. Everyone has moved away for a few days.',
          correctIndex: 1,
          explanationAr: 'الذي يضرب الساحل ويجبر الناس على الإخلاء هو الإعصار (hurricane) وليس الضباب.',
        },
        {
          id: 'fta-c2',
          number: 2,
          before: 'There was a long line for tickets at the busy',
          choices: ['bus station', 'airplane'],
          after: ". I can't stand waiting!",
          correctIndex: 0,
          explanationAr: 'طابور التذاكر يكون في محطة الحافلات المزدحمة (bus station) وليس داخل الطائرة.',
        },
        {
          id: 'fta-c3',
          number: 3,
          before: 'Next week, Jan and I are going to see The Kolors in concert at the stadium. I love to go and hear new',
          choices: ['bands', 'actors'],
          after: 'play.',
          correctIndex: 0,
          explanationAr: 'في الحفل الموسيقي نسمع الفرق الموسيقية تعزف (bands) وليس الممثلين.',
        },
        {
          id: 'fta-c4',
          number: 4,
          before: 'If you are allergic to',
          choices: ['nuts', 'pasta'],
          after: ", then you probably can't eat the roasted ones.",
          correctIndex: 0,
          explanationAr: 'المكسرات (nuts) هي التي تكون محمّصة (roasted) وتسبب حساسية شائعة.',
        },
        {
          id: 'fta-c5',
          number: 5,
          before: 'If you want to get to the same website again, all you need to do is',
          choices: ['follow', 'bookmark'],
          after: 'it.',
          correctIndex: 1,
          explanationAr: 'لحفظ موقع إلكتروني والعودة إليه لاحقاً نضيفه للمفضلة (bookmark).',
        },
      ],
    },

    // ─── SECTION D: Choose the ONE correct verb / cross out 2 wrong (7 pts) ──
    {
      id: 'fta-d',
      letter: 'D',
      title: 'Choose the ONE correct word in each sentence (the other two are incorrect).',
      pointsLabel: '__ / 7 (1 point each)',
      pointsPerItem: 1,
      kind: 'inline-circle',
      example: {
        before: 'Luis never',
        choices: ['makes', 'does', 'has'],
        correctIndex: 1,
        after: 'the dishes after dinner.',
      },
      items: [
        {
          id: 'fta-d1',
          number: 1,
          before: 'Genni is',
          choices: ['making', 'doing', 'having'],
          after: 'plans for her birthday party next month.',
          correctIndex: 0,
          explanationAr: 'المتلازمة الصحيحة هي (make plans = يضع خططاً).',
        },
        {
          id: 'fta-d2',
          number: 2,
          before: "Miquel's daughter wants to",
          choices: ['make', 'do', 'have'],
          after: 'some work over the summer vacation.',
          correctIndex: 1,
          explanationAr: 'المتلازمة الصحيحة هي (do some work = يقوم ببعض العمل).',
        },
        {
          id: 'fta-d3',
          number: 3,
          before: 'Jason is',
          choices: ['learning', 'living', 'traveling'],
          after: "to drive. There's no bus service to university so he needs a driver's licence to drive there.",
          correctIndex: 0,
          explanationAr: 'المتلازمة الصحيحة هي (learn to drive = يتعلم القيادة).',
        },
        {
          id: 'fta-d4',
          number: 4,
          before: 'Everyone',
          choices: ['cuts', 'catches', 'bangs'],
          after: "a cold sometimes. It's normal!",
          correctIndex: 1,
          explanationAr: 'المتلازمة الصحيحة هي (catch a cold = يُصاب بنزلة برد).',
        },
        {
          id: 'fta-d5',
          number: 5,
          before: 'Do you know that Carla is going to',
          choices: ['get', 'have', 'start'],
          after: 'a baby in February?',
          correctIndex: 1,
          explanationAr: 'المتلازمة الصحيحة هي (have a baby = تُنجب طفلاً).',
        },
        {
          id: 'fta-d6',
          number: 6,
          before: 'Pam',
          choices: ['twisted', 'had', 'caught'],
          after: "her ankle and now she can't walk very well.",
          correctIndex: 0,
          explanationAr: 'المتلازمة الصحيحة هي (twist her ankle = التوى كاحلها).',
        },
        {
          id: 'fta-d7',
          number: 7,
          before: 'If you',
          choices: ['hurt', 'have', 'do'],
          after: "a fever, it's a good idea to stay cool.",
          correctIndex: 1,
          explanationAr: 'المتلازمة الصحيحة هي (have a fever = يعاني من حمى).',
        },
      ],
    },

    // ─── SECTION E: Word Bank with 2 extra words (6 pts) ─────────────────────
    {
      id: 'fta-e',
      letter: 'E',
      title: 'Complete the sentences with words in the box. There are two extra words.',
      pointsLabel: '__ / 6 (1 point each)',
      pointsPerItem: 1,
      kind: 'word-bank',
      wordBank: [
        { word: 'coast' },
        { word: 'floods' },
        { word: 'guidebooks' },
        { word: 'roommates' },
        { word: 'school' },
        { word: 'snowstorms' },
        { word: 'snowy' },
        { word: 'sunny' },
      ],
      items: [
        {
          id: 'fta-e1',
          number: 1,
          before: 'Hector is going to start',
          after: "in the fall. He's grown so fast and he can already read a little!",
          answer: 'school',
          explanationAr: 'سيبدأ الدراسة في المدرسة (start school) في الخريف.',
        },
        {
          id: 'fta-e2',
          number: 2,
          before: 'It was a lovely',
          after: 'day and we had a lunch in the park with five of our friends.',
          answer: 'sunny',
          explanationAr: 'يوم مشمس جميل مناسب للغداء في الحديقة (lovely sunny day).',
        },
        {
          id: 'fta-e3',
          number: 3,
          before: 'In winter, we often have',
          after: "that last three days. It's always freezing and windy too.",
          answer: 'snowstorms',
          explanationAr: 'في الشتاء القارس والرياح تكون هناك عواصف ثلجية (snowstorms).',
        },
        {
          id: 'fta-e4',
          number: 4,
          before: "These days, we don't need",
          after: 'because we can use our smartphones for maps and other tourist information.',
          answer: 'guidebooks',
          explanationAr: 'لم نعد بحاجة لكتب الإرشاد السياحي (guidebooks) بفضل الهواتف الذكية.',
        },
        {
          id: 'fta-e5',
          number: 5,
          before: 'Which of your',
          after: 'in your apartment is the most fun?',
          answer: 'roommates',
          explanationAr: 'الأشخاص الذين يسكنون معك في الشقة هم زملاء السكن (roommates).',
        },
        {
          id: 'fta-e6',
          number: 6,
          before: "We've just bought a beautiful new house on the",
          after: ". If we open the door, we can see the ocean. It's awesome!",
          answer: 'coast',
          explanationAr: 'المنزل المطل على المحيط يكون على الساحل (on the coast).',
        },
      ],
    },

    // ─── SECTION F: Correct form of verbs in the box (6 pts) ─────────────────
    {
      id: 'fta-f',
      letter: 'F',
      title: 'Complete the sentences with the correct form of the verbs in the box.',
      pointsLabel: '__ / 6 (1 point each)',
      pointsPerItem: 1,
      kind: 'word-bank',
      wordBank: [
        { word: 'graduate' },
        { word: 'stretch' },
        { word: 'buy' },
        { word: 'break' },
        { word: 'grill' },
        { word: 'be' },
      ],
      items: [
        {
          id: 'fta-f1',
          number: 1,
          before: 'Gordon',
          after: 'his apartment from his brother. He borrowed it for a while first.',
          answer: 'bought',
          explanationAr: 'الماضي البسيط من الفعل الشاذ (buy) هو (bought).',
        },
        {
          id: 'fta-f2',
          number: 2,
          before: 'The famous farm worker, Cesar Chavez,',
          after: 'born in the same year as my father – 1927.',
          answer: 'was',
          explanationAr: 'مع المفرد في الماضي (1927) نستخدم (was born).',
        },
        {
          id: 'fta-f3',
          number: 3,
          before: 'Did you know that Elvis Presley never went to college? So, he never',
          after: '!',
          answer: 'graduated',
          explanationAr: 'الجملة في الماضي البسيط فنصرف (graduate) إلى (graduated).',
        },
        {
          id: 'fta-f4',
          number: 4,
          before: 'Meat is more delicious if it is',
          after: ". And there is less fat, so it's healthier.",
          answer: 'grilled',
          explanationAr: 'اللحم المشوي (is grilled) أقل دهوناً وأكثر صحة.',
        },
        {
          id: 'fta-f5',
          number: 5,
          before: 'Sheila always',
          after: 'her legs before she goes running.',
          answer: 'stretches',
          explanationAr: 'مضارع بسيط مع الفاعل المفرد (Sheila) والفعل ينتهي بـ (-ch) فنضيف (-es) ليصبح (stretches).',
        },
        {
          id: 'fta-f6',
          number: 6,
          before: 'Martina',
          after: "her leg when she was skiing. She can't go to work for a month.",
          answer: 'broke',
          explanationAr: 'الماضي البسيط من الفعل الشاذ (break) هو (broke).',
        },
      ],
    },

    // ─── SECTION G: Paragraph Word Bank with 1 extra word (6 pts) ────────────
    {
      id: 'fta-g',
      letter: 'G',
      title: 'Complete the paragraph with words in the box. There is one extra word.',
      pointsLabel: '__ / 6 (1 point each)',
      pointsPerItem: 1,
      kind: 'word-bank',
      wordBank: [
        { word: 'angry' },
        { word: 'born' },
        { word: 'line' },
        { word: 'met' },
        { word: 'online' },
        { word: 'salespeople' },
        { word: 'shopping' },
      ],
      items: [
        {
          id: 'fta-g1',
          number: 1,
          before: 'I think most people enjoy',
          after: 'in general.',
          answer: 'shopping',
          explanationAr: 'بعد الفعل (enjoy) يأتي اسم أو فعل ينتهي بـ (-ing) ← (shopping).',
        },
        {
          id: 'fta-g2',
          number: 2,
          before: 'Whenever there is a sale on in town, people wait in',
          after: 'for hours, sometimes just to buy the product with the best price.',
          answer: 'line',
          explanationAr: 'العبارة الثابتة هي (wait in line = ينتظر في الطابور).',
        },
        {
          id: 'fta-g3',
          number: 3,
          before: 'All the',
          after: 'are friendly at first,',
          answer: 'salespeople',
          explanationAr: 'موظفو المبيعات في المتاجر هم (salespeople).',
        },
        {
          id: 'fta-g4',
          number: 4,
          before: 'but after a few days of crazy shoppers, they begin to get more and more',
          after: '.',
          answer: 'angry',
          explanationAr: 'بعد أيام من المتسوقين المزعجين يصبح البائعون أكثر غضباً (angry).',
        },
        {
          id: 'fta-g5',
          number: 5,
          before: "I wouldn't want to work in a store like that. I prefer to relax at home and do everything",
          after: '. It saves time.',
          answer: 'online',
          explanationAr: 'التسوق والقيام بكل شيء من المنزل يكون عبر الإنترنت (online).',
        },
        {
          id: 'fta-g6',
          number: 6,
          before: 'I even',
          after: "my husband that way, but he wasn't on sale! Ha ha!",
          answer: 'met',
          explanationAr: 'قابلت زوجي بهذه الطريقة في الماضي البسيط ← (met).',
        },
      ],
    },

    // ─── SECTION H: Correct form of verbs in parentheses (6 pts) ─────────────
    {
      id: 'fta-h',
      letter: 'H',
      groupBanner: {
        partNumberAr: 'القسم الثاني',
        titleAr: 'القواعد',
        titleEn: 'GRAMMAR',
        rangeLabel: 'الأقسام H–L',
        pointsLabel: '30 درجة',
      },
      title: 'Write the correct form of the verbs in parentheses ().',
      pointsLabel: '__ / 6 (1 point each)',
      pointsPerItem: 1,
      kind: 'verb-form',
      items: [
        {
          id: 'fta-h1',
          number: 1,
          before: "The hotel's Wi-Fi",
          after: 'terrible tonight!',
          verb: 'be',
          answer: 'is',
          alternateAnswers: ["'s"],
          explanationAr: 'الفاعل مفرد (Wi-Fi) في الحاضر (tonight) فنستخدم (is).',
        },
        {
          id: 'fta-h2',
          number: 2,
          before: 'I',
          after: "my car. Maybe I should because it's really dirty now.",
          verb: 'never/wash',
          answer: 'have never washed',
          alternateAnswers: ["'ve never washed"],
          explanationAr: 'مع (never) للتجارب الحياتية نستخدم المضارع التام: (have never washed).',
        },
        {
          id: 'fta-h3',
          number: 3,
          before: "I can't stand",
          after: 'in the kitchen when the chefs are cooking spicy food.',
          verb: 'work',
          answer: 'working',
          explanationAr: "بعد عبارة (can't stand) يأتي الفعل مضافاً له (-ing) ← (working).",
        },
        {
          id: 'fta-h4',
          number: 4,
          before: 'The soccer team',
          after: "very well today. They're going to lose!",
          verb: 'not/play',
          answer: "isn't playing",
          alternateAnswers: ['is not playing', "aren't playing", 'are not playing'],
          explanationAr: "حدث جارٍ اليوم (today) بصيغة النفي في المضارع المستمر ← (isn't playing).",
        },
        {
          id: 'fta-h5',
          number: 5,
          before: "Oh no! I don't have time now. So, I",
          after: 'my sandwich at home later.',
          verb: 'eat',
          answer: "'ll eat",
          alternateAnswers: ['will eat', "am going to eat", "'m going to eat"],
          explanationAr: "قرار لحظي للمستقبل بعد (Oh no! ... So) يُستخدم معه (will / 'll eat) أو ('m going to eat).",
        },
        {
          id: 'fta-h6',
          number: 6,
          before: 'What',
          after: "like this Saturday? I don't know, but I hope nice!",
          verb: 'the weather/be',
          answer: 'will the weather be',
          alternateAnswers: ['is the weather going to be'],
          explanationAr: 'السؤال عن توقعات الطقس في المستقبل: (What will the weather be like... / What is the weather going to be like...).',
        },
      ],
    },

    // ─── SECTION I: Comparative or Superlative (6 pts) ───────────────────────
    {
      id: 'fta-i',
      letter: 'I',
      title: 'Complete the sentences with the comparative or superlative form of the adjectives in parentheses ().',
      pointsLabel: '__ / 6 (1 point each)',
      pointsPerItem: 1,
      kind: 'verb-form',
      items: [
        {
          id: 'fta-i1',
          number: 1,
          before: 'A bracelet is',
          after: 'a scarf.',
          verb: 'expensive',
          answer: 'more expensive than',
          explanationAr: 'مقارنة بين شيئين بصفة طويلة (expensive) مع ضرورة إضافة (than) لأنها غير مكتوبة ← (more expensive than).',
        },
        {
          id: 'fta-i2',
          number: 2,
          before: 'The weather was nice yesterday, but today is',
          after: 'yesterday.',
          verb: 'windy',
          answer: 'windier than',
          explanationAr: 'صفة تنتهي بـ (-y) تقلب إلى (-ier) مع (than) ← (windier than).',
        },
        {
          id: 'fta-i3',
          number: 3,
          before: 'Italian shoes are',
          after: 'in the city than in the countryside.',
          verb: 'fashionable',
          answer: 'more fashionable',
          explanationAr: 'كلمة (than) موجودة بالفعل، والصفة طويلة فنكتب (more fashionable).',
        },
        {
          id: 'fta-i4',
          number: 4,
          before: "When I take a selfie, I think it's",
          after: 'photo of me in the world.',
          verb: 'bad',
          answer: 'the worst',
          explanationAr: 'التفضيل الشاذ من الصفة (bad) مع (in the world) هو (the worst).',
        },
        {
          id: 'fta-i5',
          number: 5,
          before: 'Tyler and Len are growing long beards. But my beard is',
          after: '.',
          verb: 'long',
          answer: 'the longest',
          alternateAnswers: ['longer'],
          explanationAr: 'مقارنة بين ثلاث لحى (تايلر ولين وأنا) فنستخدم التفضيل (the longest).',
        },
        {
          id: 'fta-i6',
          number: 6,
          before: "I buy my clothes when they're on sale because it's",
          after: 'time to buy them.',
          verb: 'cheap',
          answer: 'the cheapest',
          explanationAr: 'أرخص وقت للشراء (تفضيل صفة قصيرة) ← (the cheapest).',
        },
      ],
    },

    // ─── SECTION J: Match questions to answers A–F (6 pts) ───────────────────
    {
      id: 'fta-j',
      letter: 'J',
      title: 'Match the questions to the answers.',
      pointsLabel: '__ / 6 (1 point each)',
      pointsPerItem: 1,
      kind: 'matching',
      matchOptions: [
        { letter: 'A', label: 'When he finished school.' },
        { letter: 'B', label: 'He has seven.' },
        { letter: 'C', label: 'She went to a really big college in Denver, Colorado.' },
        { letter: 'D', label: 'Yes, I did. It was delicious.' },
        { letter: 'E', label: 'Their aunt who lives on the coast.' },
        { letter: 'F', label: 'Because they wanted to start a fitness program.' },
      ],
      items: [
        {
          id: 'fta-j1',
          number: 1,
          description: 'How many children does he have?',
          answerLetter: 'B',
          explanationAr: 'السؤال عن العدد (How many) إجابته عدد ← (B: He has seven.).',
        },
        {
          id: 'fta-j2',
          number: 2,
          description: 'Where did Arianna go to school?',
          answerLetter: 'C',
          explanationAr: 'السؤال عن المكان (Where) إجابته مكان ← (C: She went to a really big college in Denver, Colorado.).',
        },
        {
          id: 'fta-j3',
          number: 3,
          description: 'Who are Janet and Lily visiting in Sydney next year?',
          answerLetter: 'E',
          explanationAr: 'السؤال عن الشخص (Who) إجابته شخص ← (E: Their aunt who lives on the coast.).',
        },
        {
          id: 'fta-j4',
          number: 4,
          description: 'Why did James and Michel go to the swimming pool?',
          answerLetter: 'F',
          explanationAr: 'السؤال عن السبب (Why) إجابته تبدأ بـ Because ← (F: Because they wanted to start a fitness program.).',
        },
        {
          id: 'fta-j5',
          number: 5,
          description: 'When did Stuart become a soccer player?',
          answerLetter: 'A',
          explanationAr: 'السؤال عن الوقت (When) إجابته وقت ← (A: When he finished school.).',
        },
        {
          id: 'fta-j6',
          number: 6,
          description: 'Did you go for coffee this morning?',
          answerLetter: 'D',
          explanationAr: 'سؤال يبدأ بـ (Did you) إجابته Yes/No ← (D: Yes, I did. It was delicious.).',
        },
      ],
    },

    // ─── SECTION K: Continuous Paragraph Circle (6 pts) ──────────────────────
    {
      id: 'fta-k',
      letter: 'K',
      title: 'Circle the correct answer.',
      pointsLabel: '__ / 6 (1 point each)',
      pointsPerItem: 1,
      kind: 'paragraph-circle',
      paragraphs: [
        [
          { type: 'text', text: 'Alex Smith is a baseball player in his free time. He ' },
          {
            type: 'choice',
            id: 'fta-k1',
            number: 1,
            choices: ["can't stand", 'enjoys', 'wants'],
            correctIndex: 0,
            explanationAr: "لأنه يصاب بالصداع بعد الأكل بالخارج فهو لا يطيق ذلك ← (can't stand eating out).",
          },
          { type: 'text', text: ' eating out the night before a game because he gets a headache. So, he ' },
          {
            type: 'choice',
            id: 'fta-k2',
            number: 2,
            choices: ['drive', 'drives', 'moves'],
            correctIndex: 1,
            explanationAr: 'مع الضمير المفرد الغائب (he) في المضارع البسيط نضيف (-s) للفعل ← (drives).',
          },
          {
            type: 'text',
            text: " a friend's car out to the countryside to get some fresh fish from the river and Alex cooks it there, over an open fire. The fish from the river is much ",
          },
          {
            type: 'choice',
            id: 'fta-k3',
            number: 3,
            choices: ['delicious', 'most delicious', 'more delicious'],
            correctIndex: 2,
            explanationAr: 'مع وجود (than) للمقارنة بصفة طويلة نستخدم (more delicious).',
          },
          { type: 'text', text: ' than from his local fish restaurant. Alex ' },
          {
            type: 'choice',
            id: 'fta-k4',
            number: 4,
            choices: ['wants', 'want', 'wanting'],
            correctIndex: 0,
            explanationAr: 'مع المفرد الغائب (Alex) في المضارع البسيط نستخدم (wants).',
          },
          { type: 'text', text: ' to create a new special fish diet for his team. And, he hopes ' },
          {
            type: 'choice',
            id: 'fta-k5',
            number: 5,
            choices: ['to open', 'open', 'opening'],
            correctIndex: 0,
            explanationAr: 'الفعل (hope) يتبعه دائماً (to + المصدر) ← (hopes to open).',
          },
          { type: 'text', text: ' his own restaurant someday ' },
          {
            type: 'choice',
            id: 'fta-k6',
            number: 6,
            choices: ['to give', 'gives', 'giving'],
            correctIndex: 0,
            explanationAr: 'لبيان الغرض (لكي يمنح الجميع الفرصة) نستخدم (to + المصدر) ← (to give).',
          },
          { type: 'text', text: ' everybody, not just the team, the chance to taste fantastic fish.' },
        ],
      ],
    },

    // ─── SECTION L: Choose the correct pair from box (6 pts) ─────────────────
    {
      id: 'fta-l',
      letter: 'L',
      title: 'Choose the correct pair from the box and write both words in the correct order (word 1 / word 2).',
      pointsLabel: '__ / 6 (1 point each)',
      pointsPerItem: 1,
      kind: 'word-bank',
      wordBank: [
        { word: 'a little / a lot' },
        { word: 'might cut / cut' },
        { word: 'many / much' },
        { word: 'These / this' },
        { word: 'never been / went' },
        { word: 'Who / whose' },
      ],
      items: [
        {
          id: 'fta-l1',
          number: 1,
          before: "How (1) ____ cups of rice did you say to use to make that delicious curry? I don't have (2) ____ rice so I need to buy some. →",
          after: '',
          answer: 'many / much',
          alternateAnswers: ['many, much', 'many - much', 'many much'],
          explanationAr: '(cups) معدود نستخدم معه (How many)، و(rice) غير معدود نستخدم معه (much).',
        },
        {
          id: 'fta-l2',
          number: 2,
          before: 'We only need (1) ____ more time to finish the report – 30 minutes is enough. Last week, the boss gave us three days and that was (2) ____. It was more than we needed. →',
          after: '',
          answer: 'a little / a lot',
          alternateAnswers: ['a little, a lot', 'a little - a lot'],
          explanationAr: 'نحتاج قليلاً من الوقت (a little)، وثلاثة أيام كانت كثيرة جداً (a lot).',
        },
        {
          id: 'fta-l3',
          number: 3,
          before: 'Be careful with that knife! You (1) ____ yourself! Last week I (2) ____ myself with the same knife. →',
          after: '',
          answer: 'might cut / cut',
          alternateAnswers: ['might cut, cut', 'might cut - cut'],
          explanationAr: 'تحذير من احتمال مستقبلي (might cut)، وحدث في الأسبوع الماضي بالماضي البسيط (cut).',
        },
        {
          id: 'fta-l4',
          number: 4,
          before: "A: (1) ____ does that gold bag belong to?  B: I don't know (2) ____ it is. Maybe it's Serena's. →",
          after: '',
          answer: 'Who / whose',
          alternateAnswers: ['who / whose', 'who, whose', 'who - whose'],
          explanationAr: 'مع (belong to) نستخدم (Who)، ومع الملكية (whose it is) نستخدم (whose).',
        },
        {
          id: 'fta-l5',
          number: 5,
          before: 'Hello Ms. Williams. Nice to see you again. (1) ____ are my sisters Hattie and Jean, and (2) ____ is my little dog Ginger. →',
          after: '',
          answer: 'These / this',
          alternateAnswers: ['these / this', 'these, this', 'these - this'],
          explanationAr: 'مع الجمع القريب (are my sisters) نستخدم (These)، ومع المفرد القريب (is my little dog) نستخدم (this).',
        },
        {
          id: 'fta-l6',
          number: 6,
          before: "Lucy said she has (1) ____ to Guatemala but she'd like to go. Joseph said he (2) ____ there about ten years ago and really enjoyed visiting the capital city. →",
          after: '',
          answer: 'never been / went',
          alternateAnswers: ['never been, went', 'never been - went'],
          explanationAr: 'بعد (has) في المضارع التام للتجربة نستخدم (never been)، ومع (ten years ago) نستخدم الماضي البسيط (went).',
        },
      ],
    },

    // ─── SECTION M: Reading Email — Las Vegas (10 pts) ───────────────────────
    {
      id: 'fta-m',
      letter: 'M',
      groupBanner: {
        partNumberAr: 'القسم الثالث',
        titleAr: 'القراءة والاستيعاب',
        titleEn: 'READING',
        rangeLabel: 'القسمان M–N',
        pointsLabel: '20 درجة',
      },
      title: 'Read the email. Then choose the correct answer.',
      pointsLabel: '__ / 10 (2 points each)',
      pointsPerItem: 2,
      kind: 'mcq',
      optionStyle: 'dot',
      articleTitle: 'Email from Michelle (Las Vegas)',
      articleParagraphs: LAS_VEGAS_PARAGRAPHS,
      items: [
        {
          id: 'fta-m1',
          number: 1,
          prompt: 'What did they do at the airport before leaving?',
          options: [
            'have something to drink',
            'have something to eat',
            'have a rest',
          ],
          correctIndex: 0,
          explanationAr: 'ورد في الفقرة الثانية: "we even had time to have something to drink at the airport before leaving".',
        },
        {
          id: 'fta-m2',
          number: 2,
          prompt: 'Why do they turn off the air-conditioning in their room at night?',
          options: [
            "Because they don't like the noise.",
            "Because they don't need it.",
            'Because the room gets too cold.',
          ],
          correctIndex: 2,
          explanationAr: 'ورد في النص: "we have to turn it off at night because it gets too cold".',
        },
        {
          id: 'fta-m3',
          number: 3,
          prompt: 'What did Michelle say she wore when she was at the pool?',
          options: ['sandals', 'sunglasses', 'glasses'],
          correctIndex: 1,
          explanationAr: 'ورد في الفقرة الثالثة: "I wore my fashionable new sunglasses!".',
        },
        {
          id: 'fta-m4',
          number: 4,
          prompt: 'What is the weather like?',
          options: [
            "It's hot every day.",
            'It was hot yesterday but not very hot today.',
            "It's too cold.",
          ],
          correctIndex: 0,
          explanationAr: 'ورد في الفقرة الأولى: "The weather here today is very hot – about 95 degrees every day!".',
        },
        {
          id: 'fta-m5',
          number: 5,
          prompt: 'What are they doing this evening?',
          options: [
            "They're going out for a special dinner.",
            "They're going to a concert.",
            "They're going to see the Grand Canyon.",
          ],
          correctIndex: 0,
          explanationAr: 'ورد في الفقرة الأخيرة: "We are going to have a special dinner for my birthday tonight".',
        },
      ],
    },

    // ─── SECTION N: Reading Blogpost — Alamo Drafthouse (10 pts) ─────────────
    {
      id: 'fta-n',
      letter: 'N',
      title: 'Read the blogpost. Then circle the correct answer.',
      pointsLabel: '__ / 10 (2 points each)',
      pointsPerItem: 2,
      kind: 'inline-circle',
      articleTitle: 'The Alamo Drafthouse',
      articleParagraphs: ALAMO_DRAFTHOUSE_PARAGRAPHS,
      items: [
        {
          id: 'fta-n1',
          number: 1,
          before: 'The writer',
          choices: ['has', "hasn't"],
          after: 'been to a movie theatre in Los Angeles.',
          correctIndex: 0,
          explanationAr: 'بدأ الكاتب مقاله بـ "I\'ve been to Los Angeles where there are movie theaters..." ← (has).',
        },
        {
          id: 'fta-n2',
          number: 2,
          before: "The writer's favorite movie theater",
          choices: ['has', "doesn't have"],
          after: 'a lot of different types of food.',
          correctIndex: 0,
          explanationAr: 'يقدم المطعم أطباقاً مبتكرة متنوعة لكل فيلم (برجر السلمون والدجاج والنباتي والحلوى) ← (has).',
        },
        {
          id: 'fta-n3',
          number: 3,
          before: 'The chef at the movie theater',
          choices: ['never watches', 'watches'],
          after: 'the movies shown there.',
          correctIndex: 1,
          explanationAr: 'ورد في النص: "the chef in the restaurant kitchen prepares food after he has watched a film" ← (watches).',
        },
        {
          id: 'fta-n4',
          number: 4,
          before: 'There is a store where you can',
          choices: ['buy posters', 'meet movie actors and directors'],
          after: '.',
          correctIndex: 0,
          explanationAr: 'ورد في الفقرة الثالثة: "a store where you can buy posters and 3D glasses" ← (buy posters).',
        },
        {
          id: 'fta-n5',
          number: 5,
          before: 'There',
          choices: ['is one', 'are many'],
          after: 'special effects when you watch a movie at this theater.',
          correctIndex: 1,
          explanationAr: 'ذكر النص عدة مؤثرات: المقاعد المتحركة والعطور والرياح والدخان والمطر والبرق ← (are many).',
        },
      ],
    },
  ],
};

// ─── Flattened Questions for the Unified Leaks Bank & Custom Model Designer ──

const SOURCE_LABEL = 'اختبار أستاذ نواف — Final Test A (Units 1–12)';

function flattenFinalTestA(): LeakedQuestion[] {
  const out: LeakedQuestion[] = [];
  let seq = 1;

  for (const sec of NAWAF_FINAL_TEST_A_SHEET.sections) {
    if (sec.kind === 'mcq') {
      const sectionType = sec.letter === 'A' ? 'listening' : 'reading';
      const passageId = sec.letter === 'M' ? 'p-las-vegas-email' : undefined;
      for (const item of sec.items) {
        out.push({
          id: `bank-${item.id}`,
          number: seq++,
          section: sectionType,
          passageId,
          prompt: item.prompt,
          options: item.options,
          correctIndex: item.correctIndex,
          explanationAr: item.explanationAr,
          sourceName: SOURCE_LABEL,
          unitLabel: 'Units 1–12',
        });
      }
    } else if (sec.kind === 'inline-circle') {
      const sectionType =
        sec.letter === 'B'
          ? 'listening'
          : sec.letter === 'N'
            ? 'reading'
            : 'vocabulary';
      const passageId = sec.letter === 'N' ? 'p-alamo-drafthouse' : undefined;
      for (const item of sec.items) {
        const prompt = `${item.before} __________ ${item.after}`.replace(/\s+/g, ' ').trim();
        out.push({
          id: `bank-${item.id}`,
          number: seq++,
          section: sectionType,
          passageId,
          prompt,
          options: item.choices,
          correctIndex: item.correctIndex,
          explanationAr: item.explanationAr,
          sourceName: SOURCE_LABEL,
          unitLabel: 'Units 1–12',
        });
      }
    } else if (sec.kind === 'word-bank') {
      const sectionType = sec.letter === 'L' || sec.letter === 'F' ? 'grammar' : 'vocabulary';
      const poolAnswers = sec.items.map((i) => i.answer);
      for (const item of sec.items) {
        const distractors = poolAnswers.filter((w) => w !== item.answer).slice(0, 3);
        const options = [item.answer, ...distractors];
        const shift = seq % options.length;
        const rotated = [...options.slice(shift), ...options.slice(0, shift)];
        out.push({
          id: `bank-${item.id}`,
          number: seq++,
          section: sectionType,
          prompt: `${item.before} __________ ${item.after}`.replace(/\s+/g, ' ').trim(),
          options: rotated,
          correctIndex: rotated.indexOf(item.answer),
          explanationAr: item.explanationAr,
          sourceName: SOURCE_LABEL,
          unitLabel: 'Units 1–12',
        });
      }
    } else if (sec.kind === 'paragraph-circle') {
      for (const para of sec.paragraphs) {
        for (let i = 0; i < para.length; i++) {
          const part = para[i];
          if (part.type === 'choice' && part.id && part.choices && part.correctIndex !== undefined) {
            const prev = para[i - 1]?.text?.slice(-60) || '';
            const next = para[i + 1]?.text?.slice(0, 60) || '';
            out.push({
              id: `bank-${part.id}`,
              number: seq++,
              section: 'grammar',
              prompt: `...${prev.trim()} __________ ${next.trim()}...`,
              options: part.choices,
              correctIndex: part.correctIndex,
              explanationAr: part.explanationAr || '',
              sourceName: SOURCE_LABEL,
              unitLabel: 'Units 1–12',
            });
          }
        }
      }
    } else if (sec.kind === 'verb-form') {
      const poolAnswers = sec.items.map((i) => i.answer);
      for (const item of sec.items) {
        const distractors = poolAnswers.filter((w) => w !== item.answer).slice(0, 3);
        const options = [item.answer, ...distractors];
        const shift = seq % options.length;
        const rotated = [...options.slice(shift), ...options.slice(0, shift)];
        out.push({
          id: `bank-${item.id}`,
          number: seq++,
          section: 'grammar',
          prompt: `${item.before} __________ (${item.verb}) ${item.after}`.replace(/\s+/g, ' ').trim(),
          options: rotated,
          correctIndex: rotated.indexOf(item.answer),
          explanationAr: item.explanationAr,
          sourceName: SOURCE_LABEL,
          unitLabel: 'Units 1–12',
        });
      }
    } else if (sec.kind === 'matching') {
      for (const item of sec.items) {
        const correctOpt = sec.matchOptions.find((o) => o.letter === item.answerLetter);
        if (!correctOpt) continue;
        const distractors = sec.matchOptions
          .filter((o) => o.letter !== item.answerLetter)
          .slice(0, 3)
          .map((o) => o.label);
        const options = [correctOpt.label, ...distractors];
        const shift = seq % options.length;
        const rotated = [...options.slice(shift), ...options.slice(0, shift)];
        out.push({
          id: `bank-${item.id}`,
          number: seq++,
          section: 'grammar',
          prompt: item.description,
          options: rotated,
          correctIndex: rotated.indexOf(correctOpt.label),
          explanationAr: item.explanationAr,
          sourceName: SOURCE_LABEL,
          unitLabel: 'Units 1–12',
        });
      }
    }
  }

  return out;
}

export const NAWAF_FINAL_TEST_A_FLATTENED_QUESTIONS: LeakedQuestion[] = flattenFinalTestA();
