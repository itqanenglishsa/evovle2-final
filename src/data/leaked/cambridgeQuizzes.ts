import type {
  CambridgeQuizSheet,
  LeakedPassage,
  LeakedQuestion,
} from '../../types/leakedExam';

// ─── Exact Replica of Quiz4_7bd0ee9a.pdf (Solved) & Quiz8_1560d36a.pdf (Unsolved) ───
// EVOLVE 2 Special Edition — Unit 6 Quiz

export const CAMBRIDGE_UNIT6_SHEET: CambridgeQuizSheet = {
  id: 'cambridge-u6',
  unitNumber: 6,
  titleAr: 'اختبار الوحدة السادسة — EVOLVE 2 (Cambridge)',
  shortTitle: 'كويز الوحدة 6 (40 فقرة)',
  subtitle: 'EVOLVE 2 Special Edition · Listening + Vocabulary + Past Simple + Reading (Vacation Dangers)',
  sourceFilesLabel: 'ملف Quiz4.pdf (محلول) + Quiz8.pdf (غير محلول)',
  totalPoints: 50,
  durationMinutes: 45,
  defaultStudentName: 'Mr. Nawaf',
  sections: [
    {
      id: 'u6-a',
      letter: 'A',
      title: 'Listen to a radio interview. Then read the questions and choose the correct answer.',
      pointsLabel: '__ / 8 (2 points each)',
      pointsPerItem: 2,
      kind: 'mcq',
      optionStyle: 'dot',
      items: [
        {
          id: 'u6-a1',
          number: 1,
          prompt: 'Who is Isabella?',
          options: [
            "She's an athlete and she is talking about her races.",
            "She's interviewing Diego for a job.",
            "She's interviewing Diego about his volunteer work.",
          ],
          correctIndex: 2,
          explanationAr: 'إيزابيلا مذيعة تجري مقابلة إذاعية مع دييغو حول عمله التطوعي في السباق.',
        },
        {
          id: 'u6-a2',
          number: 2,
          prompt: 'When did Diego begin working for the Charity?',
          options: ['In 2016.', 'In 2015.', 'In 2005.'],
          correctIndex: 1,
          explanationAr: 'بدأ دييغو العمل التطوعي للجمعية الخيرية في عام 2015 (وفق نص الاستماع الرسمي لمنهج EVOLVE 2 Unit 6).',
        },
        {
          id: 'u6-a3',
          number: 3,
          prompt: 'Why did some people fall down?',
          options: [
            'Because they were thirsty and hungry.',
            'Because they were tired and needed a short rest.',
            'Because Diego stopped them.',
          ],
          correctIndex: 1,
          explanationAr: 'سقط بعض المشاركين لأنهم كانوا متعبين واحتاجوا إلى استراحة قصيرة.',
        },
        {
          id: 'u6-a4',
          number: 4,
          prompt: 'How did Diego feel about volunteering during the race?',
          options: [
            'He felt important.',
            "He didn't feel important.",
            "He didn't like volunteering at all.",
          ],
          correctIndex: 0,
          explanationAr: 'شعر دييغو بأهميته وسعادته بمساعدة المتسابقين خلال التطوع (He felt important).',
        },
      ],
    },
    {
      id: 'u6-b',
      letter: 'B',
      title: 'Circle the correct answer.',
      pointsLabel: '__ / 8 (1 point each)',
      pointsPerItem: 1,
      kind: 'inline-circle',
      example: {
        before: 'The festival was',
        choices: ['amazing', 'tired'],
        correctIndex: 0,
        after: '. They had all of our favorite activities and we were there till midnight.',
      },
      items: [
        {
          id: 'u6-b1',
          number: 1,
          before: 'I saw a',
          choices: ['proud', 'strange'],
          after: "animal in the park. I don't know what kind of animal it was.",
          correctIndex: 1,
          explanationAr: 'حيوان غريب لا يعرف نوعه ← (strange).',
        },
        {
          id: 'u6-b2',
          number: 2,
          before: "Dina worked all day, studied for four hours and then ran 15 kilometers, too! Isn't that",
          choices: ['crazy', 'loud'],
          after: '?',
          correctIndex: 0,
          explanationAr: 'فعل كل هذا في يوم واحد أمر جنوني ومدهش ← (crazy).',
        },
        {
          id: 'u6-b3',
          number: 3,
          before: 'Those new sneakers are so',
          choices: ['cool', 'tired'],
          after: '. Everyone wants them!',
          correctIndex: 0,
          explanationAr: 'حذاء رياضي رائع الجميع يريده ← (cool).',
        },
        {
          id: 'u6-b4',
          number: 4,
          before: 'It was my graduation last weekend. My friends had a picnic for me and I got really nice gifts. It was',
          choices: ['dangerous', 'perfect'],
          after: '!',
          correctIndex: 1,
          explanationAr: 'حفل التخرج والهدايا الجميلة كانت مثالية ← (perfect).',
        },
        {
          id: 'u6-b5',
          number: 5,
          before: 'His car is so fast that it can be',
          choices: ['angry', 'dangerous'],
          after: '.',
          correctIndex: 1,
          explanationAr: 'السيارة السريعة جداً قد تكون خطيرة ← (dangerous).',
        },
        {
          id: 'u6-b6',
          number: 6,
          before: 'My sister cooks dinner sometimes, but the food is',
          choices: ['horrible', 'proud'],
          after: ". We don't want to eat it!",
          correctIndex: 0,
          explanationAr: 'لا نريد أكله لأن الطعام سيئ جداً ← (horrible).',
        },
        {
          id: 'u6-b7',
          number: 7,
          before: 'We were really',
          choices: ['tired', 'perfect'],
          after: 'after we ran the marathon.',
          correctIndex: 0,
          explanationAr: 'بعد الجري في الماراثون شعرنا بالتعب الشديد ← (tired).',
        },
        {
          id: 'u6-b8',
          number: 8,
          before: 'The teacher was',
          choices: ['amazing', 'angry'],
          after: 'when none of the students did the homework.',
          correctIndex: 1,
          explanationAr: 'غضب المعلم لأن أياً من الطلاب لم يحل الواجب ← (angry).',
        },
      ],
    },
    {
      id: 'u6-c',
      letter: 'C',
      title: 'Complete the sentences with the words below.',
      pointsLabel: '__ / 8 (1 point each)',
      pointsPerItem: 1,
      kind: 'word-bank',
      wordBank: [
        { word: 'became' },
        { word: 'buying' },
        { word: 'got' },
        { word: 'graduate' },
        { word: 'grandparents' },
        { word: 'grew up', crossedOut: true },
        { word: 'had' },
        { word: 'learned' },
        { word: 'married' },
        { word: 'retire' },
        { word: 'school' },
      ],
      example: {
        before: 'We',
        answer: 'grew up',
        after: 'in a very small neighborhood.',
      },
      items: [
        {
          id: 'u6-c1',
          number: 1,
          before: 'Marge',
          after: 'a baby last week. I want to buy a special gift. What do you suggest?',
          answer: 'had',
          explanationAr: 'التعبير الصحيح لإنجاب طفل في الماضي هو (had a baby).',
        },
        {
          id: 'u6-c2',
          number: 2,
          before: 'Did you really',
          after: 'from college so long ago! It feels like yesterday!',
          answer: 'graduate',
          explanationAr: 'التخرج من الجامعة: (graduate from college).',
        },
        {
          id: 'u6-c3',
          number: 3,
          before: 'When I',
          after: 'to drive, I was really nervous because the instructor was so horrible.',
          answer: 'learned',
          explanationAr: 'تعلّم القيادة في الماضي: (learned to drive).',
        },
        {
          id: 'u6-c4',
          number: 4,
          before: 'Adriana is tired and wants to',
          after: 'from work. She started when she was only 15.',
          answer: 'retire',
          explanationAr: 'التقاعد من العمل: (retire from work).',
        },
        {
          id: 'u6-c5',
          number: 5,
          before: 'Did you hear that Philippe and Francisca got',
          after: 'last week?',
          answer: 'married',
          explanationAr: 'تزوجا الأسبوع الماضي: (got married).',
        },
        {
          id: 'u6-c6',
          number: 6,
          before: 'Johnny and Vanna became',
          after: 'last month. They now have four grandchildren!',
          answer: 'grandparents',
          explanationAr: 'أصبحا جدين ولديهما أحفاد: (became grandparents).',
        },
        {
          id: 'u6-c7',
          number: 7,
          before: 'Jacob',
          after: 'a job in a diner to help pay for college.',
          answer: 'got',
          explanationAr: 'حصل على وظيفة: (got a job).',
        },
        {
          id: 'u6-c8',
          number: 8,
          before: "I'm",
          after: "an apartment downtown. It's my dream home!",
          answer: 'buying',
          explanationAr: "بعد (I'm) نستخدم الفعل بـ (-ing): (buying an apartment).",
        },
      ],
    },
    {
      id: 'u6-d',
      letter: 'D',
      title: 'Complete the sentences with the correct form of the verbs in parentheses ().',
      pointsLabel: '__ / 6 (1 point each)',
      pointsPerItem: 1,
      kind: 'verb-form',
      example: {
        before: 'The school',
        answer: 'had',
        after: 'seven classmates on the swim team last semester.',
        verb: 'have',
      },
      items: [
        {
          id: 'u6-d1',
          number: 1,
          before: 'Where',
          after: 'you born? In a hospital or at home?',
          verb: 'be',
          answer: 'were',
          explanationAr: 'مع (you) في الماضي البسيط نستخدم (were) ← (Where were you born?).',
        },
        {
          id: 'u6-d2',
          number: 2,
          before: 'We',
          after: 'in a very small apartment when I was a child.',
          verb: 'live',
          answer: 'lived',
          explanationAr: 'ماضٍ بسيط منتظم من (live) ← (lived).',
        },
        {
          id: 'u6-d3',
          number: 3,
          before: 'My best friend',
          after: 'to school yesterday. Today she took the bus.',
          verb: 'walk',
          answer: 'walked',
          explanationAr: '(yesterday) ماضٍ بسيط ← (walked).',
        },
        {
          id: 'u6-d4',
          number: 4,
          before: 'Carla and her family',
          after: 'to a different city last year.',
          verb: 'move',
          answer: 'moved',
          explanationAr: '(last year) ماضٍ بسيط ← (moved).',
        },
        {
          id: 'u6-d5',
          number: 5,
          before: 'They',
          after: 'to a restaurant for dinner last night.',
          verb: 'go',
          answer: 'went',
          explanationAr: 'الفعل (go) شاذ في الماضي البسيط ويصبح (went).',
        },
        {
          id: 'u6-d6',
          number: 6,
          before: 'David',
          after: 'his grandmother in hospital. She was so happy to see him.',
          verb: 'visit',
          answer: 'visited',
          explanationAr: 'ماضٍ بسيط منتظم من (visit) ← (visited).',
        },
      ],
    },
    {
      id: 'u6-e',
      letter: 'E',
      title: 'Circle the correct answer.',
      pointsLabel: '__ / 8 (1 point each)',
      pointsPerItem: 1,
      kind: 'inline-circle',
      items: [
        {
          id: 'u6-e1',
          number: 1,
          before: 'Which podcast',
          choices: ['did', 'does'],
          after: 'he listen to yesterday?',
          correctIndex: 0,
          explanationAr: 'كلمة (yesterday) تدل على الماضي ← (did).',
        },
        {
          id: 'u6-e2',
          number: 2,
          before: 'Silvia had a good day in Rio, but she',
          choices: ['not stay', "didn't stay"],
          after: 'the whole day.',
          correctIndex: 1,
          explanationAr: "نفي الماضي البسيط يكون بـ (didn't + المصدر → didn't stay).",
        },
        {
          id: 'u6-e3',
          number: 3,
          before: 'Jordan had a beautiful house in the country. Why',
          choices: ['did he move', 'he moved'],
          after: 'to the city?',
          correctIndex: 0,
          explanationAr: 'تكوين السؤال في الماضي البسيط: (Why + did + الفاعل + المصدر).',
        },
        {
          id: 'u6-e4',
          number: 4,
          before: "We saw the Niagara Falls, but we didn't",
          choices: ['take', 'took'],
          after: 'the boat cruise on the Canadian side.',
          correctIndex: 0,
          explanationAr: "بعد (didn't) نستخدم المصدر المجرد (take).",
        },
        {
          id: 'u6-e5',
          number: 5,
          before: 'Sofia loves fish, so',
          choices: ['did she eat', 'did she ate'],
          after: 'a lot of swordfish on vacation?',
          correctIndex: 0,
          explanationAr: 'بعد (did) في السؤال يأتي الفعل مجرداً (eat) وليس (ate).',
        },
        {
          id: 'u6-e6',
          number: 6,
          before: 'At breakfast, Walter',
          choices: ["didn't drink", 'not drank'],
          after: 'his coffee because it was the first day of his new job.',
          correctIndex: 0,
          explanationAr: "النفي الصحيح في الماضي البسيط هو (didn't drink).",
        },
        {
          id: 'u6-e7',
          number: 7,
          before: '',
          choices: ['Did Freddie', 'Freddie'],
          after: 'run to the train station? He is always late!',
          correctIndex: 0,
          explanationAr: 'سؤال بنعم/لا في الماضي يبدأ بـ (Did + الفاعل).',
        },
        {
          id: 'u6-e8',
          number: 8,
          before: 'What',
          choices: ['did you', 'you'],
          after: 'study in college?',
          correctIndex: 0,
          explanationAr: 'السؤال عن الماضي يحتاج الفعل المساعد (did you).',
        },
      ],
    },
    {
      id: 'u6-f',
      letter: 'F',
      title: 'Read the article. Then choose the correct answer.',
      pointsLabel: '__ / 12 (2 points each)',
      pointsPerItem: 2,
      kind: 'mcq',
      optionStyle: 'paren',
      articleTitle: 'VACATION DANGERS',
      articleParagraphs: [
        'You might not connect the two, but did you know that going on vacation can be dangerous or even horrible?',
        'If you go on vacation by car, did you know that it can be a dangerous way to travel? People usually have accidents because they are very tired after driving for hours. This was what happened to San Diego TV news reporter Michel Grendo. He told us about his experience. When his late-night TV news show ended at midnight, he took his car and drove to Miami Beach for a long weekend. Unfortunately, he never arrived. His car had a small accident and he hit a tree. He called an ambulance because he broke his leg and spent his whole vacation in the hospital! Nobody else was hurt.',
        "If driving is not for you, you could take a bus. In the summer, there are a lot of people who go on vacation at the same time as you. If it's hot, people often get angry, and a perfect vacation can soon become horrible. Geologist Sarna Mendez told us about her experience. She was on a tour bus to see the beautiful White Sands National Monument in south-central New Mexico. On the first day, the bus broke down in the middle of the desert, miles from anywhere. They slept on the bus for two terrible nights before a rescue bus arrived. Sarna said it was a bus trip to forget!",
      ],
      items: [
        {
          id: 'u6-f1',
          number: 1,
          prompt: 'What time of day or night did Michel start his vacation and why?',
          options: [
            'In the morning before his TV news show.',
            'In the afternoon after his TV news show.',
            'At night after his TV news show.',
          ],
          correctIndex: 2,
          explanationAr: 'ذكر النص: "When his late-night TV news show ended at midnight, he took his car...".',
        },
        {
          id: 'u6-f2',
          number: 2,
          prompt: 'What accident did Michel Grend have?',
          options: [
            'His car hit a tree.',
            'His car broke.',
            'An ambulance broke his car.',
          ],
          correctIndex: 0,
          explanationAr: 'ورد حرفياً في النص: "His car had a small accident and he hit a tree."',
        },
        {
          id: 'u6-f3',
          number: 3,
          prompt: 'Where did he spend his vacation?',
          options: ['on the beach', 'at work', 'in the hospital'],
          correctIndex: 2,
          explanationAr: 'قضى إجازته كاملة في المستشفى (spent his whole vacation in the hospital).',
        },
        {
          id: 'u6-f4',
          number: 4,
          prompt: 'How can people feel when it is hot?',
          options: ['strange', 'horrible', 'angry'],
          correctIndex: 2,
          explanationAr: 'ورد حرفياً: "If it\'s hot, people often get angry".',
          errataWarningAr:
            'تنبيه تصحيحي: في ملف Quiz4 المرسوم باليد وُضعت دائرة على (horrible)، لكن النص يقول صراحةً "If it\'s hot, people often get angry" فالخيار الأدق هو c) angry.',
        },
        {
          id: 'u6-f5',
          number: 5,
          prompt: 'Where did Sarna want to go on vacation?',
          options: [
            'to Miami Beach',
            'to a national monument',
            'to the ocean on a tour bus',
          ],
          correctIndex: 1,
          explanationAr: 'كانت سارنا متجهة لرؤية النصب الوطني (White Sands National Monument)، بينما ميشيل هو من كان متجهاً إلى Miami Beach.',
          errataWarningAr:
            'تنبيه تصحيحي: في ملف Quiz4 المرسوم باليد وُضعت دائرة على (to Miami Beach) بالخطأ، والصحيح من النص هو b) to a national monument.',
        },
        {
          id: 'u6-f6',
          number: 6,
          prompt: 'How long did they sleep on the bus?',
          options: ['two nights', 'two weeks', 'two years'],
          correctIndex: 0,
          explanationAr: 'ورد في السطر قبل الأخير: "They slept on the bus for two terrible nights".',
        },
      ],
    },
  ],
};

