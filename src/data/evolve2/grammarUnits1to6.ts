import type { UnitGrammarGuide } from '../../types/book';

export const GRAMMAR_UNITS_1_TO_6: Record<number, UnitGrammarGuide> = {
  1: {
    unitNumber: 1,
    rules: [
      {
        id: 'u1-be-possessive-adj',
        titleAr: 'فعل الكون (be) وصفات الملكية',
        titleEn: 'Verb be (am / is / are) & Possessive Adjectives',
        summaryAr:
          'نستخدم فعل الكون (be) لتقديم الأشخاص ووصفهم وبيان العلاقات، ونستخدم صفات الملكية قبل الاسم مباشرة لتحديد صاحب الشيء.',
        formula: 'I am · He/She/It is · You/We/They are  |  Possessive Adj + Noun',
        points: [
          'في الإثبات: I am (I’m) / He, She, It is (He’s) / You, We, They are (They’re).',
          'في النفي نضيف not بعد فعل الكون: am not / isn’t / aren’t.',
          'في السؤال بنعم/لا نُقدّم فعل الكون على الفاعل: Is she your sister? → Yes, she is. / No, she isn’t.',
          'صفة الملكية يأتي بعدها اسم دائماً ولا تقف بمفردها: my brother, her phone, their house.',
          'انتبه للفرق بين its (للملكية دون فاصلة عليا) و it’s (اختصار it is).',
        ],
        table: {
          headers: ['الضمير (Subject)', 'فعل الكون (be)', 'صفة الملكية (+ اسم)', 'مثال'],
          rows: [
            ['I', 'am (’m)', 'my', 'My name is Omar.'],
            ['You', 'are (’re)', 'your', 'Your friend is kind.'],
            ['He', 'is (’s)', 'his', 'His brother is a doctor.'],
            ['She', 'is (’s)', 'her', 'Her phone is new.'],
            ['It', 'is (’s)', 'its', 'The cat loves its bed.'],
            ['We', 'are (’re)', 'our', 'Our class starts at 8.'],
            ['They', 'are (’re)', 'their', 'Their parents are teachers.'],
          ],
        },
        examples: [
          {
            en: 'She is my classmate, and her brother is in our group.',
            ar: 'هي زميلتي في الصف، وأخوها في مجموعتنا.',
          },
          {
            en: 'Are they your neighbors? — Yes, they are.',
            ar: 'هل هم جيرانك؟ — نعم، كذلك.',
          },
        ],
        commonMistake: {
          wrong: 'She name is Sara. / The dog is wagging it’s tail.',
          right: 'Her name is Sara. / The dog is wagging its tail.',
          reasonAr: 'قبل الاسم نستخدم صفة الملكية (her) وليس ضمير الفاعل (she)، و(its) للملكية بدون فاصلة عليا.',
        },
      },
      {
        id: 'u1-possessive-pronouns-whose',
        titleAr: 'السؤال بـ (Whose) وضمائر الملكية و (’s) و (belong to)',
        titleEn: 'Whose...?, Possessive Pronouns, ’s & belong to',
        summaryAr:
          'للسؤال عن مالك شيء معيّن نستخدم Whose، وللإجابة نستخدم ضمير ملكية (بدون اسم بعده) أو اسم + ’s أو الفعل belong to.',
        formula: 'Whose + Noun + is/are...?  |  mine / yours / his / hers / ours / theirs  |  belong(s) to + Object',
        points: [
          'السؤال للمفرد: Whose phone is this? وللجمع: Whose keys are these?',
          'ضمير الملكية يحل محل (صفة الملكية + الاسم) فلا يأتي بعده اسم: This bag is mine (وليس mine bag).',
          'مع الأسماء المفردة نضيف (’s): Ali’s car. ومع الجمع المنتهي بـ s نضيف الفاصلة فقط (s’): my parents’ house.',
          'الفعل belong to يأتي بعده ضمير مفعول به أو اسم شخص: It belongs to me / It belongs to Layla.',
        ],
        table: {
          headers: ['صفة الملكية (+ اسم)', 'ضمير الملكية (بدون اسم)', 'مع belong to'],
          rows: [
            ['my phone', 'mine', 'belongs to me'],
            ['your phone', 'yours', 'belongs to you'],
            ['his phone', 'his', 'belongs to him'],
            ['her phone', 'hers', 'belongs to her'],
            ['our phone', 'ours', 'belongs to us'],
            ['their phone', 'theirs', 'belongs to them'],
          ],
        },
        examples: [
          {
            en: 'Whose backpack is this? — It’s hers. / It’s Mona’s.',
            ar: 'لمن هذه الحقيبة؟ — إنها لها / إنها لمنى.',
          },
          {
            en: 'These sunglasses belong to my brother.',
            ar: 'هذه النظارة الشمسية تعود لأخي.',
          },
        ],
        commonMistake: {
          wrong: 'Who’s bag is this? — It is her.',
          right: 'Whose bag is this? — It is hers.',
          reasonAr: 'Whose تعني «لمن» للملكية، بينما Who’s تعني «من هو». وفي الإجابة بدون اسم نستخدم hers وليس her.',
        },
      },
      {
        id: 'u1-register-capitalization',
        titleAr: 'الأسلوب الرسمي في الطلب وقواعد الحروف الكبيرة',
        titleEn: 'Formal Register (would like) & Capitalization',
        summaryAr:
          'عند الكتابة أو الطلب الرسمي نستخدم عبارات مهذبة مثل I would like بدلاً من I want، ونلتزم بقواعد الحروف الكبيرة.',
        formula: 'I would like to + Verb / I would like + Noun',
        points: [
          'في الرسائل الرسمية نكتب I would like to join the club بدلاً من الأسلوب المباشر I want to join.',
          'نبدأ بحرف كبير (Capital Letter) مع: بداية الجملة، الضمير I دائماً، أسماء الأشخاص، المدن والدول، اللغات والجنسيات، الأيام والشهور.',
          'الفصول الأربعة (summer, winter) لا تبدأ بحرف كبير إلا في بداية الجملة.',
        ],
        examples: [
          {
            en: 'I would like to apply for the English course in September.',
            ar: 'أود التقديم لدورة اللغة الإنجليزية في شهر سبتمبر.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        id: 'u1-q1',
        prompt: '_____ jacket is on the chair? Is it Ahmed’s?',
        options: ['Who’s', 'Whose', 'Who', 'Which'],
        correctIndex: 1,
        explanationAr: 'للسؤال عن الملكية نستخدم Whose قبل الاسم (Whose jacket).',
      },
      {
        id: 'u1-q2',
        prompt: 'This laptop isn’t mine. I think it is _____.',
        options: ['her', 'she', 'hers', 'herself'],
        correctIndex: 2,
        explanationAr: 'بما أنه لا يوجد اسم بعد الفراغ، نستخدم ضمير الملكية hers.',
      },
      {
        id: 'u1-q3',
        prompt: 'Those notebooks belong to _____.',
        options: ['they', 'their', 'theirs', 'them'],
        correctIndex: 3,
        explanationAr: 'بعد الفعل belong to نستخدم ضمير المفعول به (them).',
      },
    ],
  },

  2: {
    unitNumber: 2,
    rules: [
      {
        id: 'u2-simple-present',
        titleAr: 'المضارع البسيط للروتين والعادات والحقائق',
        titleEn: 'Simple Present (Affirmative, Negative & Questions)',
        summaryAr:
          'نستخدم المضارع البسيط للحديث عن العادات اليومية والجدول الدراسي والوظائف والحقائق العامة.',
        formula: 'I/You/We/They + V  |  He/She/It + V-s/-es  |  Do/Does + Subject + Base Verb?',
        points: [
          'مع He / She / It نضيف -s للفعل (works, plays)، ونضيف -es للأفعال المنتهية بـ ch, sh, s, x, o (watches, goes, finishes).',
          'إذا انتهى الفعل بحرف ساكن + y نقلب y إلى ies (study → studies)، أما إذا سبقها حرف علة فنضيف s فقط (play → plays).',
          'في النفي نستخدم don’t مع (I/you/we/they) و doesn’t مع (he/she/it) ثم نُرجع الفعل للمصدر بدون s.',
          'في السؤال نبدأ بـ Do أو Does ويأتي الفعل في المصدر المجرد دائماً.',
        ],
        table: {
          headers: ['الصيغة', 'مع I / You / We / They', 'مع He / She / It'],
          rows: [
            ['إثبات', 'I study every evening.', 'She studies every evening.'],
            ['نفي', 'They don’t work on Fridays.', 'He doesn’t work on Fridays.'],
            ['سؤال', 'Do you live near campus?', 'Does he live near campus?'],
            ['إجابة مختصرة', 'Yes, I do. / No, I don’t.', 'Yes, he does. / No, he doesn’t.'],
          ],
        },
        examples: [
          {
            en: 'My sister teaches biology and finishes work at 3:00 p.m.',
            ar: 'أختي تدرّس الأحياء وتنهي عملها الساعة الثالثة مساءً.',
          },
          {
            en: 'Does your brother drive to university? — No, he doesn’t.',
            ar: 'هل يقود أخوك السيارة إلى الجامعة؟ — لا.',
          },
        ],
        commonMistake: {
          wrong: 'Does she likes coffee? / He doesn’t works here.',
          right: 'Does she like coffee? / He doesn’t work here.',
          reasonAr: 'بعد does أو doesn’t يعود الفعل دائماً إلى صورته المجردة بدون إضافة (s).',
        },
      },
      {
        id: 'u2-adverbs-frequency',
        titleAr: 'ظروف التكرار وموقعها الدقيق في الجملة',
        titleEn: 'Adverbs of Frequency',
        summaryAr:
          'توضح ظروف التكرار عدد مرات حدوث الفعل في الروتين اليومي، ويكثر اختبار موقعها الصحيح بالنسبة للفعل الرئيسي وفعل الكون.',
        formula: 'Subject + Adverb + Main Verb   |   Subject + am/is/are + Adverb',
        points: [
          'الترتيب من الأكثر إلى الأقل: always (100%) → usually (80%) → often (60%) → sometimes (40%) → hardly ever (10%) → never (0%).',
          'تأتي قبل الفعل الرئيسي: I always drink water in the morning.',
          'تأتي بعد فعل الكون (am / is / are): She is always on time.',
          'لا نستخدم نفي مع never لأنها تفيد النفي بذاتها: He never arrives late (وليس doesn’t never).',
        ],
        examples: [
          {
            en: 'I usually check my emails before class.',
            ar: 'عادةً ما أتفقد بريدي الإلكتروني قبل المحاضرة.',
          },
          {
            en: 'The library is often quiet in the morning.',
            ar: 'المكتبة غالباً ما تكون هادئة في الصباح.',
          },
        ],
        commonMistake: {
          wrong: 'She always is late. / He drinks usually tea.',
          right: 'She is always late. / He usually drinks tea.',
          reasonAr: 'ظرف التكرار يأتي بعد (is/are/am) وقبل أي فعل رئيسي آخر مثل (drinks).',
        },
      },
      {
        id: 'u2-this-that-one-ones',
        titleAr: 'استخدام (this one / that one / these ones / those ones)',
        titleEn: 'Demonstratives: one & ones',
        summaryAr:
          'نستخدم one للمفرد و ones للجمع مع أسماء الإشارة لتجنب تكرار نفس الاسم مرة ثانية في الكلام.',
        formula: 'Singular: this one (قريب) / that one (بعيد)  |  Plural: these ones (قريب) / those ones (بعيد)',
        points: [
          'للمفرد القريب: this one، وللمفرد البعيد: that one.',
          'للجمع القريب: these ones، وللجمع البعيد: those ones.',
          'يمكن استخدام صفة بين اسم الإشارة و one/ones: I like the blue one / I prefer those black ones.',
        ],
        examples: [
          {
            en: 'Which headphones do you want? — I like these ones.',
            ar: 'أي سماعات تريد؟ — تعجبني هذه (القريبة).',
          },
          {
            en: 'This desk is too small, so let’s use that one over there.',
            ar: 'هذا المكتب صغير جداً، لنستخدم ذلك المكتب هناك.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        id: 'u2-q1',
        prompt: 'My father _____ to work by train every morning.',
        options: ['go', 'goes', 'going', 'is go'],
        correctIndex: 1,
        explanationAr: 'الفاعل مفرد غائب (My father = he) والزمن مضارع بسيط للروتين، فنضيف -es إلى go لتصبح goes.',
      },
      {
        id: 'u2-q2',
        prompt: 'Which sentence has the correct word order?',
        options: [
          'They are never late for class.',
          'They never are late for class.',
          'They are late never for class.',
          'Never they are late for class.',
        ],
        correctIndex: 0,
        explanationAr: 'ظرف التكرار (never) يأتي بعد فعل الكون (are).',
      },
      {
        id: 'u2-q3',
        prompt: 'These shoes are uncomfortable. Can I try _____ over there?',
        options: ['that one', 'this one', 'those ones', 'these one'],
        correctIndex: 2,
        explanationAr: 'كلمة shoes جمع، وعبارة over there تدل على البعيد، لذا نستخدم those ones.',
      },
    ],
  },

  3: {
    unitNumber: 3,
    rules: [
      {
        id: 'u3-present-continuous',
        titleAr: 'المضارع المستمر لما يحدث الآن أو مؤقتاً',
        titleEn: 'Present Continuous (am / is / are + V-ing)',
        summaryAr:
          'نستخدم المضارع المستمر لوصف أفعال تقع لحظة الكلام الآن، أو مواقف ومشاريع مؤقتة خلال هذه الفترة.',
        formula: 'Subject + am / is / are + Verb-ing',
        points: [
          'الكلمات الدالة: now, right now, at the moment, today, this week, Look!, Listen!.',
          'قواعد إضافة -ing: نحذف e الصامتة في النهاية (make → making, write → writing).',
          'إذا انتهى الفعل القصير بحرف علة واحد + ساكن واحد نضاعف الحرف الأخير (run → running, sit → sitting, shop → shopping).',
          'في النفي: I’m not / isn’t / aren’t + V-ing. وفي السؤال: Am/Is/Are + Subject + V-ing?',
        ],
        examples: [
          {
            en: 'Listen! The students are practicing their presentation right now.',
            ar: 'استمع! الطلاب يتدربون على عرضهم الآن.',
          },
          {
            en: 'I’m staying with my cousin this week while my apartment is painted.',
            ar: 'أقيم عند ابن عمي هذا الأسبوع بشكل مؤقت.',
          },
        ],
        commonMistake: {
          wrong: 'She working right now. / They are runing fast.',
          right: 'She is working right now. / They are running fast.',
          reasonAr: 'لا بد من وجود فعل الكون (am/is/are) قبل الفعل المنتهي بـ ing، ومع run نضاعف حرف n لتصبح running.',
        },
      },
      {
        id: 'u3-simple-vs-continuous',
        titleAr: 'الفرق بين المضارع البسيط والمضارع المستمر',
        titleEn: 'Simple Present vs. Present Continuous',
        summaryAr:
          'أهم سؤال متكرر في اختبارات الوحدة الثالثة هو التمييز بين العادة الثابتة (مضارع بسيط) والحدث الجاري الآن أو المؤقت (مضارع مستمر).',
        table: {
          headers: ['وجه المقارنة', 'المضارع البسيط (Simple Present)', 'المضارع المستمر (Present Continuous)'],
          rows: [
            ['الاستخدام', 'العادات والروتين والحقائق الدائمة', 'ما يحدث الآن أو مؤقتاً هذه الأيام'],
            ['الكلمات الدالة', 'every day, usually, always, on Mondays', 'now, at the moment, today, this week'],
            ['الأفعال الحسية/الذهنية', 'تُستخدم هنا فقط (know, like, love, want, need, believe)', 'لا تأتي عادةً بصيغة -ing'],
            ['مثال مقارن', 'I usually drink coffee.', 'Today I’m drinking green tea.'],
          ],
        },
        points: [
          'أفعال الحالة (Stative Verbs) مثل: know, understand, love, hate, want, need, prefer, have (بمعنى يملك) تأتي في المضارع البسيط حتى لو وُجدت كلمة now.',
          'مثال مهم: I need help right now (وليس I am needing).',
        ],
        examples: [
          {
            en: 'He normally wears a suit, but today he is wearing jeans.',
            ar: 'هو يرتدي بدلة عادةً، لكنه اليوم يرتدي الجينز.',
          },
        ],
        commonMistake: {
          wrong: 'I am knowing the answer right now.',
          right: 'I know the answer right now.',
          reasonAr: 'الفعل know من أفعال الحالة الذهنية ولا يأخذ صيغة الاستمرار (-ing).',
        },
      },
      {
        id: 'u3-conjunctions',
        titleAr: 'أدوات الربط الأساسية: and / but / so',
        titleEn: 'Conjunctions: and, but, so',
        summaryAr:
          'نستخدم هذه الروابط لدمج جملتين قصيرتين في جملة واضحة ومترابطة في الكتابة.',
        formula: 'Addition: and  |  Contrast: but  |  Result: so',
        points: [
          'and (و): لربط فكرتين متشابهتين أو إضافتين: The mall is big and modern.',
          'but (لكن): لربط فكرتين متناقضتين: The coat is stylish, but it’s too expensive.',
          'so (لذلك): لبيان النتيجة بعد السبب: It was raining, so we stayed indoors.',
        ],
        examples: [
          {
            en: 'I love this café, so I go there every weekend.',
            ar: 'أحب هذا المقهى، لذلك أذهب إليه كل نهاية أسبوع.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        id: 'u3-q1',
        prompt: 'Be quiet, please! The baby _____.',
        options: ['sleeps', 'is sleeping', 'sleep', 'sleeping'],
        correctIndex: 1,
        explanationAr: 'العبارة Be quiet تدل على حدث يقع لحظة الكلام الآن، لذا نستخدم المضارع المستمر is sleeping.',
      },
      {
        id: 'u3-q2',
        prompt: 'I _____ to buy a new jacket right now.',
        options: ['am wanting', 'wants', 'want', 'wanting'],
        correctIndex: 2,
        explanationAr: 'الفعل want من أفعال الحالة (Stative verbs) ولا يُستخدم في صيغة الاستمرار.',
      },
      {
        id: 'u3-q3',
        prompt: 'The museum was closed, _____ we went to the park instead.',
        options: ['but', 'so', 'or', 'because'],
        correctIndex: 1,
        explanationAr: 'الذهاب للحديقة نتيجة لإغلاق المتحف، لذا نستخدم أداة النتيجة so.',
      },
    ],
  },

  4: {
    unitNumber: 4,
    rules: [
      {
        id: 'u4-present-cont-future',
        titleAr: 'المضارع المستمر للخطط والترتيبات المستقبلية',
        titleEn: 'Present Continuous for Future Plans',
        summaryAr:
          'يمكن استخدام المضارع المستمر للحديث عن مواعيد وخطط مستقبلية مؤكدة تم ترتيبها مسبقاً (مع ذكر وقت مستقبلي).',
        formula: 'Subject + am / is / are + V-ing + Future Time Expression',
        points: [
          'تحديد الوقت المستقبلي ضروري لتمييزه عن الحاضر: tonight, tomorrow, this weekend, next Friday, on Saturday at 7.',
          'يُستخدم عند وجود ترتيب فعلي (حجز تذكرة، اتفاق مع صديق، موعد محدد).',
          'في السؤال عن الخطط: What are you doing this weekend? — I’m meeting my friends at the stadium.',
        ],
        examples: [
          {
            en: 'We are flying to Abha next Thursday morning.',
            ar: 'سنسافر بالطائرة إلى أبها صباح الخميس القادم (تم الحجز والترتيب).',
          },
          {
            en: 'Are you coming to the graduation dinner tonight?',
            ar: 'هل ستحضر عشاء التخرج الليلة؟',
          },
        ],
        commonMistake: {
          wrong: 'I going to the festival tomorrow.',
          right: 'I am going to the festival tomorrow.',
          reasonAr: 'لا يجوز حذف فعل الكون (am/is/are) قبل الفعل المنتهي بـ ing.',
        },
      },
      {
        id: 'u4-object-pronouns',
        titleAr: 'ضمائر المفعول به وموقعها في الجملة',
        titleEn: 'Object Pronouns (me, you, him, her, it, us, them)',
        summaryAr:
          'تأتي ضمائر المفعول به بعد الفعل الرئيسي أو بعد حروف الجر (to, for, with, about, at) لتحل محل الاسم المفعول به.',
        formula: 'Verb + Object Pronoun   |   Preposition (for/to/with) + Object Pronoun',
        table: {
          headers: ['ضمير الفاعل (قبل الفعل)', 'ضمير المفعول به (بعد الفعل/حرف الجر)', 'مثال تطبيقي'],
          rows: [
            ['I', 'me', 'Please call me tonight.'],
            ['You', 'you', 'I bought a gift for you.'],
            ['He', 'him', 'Give him the invitation.'],
            ['She', 'her', 'We are waiting for her.'],
            ['It', 'it', 'This cake is great—try it!'],
            ['We', 'us', 'Come with us to the event.'],
            ['They', 'them', 'I invited them to dinner.'],
          ],
        },
        points: [
          'ضمير الفاعل يقع قبل الفعل (She called)، بينما ضمير المفعول به يقع بعد الفعل أو حرف الجر (I called her / for her).',
          'انتبه للفرق بين ضمير المفعول به (him/her/them) وصفة الملكية (his/her/their) التي تحتاج اسماً بعدها.',
        ],
        examples: [
          {
            en: 'My parents love flowers, so I’m buying some for them.',
            ar: 'والداي يحبان الزهور، لذا سأشتري بعضاً منها لهما.',
          },
        ],
        commonMistake: {
          wrong: 'Come with we to the party. / I gave the book to he.',
          right: 'Come with us to the party. / I gave the book to him.',
          reasonAr: 'بعد حروف الجر (with / to / for) نستخدم ضمائر المفعول به (us / him) وليس ضمائر الفاعل.',
        },
      },
      {
        id: 'u4-addition-also-too',
        titleAr: 'روابط الإضافة في الكتابة: also / too / as well',
        titleEn: 'Linking Words for Addition: also, too, as well',
        summaryAr:
          'تُستخدم هذه الكلمات بمعنى «أيضاً» لإضافة معلومة جديدة، ولكن يختلف موقعها داخل الجملة.',
        formula: 'Subject + also + Main Verb  |  Subject + be + also  |  ... , too / as well.',
        points: [
          'also تأتي قبل الفعل الرئيسي (We also visited the museum) أو بعد فعل الكون (It is also free).',
          'too و as well تأتيان في نهاية الجملة دائماً: We are inviting Sami, too. / Bring your camera as well.',
        ],
        examples: [
          {
            en: 'The festival has traditional food. It also has live shows, and kids can join workshops, too.',
            ar: 'يضم المهرجان أطعمة تقليدية، كما يضم عروضاً حية، ويمكن للأطفال المشاركة في ورش العمل أيضاً.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        id: 'u4-q1',
        prompt: 'What _____ you _____ this Friday evening?',
        options: ['do / doing', 'are / doing', 'is / doing', 'are / do'],
        correctIndex: 1,
        explanationAr: 'للسؤال عن الخطط المستقبلية بالمضارع المستمر مع الفاعل you نستخدم are + V-ing.',
      },
      {
        id: 'u4-q2',
        prompt: 'It’s my sister’s birthday, so I bought a watch for _____.',
        options: ['she', 'hers', 'her', 'herself'],
        correctIndex: 2,
        explanationAr: 'بعد حرف الجر for نستخدم ضمير المفعول به للمفرد المؤنث (her).',
      },
      {
        id: 'u4-q3',
        prompt: 'Which sentence uses “also” in the correct position?',
        options: [
          'He is a student also.',
          'He also is a great chef.',
          'He is also a great chef.',
          'Also he is a great chef too.',
        ],
        correctIndex: 2,
        explanationAr: 'تأتي also بعد فعل الكون (is) مباشرة: He is also a great chef.',
      },
    ],
  },

  5: {
    unitNumber: 5,
    rules: [
      {
        id: 'u5-simple-past-affirmative',
        titleAr: 'الماضي البسيط: فعل الكون (was / were) والأفعال المنتظمة والشاذة',
        titleEn: 'Simple Past: be, Regular & Irregular Verbs',
        summaryAr:
          'نستخدم الماضي البسيط للحديث عن أحداث بدأت وانتهت تماماً في وقت محدد بالماضي (مثل: yesterday, last year, in 2019, two days ago).',
        formula: 'I/He/She/It was · You/We/They were  |  Regular: V + -ed  |  Irregular: V2',
        points: [
          'فعل الكون في الماضي: was مع المفرد (I, he, she, it) و were مع الجمع و you (you, we, they). ونفيهما wasn’t / weren’t بدون did.',
          'الأفعال المنتظمة: نضيف -ed (worked)، أو -d إذا انتهى بـ e (lived)، ونقلب y المسبوقة بساكن إلى ied (studied → studied)، ونضاعف الساكن الأخير في الفعل القصير (stop → stopped).',
          'الأفعال الشاذة تُحفظ كما هي (لا تأخذ -ed): go → went, see → saw, have → had, buy → bought, take → took, meet → met, write → wrote, come → came, get → got, make → made.',
        ],
        table: {
          headers: ['المصدر (Base)', 'الماضي (Past V2)', 'المصدر (Base)', 'الماضي (Past V2)'],
          rows: [
            ['be (am/is/are)', 'was / were', 'go', 'went'],
            ['have', 'had', 'see', 'saw'],
            ['take', 'took', 'buy', 'bought'],
            ['make', 'made', 'give', 'gave'],
            ['get', 'got', 'meet', 'met'],
            ['run', 'ran', 'write', 'wrote'],
          ],
        },
        examples: [
          {
            en: 'We were excited when we arrived in Jeddah last summer.',
            ar: 'كنا متحمسين عندما وصلنا إلى جدة الصيف الماضي.',
          },
          {
            en: 'She met her best friend on her first day at university.',
            ar: 'قابلت أعز صديقاتها في يومها الأول بالجامعة.',
          },
        ],
      },
      {
        id: 'u5-simple-past-neg-q',
        titleAr: 'النفي والاستفهام في الماضي البسيط بـ (did / didn’t)',
        titleEn: 'Simple Past: Negative & Questions',
        summaryAr:
          'عند نفي أي فعل رئيسي (غير be) أو تكوين سؤال في الماضي البسيط، نستخدم did / didn’t مع إرجاع الفعل إلى المصدر المجرد دائماً.',
        formula: 'Subject + didn’t + Base Verb   |   Did + Subject + Base Verb?',
        points: [
          'في النفي: I didn’t go (وليس didn’t went) / She didn’t study (وليس didn’t studied).',
          'في السؤال: Did you see the match? → Yes, I did. / No, I didn’t.',
          'في أسئلة أدوات الاستفهام: Where did they live? / When did he retire?',
          'تذكّر: لا نستخدم did أبداً مع was / were؛ نقول: Were you tired? و I wasn’t home.',
        ],
        examples: [
          {
            en: 'Did he win the championship in 1989? — No, he didn’t.',
            ar: 'هل فاز بالبطولة عام 1989؟ — لا، لم يفز.',
          },
          {
            en: 'They didn’t buy a car last year; they rented one.',
            ar: 'لم يشتروا سيارة العام الماضي؛ بل استأجروا واحدة.',
          },
        ],
        commonMistake: {
          wrong: 'Did you went to the beach? / She didn’t saw him.',
          right: 'Did you go to the beach? / She didn’t see him.',
          reasonAr: 'بعد did أو didn’t يرجع الفعل دائماً إلى صورته المجردة (go / see) بدون تصريف للماضي.',
        },
      },
    ],
    quickCheck: [
      {
        id: 'u5-q1',
        prompt: 'Where _____ you yesterday afternoon?',
        options: ['was', 'were', 'did', 'are'],
        correctIndex: 1,
        explanationAr: 'لا يوجد فعل رئيسي آخر في الجملة، ومع الفاعل you في الماضي نستخدم were.',
      },
      {
        id: 'u5-q2',
        prompt: 'She _____ to the concert because she was sick.',
        options: ['didn’t went', 'wasn’t go', 'didn’t go', 'doesn’t go'],
        correctIndex: 2,
        explanationAr: 'لنفي الفعل الرئيسي في الماضي البسيط نستخدم didn’t متبوعة بالفعل في المصدر المجرد (go).',
      },
      {
        id: 'u5-q3',
        prompt: 'Did they _____ a good time on their trip?',
        options: ['had', 'has', 'having', 'have'],
        correctIndex: 3,
        explanationAr: 'بعد Did في السؤال يأتي الفعل في المصدر المجرد (have).',
      },
    ],
  },

  6: {
    unitNumber: 6,
    rules: [
      {
        id: 'u6-be-going-to',
        titleAr: 'التعبير عن الخطط والنوايا المستقبلية بـ (be going to)',
        titleEn: 'Future Plans & Intentions: be going to + Base Verb',
        summaryAr:
          'نستخدم (be going to + الفعل المجرد) للحديث عن خطط ونوايا مستقبلية قرّرناها بالفعل.',
        formula: 'Subject + am / is / are + going to + Base Verb',
        points: [
          'في الإثبات: I’m going to save money this month. / He’s going to buy a new laptop.',
          'في النفي: am not / isn’t / aren’t + going to + الفعل المجرد.',
          'في السؤال: Are you going to shop online? → Yes, I am. / No, I’m not.',
          'مع الفعل go نُبقي الصيغة كاملة أو مختصرة في الكتابة الأكاديمية: We are going to go to the mall.',
        ],
        examples: [
          {
            en: 'I’m going to compare prices online before I buy anything.',
            ar: 'سأقارن الأسعار عبر الإنترنت قبل أن أشتري أي شيء.',
          },
          {
            en: 'She isn’t going to spend all her salary on clothes.',
            ar: 'لن تنفق كل راتبها على الملابس.',
          },
        ],
        commonMistake: {
          wrong: 'He going to buying a phone next week.',
          right: 'He is going to buy a phone next week.',
          reasonAr: 'التركيب الكامل يتطلب فعل الكون (is) ثم going to ثم الفعل في المصدر المجرد (buy).',
        },
      },
      {
        id: 'u6-determiners',
        titleAr: 'المحددات الكمية (Determiners): all / most / many / some / no / none',
        titleEn: 'Determiners & Determiner + of',
        summaryAr:
          'نستخدم هذه المحددات لوصف نسبة أو كمية من الناس أو الأشياء، مع قاعدة دقيقة لمتى نضيف of.',
        formula: 'Determiner + Plural Noun (عام)  |  Determiner + of + the/my/these + Noun أو Object Pronoun (محدد)',
        table: {
          headers: ['المحدد (عام + اسم)', 'مع مجموعة محددة (+ of)', 'المعنى التقريبي'],
          rows: [
            ['all stores', 'all (of) the stores / all of them', 'الكل (100%)'],
            ['most shoppers', 'most of the shoppers / most of them', 'الأغلبية (70–90%)'],
            ['many people', 'many of the people / many of us', 'الكثير'],
            ['some customers', 'some of the customers / some of them', 'البعض'],
            ['no stores', 'none of the stores / none of them', 'لا أحد / صفر (0%)'],
          ],
        },
        points: [
          'للحديث بشكل عام لا نستخدم of: Most people love discounts (وليس Most of people).',
          'للحديث عن مجموعة محددة (بوجود the / my / these) أو ضمير (them / us) نستخدم of: Most of the customers here… / Some of them…',
          'انتبه للفرق الحاسم بين no و none: تأتي no قبل الاسم مباشرة (No students failed)، بينما تأتي none مع of (None of the students failed) أو بمفردها.',
        ],
        examples: [
          {
            en: 'Most people compare prices, and many of my friends shop online.',
            ar: 'معظم الناس يقارنون الأسعار، وكثير من أصدقائي يتسوقون عبر الإنترنت.',
          },
          {
            en: 'None of the jackets were in my size.',
            ar: 'لم يكن أيٌّ من السترات بمقاسي.',
          },
        ],
        commonMistake: {
          wrong: 'Most of people like sales. / No of my friends went.',
          right: 'Most people like sales. / None of my friends went.',
          reasonAr: 'لا نضع of قبل اسم عام بدون the/my، ولا نستخدم no قبل of بل نستخدم none of.',
        },
      },
      {
        id: 'u6-reference-one-them',
        titleAr: 'الضمائر المرجعية لتجنب التكرار: one و them',
        titleEn: 'Avoiding Repetition: one & them',
        summaryAr:
          'في الكتابة والفقرات، نستبدل الاسم المفرد المذكور سابقاً بـ one، والاسم الجمع بـ them ليكون الأسلوب طبيعياً.',
        formula: 'Singular countable noun → one   |   Plural noun → them / ones',
        points: [
          'مثال المفرد: I need a charger. Can I borrow one?',
          'مثال الجمع: Those headphones are cheap, so I bought them.',
        ],
        examples: [
          {
            en: 'I don’t have a reusable bag, so I’m going to buy one tomorrow.',
            ar: 'ليس لدي حقيبة قابلة لإعادة الاستخدام، لذلك سأشتري واحدة غداً.',
          },
        ],
      },
    ],
    quickCheck: [
      {
        id: 'u6-q1',
        prompt: '_____ of the items in this store are on sale today.',
        options: ['No', 'None', 'Every', 'Any'],
        correctIndex: 1,
        explanationAr: 'قبل of نستخدم None (وليس No) للتعبير عن النفي الكامل.',
      },
      {
        id: 'u6-q2',
        prompt: '_____ people check online reviews before buying electronics.',
        options: ['Most of', 'Most', 'None of', 'Many of'],
        correctIndex: 1,
        explanationAr: 'كلمة people هنا عامة بدون the أو my، لذا نستخدم Most مباشرة بدون of.',
      },
      {
        id: 'u6-q3',
        prompt: 'We _____ save money this year to buy a new car.',
        options: ['going to', 'are going to', 'is going to', 'go to'],
        correctIndex: 1,
        explanationAr: 'للخطة المستقبلية مع الفاعل We نستخدم are going to + الفعل المجرد.',
      },
    ],
  },
};
