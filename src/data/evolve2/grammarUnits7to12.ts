import type { UnitGrammarGuide } from '../../types/book';

export const GRAMMAR_UNITS_7_TO_12: Record<number, UnitGrammarGuide> = {
  7: {
    unitNumber: 7,
    rules: [
      {
        id: 'u7-quantifiers',
        titleAr: 'المحددات الكمية للمعدود وغير المعدود (Quantifiers)',
        titleEn: 'Quantifiers: Countable vs. Uncountable Nouns',
        summaryAr:
          'تعتمد اختيار أداة الكمية في الطعام والشراب على نوع الاسم: هل هو معدود جمع (apples, eggs) أم غير معدود (water, rice, sugar, bread, cheese).',
        formula: 'Countable: many / a few  |  Uncountable: much / a little  |  Both: a lot of / some / any',
        table: {
          headers: ['الأداة', 'مع المعدود (Plural)', 'مع غير المعدود (Uncountable)', 'الاستخدام'],
          rows: [
            ['a lot of / lots of', '✓ (a lot of apples)', '✓ (a lot of sugar)', 'الإثبات والنفي والسؤال'],
            ['many / a few', '✓ (many eggs / a few tomatoes)', '✗', 'للمعدود فقط (كثير / قليل)'],
            ['much / a little', '✗', '✓ (much milk / a little salt)', 'لغير المعدود فقط (much في النفي والسؤال)'],
            ['some', '✓ (some snacks)', '✓ (some water)', 'الإثبات والعرض والطلب المهذب'],
            ['any', '✓ (any onions)', '✓ (any oil)', 'النفي والسؤال'],
          ],
        },
        points: [
          'للسؤال عن العدد (معدود): How many oranges do we need? وللسؤال عن الكمية (غير معدود): How much rice do we have?',
          'في العرض والطلب المهذب نستخدم some وليس any: Would you like some tea? / Can I have some water?',
          'تذكّر أن أسماء مثل: bread, rice, cheese, butter, meat, fruit, information, advice غير معدودة ولا تأخذ (s) الجمع.',
        ],
        examples: [
          {
            en: 'We have a few lemons, a little olive oil, and a lot of vegetables.',
            ar: 'لدينا بضع حبات ليمون، وقليل من زيت الزيتون، والكثير من الخضروات.',
          },
          {
            en: 'There isn’t much milk left, and we don’t have any eggs.',
            ar: 'لم يبقَ الكثير من الحليب، وليس لدينا أي بيض.',
          },
        ],
        commonMistake: {
          wrong: 'How many rice do we need? / I need a few water.',
          right: 'How much rice do we need? / I need a little water.',
          reasonAr: 'كلمتا rice و water غير معدودتين، لذا نستخدم معهما much و a little وليس many و a few.',
        },
      },
      {
        id: 'u7-verb-patterns',
        titleAr: 'أنماط الأفعال: (Verb + -ing) مقابل (Verb + to + المصدر)',
        titleEn: 'Verb Patterns: Gerund (-ing) vs. Infinitive (to + Verb)',
        summaryAr:
          'عندما يتبع فعلٌ فعلاً آخر في الإنجليزية، يحدد الفعل الأول شكل الفعل الثاني: هل ينتهي بـ (-ing) أم يسبقه (to + المصدر).',
        formula: 'enjoy / avoid / finish / mind + V-ing   |   want / decide / plan / would like + to + V',
        table: {
          headers: ['الفئة', 'الأفعال الشائعة في EVOLVE 2', 'مثال'],
          rows: [
            ['يتبعها (-ing) فقط', 'enjoy, avoid, finish, don’t mind, keep, miss, practice, suggest', 'I enjoy cooking at home.'],
            ['يتبعها (to + المصدر) فقط', 'want, would like, decide, plan, hope, need, promise, learn', 'She decided to try sushi.'],
            ['يقبل الصيغتين', 'love, like, hate, prefer, start, begin', 'I love eating / to eat spicy food.'],
          ],
        },
        points: [
          'انتبه للفرق الحاسم بين like و would like: مع like يصح الوجهان (I like cooking / to cook)، أما مع would like فلا يأتي إلا (to + المصدر): I would like to order now.',
          'بعد حروف الجر (about, of, in, without, before) يأتي الفعل دائماً بصيغة (-ing): I’m thinking about baking a cake.',
        ],
        examples: [
          {
            en: 'He avoids eating fast food and plans to cook healthier meals.',
            ar: 'يتجنب تناول الوجبات السريعة ويخطط لطهي وجبات صحية أكثر.',
          },
        ],
        commonMistake: {
          wrong: 'I enjoy to cook. / I would like ordering the pasta.',
          right: 'I enjoy cooking. / I would like to order the pasta.',
          reasonAr: 'الفعل enjoy يتبعه (-ing) دائماً، وعبارة would like يتبعها (to + المصدر) دائماً.',
        },
      },
      {
        id: 'u7-restaurant-register',
        titleAr: 'لغة الطلب في المطعم ومستوى الرسمية في إبداء الرأي',
        titleEn: 'Ordering Food & Register Check',
        summaryAr:
          'عبارات وظيفية أساسية للطلب في المطعم والتمييز بين إبداء الرأي غير الرسمي والرسمي.',
        points: [
          'في المطعم: What do you recommend? (بماذا تنصح؟) / What does it come with? (ماذا يُقدّم معه؟) / I’ll have the grilled chicken, please.',
          'إبداء الرأي غير الرسمي (مع الأصدقاء): If you ask me… / For me… / I think…',
          'إبداء الرأي الرسمي/شبه الرسمي (في المقالات والعروض): From my point of view… / In my opinion… / It seems to me that…',
        ],
        examples: [
          {
            en: 'What does the salmon come with? — It comes with rice and steamed vegetables.',
            ar: 'ماذا يُقدّم مع السلمون؟ — يُقدّم مع الأرز والخضار على البخار.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        id: 'u7-q1',
        prompt: 'There is only _____ sugar left in the jar.',
        options: ['a few', 'many', 'a little', 'any'],
        correctIndex: 2,
        explanationAr: 'كلمة sugar غير معدودة والجملة مثبتة، لذا نستخدم a little.',
      },
      {
        id: 'u7-q2',
        prompt: 'Do you mind _____ the window? It’s hot in here.',
        options: ['open', 'to open', 'opening', 'opened'],
        correctIndex: 2,
        explanationAr: 'الفعل mind يتبعه الفعل بصيغة (-ing) دائماً.',
      },
      {
        id: 'u7-q3',
        prompt: 'We decided _____ dinner at the new Italian restaurant.',
        options: ['having', 'to have', 'have', 'had'],
        correctIndex: 1,
        explanationAr: 'الفعل decide يتبعه دائماً (to + الفعل المجرد).',
      },
    ],
  },

  8: {
    unitNumber: 8,
    rules: [
      {
        id: 'u8-if-when-clauses',
        titleAr: 'الجمل الشرطية بـ (if / when + المضارع البسيط)',
        titleEn: 'Zero Conditional: if / when + Simple Present',
        summaryAr:
          'نستخدم (if أو when + مضارع بسيط) في كلا شقي الجملة للحديث عن الحقائق الثابتة، والعادات المتكررة، والنصائح العامة أثناء السفر.',
        formula: 'If / When + Subject + Simple Present,  Subject + Simple Present (أو can / imperative)',
        points: [
          'نستخدم when للأمور المؤكد حدوثها بانتظام (When I travel, I always pack light)، و if للأمور المحتملة (If it rains, we take a taxi).',
          'قاعدة الفاصلة (Comma): إذا بدأت الجملة بـ If أو When نضع فاصلة بين الشطرين؛ وإذا جاءت If/When في المنتصف لا نضع فاصلة.',
          'يمكن استخدام can أو فعل الأمر في الشطر الثاني للنصيحة: If you visit Riyadh, you can explore Diriyah / visit Diriyah.',
        ],
        examples: [
          {
            en: 'When I fly on long trips, I always bring headphones and a neck pillow.',
            ar: 'عندما أسافر في رحلات جوية طويلة، أحضر معي دائماً سماعات ووسادة للرقبة.',
          },
          {
            en: 'You save a lot of money if you book your hotel early.',
            ar: 'توفّر الكثير من المال إذا حجزت فندقك مبكراً.',
            note: 'لاحظ عدم وجود فاصلة لأن if جاءت في وسط الجملة.',
          },
        ],
        commonMistake: {
          wrong: 'When I will travel, I always take a map.',
          right: 'When I travel, I always take a map.',
          reasonAr: 'لا نستخدم will مباشرة بعد when أو if في الجمل الشرطية، بل نستخدم المضارع البسيط.',
        },
      },
      {
        id: 'u8-reasons-to-for',
        titleAr: 'التعبير عن السبب والغرض: (to + الفعل) مقابل (for + الاسم)',
        titleEn: 'Giving Reasons: to + Verb vs. for + Noun',
        summaryAr:
          'من أكثر قواعد الوحدة الثامنة وروداً في الاختبارات: التمييز بين to (التي يتبعها فعل مجرد) و for (التي يتبعها اسم).',
        formula: 'to + Base Verb (للغرض مع فعل)   |   for + Noun / Noun Phrase (للغرض مع اسم)',
        table: {
          headers: ['الأداة', 'ما يأتي بعدها', 'أمثلة صحيحة'],
          rows: [
            ['to', 'فعل في المصدر المجرد (Base Verb)', 'I took the train to see the mountains. / She went to Spain to study.'],
            ['for', 'اسم أو عبارة اسمية (Noun)', 'They stopped for a coffee. / He travels for work / for vacation.'],
          ],
        },
        points: [
          'اسأل نفسك: هل الكلمة بعد الفراغ فعل أم اسم؟ إذا كانت فعلاً (see, visit, buy, learn) اختر to؛ وإذا كانت اسماً (work, lunch, fun, a break) اختر for.',
          'لا نجمع بينهما أبداً؛ لا نقول for to see ولا for see.',
        ],
        examples: [
          {
            en: 'We went to the airport early to check in without stress.',
            ar: 'ذهبنا إلى المطار مبكراً لإتمام إجراءات السفر دون توتر.',
          },
          {
            en: 'She flew to Dubai for a business conference.',
            ar: 'سافرت إلى دبي لحضور مؤتمر عمل.',
          },
        ],
        commonMistake: {
          wrong: 'I went to the market for buy fruit. / He came here to work (كاسم: to a meeting).',
          right: 'I went to the market to buy fruit. / He came here for a meeting.',
          reasonAr: 'قبل الفعل المجرد (buy) نستخدم to، وقبل الاسم (a meeting) نستخدم for.',
        },
      },
      {
        id: 'u8-suggestions-sequence',
        titleAr: 'تقديم الاقتراحات وأدوات الترتيب الزمني',
        titleEn: 'Making Suggestions & Sequence Words',
        summaryAr:
          'صيغ تقديم اقتراحات السفر مع التركيب الصحيح لكل صيغة، وأدوات تنظيم خطط الرحلة بالترتيب.',
        formula: 'How about + V-ing?  |  Why don’t we + Base Verb?  |  Let’s + Base Verb',
        points: [
          'How about / What about يتبعهما الفعل بصيغة (-ing) أو اسم: How about taking the ferry?',
          'Why don’t we / Why don’t you / Let’s / We could يتبعها الفعل في المصدر المجرد: Why don’t we rent a car?',
          'أدوات الترتيب في كتابة خطة السفر: First, … → Next, … → Then, … → After that, … → Finally, …',
        ],
        examples: [
          {
            en: 'How about visiting the old town first? — Good idea! Then we can eat by the sea.',
            ar: 'ما رأيك بزيارة البلدة القديمة أولاً؟ — فكرة رائعة! ثم يمكننا تناول الطعام على البحر.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        id: 'u8-q1',
        prompt: 'She went to Peru _____ the ancient ruins of Machu Picchu.',
        options: ['for see', 'to see', 'for seeing', 'to seeing'],
        correctIndex: 1,
        explanationAr: 'بما أن see فعل مجرد، نستخدم to + الفعل المجرد للتعبير عن الغرض.',
      },
      {
        id: 'u8-q2',
        prompt: 'Let’s stop at that bakery _____ some fresh bread.',
        options: ['to', 'for', 'at', 'by'],
        correctIndex: 1,
        explanationAr: 'العبارة some fresh bread عبارة اسمية (Noun phrase)، لذا نستخدم for.',
      },
      {
        id: 'u8-q3',
        prompt: 'How about _____ a guided tour of the museum?',
        options: ['take', 'to take', 'taking', 'took'],
        correctIndex: 2,
        explanationAr: 'بعد How about نستخدم الفعل بصيغة (-ing).',
      },
    ],
  },

  9: {
    unitNumber: 9,
    rules: [
      {
        id: 'u9-comparatives',
        titleAr: 'صفات المقارنة والتساوي (Comparatives & as ... as)',
        titleEn: 'Comparative Adjectives & (not) as ... as',
        summaryAr:
          'نستخدم صفات المقارنة للمفاضلة بين شيئين أو شخصين، ونستخدم (as + صفة + as) للتعبير عن التساوي أو عدم التساوي.',
        formula: 'Short Adj + -er + than  |  more + Long Adj + than  |  (not) as + Adj + as',
        table: {
          headers: ['نوع الصفة', 'القاعدة', 'أمثلة'],
          rows: [
            ['قصيرة (مقطع واحد)', 'الصفة + er + than', 'cheap → cheaper than / warm → warmer than'],
            ['منتهية بـ e', 'نضيف r فقط', 'nice → nicer than / large → larger than'],
            ['علة + ساكن (قصيرة)', 'نضاعف الحرف الأخير + er', 'big → bigger than / hot → hotter than'],
            ['منتهية بـ y', 'نقلب y إلى ier', 'trendy → trendier than / heavy → heavier than'],
            ['طويلة (مقطعان فأكثر)', 'more / less + الصفة + than', 'more comfortable than / less expensive than'],
            ['صفات شاذة (تُحفظ)', 'تتغير كلياً', 'good → better · bad → worse · far → farther/further'],
          ],
        },
        points: [
          'لا نجمع أبداً بين more و -er معاً (خطأ: more cheaper؛ الصحيح: cheaper).',
          'للتساوي نستخدم الصفة الأصلية كما هي بدون er أو more: This shirt is as stylish as that one.',
          'لعدم التساوي: Cotton isn’t as warm as wool (القطن ليس دافئاً مثل الصوف).',
        ],
        examples: [
          {
            en: 'These leather boots are more durable than the sneakers, and they look better too.',
            ar: 'هذا الحذاء الجلدي أكثر متانة من الحذاء الرياضي، ويبدو أجمل أيضاً.',
          },
          {
            en: 'This coat isn’t as expensive as the designer one.',
            ar: 'هذا المعطف ليس باهظ الثمن مثل المعطف ذي الماركة.',
          },
        ],
        commonMistake: {
          wrong: 'This store is more cheaper than the mall. / She is taller that me.',
          right: 'This store is cheaper than the mall. / She is taller than me.',
          reasonAr: 'لا نستخدم more مع الصفة القصيرة المنتهية بـ er، وكلمة المقارنة هي than (وليس that أو then).',
        },
      },
      {
        id: 'u9-superlatives',
        titleAr: 'صفات التفضيل العليا (Superlative Adjectives)',
        titleEn: 'Superlative Adjectives (the -est / the most)',
        summaryAr:
          'نستخدم صيغة التفضيل لتمييز شخص أو شيء واحد على مجموعة كاملة (ثلاثة فأكثر)، وتُسبق دائماً بأداة التعريف the.',
        formula: 'the + Short Adj + -est   |   the most / the least + Long Adj',
        table: {
          headers: ['الصفة', 'المقارنة (بين 2)', 'التفضيل (بين 3+)'],
          rows: [
            ['cheap', 'cheaper than', 'the cheapest'],
            ['big', 'bigger than', 'the biggest'],
            ['stylish / fashionable', 'more fashionable than', 'the most fashionable'],
            ['good', 'better than', 'the best'],
            ['bad', 'worse than', 'the worst'],
          ],
        },
        points: [
          'مع الأماكن والمجموعات المفردة نستخدم in: the biggest store in the city / the smartest student in the class.',
          'مع الأرقام أو السنوات الجمع نستخدم of: the best jacket of the three / the coldest day of the year.',
        ],
        examples: [
          {
            en: 'This is the most comfortable pair of shoes in my closet.',
            ar: 'هذا هو أكثر زوج أحذية مريح في خزانتي.',
          },
        ],
      },
      {
        id: 'u9-softening-contrast',
        titleAr: 'تلطيف الآراء وروابط المقارنة والتباين',
        titleEn: 'Softening Opinions & Contrast Linkers',
        summaryAr:
          'نستخدم عبارات تلطيف عند إبداء رأي سلبي في الملابس أو المظهر، وروابط منظمة عند المقارنة في الكتابة.',
        points: [
          'تلطيف النقد: I guess it’s a little bit bright. / It’s kind of tight. / It’s not really my style.',
          'روابط المقارنة والتباين: both (للتشابه بين الاثنين)، whereas / while / however (للتباين والاختلاف).',
        ],
        examples: [
          {
            en: 'Both coats are warm; however, the blue one is much lighter.',
            ar: 'كلا المعطفين دافئ؛ ومع ذلك فإن المعطف الأزرق أخف وزناً بكثير.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        id: 'u9-q1',
        prompt: 'This wool sweater is much _____ than the cotton one.',
        options: ['warm', 'more warm', 'warmer', 'warmest'],
        correctIndex: 2,
        explanationAr: 'الصفة warm قصيرة وتوجد than للمقارنة بين شيئين، فنضيف -er لتصبح warmer.',
      },
      {
        id: 'u9-q2',
        prompt: 'That was _____ movie I have ever seen!',
        options: ['the worse', 'worst', 'the worst', 'the most bad'],
        correctIndex: 2,
        explanationAr: 'التفضيل الشاذ للصفة bad هو the worst مع وجود أداة التعريف the.',
      },
      {
        id: 'u9-q3',
        prompt: 'Online shopping is _____ convenient _____ going to the mall.',
        options: ['as / than', 'as / as', 'more / as', 'so / than'],
        correctIndex: 1,
        explanationAr: 'للتعبير عن التساوي نستخدم التركيب (as + الصفة الأصلية + as).',
      },
    ],
  },

  10: {
    unitNumber: 10,
    rules: [
      {
        id: 'u10-have-to',
        titleAr: 'التعبير عن الإلزام وعدم الإلزام: (have to / don’t have to)',
        titleEn: 'Obligation: have to / has to & don’t / doesn’t have to',
        summaryAr:
          'نستخدم have to للضرورة والإلزام (قانون، قواعد عمل، متطلب خارجي)، ونستخدم don’t have to عندما يكون الشيء غير ضروري (اختياري).',
        formula: 'I/You/We/They have to + V  |  He/She/It has to + V  |  don’t/doesn’t have to + V',
        table: {
          headers: ['الصيغة', 'المعنى', 'مثال'],
          rows: [
            ['have to / has to + V', 'يجب / مضطر (ضرورة وإلزام)', 'Firefighters have to wear protective gear.'],
            ['don’t / doesn’t have to + V', 'ليس مضطراً (غير ضروري / اختياري)', 'You don’t have to wear a tie on Fridays.'],
            ['Do / Does ... have to + V?', 'هل يجب أن...؟', 'Does a paramedic have to work nights?'],
          ],
        },
        points: [
          'في النفي والسؤال مع he/she/it نستخدم doesn’t / Does ثم نُرجع has to إلى have to (خطأ: doesn’t has to).',
          'فرق مهم جداً: don’t have to تعني «لا داعي / الأمر اختياري»، ولا تعني «ممنوع» (المنع هو mustn’t / can’t).',
          'الماضي منها: had to (اضطررت إلى) و didn’t have to (لم أكن مضطراً إلى).',
        ],
        examples: [
          {
            en: 'Surgeons have to stay calm under pressure.',
            ar: 'يجب على الجراحين الحفاظ على هدوئهم تحت الضغط.',
          },
          {
            en: 'She doesn’t have to drive today because the meeting is online.',
            ar: 'ليست مضطرة للقيادة اليوم لأن الاجتماع عبر الإنترنت.',
          },
        ],
        commonMistake: {
          wrong: 'He doesn’t has to work today. / Does she has to sign?',
          right: 'He doesn’t have to work today. / Does she have to sign?',
          reasonAr: 'بعد doesn’t و Does يعود الفعل إلى صورته المجردة have to دائماً.',
        },
      },
      {
        id: 'u10-predictions-will',
        titleAr: 'التوقعات المستقبلية باستخدام (will / won’t)',
        titleEn: 'Making Predictions: will / won’t + Base Verb',
        summaryAr:
          'نستخدم will و won’t (اختصار will not) للتعبير عن التنبؤات والتوقعات المستقبلية حول العمل والتقنية والصحة.',
        formula: 'Subject + will (’ll) / won’t + Base Verb   |   Will + Subject + Base Verb?',
        points: [
          'تأتي will بنفس الصيغة مع جميع الضمائر (لا نضيف s مع he/she/it) ويتبعها الفعل في المصدر المجرد بدون to.',
          'غالباً تقترن بعبارات الرأي والاحتمال: I think…, I don’t think…, probably, definitely, maybe.',
          'ملاحظة موقع probably: تأتي بعد will وقبل won’t → Robots will probably do more jobs / They probably won’t replace teachers.',
        ],
        examples: [
          {
            en: 'I think more people will work remotely in the future.',
            ar: 'أعتقد أن مزيداً من الناس سيعملون عن بُعد في المستقبل.',
          },
          {
            en: 'Will doctors use AI to diagnose illnesses faster? — Yes, they will.',
            ar: 'هل سيستخدم الأطباء الذكاء الاصطناعي لتشخيص الأمراض أسرع؟ — نعم، سيفعلون.',
          },
        ],
        commonMistake: {
          wrong: 'She will to pass the test. / He wills arrive soon.',
          right: 'She will pass the test. / He will arrive soon.',
          reasonAr: 'لا نضع to بعد will ولا نضيف s إليها أبداً.',
        },
      },
      {
        id: 'u10-health-support',
        titleAr: 'التعبيرات الصحية وتقديم الدعم والنصيحة',
        titleEn: 'Health Expressions & Giving Advice',
        summaryAr:
          'تراكيب يومية للسؤال عن الحالة الصحية والتعاطف وتقديم نصيحة عملية.',
        points: [
          'السؤال عن المشكلة: What’s the matter? / What’s wrong? / Are you OK?',
          'وصف الأعراض: I have a headache / a fever / a sore throat / a toothache / a cold. · My back hurts.',
          'التعاطف والنصيحة: I’m sorry to hear that. / Why don’t you rest? / You should see a doctor.',
        ],
        examples: [
          {
            en: 'I’m sorry to hear you have a fever. Why don’t you drink warm tea and get some rest?',
            ar: 'يؤسفني سماع أن لديك حمى. لمَ لا تشرب شاياً دافئاً وتأخذ قسطاً من الراحة؟',
          },
        ],
      },
    ],
    quickCheck: [
      {
        id: 'u10-q1',
        prompt: 'A pilot _____ pass strict medical exams every year.',
        options: ['have to', 'has to', 'having to', 'is have to'],
        correctIndex: 1,
        explanationAr: 'الفاعل مفرد (A pilot = he/she) في الإثبات، لذا نستخدم has to.',
      },
      {
        id: 'u10-q2',
        prompt: 'Entrance is free today, so we _____ buy tickets.',
        options: ['have to', 'has to', 'don’t have to', 'doesn’t have to'],
        correctIndex: 2,
        explanationAr: 'الدخول مجاني أي غير ضروري شراء تذاكر، ومع We نستخدم don’t have to.',
      },
      {
        id: 'u10-q3',
        prompt: 'I think drones _____ deliver most packages in ten years.',
        options: ['will to', 'wills', 'will', 'are will'],
        correctIndex: 2,
        explanationAr: 'بعد will يأتي الفعل المجرد مباشرة بدون to وبدون s.',
      },
    ],
  },

  11: {
    unitNumber: 11,
    rules: [
      {
        id: 'u11-present-perfect',
        titleAr: 'المضارع التام للتجارب والخبرات الحياتية (Present Perfect)',
        titleEn: 'Present Perfect: have / has + Past Participle (ever / never)',
        summaryAr:
          'نستخدم المضارع التام للحديث عن تجارب مررنا بها (أو لم نمر بها) في حياتنا حتى الآن دون تحديد وقت معيّن لحدوثها.',
        formula: 'I/You/We/They have + V3  |  He/She/It has + V3  |  Have/Has + Subject + ever + V3?',
        table: {
          headers: ['المصدر (V1)', 'الماضي (V2)', 'التصريف الثالث (V3)', 'مثال'],
          rows: [
            ['be', 'was / were', 'been', 'Have you ever been to Tokyo?'],
            ['go', 'went', 'gone / been', 'My video has gone viral!'],
            ['take', 'took', 'taken', 'She has taken hundreds of selfies.'],
            ['see', 'saw', 'seen', 'I have never seen that meme.'],
            ['write', 'wrote', 'written', 'He has written three blog posts.'],
            ['make', 'made', 'made', 'We have made a short podcast.'],
          ],
        },
        points: [
          'نستخدم ever في السؤال بمعنى «هل سبق لك يوماً؟»: Have you ever lost your phone?',
          'نستخدم never في الجملة المثبتة لإعطاء معنى النفي «أبداً»: I have never deleted my account (بدون not).',
          'الفرق بين been و gone: He has been to London (زارها وعاد)، بينما He has gone to London (ذهب إليها وما زال هناك).',
        ],
        examples: [
          {
            en: 'Have you ever posted a video that went viral? — No, I haven’t.',
            ar: 'هل سبق لك نشر فيديو انتشر بسرعة؟ — لا، لم يحدث.',
          },
          {
            en: 'She has never forgotten her password.',
            ar: 'لم تنسَ كلمة مرورها أبداً.',
          },
        ],
        commonMistake: {
          wrong: 'I haven’t never been to Rome. / Has he ever took a selfie?',
          right: 'I have never been to Rome. / Has he ever taken a selfie?',
          reasonAr: 'لا نجمع بين haven’t و never معاً، وبعد have/has نستخدم التصريف الثالث (taken) وليس الماضي البسيط (took).',
        },
      },
      {
        id: 'u11-pp-vs-sp',
        titleAr: 'الفرق الحاسم بين المضارع التام والماضي البسيط',
        titleEn: 'Present Perfect vs. Simple Past',
        summaryAr:
          'قاعدة ذهبية في الاختبارات: نبدأ المحادثة بالمضارع التام للسؤال عن التجربة العامة، ثم ننتقل للماضي البسيط عند ذكر وقت محدد أو تفاصيل القصة.',
        table: {
          headers: ['وجه المقارنة', 'المضارع التام (Present Perfect)', 'الماضي البسيط (Simple Past)'],
          rows: [
            ['الوقت', 'غير محدد (في أي وقت في حياتك)', 'محدد ومعروف ومنتهٍ'],
            ['الكلمات الدالة', 'ever, never, before, so far, recently', 'yesterday, last week, in 2022, two days ago, when I was…'],
            ['مثال محادثة', 'Have you ever climbed a mountain?', 'Yes, I climbed Mount Fuji in 2023!'],
          ],
        },
        points: [
          'بمجرد وجود تعبير زمني ماضٍ محدد (last night, in 2020, yesterday, ago) يجب استخدام الماضي البسيط فوراً، ويُمنع استخدام المضارع التام.',
        ],
        examples: [
          {
            en: 'I have visited Cairo before. I went there with my family in 2021.',
            ar: 'سبق أن زرت القاهرة من قبل. ذهبت إليها مع عائلتي عام 2021.',
          },
        ],
        commonMistake: {
          wrong: 'I have met him yesterday.',
          right: 'I met him yesterday.',
          reasonAr: 'وجود yesterday يحدد وقتاً ماضياً منتهياً، لذا يجب استخدام الماضي البسيط (met).',
        },
      },
      {
        id: 'u11-polite-requests',
        titleAr: 'الطلبات المهذبة: (Could you...?) و (Would you mind...?)',
        titleEn: 'Polite Requests',
        summaryAr:
          'صيغتان مهذبتان لطلب المساعدة، مع فرق مهم في شكل الفعل بعدها وطريقة الإجابة بالموافقة.',
        formula: 'Could you + Base Verb...?   |   Would you mind + Verb-ing...?',
        points: [
          'بعد Could you / Can you يأتي الفعل في المصدر المجرد: Could you take a photo of us?',
          'بعد Would you mind يأتي الفعل بصيغة (-ing): Would you mind holding my bag?',
          'فخ اختباري شهير: سؤال Would you mind...? يعني «هل تمانع؟»، لذا الموافقة تكون بالنفي: Not at all! / No, not at all! / No problem! (بمعنى: لا أمانع إطلاقاً!).',
        ],
        examples: [
          {
            en: 'Would you mind turning down the volume? — Not at all, sorry!',
            ar: 'هل تمانع في خفض الصوت؟ — لا أمانع إطلاقاً، آسف!',
          },
        ],
      },
    ],
    quickCheck: [
      {
        id: 'u11-q1',
        prompt: 'Have you _____ met a famous athlete?',
        options: ['never', 'ever', 'ago', 'last'],
        correctIndex: 1,
        explanationAr: 'في السؤال عن التجارب بالمضارع التام نستخدم ever.',
      },
      {
        id: 'u11-q2',
        prompt: 'She _____ her first blog post two years ago.',
        options: ['has written', 'writes', 'wrote', 'have written'],
        correctIndex: 2,
        explanationAr: 'وجود two years ago يدل على وقت محدد في الماضي، لذا نستخدم الماضي البسيط (wrote).',
      },
      {
        id: 'u11-q3',
        prompt: 'Would you mind _____ me with this suitcase?',
        options: ['help', 'to help', 'helping', 'helped'],
        correctIndex: 2,
        explanationAr: 'العبارة Would you mind يتبعها دائماً الفعل بصيغة (-ing).',
      },
    ],
  },

  12: {
    unitNumber: 12,
    rules: [
      {
        id: 'u12-be-like',
        titleAr: 'أسئلة الوصف باستخدام (What ... be like?)',
        titleEn: 'Questions with be like (Weather, Places & People)',
        summaryAr:
          'نستخدم صيغة (What + be + الفاعل + like?) للسؤال عن وصف الطقس أو مكان أو شخص في الحاضر أو الماضي أو المستقبل.',
        formula: 'Present: What is ... like?  |  Past: What was ... like?  |  Future: What will ... be like?',
        table: {
          headers: ['الزمن', 'صيغة السؤال', 'الإجابة الصحيحة (بدون like)'],
          rows: [
            ['الحاضر', 'What is the weather like today?', 'It is sunny and humid.'],
            ['الماضي', 'What was your trip to Abha like?', 'It was cool and foggy.'],
            ['المستقبل', 'What will the weather be like tomorrow?', 'It will be windy and rainy.'],
            ['الجمع', 'What are the beaches like there?', 'They are clean and peaceful.'],
          ],
        },
        points: [
          'أهم تنبيه في الاختبار: كلمة like هنا حرف جر بمعنى «مثل/كيف يبدو» وليست الفعل «يحب»، ولا نُعيد كلمة like في الإجابة أبداً.',
          'انتبه للفرق: What is he like? (سؤال عن شخصيته وطباعه: He’s friendly) مقابل What does he like? (ماذا يحب: He likes hiking).',
        ],
        examples: [
          {
            en: 'What was the weather like in London? — It was rainy and chilly.',
            ar: 'كيف كان الطقس في لندن؟ — كان ممطراً وبارداً.',
          },
        ],
        commonMistake: {
          wrong: 'What is the weather like? — It is like sunny and warm.',
          right: 'What is the weather like? — It is sunny and warm.',
          reasonAr: 'لا نكرر كلمة like في الإجابة على سؤال الوصف؛ نذكر الصفات مباشرة بعد فعل الكون.',
        },
      },
      {
        id: 'u12-relative-pronouns',
        titleAr: 'ضمائر الوصل: (who / which / that)',
        titleEn: 'Relative Pronouns: who, which, that',
        summaryAr:
          'نستخدم ضمائر الوصل لربط جملتين وتعريف شخص أو شيء أو حيوان أو مكان داخل جملة واحدة واضحة.',
        formula: 'People → who / that   |   Things, Animals & Places → which / that',
        table: {
          headers: ['ضمير الوصل', 'المُشار إليه', 'مثال'],
          rows: [
            ['who', 'الأشخاص (عاقل فقط)', 'The guide who led our tour was very knowledgeable.'],
            ['which', 'الأشياء والحيوانات والأماكن (غير عاقل)', 'The island which is famous for giant tortoises is in Ecuador.'],
            ['that', 'الأشخاص والأشياء معاً (البديل الشامل)', 'The trail that goes to the waterfall is easy.'],
          ],
        },
        points: [
          'لا نكرر الضمير العائد على الاسم بعد ضمير الوصل (خطأ: The guide who he showed us…؛ الصحيح: The guide who showed us…).',
          'في أسئلة الاختيار من متعدد، إذا كان الاسم السابق عاقلاً اختر who (أو that)، وإذا كان غير عاقل اختر which (أو that).',
        ],
        examples: [
          {
            en: 'We met a traveler who has visited fifty countries.',
            ar: 'التقينا بمسافر زار خمسين دولة.',
          },
          {
            en: 'This is the national park which protects rare sea turtles.',
            ar: 'هذه هي المحمية الوطنية التي تحمي السلاحف البحرية النادرة.',
          },
        ],
        commonMistake: {
          wrong: 'The tourists which visited the volcano took amazing photos.',
          right: 'The tourists who (or that) visited the volcano took amazing photos.',
          reasonAr: 'كلمة tourists تشير إلى أشخاص (عاقل)، لذا نستخدم who أو that وليس which.',
        },
      },
      {
        id: 'u12-directions-imperatives',
        titleAr: 'وصف الاتجاهات والتعليمات المتسلسلة (Imperatives)',
        titleEn: 'Giving Directions & Step-by-Step Instructions',
        summaryAr:
          'عند وصف الطريق أو كتابة تعليمات خطوة بخطوة نستخدم صيغة الأمر بالفعل المجرد مباشرة مع أدوات الترتيب.',
        points: [
          'عبارات الاتجاهات: Go straight ahead · Turn left / right at the traffic light · Cross the bridge · Take the second street on the left · It’s across from the park.',
          'تأكيد الفهم: So, left at the stream, then straight? / Got it! / Wait—did you say two stops or three?',
          'في التعليمات نبدأ بالفعل المجرد (بدون فاعل): First, choose a sunny spot. Next, dig a small hole. Finally, water the plant.',
        ],
        examples: [
          {
            en: 'Go straight ahead for two blocks, then turn right after the bridge.',
            ar: 'سر للأمام مباشرة لمسافة مبنيين، ثم انعطف يميناً بعد الجسر.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        id: 'u12-q1',
        prompt: 'What _____ the weather _____ in Taif last July?',
        options: ['is / like', 'was / like', 'did / like', 'were / like'],
        correctIndex: 1,
        explanationAr: 'وجود last July يدل على الماضي وكلمة weather مفردة، لذا نستخدم What was ... like?.',
      },
      {
        id: 'u12-q2',
        prompt: 'That’s the park ranger _____ rescued the lost hikers.',
        options: ['which', 'where', 'who', 'what'],
        correctIndex: 2,
        explanationAr: 'كلمة park ranger تشير إلى شخص (عاقل)، فنستخدم ضمير الوصل who.',
      },
      {
        id: 'u12-q3',
        prompt: 'The Galápagos are islands _____ are famous for unique wildlife.',
        options: ['who', 'which', 'whom', 'whose'],
        correctIndex: 1,
        explanationAr: 'كلمة islands غير عاقل، لذا نستخدم ضمير الوصل which.',
      },
    ],
  },
};