// ─── Exact Replica of Quiz5_01c42340.pdf (Solved) & Quiz9_bab43339.pdf (Unsolved) ───
// EVOLVE 2 Special Edition — Unit 7 Quiz

export const CAMBRIDGE_UNIT7_SHEET: CambridgeQuizSheet = {
  id: 'cambridge-u7',
  unitNumber: 7,
  titleAr: 'اختبار الوحدة السابعة — EVOLVE 2 (Cambridge)',
  shortTitle: 'كويز الوحدة 7 (40 فقرة)',
  subtitle: 'EVOLVE 2 Special Edition · Listening + Money & Shopping + be going to + Quantifiers + Reading',
  sourceFilesLabel: 'ملف Quiz5.pdf (محلول) + Quiz9.pdf (غير محلول)',
  totalPoints: 50,
  durationMinutes: 45,
  defaultStudentName: 'Mr. Nawaf',
  sections: [
    {
      id: 'u7-a',
      letter: 'A',
      title: 'Listen to the radio interview. Then read the questions and choose the correct answer.',
      pointsLabel: '__ / 12 (2 points each)',
      pointsPerItem: 2,
      kind: 'mcq',
      optionStyle: 'dot',
      items: [
        {
          id: 'u7-a1',
          number: 1,
          prompt: 'Where does Tomaso live?',
          options: ['Mexico', 'London', 'New York'],
          correctIndex: 2,
          explanationAr: 'يعيش توماسو في نيويورك (New York) وفق مقابلة الوحدة السابعة.',
        },
        {
          id: 'u7-a2',
          number: 2,
          prompt: 'Why is Tomaso famous?',
          options: [
            'Because he is a celebrity.',
            'Because he has a long list of things to do next year.',
            'Because he likes social media.',
          ],
          correctIndex: 1,
          explanationAr: 'اشتهر توماسو بسبب قائمته الطويلة من المغامرات والتحديات للعام القادم.',
        },
        {
          id: 'u7-a3',
          number: 3,
          prompt: 'What is Tomaso going to do that makes him most famous?',
          options: [
            'climb to the top of the Empire State Building',
            "something he doesn't want to do",
            'walk across a desert without shoes',
          ],
          correctIndex: 2,
          explanationAr: 'أشهر تحدٍّ ينوي القيام به هو المشي عبر الصحراء بدون حذاء (walk across a desert without shoes).',
        },
        {
          id: 'u7-a4',
          number: 4,
          prompt: 'What is he going to take with him across the desert?',
          options: [
            'three camels, a tent and special shoes',
            'three camels, a tent and lots of water',
            'three camels and a tent',
          ],
          correctIndex: 1,
          explanationAr: 'سيأخذ معه ثلاثة جمال وخيمة والكثير من الماء (three camels, a tent and lots of water).',
        },
        {
          id: 'u7-a5',
          number: 5,
          prompt: 'What time of day is he going to walk across the desert?',
          options: ['at midday', 'at night', 'in the morning'],
          correctIndex: 1,
          explanationAr: 'سيمشي في الليل (at night) لتجنب حرارة الصحراء الشديدة نهاراً.',
        },
        {
          id: 'u7-a6',
          number: 6,
          prompt: 'Does Tomaso like using social media to post about his adventures?',
          options: [
            "yes, but only about what he's going to do",
            'yes, about everything',
            'no',
          ],
          correctIndex: 0,
          explanationAr: 'نعم، لكنه ينشر فقط عما يخطط للقيام به من مغامرات.',
        },
      ],
    },
    {
      id: 'u7-b',
      letter: 'B',
      title: 'Complete the sentences with the words below.',
      pointsLabel: '__ / 7 (1 point each)',
      pointsPerItem: 1,
      kind: 'word-bank',
      wordBank: [
        { word: 'wasted' },
        { word: 'paid back' },
        { word: 'saved' },
        { word: 'saved' },
        { word: 'borrowed' },
        { word: 'sold' },
        { word: 'saved' },
        { word: 'lent', crossedOut: true },
      ],
      example: {
        before: 'I',
        answer: 'lent',
        after: 'John my phone for a short time because he broke his.',
      },
      items: [
        {
          id: 'u7-b1',
          number: 1,
          before: 'Will',
          after: 'his friend his bike for $100.',
          answer: 'sold',
          explanationAr: 'باع دراجته لصديقه مقابل 100 دولار ← (sold).',
        },
        {
          id: 'u7-b2',
          number: 2,
          before: "Adriana's mom gave her $10. Adriana",
          after: 'the $10 a week later.',
          answer: 'paid back',
          explanationAr: 'أرجعت المبلغ لأمها بعد أسبوع ← (paid back).',
        },
        {
          id: 'u7-b3',
          number: 3,
          before: 'I',
          after: '$700 to buy a new laptop.',
          answer: 'saved',
          explanationAr: 'ادّخر 700 دولار لشراء حاسوب محمول ← (saved).',
        },
        {
          id: 'u7-b4',
          number: 4,
          before: 'I',
          after: "my friend's cookbook to make a cake.",
          answer: 'borrowed',
          explanationAr: 'استعار كتاب الطبخ من صديقه ← (borrowed).',
        },
        {
          id: 'u7-b5',
          number: 5,
          before: 'I spent $300 on a new shirt. My mom said I',
          after: 'my money.',
          answer: 'wasted',
          explanationAr: 'أنفق 300 دولار على قميص واحد، فقالت أمه إنه أهدر ماله ← (wasted).',
        },
        {
          id: 'u7-b6',
          number: 6,
          before: 'Cell phones were 50% off, so I',
          after: 'a lot of money.',
          answer: 'saved',
          explanationAr: 'بسبب خصم 50% وفّر الكثير من المال ← (saved).',
        },
        {
          id: 'u7-b7',
          number: 7,
          before: 'Annie',
          after: 'her extra money. Now she can use it to pay for a vacation.',
          answer: 'saved',
          explanationAr: 'ادّخرت المال الإضافي لتغطية تكاليف الإجازة ← (saved).',
        },
      ],
    },
    {
      id: 'u7-c',
      letter: 'C',
      title: 'Circle the correct answer.',
      pointsLabel: '__ / 8 (1 point each)',
      pointsPerItem: 1,
      kind: 'inline-circle',
      items: [
        {
          id: 'u7-c1',
          number: 1,
          before: 'Izan goes to the supermarket once a week and fills the shopping',
          choices: ['cart', 'shelf'],
          after: 'to the top.',
          correctIndex: 0,
          explanationAr: 'يملأ عربة التسوق (shopping cart).',
        },
        {
          id: 'u7-c2',
          number: 2,
          before: 'A',
          choices: ['customer', 'salesperson'],
          after: "can help you if you have questions when you're shopping.",
          correctIndex: 1,
          explanationAr: 'البائع (salesperson) هو من يساعدك عند وجود أسئلة أثناء التسوق.',
        },
        {
          id: 'u7-c3',
          number: 3,
          before: "I can't reach the tissues up there on that",
          choices: ['grocery store', 'shelf'],
          after: '. Can you help me, please?',
          correctIndex: 1,
          explanationAr: 'المناديل موضوعة فوق الرف العالي ← (shelf).',
        },
        {
          id: 'u7-c4',
          number: 4,
          before: 'Marjorie always goes to her local',
          choices: ['department', 'grocery store'],
          after: 'to buy her fruit and vegetables.',
          correctIndex: 1,
          explanationAr: 'الفواكه والخضراوات تُشترى من البقالة/متجر الأغذية ← (grocery store).',
        },
        {
          id: 'u7-c5',
          number: 5,
          before: 'The',
          choices: ['price', 'sale'],
          after: 'of all the jewelry in that store is crazy. I prefer to buy cheaper things online.',
          correctIndex: 0,
          explanationAr: 'سعر المجوهرات مرتفع جداً ← (price).',
        },
        {
          id: 'u7-c6',
          number: 6,
          before: 'Why is there such a long line at the',
          choices: ['shopping cart', 'checkout'],
          after: 'today?',
          correctIndex: 1,
          explanationAr: 'طابور طويل عند نقطة الدفع والمحاسبة ← (checkout).',
        },
        {
          id: 'u7-c7',
          number: 7,
          before: 'Help! The paper in the',
          choices: ['cash register', 'price'],
          after: 'is blocked, and I have twenty people waiting in line!',
          correctIndex: 0,
          explanationAr: 'ورق الفواتير عالق داخل آلة المحاسبة النقدية ← (cash register).',
        },
        {
          id: 'u7-c8',
          number: 8,
          before: "This desk is so old. Let's put it on",
          choices: ['sale', 'checkout'],
          after: 'to sell it more quickly.',
          correctIndex: 0,
          explanationAr: 'عرضه بالتخفيض لبيعه بسرعة: (put it on sale).',
        },
      ],
    },
    {
      id: 'u7-d',
      letter: 'D',
      title: 'Complete the sentences with be going to and one of the verbs below.',
      pointsLabel: '__ / 7 (1 point each)',
      pointsPerItem: 1,
      kind: 'word-bank',
      wordBank: [
        { word: 'shop' },
        { word: 'buy' },
        { word: 'go' },
        { word: 'start' },
        { word: 'meet' },
        { word: 'use' },
        { word: 'watch' },
      ],
      items: [
        {
          id: 'u7-d1',
          number: 1,
          before: 'Maria',
          after: "her credit card to pay because she doesn't have any cash.",
          answer: 'is going to use',
          explanationAr: 'مفرد (Maria) + (is going to) + الفعل (use).',
        },
        {
          id: 'u7-d2',
          number: 2,
          before: 'Our car is really old, so we',
          after: "a new car soon. I'm so excited!",
          answer: 'are going to buy',
          explanationAr: 'جمع (we) + (are going to) + الفعل (buy).',
        },
        {
          id: 'u7-d3',
          number: 3,
          before: 'I',
          after: "online as soon as Black Friday starts. It's fun!",
          answer: 'am going to shop',
          explanationAr: 'الضمير (I) + (am going to) + الفعل (shop).',
        },
        {
          id: 'u7-d4',
          number: 4,
          before: "When Serge gets to his friend's house later, they",
          after: 'the game on TV.',
          answer: 'are going to watch',
          explanationAr: 'جمع (they) + (are going to) + الفعل (watch).',
        },
        {
          id: 'u7-d5',
          number: 5,
          before: 'Herbie got the job! He',
          after: 'work next Monday.',
          answer: 'is going to start',
          explanationAr: 'مفرد (He) + (is going to) + الفعل (start).',
        },
        {
          id: 'u7-d6',
          number: 6,
          before: 'Jerry and Carole enjoyed their day out shopping. They',
          after: 'again next week.',
          answer: 'are going to go',
          explanationAr: 'جمع (They) + (are going to) + الفعل (go).',
        },
        {
          id: 'u7-d7',
          number: 7,
          before: 'Erica is free this evening, so she',
          after: 'a friend at a café later.',
          answer: 'is going to meet',
          explanationAr: 'مفرد (she) + (is going to) + الفعل (meet).',
        },
      ],
    },
    {
      id: 'u7-e',
      letter: 'E',
      title: 'Circle the correct answers.',
      pointsLabel: '__ / 8 (1 point each)',
      pointsPerItem: 1,
      kind: 'paragraph-circle',
      paragraphs: [
        [
          {
            type: 'text',
            text: 'Some / No / Any people buy things in different ways. We found that shopping online is an activity that ',
          },
          {
            type: 'choice',
            id: 'u7-e1',
            number: 1,
            choices: ['many', 'no', 'none'],
            correctIndex: 0,
            explanationAr: 'مع الاسم الجمع المعدود (people) في الإثبات نستخدم (many).',
          },
          { type: 'text', text: ' people do from work. Do your coworkers do it?' },
        ],
        [
          {
            type: 'text',
            text: 'During the lunch break, people surf the net at their desk on their laptop. They look for ',
          },
          {
            type: 'choice',
            id: 'u7-e2',
            number: 2,
            choices: ['some', 'all', 'none'],
            correctIndex: 0,
            explanationAr: 'في الجملة المثبتة نستخدم (some) للبحث عن بعض الملابس الجديدة.',
          },
          {
            type: 'text',
            text: " new clothes or a book. They don't like wasting time in a line at the checkout of the grocery store or department store. We also learned that ",
          },
          {
            type: 'choice',
            id: 'u7-e3',
            number: 3,
            choices: ['none', 'many', 'a'],
            correctIndex: 1,
            explanationAr: 'عبارة (many, but not all, men) تعني كثير من الرجال وليس جميعهم.',
          },
          { type: 'text', text: ', but not all, men buy jewelry online for their partners. How ' },
          {
            type: 'choice',
            id: 'u7-e4',
            number: 4,
            choices: ['some', 'all', 'many'],
            correctIndex: 2,
            explanationAr: 'للسؤال عن العدد نستخدم (How many people).',
          },
          {
            type: 'text',
            text: " people do you think do their grocery shopping from their computer at work? We found 100% do it, so that's ",
          },
          {
            type: 'choice',
            id: 'u7-e5',
            number: 5,
            choices: ['all', 'none', 'a'],
            correctIndex: 0,
            explanationAr: 'نسبة 100% تعني الجميع ← (all of them).',
          },
          {
            type: 'text',
            text: " of them! They don't go online at home. They prefer to use their lunch break to buy ",
          },
          {
            type: 'choice',
            id: 'u7-e6',
            number: 6,
            choices: ['none', 'some', 'all'],
            correctIndex: 2,
            explanationAr: 'قبل (the things) نستخدم (all) لتصبح (all the things).',
          },
          {
            type: 'text',
            text: " the things they want online. They save a lot of money this way! I think this idea is pretty cool, so I'm going to look out for ",
          },
          {
            type: 'choice',
            id: 'u7-e7',
            number: 7,
            choices: ['all', 'some', 'a'],
            correctIndex: 1,
            explanationAr: '(new shoes) جمع فنستخدم معه (some) وليس (a).',
          },
          { type: 'text', text: ' new shoes on a new shopping website this weekend.' },
        ],
        [
          { type: 'text', text: 'When I went to the store last weekend ' },
          {
            type: 'choice',
            id: 'u7-e8',
            number: 8,
            choices: ['many', 'a', 'none of'],
            correctIndex: 2,
            explanationAr: 'لا شيء من الأحذية كان بالمقاس المناسب ← (none of the shoes).',
          },
          { type: 'text', text: " the shoes I saw were the right size for me! Maybe I'll get lucky online!" },
        ],
      ],
    },
    {
      id: 'u7-f',
      letter: 'F',
      title: "Read the blog post. Circle True, False, or Doesn't Say for each statement.",
      pointsLabel: '__ / 8 (2 points each)',
      pointsPerItem: 2,
      kind: 'tfd',
      articleTitle: 'Volunteering! Why not?',
      articleAuthor: 'Cristine says:',
      articleParagraphs: [
        "Why not consider doing something different this summer? You're not going to get rich financially doing this, but this experience will make you richer in many other ways.",
        "Volunteering in South America gives you the chance to travel around some truly amazing places or across 12 different countries without spending a fortune. I traveled through the jungle and over the mountains and only spent about $100 a month. It's difficult to say which place was the most interesting, but one of them that I remember very well was volunteering in Santa Cruz at a center that helps kids of all ages – from babies to young adults – to learn about Bolivian culture because the city has no cultural center. I helped the director, Gabriela, do the housework, serve lunch and give English lessons every day. We also went shopping every day to buy the cheap food on sale but there wasn't much. I loved it, but they need more volunteers to go and help them. Most of all, they need more dishes for the 91 kids, and more food to feed them all.",
        "I'm going to go back in the spring. If you want an interesting vacation, and you don't want to spend a lot of money next summer, I really suggest volunteering! And why not go and help Gabriela? You'll find a welcoming place and fantastic kids!",
      ],
      items: [
        {
          id: 'u7-f1',
          number: 1,
          statement: 'Cristine volunteered last summer.',
          answer: "Doesn't Say",
          explanationAr: "لم يذكر النص متى بالضبط تطوعت كريستين (لم يحدد أنه الصيف الماضي) ← (Doesn't Say).",
        },
        {
          id: 'u7-f2',
          number: 2,
          statement: 'She traveled across 12 countries in South America.',
          answer: 'True',
          explanationAr: 'ذكر النص السفر عبر 12 دولة مختلفة في أمريكا الجنوبية ← (True).',
        },
        {
          id: 'u7-f3',
          number: 3,
          statement: 'When they went shopping they bought a lot of food.',
          answer: 'False',
          explanationAr: 'ذكر النص "buy the cheap food on sale but there wasn\'t much" أي لم يكن هناك طعام كثير ← (False).',
        },
        {
          id: 'u7-f4',
          number: 4,
          statement: 'Cristine is going to go back to Santa Cruz next summer.',
          answer: 'False',
          explanationAr: 'قالت "I\'m going to go back in the spring" أي في الربيع وليس الصيف القادم ← (False).',
        },
      ],
    },
  ],
};

// ─── Exact Replica of Quiz7_fa6c9c0c.pdf ───
// EVOLVE 2 Special Edition — Unit 8 Quiz

export const CAMBRIDGE_UNIT8_SHEET: CambridgeQuizSheet = {
  id: 'cambridge-u8',
  unitNumber: 8,
  titleAr: 'اختبار الوحدة الثامنة — EVOLVE 2 (Cambridge)',
  shortTitle: 'كويز الوحدة 8 (39 فقرة)',
  subtitle: 'EVOLVE 2 Special Edition · Listening + Food Categories & Adjectives + Quantifiers + Verb Patterns + Reading',
  sourceFilesLabel: 'ملف Quiz7.pdf (الاختبار الكامل للوحدة 8)',
  totalPoints: 52,
  durationMinutes: 45,
  sections: [
    {
      id: 'u8-a',
      letter: 'A',
      title: 'Listen to the conversation between two friends, Ashwaq and Cathy. Then read the sentences and circle the correct answers.',
      pointsLabel: '__ / 8 (2 points each)',
      pointsPerItem: 2,
      kind: 'inline-circle',
      items: [
        {
          id: 'u8-a1',
          number: 1,
          before: 'Ashwaq',
          choices: ['can', "can't"],
          after: 'go away for a long weekend with Cathy.',
          correctIndex: 1,
          explanationAr: 'في حوار الوحدة الثامنة لا تستطيع أشواق السفر مع كاثي لأنها مشغولة بالعمل على مقال.',
        },
        {
          id: 'u8-a2',
          number: 2,
          before: 'When they meet, Ashwaq',
          choices: ['knows', "doesn't know"],
          after: 'what food festival she wants to write about.',
          correctIndex: 1,
          explanationAr: 'عندما تلتقيان لا تكون أشواق قد قررت بعد أي مهرجان طعام ستكتب عنه.',
        },
        {
          id: 'u8-a3',
          number: 3,
          before: 'The meals for the Portland Dining Month are',
          choices: ['expensive', 'cheap'],
          after: '.',
          correctIndex: 1,
          explanationAr: 'وجبات مهرجان Portland Dining Month أسعارها مناسبة ورخيصة نسبياً (cheap).',
        },
        {
          id: 'u8-a4',
          number: 4,
          before: '',
          choices: ['The Portland Dining Month', 'The Mochitsuki Japanese food festival'],
          after: 'is in January.',
          correctIndex: 1,
          explanationAr: 'مهرجان Mochitsuki الياباني يقام في شهر يناير (January).',
        },
      ],
    },
    {
      id: 'u8-b',
      letter: 'B',
      title: 'Write the words in the correct categories.',
      pointsLabel: '__ / 13 (1 point each)',
      pointsPerItem: 1,
      kind: 'categorize',
      wordBank: [
        { word: 'avocado', crossedOut: true },
        { word: 'burger' },
        { word: 'corn' },
        { word: 'lettuce' },
        { word: 'noodles' },
        { word: 'onion' },
        { word: 'pasta' },
        { word: 'peanut butter' },
        { word: 'pepper' },
        { word: 'salmon' },
        { word: 'salt' },
        { word: 'strawberry' },
      ],
      categories: [
        {
          id: 'u8-b1',
          number: 1,
          label: 'Fruit',
          exampleWord: 'avocado',
          slots: 1,
          validWords: ['strawberry'],
        },
        {
          id: 'u8-b2',
          number: 2,
          label: 'Vegetables',
          slots: 3,
          validWords: ['corn', 'lettuce', 'onion'],
        },
        {
          id: 'u8-b3',
          number: 3,
          label: 'Fish',
          slots: 1,
          validWords: ['salmon'],
        },
        {
          id: 'u8-b4',
          number: 4,
          label: 'Meals',
          slots: 3,
          validWords: ['burger', 'noodles', 'pasta'],
        },
        {
          id: 'u8-b5',
          number: 5,
          label: 'To flavor food',
          slots: 2,
          validWords: ['pepper', 'salt'],
        },
        {
          id: 'u8-b6',
          number: 6,
          label: 'To eat on bread',
          slots: 1,
          validWords: ['peanut butter'],
        },
      ],
    },
    {
      id: 'u8-c',
      letter: 'C',
      title: 'Complete the sentences with the words below.',
      pointsLabel: '__ / 7 (1 point each)',
      pointsPerItem: 1,
      kind: 'word-bank',
      wordBank: [
        { word: 'spicy' },
        { word: 'sour' },
        { word: 'bitter' },
        { word: 'raw' },
        { word: 'fresh' },
        { word: 'boiled' },
        { word: 'roasted' },
      ],
      items: [
        {
          id: 'u8-c1',
          number: 1,
          before: 'This chicken is',
          after: 'in the oven with vegetables.',
          answer: 'roasted',
          explanationAr: 'الدجاج المشوي/المحمر في الفرن (in the oven) يُسمى (roasted).',
        },
        {
          id: 'u8-c2',
          number: 2,
          before: 'The opposite of cooked food is',
          after: 'food.',
          answer: 'raw',
          explanationAr: 'عكس الطعام المطبوخ هو الطعام النيئ ← (raw).',
        },
        {
          id: 'u8-c3',
          number: 3,
          before: 'This coffee is very',
          after: ". I'm going to put some sugar in it.",
          answer: 'bitter',
          explanationAr: 'القهوة التي تحتاج سكراً تكون مُرّة المذاق ← (bitter).',
        },
        {
          id: 'u8-c4',
          number: 4,
          before: 'This food is very',
          after: '. Does it have a lot of chili?',
          answer: 'spicy',
          explanationAr: 'الطعام الذي يحتوي على الكثير من الفلفل الحار (chili) هو حار ← (spicy).',
        },
        {
          id: 'u8-c5',
          number: 5,
          before: 'These strawberries are delicious. They are so',
          after: '.',
          answer: 'fresh',
          explanationAr: 'الفراولة اللذيذة توصف بأنها طازجة ← (fresh).',
        },
        {
          id: 'u8-c6',
          number: 6,
          before: 'I usually have cereal for breakfast, and sometimes on Sunday I have a',
          after: 'egg.',
          answer: 'boiled',
          explanationAr: 'بيضة مسلوقة على الإفطار ← (boiled egg).',
        },
        {
          id: 'u8-c7',
          number: 7,
          before: 'This lemon juice is too',
          after: "for me to drink it. I don't like it.",
          answer: 'sour',
          explanationAr: 'عصير الليمون حامض المذاق ← (sour).',
        },
      ],
    },
    {
      id: 'u8-d',
      letter: 'D',
      title: 'Circle the correct answer.',
      pointsLabel: '__ / 8 (1 point each)',
      pointsPerItem: 1,
      kind: 'inline-circle',
      items: [
        {
          id: 'u8-d1',
          number: 1,
          before: 'I drink a lot of coffee every day. I drink',
          choices: ['too much', 'too many', 'some'],
          after: '.',
          correctIndex: 0,
          explanationAr: 'القهوة (coffee) غير معدود، والكثرة الزائدة لغير المعدود هي (too much).',
        },
        {
          id: 'u8-d2',
          number: 2,
          before: 'This dish needs',
          choices: ['a little', 'a few', 'not many'],
          after: 'more salt.',
          correctIndex: 0,
          explanationAr: 'الملح (salt) غير معدود، فنستخدم معه (a little).',
        },
        {
          id: 'u8-d3',
          number: 3,
          before: "There isn't",
          choices: ['much', 'many', 'a few'],
          after: 'milk left in the refrigerator.',
          correctIndex: 0,
          explanationAr: 'الحليب (milk) غير معدود في النفي ← (much).',
        },
        {
          id: 'u8-d4',
          number: 4,
          before: 'There are',
          choices: ['a few', 'much', 'a little'],
          after: 'people in class today.',
          correctIndex: 0,
          explanationAr: '(people) جمع معدود فنستخدم معه (a few).',
        },
        {
          id: 'u8-d5',
          number: 5,
          before: 'I usually have',
          choices: ['some', 'a few', 'not many'],
          after: 'yogurt and fruit for breakfast.',
          correctIndex: 0,
          explanationAr: 'الزبادي (yogurt) غير معدود في جملة مثبتة ← (some).',
        },
        {
          id: 'u8-d6',
          number: 6,
          before: 'In China they eat',
          choices: ['a lot of', 'many', 'a few'],
          after: 'noodles.',
          correctIndex: 0,
          explanationAr: 'في الجمل المثبتة للتعبير عن الكثرة نستخدم (a lot of noodles).',
        },
        {
          id: 'u8-d7',
          number: 7,
          before: "There are three chilies here. That's",
          choices: ['too many', 'some', 'too much'],
          after: 'chilies.',
          correctIndex: 0,
          explanationAr: '(chilies) جمع معدود، فالكثرة الزائدة للمعدود هي (too many).',
        },
        {
          id: 'u8-d8',
          number: 8,
          before: "I'm going to buy",
          choices: ['some', 'a few', 'too many'],
          after: 'salmon for dinner.',
          correctIndex: 0,
          explanationAr: '(salmon) كطعام غير معدود فنستخدم معه (some).',
        },
      ],
    },
    {
      id: 'u8-e',
      letter: 'E',
      title: 'Choose the correct answer.',
      pointsLabel: '__ / 8 (1 point each)',
      pointsPerItem: 1,
      kind: 'mcq',
      optionStyle: 'paren',
      example: 'EXAMPLE: I love to teach my friends how to cook.   A to teach   B teach   C taught',
      items: [
        {
          id: 'u8-e1',
          number: 1,
          prompt: "I want __________ how you make this dish. It's amazing!",
          options: ['know', 'to know', 'knowing'],
          correctIndex: 1,
          explanationAr: 'الفعل (want) يتبعه دائماً (to + المصدر → to know).',
        },
        {
          id: 'u8-e2',
          number: 2,
          prompt: 'This coffee is very bitter. I need __________ some sugar.',
          options: ['add', 'to add', 'adding'],
          correctIndex: 1,
          explanationAr: 'الفعل (need) يتبعه (to + المصدر → to add).',
        },
        {
          id: 'u8-e3',
          number: 3,
          prompt: 'I would like __________ one of the burgers.',
          options: ['try', 'to try', 'trying'],
          correctIndex: 1,
          explanationAr: 'التعبير (would like) يتبعه دائماً (to + المصدر → to try).',
        },
        {
          id: 'u8-e4',
          number: 4,
          prompt: "I can't stand __________ out to expensive restaurants when I can cook at home.",
          options: ['go', 'to go', 'going'],
          correctIndex: 2,
          explanationAr: "التعبير (can't stand) يتبعه فعل بـ (-ing → going).",
        },
        {
          id: 'u8-e5',
          number: 5,
          prompt: 'I like __________ my lunch to work with me.',
          options: ['take', 'to take', 'took'],
          correctIndex: 1,
          explanationAr: 'من الخيارات المتاحة، الفعل (like) يأخذ (to take).',
        },
        {
          id: 'u8-e6',
          number: 6,
          prompt: 'I like spicy food and I love __________ Indian food.',
          options: ['eat', 'eating', 'ate'],
          correctIndex: 1,
          explanationAr: 'من الخيارات المتاحة، الفعل (love) يتبعه (eating).',
        },
        {
          id: 'u8-e7',
          number: 7,
          prompt: 'I like cooking, but I hate __________ for food.',
          options: ['shopping', 'shop', 'shopped'],
          correctIndex: 0,
          explanationAr: 'الفعل (hate) يتبعه (shopping) من الخيارات المتاحة.',
        },
        {
          id: 'u8-e8',
          number: 8,
          prompt: "My brother is a chef in a restaurant and he doesn't mind __________ all day.",
          options: ['cook', 'to cook', 'cooking'],
          correctIndex: 2,
          explanationAr: "التعبير (doesn't mind) يتبعه دائماً فعل ينتهي بـ (-ing → cooking).",
        },
      ],
    },
    {
      id: 'u8-f',
      letter: 'F',
      title: 'Read the article and then match the descriptions.',
      pointsLabel: '__ / 8 (2 points each)',
      pointsPerItem: 2,
      kind: 'matching',
      articleTitle: 'Comfort food from around the world',
      articleSections: [
        {
          heading: 'Masala dosa, India',
          text: 'This is a typical food from India and it is great for breakfast or for a snack. To make a masala dosa you need to make a crepe from rice and egg. Then you fill the crepe with a mixture of potato and onion. You eat the crepes with lentils and chilies or with coconut sauce and chili. They are amazing!',
        },
        {
          heading: 'Som tam, Thailand',
          text: 'This is a famous salad from Thailand. To make the salad you need noodles, onions, tomatoes, peanuts, seafood, fish sauce and green beans. You need to first boil the noodles and then mix them with the fresh ingredients. If you like spicy food, then you can add some chili to make it spicy. It is a great dish and full of flavor.',
        },
        {
          heading: 'French toast, Hong Kong',
          text: 'To make this you need two pieces of toast and you put some peanut butter on them both. You put the two pieces together and then you put egg all over it and you fry it until it is brown. Enjoy!',
        },
        {
          heading: 'Fish and chips, UK',
          text: 'The most typical dish from the island. You mix some milk and eggs and then cover a piece of fresh fish with it. Then fry the fish and eat it with French fries. Add some salt and pepper to add some taste. What are you waiting for?',
        },
      ],
      matchOptions: [
        { letter: 'a', label: 'Som tam' },
        { letter: 'b', label: 'Fish and chips' },
        { letter: 'c', label: 'Masala dosa' },
        { letter: 'd', label: 'French toast' },
      ],
      items: [
        {
          id: 'u8-f1',
          number: 1,
          description: 'This is a simple dish with only two main ingredients.',
          answerLetter: 'b',
          explanationAr: 'طبق Fish and chips (السمك والبطاطس المقلية) يتكون من مكونين أساسيين بسيطين.',
        },
        {
          id: 'u8-f2',
          number: 2,
          description: 'This is like a fried sandwich.',
          answerLetter: 'd',
          explanationAr: 'توست هونغ كونغ الفرنسي (French toast) عبارة عن قطعتي توست محشوتين بزبدة الفول السوداني ومقليتين كالساندويتش المقلي.',
        },
        {
          id: 'u8-f3',
          number: 3,
          description: 'To make this dish you start by boiling something.',
          answerLetter: 'a',
          explanationAr: 'في وصفة Som tam نبدأ بسلق المعكرونة أولاً: "You need to first boil the noodles".',
        },
        {
          id: 'u8-f4',
          number: 4,
          description: 'People usually eat this as the first meal of the day or as a snack.',
          answerLetter: 'c',
          explanationAr: 'ذكر النص عن Masala dosa: "it is great for breakfast or for a snack".',
        },
      ],
    },
  ],
};

export const ALL_CAMBRIDGE_QUIZ_SHEETS: CambridgeQuizSheet[] = [
  CAMBRIDGE_UNIT6_SHEET,
  CAMBRIDGE_UNIT7_SHEET,
  CAMBRIDGE_UNIT8_SHEET,
];

// ─── Passages extracted from Cambridge Quizzes for the Unified Leaks Bank & Generator ───

export const CAMBRIDGE_PASSAGES: LeakedPassage[] = [
  {
    id: 'p-vacation-dangers',
    title: 'VACATION DANGERS',
    subtitle: 'كويز الوحدة 6 — قطعة القراءة (Quiz4 & Quiz8)',
    paragraphs:
      CAMBRIDGE_UNIT6_SHEET.sections[5].kind === 'mcq'
        ? CAMBRIDGE_UNIT6_SHEET.sections[5].articleParagraphs || []
        : [],
  },
  {
    id: 'p-volunteering',
    title: 'Volunteering! Why not?',
    subtitle: 'كويز الوحدة 7 — قطعة القراءة (Quiz5 & Quiz9)',
    paragraphs:
      CAMBRIDGE_UNIT7_SHEET.sections[5].kind === 'tfd'
        ? CAMBRIDGE_UNIT7_SHEET.sections[5].articleParagraphs
        : [],
  },
  {
    id: 'p-comfort-world',
    title: 'Comfort food from around the world',
    subtitle: 'كويز الوحدة 8 — قطعة القراءة (Quiz7)',
    paragraphs:
      CAMBRIDGE_UNIT8_SHEET.sections[5].kind === 'matching'
        ? (CAMBRIDGE_UNIT8_SHEET.sections[5].articleSections ?? []).map(
            (s) => `${s.heading}: ${s.text}`
          )
        : [],
  },
];

// ─── Flatten ALL Cambridge Quiz questions into standard MCQ items for the Unified Bank & Model Designer ───

function buildBankQuestionsFromSheet(sheet: CambridgeQuizSheet): LeakedQuestion[] {
  const result: LeakedQuestion[] = [];
  let seq = 1;
  const sourceName = `كويز الوحدة ${sheet.unitNumber} (${sheet.sourceFilesLabel.split(' ')[1]})`;

  for (const sec of sheet.sections) {
    if (sec.kind === 'mcq') {
      const isReading = Boolean(sec.articleParagraphs);
      const passageId = isReading
        ? sheet.unitNumber === 6
          ? 'p-vacation-dangers'
          : undefined
        : undefined;
      for (const item of sec.items) {
        result.push({
          id: `bank-${item.id}`,
          number: seq++,
          section: isReading ? 'reading' : sec.letter === 'A' ? 'listening' : 'grammar',
          prompt: item.prompt,
          options: item.options,
          correctIndex: item.correctIndex,
          explanationAr: item.explanationAr,
          errataWarningAr: item.errataWarningAr,
          passageId,
          sourceName,
          unitLabel: `Unit ${sheet.unitNumber}`,
        });
      }
    } else if (sec.kind === 'inline-circle') {
      const sectionType =
        sec.letter === 'A'
          ? 'listening'
          : sec.letter === 'D' || sec.letter === 'E'
            ? 'grammar'
            : 'vocabulary';
      for (const item of sec.items) {
        result.push({
          id: `bank-${item.id}`,
          number: seq++,
          section: sectionType,
          prompt: `${item.before ? `${item.before} ` : ''}__________ ${item.after}`.trim(),
          options: item.choices,
          correctIndex: item.correctIndex,
          explanationAr: item.explanationAr,
          sourceName,
          unitLabel: `Unit ${sheet.unitNumber}`,
        });
      }
    } else if (sec.kind === 'word-bank') {
      const sectionType = sec.letter === 'D' ? 'grammar' : 'vocabulary';
      const uniqueAnswers = Array.from(new Set(sec.items.map((i) => i.answer)));
      for (const item of sec.items) {
        const distractors = uniqueAnswers.filter((w) => w !== item.answer).slice(0, 3);
        const options = [item.answer, ...distractors];
        // Deterministic rotation by item number so correctIndex isn't always 0
        const rot = item.number % options.length;
        const rotated = [...options.slice(rot), ...options.slice(0, rot)];
        const correctIndex = rotated.indexOf(item.answer);
        result.push({
          id: `bank-${item.id}`,
          number: seq++,
          section: sectionType,
          prompt: `${item.before} __________ ${item.after}`.trim(),
          options: rotated,
          correctIndex,
          explanationAr: item.explanationAr,
          sourceName,
          unitLabel: `Unit ${sheet.unitNumber}`,
        });
      }
    } else if (sec.kind === 'verb-form') {
      const formsMap: Record<string, string[]> = {
        be: ['was', 'were', 'are', 'is'],
        live: ['live', 'lived', 'living', 'lives'],
        walk: ['walk', 'walks', 'walked', 'walking'],
        move: ['move', 'moved', 'moving', 'moves'],
        go: ['go', 'goes', 'went', 'going'],
        visit: ['visit', 'visited', 'visiting', 'visits'],
      };
      for (const item of sec.items) {
        const options = formsMap[item.verb] || [item.answer, item.verb, `${item.verb}s`, `${item.verb}ing`];
        result.push({
          id: `bank-${item.id}`,
          number: seq++,
          section: 'grammar',
          prompt: `${item.before} __________ ${item.after} (${item.verb})`,
          options,
          correctIndex: Math.max(0, options.indexOf(item.answer)),
          explanationAr: item.explanationAr,
          sourceName,
          unitLabel: `Unit ${sheet.unitNumber}`,
        });
      }
    } else if (sec.kind === 'paragraph-circle') {
      for (const para of sec.paragraphs) {
        for (let idx = 0; idx < para.length; idx++) {
          const part = para[idx];
          if (part.type === 'choice' && part.id && part.choices && part.correctIndex !== undefined) {
            const prevTxt = para[idx - 1]?.text?.slice(-55) || '';
            const nextTxt = para[idx + 1]?.text?.slice(0, 55) || '';
            result.push({
              id: `bank-${part.id}`,
              number: seq++,
              section: 'grammar',
              prompt: `...${prevTxt.trim()} __________ ${nextTxt.trim()}...`,
              options: part.choices,
              correctIndex: part.correctIndex,
              explanationAr: part.explanationAr || '',
              sourceName,
              unitLabel: `Unit ${sheet.unitNumber}`,
            });
          }
        }
      }
    } else if (sec.kind === 'tfd') {
      const tfdOptions: Array<'True' | 'False' | "Doesn't Say"> = ['True', 'False', "Doesn't Say"];
      for (const item of sec.items) {
        result.push({
          id: `bank-${item.id}`,
          number: seq++,
          section: 'reading',
          passageId: 'p-volunteering',
          prompt: `${item.statement} (True / False / Doesn't Say)`,
          options: tfdOptions,
          correctIndex: tfdOptions.indexOf(item.answer),
          explanationAr: item.explanationAr,
          sourceName,
          unitLabel: `Unit ${sheet.unitNumber}`,
        });
      }
    } else if (sec.kind === 'matching') {
      const matchLabels = sec.matchOptions.map((o) => o.label);
      for (const item of sec.items) {
        const correctIdx = Math.max(
          0,
          sec.matchOptions.findIndex((o) => o.letter === item.answerLetter)
        );
        result.push({
          id: `bank-${item.id}`,
          number: seq++,
          section: 'reading',
          passageId: 'p-comfort-world',
          prompt: item.description,
          options: matchLabels,
          correctIndex: correctIdx,
          explanationAr: item.explanationAr,
          sourceName,
          unitLabel: `Unit ${sheet.unitNumber}`,
        });
      }
    }
  }

  return result;
}

export const CAMBRIDGE_FLATTENED_QUESTIONS: LeakedQuestion[] = [
  ...buildBankQuestionsFromSheet(CAMBRIDGE_UNIT6_SHEET),
  ...buildBankQuestionsFromSheet(CAMBRIDGE_UNIT7_SHEET),
  ...buildBankQuestionsFromSheet(CAMBRIDGE_UNIT8_SHEET),
];
