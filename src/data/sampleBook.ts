import type { BookSummary } from '../types/book';

export const SAMPLE_BOOK: BookSummary = {
  id: 'sample-academic-english-1',
  title: 'المرجع الشامل للغة الإنجليزية الأكاديمية — الكتاب التطبيقي',
  subtitle: 'ملخص تطبيقي جاهز (4 وحدات و12 درساً) — يمكنك رفع ملف كتابك PDF أو صُوَر صفحاته لاستبداله فوراً',
  level: 'المستوى المتوسط إلى فوق المتوسط (B1–B2)',
  sourceLanguage: 'الإنجليزية / العربية',
  overview:
    'يجمع هذا المرجع التطبيقي المهارات اللغوية الأربع في أربع وحدات متكاملة تغطي التواصل العالمي، العلوم والابتكار التقني، الصحة وأسلوب الحياة، والعمل والمستقبل المهني. يتضمن كل درس خلاصة مركزة لأهم المفردات مع النطق والأمثلة، وملخصاً وافياً لنص القراءة وأسئلة الاستيعاب، بالإضافة إلى نص استماع وحوار صوتي قابل للتشغيل المباشر.',
  isSample: true,
  createdAt: '2026-01-01T00:00:00.000Z',
  units: [
    {
      id: 'u1',
      number: 1,
      title: 'التواصل والثقافات العالمية',
      titleEn: 'Global Communication & Cultures',
      overview:
        'تركّز الوحدة الأولى على مهارات التواصل الفعّال بين الثقافات، وأهمية تعلّم اللغات، وفهم آداب الحوار والتقاليد الاجتماعية، ودور الإعلام الرقمي في تقريب المجتمعات.',
      lessons: [
        {
          id: 'u1-l1',
          number: 1,
          title: 'لغات العالم والتواصل الفعّال',
          titleEn: 'World Languages & Effective Communication',
          objective:
            'التعرّف على مفردات التواصل اللغوي، وفهم أثر تعدد اللغات في بناء الجسور الثقافية والمعرفية.',
          vocabulary: [
            {
              id: 'u1-l1-v1',
              term: 'fluency',
              translation: 'الطلاقة اللغوية',
              phonetic: '/ˈfluː.ən.si/',
              partOfSpeech: 'اسم',
              definitionAr: 'القدرة على التحدث أو الكتابة بلغة معينة بسهولة وسلاسة ودقة.',
              example: 'Daily listening practice accelerates fluency far more than memorizing isolated lists.',
              exampleAr: 'الممارسة اليومية للاستماع تُسرّع الطلاقة اللغوية أكثر بكثير من حفظ القوائم المنفصلة.',
              synonyms: ['proficiency', 'ease', 'eloquence'],
            },
            {
              id: 'u1-l1-v2',
              term: 'articulate',
              translation: 'يُعبّر بوضوح / فصيح',
              phonetic: '/ɑːrˈtɪk.jə.leɪt/',
              partOfSpeech: 'فعل / صفة',
              definitionAr: 'صياغة الأفكار والمشاعر بوضوح وتنظيم يجعلها مفهومة للآخرين.',
              example: 'She was able to articulate her research findings clearly during the seminar.',
              exampleAr: 'تمكّنت من التعبير عن نتائج بحثها بوضوح خلال الندوة.',
              synonyms: ['express', 'clarify', 'eloquent'],
            },
            {
              id: 'u1-l1-v3',
              term: 'nuance',
              translation: 'فارق دقيق في المعنى',
              phonetic: '/ˈnjuː.ɑːns/',
              partOfSpeech: 'اسم',
              definitionAr: 'اختلاف لطيف ودقيق في المعنى أو النبرة أو التعبير يصعب ملاحظته دون تعمّق.',
              example: 'Understanding cultural nuance helps translators preserve the original tone.',
              exampleAr: 'يساعد فهم الفوارق الثقافية الدقيقة المترجمين على الحفاظ على النبرة الأصلية.',
              synonyms: ['subtlety', 'shade', 'distinction'],
            },
            {
              id: 'u1-l1-v4',
              term: 'bilingual',
              translation: 'ثنائي اللغة',
              phonetic: '/baɪˈlɪŋ.ɡwəl/',
              partOfSpeech: 'صفة',
              definitionAr: 'شخص يتقن لغتين ويستخدمهما بكفاءة في التواصل اليومي أو الأكاديمي.',
              example: 'Bilingual speakers often show stronger cognitive flexibility when switching tasks.',
              exampleAr: 'غالباً ما يُظهر ثنائيو اللغة مرونة ذهنية أعلى عند الانتقال بين المهام.',
              synonyms: ['multilingual', 'dual-language'],
            },
            {
              id: 'u1-l1-v5',
              term: 'context',
              translation: 'السياق',
              phonetic: '/ˈkɒn.tekst/',
              partOfSpeech: 'اسم',
              definitionAr: 'الموقف أو الجمل المحيطة بالكلمة التي تُحدّد معناها الدقيق.',
              example: 'Always read the surrounding context before guessing the meaning of an unfamiliar word.',
              exampleAr: 'اقرأ دائماً السياق المحيط قبل تخمين معنى كلمة غير مألوفة.',
              synonyms: ['background', 'setting', 'framework'],
            },
          ],
          reading: {
            title: 'كيف تُشكّل اللغة طريقة تفكيرنا',
            titleEn: 'How Language Shapes the Way We Think',
            summaryAr:
              'يناقش النص العلاقة الوثيقة بين اللغة والوعي الإنساني، موضحاً أن تعلّم لغة جديدة لا يقتصر على حفظ مفردات بديلة فحسب، بل يفتح نافذة على أساليب جديدة في وصف الزمن والاتجاهات والمشاعر. كما يستعرض النص كيف يمنح تعلّم اللغات المتعلم قدرة أعلى على التعاطف وفهم الفوارق الثقافية الدقيقة.',
            passage:
              'Across the globe, more than seven thousand languages are spoken today, each carrying a distinct library of concepts, metaphors, and ways of organizing experience. Linguists observe that language does more than label objects; it directs attention. Some languages rely on cardinal directions like north and south even in everyday rooms, while others encode social respect directly into verb forms. When students master a second language, they gain both a practical tool for international collaboration and a broader lens for interpreting human nuance.',
            mainIdeas: [
              'يُتحدّث بأكثر من سبعة آلاف لغة حول العالم، ولكل لغة منظومتها المعرفية والاستعارية الخاصة.',
              'اللغة لا تكتفي بتسمية الأشياء، بل توجّه انتباه الإنسان نحو تفاصيل محددة كالاتجاهات أو درجات الاحترام.',
              'اكتساب لغة ثانية يطوّر المرونة الذهنية ويمنح المتعلم أداة عملية للتعاون الدولي.',
            ],
            keyExpressions: [
              { expression: 'directs attention', meaningAr: 'يوجّه الانتباه نحو جانب محدد' },
              { expression: 'cardinal directions', meaningAr: 'الاتجاهات الأصلية الأربعة (الشمال، الجنوب، الشرق، الغرب)' },
              { expression: 'broader lens', meaningAr: 'منظور أوسع وأكثر شمولاً' },
            ],
            questions: [
              {
                question: 'ما الدليل الذي أورده النص على أن اللغة توجّه انتباه المتحدث؟',
                answer:
                  'أشار النص إلى أن بعض اللغات تعتمد على الاتجاهات الأصلية حتى داخل الغرف، بينما تُضمّن لغات أخرى مستويات الاحترام الاجتماعي مباشرة في صيغ الأفعال.',
              },
              {
                question: 'ما الفائدتان الرئيسيتان لإتقان لغة ثانية كما ورد في الفقرة؟',
                answer:
                  'امتلاك أداة عملية للتعاون الدولي، واكتساب منظور أوسع لفهم الفوارق الإنسانية والثقافية الدقيقة.',
              },
            ],
          },
          listening: {
            title: 'حوار حول استراتيجيات اكتساب الطلاقة',
            titleEn: 'Strategies for Building Fluency',
            contextAr:
              'حوار جامعي بين سارة وطارق حول أفضل طريقة عملية لتطوير مهارة التحدث والاستماع قبل الاختبارات الدولية.',
            speakers: ['Tariq', 'Sara'],
            dialogue: [
              {
                speaker: 'Tariq',
                text: 'Sara, your English presentation sounded effortless today. How did you build that level of fluency?',
                translationAr: 'سارة، بدا عرضكِ بالإنجليزية سلساً جداً اليوم. كيف بنيتِ هذا المستوى من الطلاقة؟',
              },
              {
                speaker: 'Sara',
                text: 'Thanks, Tariq! I stopped memorizing isolated words and started listening to short podcasts every morning.',
                translationAr: 'شكراً يا طارق! توقفت عن حفظ الكلمات المنفصلة وبدأت بالاستماع إلى حلقات صوتية قصيرة كل صباح.',
              },
              {
                speaker: 'Tariq',
                text: 'Do you read the transcript while listening, or try to catch the context first?',
                translationAr: 'هل تقرئين النص المكتوب أثناء الاستماع، أم تحاولين التقاط السياق أولاً؟',
              },
              {
                speaker: 'Sara',
                text: 'I listen once without the script to grasp the main idea, then I replay it with the text to notice pronunciation and nuance.',
                translationAr: 'أستمع مرة دون النص لفهم الفكرة العامة، ثم أعيد التشغيل مع النص لملاحظة النطق والفوارق الدقيقة.',
              },
              {
                speaker: 'Tariq',
                text: 'That sounds realistic. Fifteen minutes a day is easy to keep up.',
                translationAr: 'يبدو ذلك واقعياً جداً. خمس عشرة دقيقة يومياً سهلة الاستمرار.',
              },
            ],
            keyPhrases: [
              { phrase: 'sounded effortless', meaningAr: 'بدا سلساً دون تكلّف' },
              { phrase: 'grasp the main idea', meaningAr: 'استيعاب الفكرة الرئيسية' },
              { phrase: 'keep up', meaningAr: 'المواظبة والاستمرار' },
            ],
            comprehensionQuestions: [
              {
                question: 'ما العادة التي تخلّت عنها سارة لتطوير طلاقتها اللغوية؟',
                options: [
                  'الاستماع إلى الحلقات الصوتية الصباحية',
                  'حفظ قوائم الكلمات المنفصلة دون سياق',
                  'قراءة النصوص المكتوبة بعد الاستماع',
                ],
                correctIndex: 1,
                explanationAr: 'أوضحت سارة أنها توقفت عن حفظ الكلمات المنفصلة وانتقلت إلى الاستماع اليومي في سياق طبيعي.',
              },
              {
                question: 'متى تستخدم سارة النص المكتوب (Transcript)؟',
                options: [
                  'في المرة الأولى قبل سماع الصوت',
                  'لا تستخدمه أبداً',
                  'في الاستماع الثاني لملاحظة النطق والفوارق الدقيقة',
                ],
                correctIndex: 2,
                explanationAr: 'تستمع سارة أولاً دون نص لفهم المعنى العام، ثم تعيد التشغيل مع النص للتدقيق في النطق.',
              },
            ],
          },
        },
        {
          id: 'u1-l2',
          number: 2,
          title: 'آداب الحوار والتقاليد الثقافية',
          titleEn: 'Etiquette & Cultural Traditions',
          objective:
            'فهم مفردات التواصل غير اللفظي وآداب الضيافة والاحترام المتبادل بين الشعوب.',
          vocabulary: [
            {
              id: 'u1-l2-v1',
              term: 'etiquette',
              translation: 'آداب السلوك واللياقة',
              phonetic: '/ˈet.ɪ.ket/',
              partOfSpeech: 'اسم',
              definitionAr: 'القواعد الاجتماعية المتعارف عليها للتصرف المهذّب في المواقف الرسمية واليومية.',
              example: 'Learning local dining etiquette shows genuine respect for your hosts.',
              exampleAr: 'تعلّم آداب المائدة المحلية يُظهر احتراماً حقيقياً لمضيفيك.',
              synonyms: ['manners', 'protocol', 'courtesy'],
            },
            {
              id: 'u1-l2-v2',
              term: 'hospitality',
              translation: 'كرم الضيافة',
              phonetic: '/ˌhɒs.pɪˈtæl.ə.ti/',
              partOfSpeech: 'اسم',
              definitionAr: 'الترحيب الحار والمعاملة الكريمة للضيوف والزوار.',
              example: 'Arab hospitality is celebrated worldwide for its warmth and generosity.',
              exampleAr: 'يُشتهر كرم الضيافة العربية عالمياً بدفئه وسخائه.',
              synonyms: ['generosity', 'warmth', 'welcome'],
            },
            {
              id: 'u1-l2-v3',
              term: 'gesture',
              translation: 'إيماءة / إشارة حركية',
              phonetic: '/ˈdʒes.tʃər/',
              partOfSpeech: 'اسم',
              definitionAr: 'حركة باليد أو الرأس تُعبّر عن معنى أو شعور دون استخدام الكلمات.',
              example: 'A polite gesture in one country might carry a different meaning in another.',
              exampleAr: 'قد تحمل إيماءة مهذّبة في بلد ما معنى مختلفاً في بلد آخر.',
              synonyms: ['signal', 'motion', 'sign'],
            },
            {
              id: 'u1-l2-v4',
              term: 'mutual',
              translation: 'متبادل / مشترك',
              phonetic: '/ˈmjuː.tʃu.əl/',
              partOfSpeech: 'صفة',
              definitionAr: 'شعور أو علاقة أو احترام يشترك فيه طرفان تجاه بعضهما البعض.',
              example: 'Successful partnerships depend on mutual trust and transparent communication.',
              exampleAr: 'تعتمد الشراكات الناجحة على الثقة المتبادلة والتواصل الشفاف.',
              synonyms: ['shared', 'reciprocal', 'joint'],
            },
            {
              id: 'u1-l2-v5',
              term: 'customary',
              translation: 'معتاد / متعارف عليه تقليدياً',
              phonetic: '/ˈkʌs.tə.mər.i/',
              partOfSpeech: 'صفة',
              definitionAr: 'ما جرى عليه العرف والتقليد في مجتمع أو مناسبة معينة.',
              example: 'It is customary to offer coffee and dates as soon as guests arrive.',
              exampleAr: 'من المتعارف عليه تقليدياً تقديم القهوة والتمر فور وصول الضيوف.',
              synonyms: ['traditional', 'conventional', 'usual'],
            },
          ],
          reading: {
            title: 'اللغة الصامتة في اللقاءات الدولية',
            titleEn: 'The Silent Language of International Meetings',
            summaryAr:
              'يوضح النص أن أكثر من نصف الرسائل في اللقاءات المباشرة تنتقل عبر الإيماءات ونبرة الصوت والمسافة الشخصية، وليس الكلمات وحدها. ويقدّم أمثلة على اختلاف التحيات وتقديم الهدايا بين الثقافات، مؤكداً أن الاستعداد المسبق والإنصات المتأني يقيان من سوء الفهم.',
            passage:
              'When delegates from different regions meet, words tell only part of the story. Eye contact, handshake firmness, and the rhythm of pauses all convey attitude and intention. In some cultures, direct eye contact signals honesty and confidence, whereas in others, brief glances demonstrate modesty and respect. Preparing for these customary differences turns awkward moments into opportunities for mutual understanding.',
            mainIdeas: [
              'التواصل غير اللفظي كالتواصل البصري ووقفة الحديث ينقل نوايا ومواقف مهمة.',
              'تختلف دلالة السلوك الواحد كالتواصل البصري المباشر بين الثقافات.',
              'الوعي المسبق بالاختلافات العرفية يحوّل المواقف المحرجة إلى جسور تفاهم متبادل.',
            ],
            keyExpressions: [
              { expression: 'tell only part of the story', meaningAr: 'لا تعكس الصورة الكاملة وحدها' },
              { expression: 'convey attitude', meaningAr: 'تنقل الانطباع والموقف الداخلي' },
              { expression: 'mutual understanding', meaningAr: 'التفاهم المتبادل' },
            ],
            questions: [
              {
                question: 'كيف تختلف نظرة الثقافات إلى التواصل البصري المباشر؟',
                answer:
                  'تعدّه بعض الثقافات علامة على الصدق والثقة، بينما ترى ثقافات أخرى أن النظرات القصيرة تدل على التواضع والاحترام.',
              },
              {
                question: 'ما أثر الاستعداد المسبق للتقاليد المحلية عند السفر أو الاجتماعات؟',
                answer: 'يمنع سوء الفهم ويحوّل اللحظات الحرجة إلى فرص لبناء التفاهم والاحترام المتبادل.',
              },
            ],
          },
          listening: {
            title: 'نصيحة قبل حضور مؤتمر في طوكيو',
            titleEn: 'Preparing for a Conference in Tokyo',
            contextAr:
              'تتحدث نورة مع زميلها كينجي حول آداب تبادل بطاقات العمل والتحية الرسمية في اليابان.',
            speakers: ['Noura', 'Kenji'],
            dialogue: [
              {
                speaker: 'Noura',
                text: 'Kenji, I am attending my first design conference in Tokyo next month. Any etiquette tips I should know?',
                translationAr: 'كينجي، سأحضر أول مؤتمر تصميم لي في طوكيو الشهر القادم. هل لديك نصائح لآداب السلوك؟',
              },
              {
                speaker: 'Kenji',
                text: 'Glad you asked! When someone hands you a business card, receive it with both hands and take a moment to read it carefully.',
                translationAr: 'سعيد بسؤالك! عندما يقدّم لك أحدهم بطاقة عمل، استلميها بكلتا اليدين وخذِي لحظة لقراءتها بعناية.',
              },
              {
                speaker: 'Noura',
                text: 'Should I put it right in my pocket afterward?',
                translationAr: 'هل أضعها مباشرة في جيبي بعد ذلك؟',
              },
              {
                speaker: 'Kenji',
                text: 'Better to keep it neatly on the table during the meeting, or place it in a card holder. It is a small gesture of respect.',
                translationAr: 'الأفضل إبقاؤها مرتّبة على الطاولة أثناء الاجتماع، أو وضعها في حافظة بطاقات. إنها إيماءة احترام لطيفة.',
              },
            ],
            keyPhrases: [
              { phrase: 'take a moment to', meaningAr: 'خصّص لحظة لـ' },
              { phrase: 'a gesture of respect', meaningAr: 'بادرة أو إيماءة احترام' },
            ],
            comprehensionQuestions: [
              {
                question: 'كيف ينبغي استلام بطاقة العمل في اللقاءات الرسمية اليابانية حسب الحوار؟',
                options: [
                  'بيد واحدة ووضعها فوراً في الجيب',
                  'بكلتا اليدين مع قراءتها بعناية لثوانٍ',
                  'تركها على الطاولة دون النظر إليها',
                ],
                correctIndex: 1,
                explanationAr: 'نصح كينجي باستلام البطاقة بكلتا اليدين وقراءتها باهتمام كدليل احترام.',
              },
            ],
          },
        },
        {
          id: 'u1-l3',
          number: 3,
          title: 'الإعلام الرقمي والتواصل الحديث',
          titleEn: 'Digital Media & Modern Connection',
          objective:
            'تقييم موثوقية المعلومات الرقمية وإتقان مفردات الإعلام المعاصر والتحقق من المصادر.',
          vocabulary: [
            {
              id: 'u1-l3-v1',
              term: 'credible',
              translation: 'موثوق / ذو مصداقية',
              phonetic: '/ˈkred.ə.bəl/',
              partOfSpeech: 'صفة',
              definitionAr: 'مصدر أو معلومة يمكن الوثوق بها لاستنادها إلى أدلة ومعايير مهنية.',
              example: 'Before sharing an article, verify that it comes from a credible publication.',
              exampleAr: 'قبل مشاركة أي مقال، تحقق من أنه صادر عن جهة نشر موثوقة.',
              synonyms: ['reliable', 'trustworthy', 'authentic'],
            },
            {
              id: 'u1-l3-v2',
              term: 'verify',
              translation: 'يتحقق من صحة',
              phonetic: '/ˈver.ɪ.faɪ/',
              partOfSpeech: 'فعل',
              definitionAr: 'التأكد من دقة معلومة أو خبر عبر الرجوع إلى مصادر أصلية متعددة.',
              example: 'Journalists verify statistics with primary data before publishing a report.',
              exampleAr: 'يتحقق الصحفيون من الإحصاءات عبر البيانات الأولية قبل نشر التقرير.',
              synonyms: ['confirm', 'validate', 'fact-check'],
            },
            {
              id: 'u1-l3-v3',
              term: 'concise',
              translation: 'موجز ودقيق',
              phonetic: '/kənˈsaɪs/',
              partOfSpeech: 'صفة',
              definitionAr: 'تعبير يقدّم أكبر قدر من المعنى بأقل عدد واضح من الكلمات دون حشو.',
              example: 'A concise summary saves readers time while keeping every essential point.',
              exampleAr: 'الملخص الموجز يوفّر وقت القراء مع الإبقاء على كل نقطة أساسية.',
              synonyms: ['brief', 'succinct', 'compact'],
            },
            {
              id: 'u1-l3-v4',
              term: 'misinformation',
              translation: 'معلومات مضلِّلة',
              phonetic: '/ˌmɪs.ɪn.fəˈmeɪ.ʃən/',
              partOfSpeech: 'اسم',
              definitionAr: 'أخبار أو معطيات غير دقيقة تنتشر بين الناس وتؤدي إلى تصورات خاطئة.',
              example: 'Media literacy classes teach students how to recognize online misinformation.',
              exampleAr: 'تعلّم دروس الثقافة الإعلامية الطلاب كيفية تمييز المعلومات المضللة على الإنترنت.',
              synonyms: ['falsehood', 'inaccuracy'],
            },
            {
              id: 'u1-l3-v5',
              term: 'audience',
              translation: 'الجمهور المستهدف',
              phonetic: '/ˈɔː.di.əns/',
              partOfSpeech: 'اسم',
              definitionAr: 'القراء أو المستمعون أو المشاهدون الذين يُوجَّه إليهم المحتوى.',
              example: 'Adapting your tone to the audience makes technical topics far easier to follow.',
              exampleAr: 'تكييف نبرة الحديث بما يناسب الجمهور يجعل الموضوعات التقنية أسهل بكثير في المتابعة.',
              synonyms: ['readers', 'listeners', 'viewers'],
            },
          ],
          reading: {
            title: 'القراءة النقدية في عصر السرعة الرقمية',
            titleEn: 'Critical Reading in the Digital Age',
            summaryAr:
              'يعرض النص التحدي الذي يواجهه القارئ المعاصر أمام التدفق السريع للأخبار والمنشورات، ويقترح ثلاث خطوات عملية للتحقق: فحص المصدر وتاريخه، ومقارنة الخبر بمصادر مستقلة، والتمييز بين الحقائق الموثقة والآراء الشخصية.',
            passage:
              'Modern readers encounter more headlines in a single afternoon than previous generations saw in a month. While instant access democratizes knowledge, it also accelerates misinformation. Critical readers pause before reacting: they check who authored the report, verify whether primary evidence is cited, and distinguish concise factual reporting from emotional commentary.',
            mainIdeas: [
              'السرعة الرقمية تسهل الوصول إلى المعرفة لكنها تزيد من سرعة انتشار المعلومات غير الدقيقة.',
              'القارئ النقدي يتحقق من هوية الكاتب والمصادر الأولية قبل التفاعل أو المشاركة.',
              'التمييز بين التقرير الواقعي والتعليق العاطفي مهارة أساسية في العصر الحديث.',
            ],
            keyExpressions: [
              { expression: 'democratizes knowledge', meaningAr: 'يتيح المعرفة للجميع على نطاق واسع' },
              { expression: 'primary evidence', meaningAr: 'الأدلة الأولية والمباشرة' },
              { expression: 'factual reporting', meaningAr: 'التغطية القائمة على الحقائق' },
            ],
            questions: [
              {
                question: 'ما الثلاث خطوات التي يقوم بها القارئ النقدي قبل تصديق خبر رقمي؟',
                answer:
                  'يتحقق من مؤلف التقرير، ويتأكد من الاستشهاد بأدلة أولية موثوقة، ويميز بين الخبر الواقعي والتعليق العاطفي.',
              },
            ],
          },
          listening: {
            title: 'إعداد بودكاست جامعي موثوق',
            titleEn: 'Producing a Credible Campus Podcast',
            contextAr:
              'حوار بين محررَين في الإذاعة الجامعية حول كيفية جعل الحلقة الصوتية موجزة وموثقة.',
            speakers: ['Omar', 'Lina'],
            dialogue: [
              {
                speaker: 'Omar',
                text: 'Lina, our draft script for Friday’s podcast is twenty minutes long. Should we trim it?',
                translationAr: 'لينا، مسودة نص بودكاست يوم الجمعة مدتها عشرون دقيقة. هل نختصرها؟',
              },
              {
                speaker: 'Lina',
                text: 'Definitely. A concise twelve-minute episode holds the audience’s attention much better.',
                translationAr: 'بالتأكيد. حلقة موجزة مدتها اثنتا عشرة دقيقة تحافظ على انتباه الجمهور بشكل أفضل بكثير.',
              },
              {
                speaker: 'Omar',
                text: 'Agreed. I will also verify the environmental statistics from the university journal before we record.',
                translationAr: 'متفق معك. سأتحقق أيضاً من الإحصاءات البيئية من مجلة الجامعة قبل أن نسجّل.',
              },
              {
                speaker: 'Lina',
                text: 'Great idea—citing credible sources is what sets our show apart.',
                translationAr: 'فكرة رائعة؛ الاستشهاد بمصادر موثوقة هو ما يميّز برنامجنا.',
              },
            ],
            keyPhrases: [
              { phrase: 'holds attention', meaningAr: 'يجذب الانتباه ويحافظ عليه' },
              { phrase: 'sets apart', meaningAr: 'يميّز عن الآخرين' },
            ],
            comprehensionQuestions: [
              {
                question: 'ما المدة التي اقترحتها لينا لحلقة البودكاست؟',
                options: ['عشرون دقيقة', 'اثنتا عشرة دقيقة', 'خمس دقائق'],
                correctIndex: 1,
                explanationAr: 'اقترحت لينا اختصار الحلقة إلى 12 دقيقة للحفاظ على تركيز المستمعين.',
              },
            ],
          },
        },
      ],
    },
    {
      id: 'u2',
      number: 2,
      title: 'العلوم والابتكار التقني',
      titleEn: 'Science & Technological Innovation',
      overview:
        'تتناول الوحدة الثانية التحولات العلمية المعاصرة في مجالات الطاقة المتجددة، والتقنيات الذكية في حياتنا اليومية، واستكشاف الفضاء والاكتشافات البحثية.',
      lessons: [
        {
          id: 'u2-l1',
          number: 1,
          title: 'الطاقة المتجددة ومستقبل الكوكب',
          titleEn: 'Renewable Energy & Our Planet',
          objective:
            'اكتساب المصطلحات العلمية للبيئة والطاقة النظيفة وفهم تحديات تخزين الطاقة وكفاءتها.',
          vocabulary: [
            {
              id: 'u2-l1-v1',
              term: 'sustainable',
              translation: 'مستدام',
              phonetic: '/səˈsteɪ.nə.bəl/',
              partOfSpeech: 'صفة',
              definitionAr: 'قابل للاستمرار على المدى الطويل دون استنزاف الموارد الطبيعية.',
              example: 'Cities are investing in sustainable transit networks powered by clean electricity.',
              exampleAr: 'تستثمر المدن في شبكات نقل مستدامة تعمل بالكهرباء النظيفة.',
              synonyms: ['renewable', 'viable', 'eco-friendly'],
            },
            {
              id: 'u2-l1-v2',
              term: 'efficiency',
              translation: 'الكفاءة',
              phonetic: '/ɪˈfɪʃ.ən.si/',
              partOfSpeech: 'اسم',
              definitionAr: 'تحقيق أفضل إنتاجية ممكنة بأقل قدر من الهدر في الطاقة أو الوقت.',
              example: 'Modern solar panels have significantly improved energy conversion efficiency.',
              exampleAr: 'حقّقت الألواح الشمسية الحديثة تحسناً كبيراً في كفاءة تحويل الطاقة.',
              synonyms: ['effectiveness', 'productivity'],
            },
            {
              id: 'u2-l1-v3',
              term: 'emissions',
              translation: 'الانبعاثات',
              phonetic: '/ɪˈmɪʃ.ənz/',
              partOfSpeech: 'اسم (جمع)',
              definitionAr: 'الغازات أو الجسيمات المنبعثة في الغلاف الجوي من المصانع أو وسائل النقل.',
              example: 'Expanding wind power helps reduce carbon emissions across industrial regions.',
              exampleAr: 'يساعد التوسع في طاقة الرياح على خفض انبعاثات الكربون في المناطق الصناعية.',
              synonyms: ['discharges', 'exhaust'],
            },
            {
              id: 'u2-l1-v4',
              term: 'grid',
              translation: 'شبكة الكهرباء',
              phonetic: '/ɡrɪd/',
              partOfSpeech: 'اسم',
              definitionAr: 'المنظومة المترابطة التي تنقل الكهرباء من محطات التوليد إلى المستهلكين.',
              example: 'Smart battery storage stabilizes the electrical grid after sunset.',
              exampleAr: 'تُثبّت أنظمة تخزين البطاريات الذكية شبكة الكهرباء بعد غروب الشمس.',
              synonyms: ['network', 'power system'],
            },
            {
              id: 'u2-l1-v5',
              term: 'breakthrough',
              translation: 'اختراق علمي / إنجاز فارق',
              phonetic: '/ˈbreɪk.θruː/',
              partOfSpeech: 'اسم',
              definitionAr: 'اكتشاف أو تطور تقني مهم يتجاوز عقبة قديمة ويفتح آفاقاً جديدة.',
              example: 'Solid-state batteries represent a major breakthrough for clean energy storage.',
              exampleAr: 'تمثّل البطاريات ذات الحالة الصلبة إنجازاً فارقاً في تخزين الطاقة النظيفة.',
              synonyms: ['advancement', 'milestone', 'discovery'],
            },
          ],
          reading: {
            title: 'من ضوء الشمس إلى شبكات المدن الذكية',
            titleEn: 'From Sunlight to Smart City Grids',
            summaryAr:
              'يشرح النص التطور السريع في محطات الطاقة الشمسية وطاقة الرياح خلال العقد الأخير، موضحاً أن التحدي الأكبر لم يعد في توليد الطاقة النظيفة بل في تخزينها وتوزيعها بكفاءة عبر شبكات كهربائية ذكية تستجيب للطلب اللحظي.',
            passage:
              'Over the past decade, the cost of solar and wind electricity has fallen dramatically, making renewable power competitive in nearly every region. Today, engineers focus on the next frontier: grid-scale storage. By pairing high-efficiency solar farms with advanced battery banks and predictive load software, cities can deliver clean, reliable power even on calm nights and cloudy afternoons.',
            mainIdeas: [
              'انخفضت تكلفة الطاقة الشمسية وطاقة الرياح بشكل كبير خلال العقد الماضي.',
              'المرحلة القادمة في الابتكار تركز على تخزين الطاقة على مستوى شبكات المدن.',
              'الجمع بين البطاريات المتطورة وبرمجيات التنبؤ يضمن استقرار الإمداد الكهربائي.',
            ],
            keyExpressions: [
              { expression: 'the next frontier', meaningAr: 'الأفق الجديد أو المرحلة التالية من التحدي' },
              { expression: 'grid-scale storage', meaningAr: 'تخزين الطاقة على نطاق الشبكة الكهربائية' },
              { expression: 'predictive load software', meaningAr: 'برمجيات التنبؤ بحجم استهلاك الطاقة' },
            ],
            questions: [
              {
                question: 'ما التحدي الهندسي الأبرز في قطاع الطاقة المتجددة حالياً وفقاً للنص؟',
                answer: 'تخزين الطاقة على نطاق الشبكات الكهربائية وتوزيعها بثبات في الأوقات التي يقل فيها ضوء الشمس أو الرياح.',
              },
            ],
          },
          listening: {
            title: 'جولة في مختبر الطاقة الشمسية',
            titleEn: 'Touring a Solar Research Lab',
            contextAr:
              'مقابلة قصيرة بين صحفية علمية ومهندس طاقة حول الجيل الجديد من الخلايا الشمسية.',
            speakers: ['Dr. Faisal', 'Maya'],
            dialogue: [
              {
                speaker: 'Maya',
                text: 'Dr. Faisal, what makes this new generation of solar cells different from standard panels?',
                translationAr: 'دكتور فيصل، ما الذي يميّز هذا الجيل الجديد من الخلايا الشمسية عن الألواح التقليدية؟',
              },
              {
                speaker: 'Dr. Faisal',
                text: 'They are layered to absorb two parts of the light spectrum, which pushes efficiency significantly higher.',
                translationAr: 'إنها مصممة بطبقات تمتص جزأين من الطيف الضوئي، مما يرفع الكفاءة بشكل ملحوظ.',
              },
              {
                speaker: 'Maya',
                text: 'And how do they perform during extreme summer heat?',
                translationAr: 'وكيف يكون أداؤها أثناء حرارة الصيف الشديدة؟',
              },
              {
                speaker: 'Dr. Faisal',
                text: 'Our protective coating reduces heat loss, making them ideal for desert climates and sustainable city projects.',
                translationAr: 'يقلل الطلاء الواقي لدينا من الفقد الحراري، مما يجعلها مثالية للمناخات الصحراوية ومشاريع المدن المستدامة.',
              },
            ],
            keyPhrases: [
              { phrase: 'light spectrum', meaningAr: 'الطيف الضوئي' },
              { phrase: 'heat loss', meaningAr: 'الفقد الحراري' },
            ],
            comprehensionQuestions: [
              {
                question: 'كيف تحقق الخلايا الشمسية الجديدة كفاءة أعلى؟',
                options: [
                  'بزيادة وزن الألواح فقط',
                  'باستخدام طبقات تمتص جزأين من الطيف الضوئي',
                  'بتشغيلها ليلاً فقط',
                ],
                correctIndex: 1,
                explanationAr: 'ذكر الدكتور فيصل أن تصميم الطبقات يمكّن الخلية من امتصاص جزأين من الطيف الضوئي.',
              },
            ],
          },
        },
        {
          id: 'u2-l2',
          number: 2,
          title: 'التقنيات الذكية في الحياة اليومية',
          titleEn: 'Smart Technology in Daily Life',
          objective:
            'توظيف مفردات الأتمتة والخصوصية الرقمية ومناقشة التوازن بين الراحة التقنية والأمان.',
          vocabulary: [
            {
              id: 'u2-l2-v1',
              term: 'automation',
              translation: 'الأتمتة / التشغيل الآلي',
              phonetic: '/ˌɔː.təˈmeɪ.ʃən/',
              partOfSpeech: 'اسم',
              definitionAr: 'استخدام الأنظمة التقنية لتنفيذ مهام متكررة تلقائياً بأقل تدخل بشري.',
              example: 'Home automation helps families lower electricity bills by adjusting lighting automatically.',
              exampleAr: 'تساعد الأتمتة المنزلية الأسر على خفض فواتير الكهرباء عبر ضبط الإضاءة تلقائياً.',
              synonyms: ['mechanization', 'smart control'],
            },
            {
              id: 'u2-l2-v2',
              term: 'sensor',
              translation: 'مستشعر / حساس',
              phonetic: '/ˈsen.sər/',
              partOfSpeech: 'اسم',
              definitionAr: 'جهاز دقيق يلتقط تغيّرات الحرارة أو الحركة أو الضوء ويحوّلها إلى إشارة رقمية.',
              example: 'Each irrigation sensor measures soil moisture before activating the water pump.',
              exampleAr: 'يقيس كل مستشعر ري رطوبة التربة قبل تشغيل مضخة المياه.',
              synonyms: ['detector', 'monitor'],
            },
            {
              id: 'u2-l2-v3',
              term: 'privacy',
              translation: 'الخصوصية',
              phonetic: '/ˈprɪv.ə.si/',
              partOfSpeech: 'اسم',
              definitionAr: 'حق الفرد في حماية بياناته ومعلوماته الشخصية من الاطلاع غير المصرّح به.',
              example: 'Strong privacy settings protect personal data on connected devices.',
              exampleAr: 'تحمي إعدادات الخصوصية القوية البيانات الشخصية على الأجهزة المتصلة.',
              synonyms: ['confidentiality', 'security'],
            },
            {
              id: 'u2-l2-v4',
              term: 'intuitive',
              translation: 'بديهي وسهل الاستخدام',
              phonetic: '/ɪnˈtʃuː.ɪ.tɪv/',
              partOfSpeech: 'صفة',
              definitionAr: 'تصميم أو أداة يفهم المستخدم طريقة تشغيلها فوراً دون الحاجة لدليل معقد.',
              example: 'An intuitive interface allows learners of all ages to navigate effortlessly.',
              exampleAr: 'تتيح الواجهة البديهية للمتعلمين من كل الأعمار التنقل بسهولة تامة.',
              synonyms: ['user-friendly', 'natural', 'straightforward'],
            },
            {
              id: 'u2-l2-v5',
              term: 'streamline',
              translation: 'يُبسّط ويُسرّع الإجراءات',
              phonetic: '/ˈstriːm.laɪn/',
              partOfSpeech: 'فعل',
              definitionAr: 'تحسين نظام أو عملية بإزالة الخطوات الزائدة لزيادة السرعة والوضوح.',
              example: 'Digital library apps streamline book reservations and study tracking.',
              exampleAr: 'تُبسّط تطبيقات المكتبات الرقمية حجز الكتب وتتبع المذاكرة.',
              synonyms: ['simplify', 'optimize', 'refine'],
            },
          ],
          reading: {
            title: 'تصميم تقنية تخدم الإنسان دون تشتيت',
            titleEn: 'Designing Calm, Human-Centered Technology',
            summaryAr:
              'يتناول النص فلسفة "التقنية الهادئة" التي تسعى إلى تبسيط المهام اليومية مثل الري الذكي وتنظيم الطاقة مع احترام وقت الإنسان وخصوصيته، بدلاً من إغراقه بالتنبيهات المستمرة.',
            passage:
              'The best technology often fades quietly into the background. Rather than demanding constant clicks, modern smart sensors in agriculture, hospitals, and homes streamline routine decisions automatically. At the same time, responsible engineers build privacy protections directly into hardware so users retain full control over what information is shared.',
            mainIdeas: [
              'أنجح التقنيات هي التي تعمل بهدوء في الخلفية لخدمة الإنسان دون إشغاله.',
              'المستشعرات الذكية تختصر القرارات الروتينية في الزراعة والمستشفيات والمنازل.',
              'حماية الخصوصية يجب أن تكون جزءاً أصيلاً من تصميم الأجهزة منذ البداية.',
            ],
            keyExpressions: [
              { expression: 'fades into the background', meaningAr: 'تعمل بهدوء دون تشتيت الانتباه' },
              { expression: 'retain full control', meaningAr: 'الاحتفاظ بالتحكم الكامل' },
            ],
            questions: [
              {
                question: 'كيف يحافظ المهندسون المسؤولون على خصوصية المستخدمين في الأجهزة الذكية؟',
                answer: 'عبر دمج ضوابط حماية الخصوصية مباشرة في بنية الأجهزة ليحتفظ المستخدم بتحكم كامل في بياناته.',
              },
            ],
          },
          listening: {
            title: 'مناقشة حول المنزل الذكي وتوفير المياه',
            titleEn: 'Smart Homes & Water Conservation',
            contextAr:
              'محادثة بين مهندسة معمارية وصاحب منزل حول تركيب مستشعرات لترشيد استهلاك المياه والكهرباء.',
            speakers: ['Huda', 'Karim'],
            dialogue: [
              {
                speaker: 'Karim',
                text: 'Huda, I want our renovation to be intuitive, not overloaded with complicated gadgets.',
                translationAr: 'هدى، أريد أن يكون تجديد المنزل بديهياً وسهل الاستخدام، وليس مزدحماً بأجهزة معقدة.',
              },
              {
                speaker: 'Huda',
                text: 'I completely agree. Let’s start with two practical upgrades: smart thermostats and garden moisture sensors.',
                translationAr: 'أتفق معك تماماً. لنبدأ بترقيتين عمليتين: منظمات الحرارة الذكية ومستشعرات رطوبة الحديقة.',
              },
              {
                speaker: 'Karim',
                text: 'How much water do moisture sensors usually save?',
                translationAr: 'كم توفر مستشعرات الرطوبة من المياه عادة؟',
              },
              {
                speaker: 'Huda',
                text: 'Up to thirty percent, because the system only waters the plants when the soil genuinely needs it.',
                translationAr: 'ما يصل إلى ثلاثين بالمئة، لأن النظام لا يسقي النباتات إلا عندما تحتاج التربة فعلياً.',
              },
            ],
            keyPhrases: [
              { phrase: 'overloaded with', meaningAr: 'مزدحم ومثقَل بـ' },
              { phrase: 'up to thirty percent', meaningAr: 'بنسبة تصل إلى ثلاثين بالمئة' },
            ],
            comprehensionQuestions: [
              {
                question: 'ما نسبة توفير المياه التي تحققها مستشعرات رطوبة التربة وفقاً لهدى؟',
                options: ['حوالي خمسة بالمئة', 'حتى ثلاثين بالمئة', 'تسعون بالمئة'],
                correctIndex: 1,
                explanationAr: 'أوضحت هدى أن المستشعرات توفر ما يصل إلى 30% لأنها تروي النباتات عند الحاجة الفعلية فقط.',
              },
            ],
          },
        },
        {
          id: 'u2-l3',
          number: 3,
          title: 'استكشاف الفضاء والاكتشافات العلمية',
          titleEn: 'Space Exploration & Scientific Discovery',
          objective:
            'توسيع الحصيلة اللغوية المرتبطة بعلم الفلك والأقمار الصناعية وتطبيقات أبحاث الفضاء على الأرض.',
          vocabulary: [
            {
              id: 'u2-l3-v1',
              term: 'orbit',
              translation: 'مدار / يدور في مدار',
              phonetic: '/ˈɔː.bɪt/',
              partOfSpeech: 'اسم / فعل',
              definitionAr: 'المسار المنحني الذي يسلكه كوكب أو قمر صناعي حول جرم سماوي.',
              example: 'Weather satellites orbit Earth to monitor storms and ocean temperatures.',
              exampleAr: 'تدور أقمار الطقس الصناعية حول الأرض لمراقبة العواصف وحرارة المحيطات.',
              synonyms: ['path', 'trajectory', 'revolve'],
            },
            {
              id: 'u2-l3-v2',
              term: 'telemetry',
              translation: 'القياس عن بُعد',
              phonetic: '/təˈlem.ə.tri/',
              partOfSpeech: 'اسم',
              definitionAr: 'جمع البيانات العلمية وإرسالها لاسلكياً من المركبات الفضائية إلى المحطات الأرضية.',
              example: 'Mission engineers review incoming telemetry to verify the spacecraft’s health.',
              exampleAr: 'يراجع مهندسو المهمة بيانات القياس عن بُعد الواردة للتحقق من سلامة المركبة.',
              synonyms: ['remote data', 'transmission'],
            },
            {
              id: 'u2-l3-v3',
              term: 'expedition',
              translation: 'بعثة استكشافية',
              phonetic: '/ˌek.spəˈdɪʃ.ən/',
              partOfSpeech: 'اسم',
              definitionAr: 'رحلة منظمة تهدف إلى البحث العلمي أو استكشاف بيئة جديدة.',
              example: 'An international expedition collected ice samples to study ancient climates.',
              exampleAr: 'جمعت بعثة استكشافية دولية عينات جليدية لدراسة المناخات القديمة.',
              synonyms: ['mission', 'voyage', 'quest'],
            },
            {
              id: 'u2-l3-v4',
              term: 'phenomenon',
              translation: 'ظاهرة طبيعية أو علمية',
              phonetic: '/fəˈnɒm.ɪ.nən/',
              partOfSpeech: 'اسم',
              definitionAr: 'حدث أو مظهر ملحوظ في الطبيعة يخضع للدراسة والتفسير العلمي.',
              example: 'Solar eclipses remain one of the most closely studied astronomical phenomena.',
              exampleAr: 'لا يزال كسوف الشمس واحداً من أكثر الظواهر الفلكية التي تحظى بدراسة دقيقة.',
              synonyms: ['occurrence', 'event', 'marvel'],
            },
            {
              id: 'u2-l3-v5',
              term: 'collaborate',
              translation: 'يتعاون علمياً أو عملياً',
              phonetic: '/kəˈlæb.ə.reɪt/',
              partOfSpeech: 'فعل',
              definitionAr: 'العمل المشترك بين فرق أو مؤسسات لتحقيق هدف بحثي أو مشروع واحد.',
              example: 'Astronomers across twelve countries collaborate to analyze deep-space telescope images.',
              exampleAr: 'يتعاون علماء الفلك في اثنتي عشرة دولة لتحليل صور تلسكوبات الفضاء العميق.',
              synonyms: ['cooperate', 'partner', 'team up'],
            },
          ],
          reading: {
            title: 'كيف تفيد أبحاث الفضاء حياتنا على الأرض',
            titleEn: 'How Space Research Improves Life on Earth',
            summaryAr:
              'يبيّن النص أن البعثات الفضائية لا تقتصر على استكشاف الكواكب البعيدة، بل تثمر تقنيات يومية مهمة كأنظمة تنقية المياه، والتصوير الطبي الدقيق، وأقمار مراقبة المناخ التي تساعد المزارعين وفرق الطوارئ.',
            passage:
              'Every scientific expedition into orbit leaves lasting benefits back on Earth. Compact water-filtration units developed for space stations now supply clean drinking water to remote villages. Meanwhile, Earth-observation satellites track drought patterns, forest health, and storm trajectories, enabling researchers and communities to collaborate on faster responses.',
            mainIdeas: [
              'ابتكارات الفضاء مثل تنقية المياه تنتقل لخدمة المجتمعات النائية على الأرض.',
              'أقمار رصد الأرض تتابع الجفاف وصحة الغابات ومسارات العواصف بدقة.',
              'التعاون الدولي في بيانات الفضاء يسرّع الاستجابة للتحديات البيئية.',
            ],
            keyExpressions: [
              { expression: 'lasting benefits', meaningAr: 'فوائد مستمرة وطويلة الأمد' },
              { expression: 'Earth-observation satellites', meaningAr: 'أقمار رصد الأرض الصناعية' },
            ],
            questions: [
              {
                question: 'اذكر مثالين من النص على استفادة الحياة اليومية على الأرض من تقنيات الفضاء.',
                answer: 'وحدات تنقية المياه المدمجة التي تزود القرى النائية بمياه نظيفة، وأقمار رصد الأرض التي تتابع الجفاف والعواصف.',
              },
            ],
          },
          listening: {
            title: 'رصد المذنب من المرصد الفلكي',
            titleEn: 'Observing a Comet at the Observatory',
            contextAr:
              'حديث بين طالبة فلك ومشرف المرصد أثناء تتبع ظاهرة فلكية نادرة.',
            speakers: ['Professor Rami', 'Yara'],
            dialogue: [
              {
                speaker: 'Yara',
                text: 'Professor Rami, when will the comet be clearest through the main telescope tonight?',
                translationAr: 'بروفيسور رامي، متى سيكون المذنب في أوضح صورة عبر التلسكوب الرئيسي الليلة؟',
              },
              {
                speaker: 'Professor Rami',
                text: 'Right around ten o’clock, once it rises above the city haze along its northern orbit.',
                translationAr: 'حوالي الساعة العاشرة تماماً، بمجرد أن يرتفع فوق ضباب المدينة على طول مداره الشمالي.',
              },
              {
                speaker: 'Yara',
                text: 'Are we sharing our measurements with the regional university network?',
                translationAr: 'هل سنشارك قياساتنا مع شبكة الجامعات الإقليمية؟',
              },
              {
                speaker: 'Professor Rami',
                text: 'Yes, we collaborate with four other observatories to map the phenomenon accurately.',
                translationAr: 'نعم، نحن نتعاون مع أربعة مراصد أخرى لرسم خريطة دقيقة لهذه الظاهرة.',
              },
            ],
            keyPhrases: [
              { phrase: 'city haze', meaningAr: 'غبار أو وهج سماء المدينة' },
              { phrase: 'map the phenomenon', meaningAr: 'رصد وتوثيق الظاهرة بدقة' },
            ],
            comprehensionQuestions: [
              {
                question: 'مع كم مرصد آخر يتعاون الفريق لتوثيق الظاهرة الفلكية؟',
                options: ['مرصدان اثنان', 'أربعة مراصد', 'عشرة مراصد'],
                correctIndex: 1,
                explanationAr: 'أوضح البروفيسور رامي أنهم يتعاونون مع أربعة مراصد أخرى.',
              },
            ],
          },
        },
      ],
    },
    {
      id: 'u3',
      number: 3,
      title: 'الصحة وأسلوب الحياة المتوازن',
      titleEn: 'Health & Balanced Lifestyle',
      overview:
        'تغطي الوحدة الثالثة مفردات التغذية المتوازنة، وأثر النوم في الذاكرة والتركيز الدراسي، وأهمية النشاط البدني والوقاية الصحية.',
      lessons: [
        {
          id: 'u3-l1',
          number: 1,
          title: 'التغذية السليمة والعادات اليومية',
          titleEn: 'Nutrition & Daily Habits',
          objective:
            'التعرف على مصطلحات التغذية الصحية وفهم أثر العادات الغذائية البسيطة في النشاط الذهني.',
          vocabulary: [
            {
              id: 'u3-l1-v1',
              term: 'nutrient',
              translation: 'عنصر غذائي',
              phonetic: '/ˈnjuː.tri.ənt/',
              partOfSpeech: 'اسم',
              definitionAr: 'مادة أساسية في الطعام كالفيتامينات والمعادن يحتاجها الجسم للنمو والطاقة.',
              example: 'Whole grains and fresh vegetables deliver essential nutrients throughout the day.',
              exampleAr: 'تمدّ الحبوب الكاملة والخضروات الطازجة الجسم بعناصر غذائية أساسية طوال اليوم.',
              synonyms: ['nourishment', 'mineral', 'vitamin'],
            },
            {
              id: 'u3-l1-v2',
              term: 'hydration',
              translation: 'الترطيب / شرب الماء الكافي',
              phonetic: '/haɪˈdreɪ.ʃən/',
              partOfSpeech: 'اسم',
              definitionAr: 'الحفاظ على توازن السوائل في الجسم لضمان كفاءة الدماغ والعضلات.',
              example: 'Proper hydration prevents afternoon fatigue and supports clear concentration.',
              exampleAr: 'يمنع الترطيب السليم إرهاق الظهيرة ويدعم صفاء التركيز.',
              synonyms: ['fluid balance', 'moisture'],
            },
            {
              id: 'u3-l1-v3',
              term: 'moderation',
              translation: 'الاعتدال والتوازن',
              phonetic: '/ˌmɒd.əˈreɪ.ʃən/',
              partOfSpeech: 'اسم',
              definitionAr: 'تجنب الإفراط أو التفريط في الطعام والعادات اليومية.',
              example: 'Healthy eating relies on moderation and consistency rather than strict short-term diets.',
              exampleAr: 'يعتمد الأكل الصحي على الاعتدال والاستمرارية لا على الحميات القاسية قصيرة الأمد.',
              synonyms: ['balance', 'restraint'],
            },
            {
              id: 'u3-l1-v4',
              term: 'metabolism',
              translation: 'الأيض / التمثيل الغذائي',
              phonetic: '/məˈtæb.əl.ɪ.zəm/',
              partOfSpeech: 'اسم',
              definitionAr: 'العمليات الحيوية التي يحوّل بها الجسم الطعام إلى طاقة قابلة للاستخدام.',
              example: 'Regular physical movement and balanced meals keep metabolism steady.',
              exampleAr: 'تحافظ الحركة البدنية المنتظمة والوجبات المتوازنة على استقرار الأيض.',
              synonyms: ['energy conversion'],
            },
            {
              id: 'u3-l1-v5',
              term: 'wholesome',
              translation: 'صحي ومغذٍّ طبيعي',
              phonetic: '/ˈhəʊl.səm/',
              partOfSpeech: 'صفة',
              definitionAr: 'طعام أو أسلوب حياة نافع للصحة الجسدية والنفسية.',
              example: 'Preparing wholesome meals at home gives you full awareness of ingredients.',
              exampleAr: 'يمنحك تحضير وجبات صحية في المنزل وعياً كاملاً بالمكونات.',
              synonyms: ['nutritious', 'healthy', 'beneficial'],
            },
          ],
          reading: {
            title: 'الطاقة الذهنية تبدأ من اختياراتك اليومية',
            titleEn: 'Mental Energy Starts with Daily Choices',
            summaryAr:
              'يوضح النص كيف تتأثر قدرة الطالب على التركيز والذاكرة بنوعية الإفطار وانتظام شرب الماء، محذّراً من الارتفاع والهبوط المفاجئ للسكر عند الاعتماد على الوجبات المصنعة، وموصياً بالاعتدال والأطعمة الكاملة.',
            passage:
              'Students often look for complex study hacks while overlooking the foundation of alertness: nutrition and hydration. Sugary snacks trigger brief bursts of energy followed by sharp fatigue, whereas wholesome meals rich in fiber, protein, and micronutrients release steady fuel for hours of focused reading.',
            mainIdeas: [
              'التغذية السليمة وشرب الماء يشكلان الأساس الحقيقي لليقظة الذهنية أثناء الدراسة.',
              'الوجبات عالية السكر تسبب نشاطاً مؤقتاً يتبعه خمول سريع.',
              'الأطعمة الغنية بالألياف والبروتين تمنح طاقة مستقرة لساعات طويلة.',
            ],
            keyExpressions: [
              { expression: 'steady fuel', meaningAr: 'طاقة مستقرة ومتوازنة' },
              { expression: 'sharp fatigue', meaningAr: 'إرهاق مفاجئ وحاد' },
            ],
            questions: [
              {
                question: 'لماذا يُنصح بتجنب الوجبات الخفيفة المليئة بالسكر أثناء المذاكرة؟',
                answer: 'لأنها تعطي دفعة طاقة قصيرة يتبعها هبوط حاد وإرهاق يضعف التركيز.',
              },
            ],
          },
          listening: {
            title: 'تخطيط وجبات أسبوع الاختبارات',
            titleEn: 'Meal Planning for Exam Week',
            contextAr:
              'حوار بين اختصاصية تغذية وطالب جامعي حول وجبات سريعة وصحية لفترة الاختبارات.',
            speakers: ['Specialist Dana', 'Zaid'],
            dialogue: [
              {
                speaker: 'Zaid',
                text: 'During exam week I usually skip breakfast and drink too much coffee. By two o’clock I feel exhausted.',
                translationAr: 'خلال أسبوع الاختبارات أتجاوز الإفطار عادةً وأشرب قهوة كثيرة. وبحلول الثانية ظهراً أشعر بالإرهاق.',
              },
              {
                speaker: 'Specialist Dana',
                text: 'That is a classic energy dip. Try a five-minute wholesome breakfast like oats, yogurt, and nuts, plus a full glass of water.',
                translationAr: 'هذا هبوط طاقة تقليدي. جرّب إفطاراً صحياً في خمس دقائق كالشوفان والزبادي والمكسرات، مع كوب ماء كامل.',
              },
              {
                speaker: 'Zaid',
                text: 'Should I cut out coffee completely?',
                translationAr: 'هل يجب أن أقطع القهوة تماماً؟',
              },
              {
                speaker: 'Specialist Dana',
                text: 'Not necessarily—just practice moderation and focus on steady hydration throughout your study blocks.',
                translationAr: 'ليس بالضرورة؛ يكفي الاعتدال والتركيز على شرب الماء بانتظام خلال جلسات المذاكرة.',
              },
            ],
            keyPhrases: [
              { phrase: 'energy dip', meaningAr: 'انخفاض مفاجئ في مستوى الطاقة' },
              { phrase: 'study blocks', meaningAr: 'فترات أو جلسات المذاكرة المنظمة' },
            ],
            comprehensionQuestions: [
              {
                question: 'ما نصيحة الاختصاصية لزيد بخصوص القهوة؟',
                options: [
                  'قطعها تماماً وبشكل فوري',
                  'مضاعفة الكمية في الظهيرة',
                  'الاعتدال فيها والاهتمام بشرب الماء',
                ],
                correctIndex: 2,
                explanationAr: 'أوضحت أن الحل ليس القطع التام بالضرورة، بل الاعتدال والتركيز على الترطيب المنتظم.',
              },
            ],
          },
        },
        {
          id: 'u3-l2',
          number: 2,
          title: 'النوم والتركيز الذهني',
          titleEn: 'Sleep & Mental Focus',
          objective:
            'استيعاب الدور العلمي للنوم العميق في تثبيت المعلومات والذاكرة طويلة المدى.',
          vocabulary: [
            {
              id: 'u3-l2-v1',
              term: 'consolidation',
              translation: 'تثبيت الذاكرة / ترسيخ',
              phonetic: '/kənˌsɒl.ɪˈdeɪ.ʃən/',
              partOfSpeech: 'اسم',
              definitionAr: 'العملية العصبية التي ينقل بها الدماغ المعلومات الجديدة إلى الذاكرة طويلة المدى.',
              example: 'Deep sleep plays a vital role in memory consolidation after studying new vocabulary.',
              exampleAr: 'يلعب النوم العميق دوراً حيوياً في تثبيت الذاكرة بعد دراسة مفردات جديدة.',
              synonyms: ['strengthening', 'reinforcement'],
            },
            {
              id: 'u3-l2-v2',
              term: 'circadian',
              translation: 'يومي / متعلق بالساعة البيولوجية',
              phonetic: '/sɜːˈkeɪ.di.ən/',
              partOfSpeech: 'صفة',
              definitionAr: 'مرتبط بالإيقاع الحيوي للجسم على مدار 24 ساعة بين النوم واليقظة.',
              example: 'Morning sunlight helps align your circadian rhythm naturally.',
              exampleAr: 'يساعد ضوء شمس الصباح على ضبط إيقاع ساعتك البيولوجية بشكل طبيعي.',
              synonyms: ['biological clock', 'daily cycle'],
            },
            {
              id: 'u3-l2-v3',
              term: 'restorative',
              translation: 'مُجدِّد للنشاط والعافية',
              phonetic: '/rɪˈstɔː.rə.tɪv/',
              partOfSpeech: 'صفة',
              definitionAr: 'قادر على استعادة القوة الذهنية والجسدية بعد الإجهاد.',
              example: 'Turning off bright screens an hour before bed promotes restorative sleep.',
              exampleAr: 'إغلاق الشاشات الساطعة قبل النوم بساعة يعزّز النوم المجدّد للنشاط.',
              synonyms: ['refreshing', 'revitalizing'],
            },
            {
              id: 'u3-l2-v4',
              term: 'retention',
              translation: 'الاحتفاظ بالمعلومات / الاستيعاب',
              phonetic: '/rɪˈten.ʃən/',
              partOfSpeech: 'اسم',
              definitionAr: 'القدرة على تذكّر ما تم تعلّمه واسترجاعه عند الحاجة.',
              example: 'Spaced review combined with adequate rest doubles long-term retention.',
              exampleAr: 'تُضاعف المراجعة المتباعدة مع الراحة الكافية قدرة الاحتفاظ بالمعلومات.',
              synonyms: ['recall', 'memory', 'preservation'],
            },
            {
              id: 'u3-l2-v5',
              term: 'cognitive',
              translation: 'إدراكي / ذهني',
              phonetic: '/ˈkɒɡ.nə.tɪv/',
              partOfSpeech: 'صفة',
              definitionAr: 'مرتبط بعمليات التفكير والفهم والتحليل وحل المشكلات.',
              example: 'Short breaks between lessons protect cognitive performance from burnout.',
              exampleAr: 'تحمي الاستراحات القصيرة بين الدروس الأداء الذهني من الإرهاق.',
              synonyms: ['mental', 'intellectual'],
            },
          ],
          reading: {
            title: 'لماذا يُعدّ النوم جزءاً من المذاكرة؟',
            titleEn: 'Why Sleep Is Part of Studying',
            summaryAr:
              'يفنّد النص فكرة السهر الطويل ليلة الاختبار، ويستعرض نتائج أبحاث الأعصاب التي تؤكد أن الدماغ يرتّب المعلومات الجديدة ويرسّخها أثناء النوم العميق، مما يجعل النوم المنتظم أداة تفوق دراسي.',
            passage:
              'Pulling an all-nighter may create the illusion of productivity, yet neuroscience shows the opposite. During restorative sleep, the brain actively replays newly learned concepts, strengthening neural pathways through memory consolidation. Students who maintain a consistent circadian schedule achieve higher retention and sharper cognitive clarity.',
            mainIdeas: [
              'السهر المتواصل ليلة الاختبار يخلق وهماً بالإنتاجية لكنه يضعف الاسترجاع.',
              'أثناء النوم العميق يعيد الدماغ تنظيم المفاهيم الجديدة وتقوية الروابط العصبية.',
              'الانتظام في موعد النوم يرفع جودة الحفظ والوضوح الذهني.',
            ],
            keyExpressions: [
              { expression: 'pulling an all-nighter', meaningAr: 'السهر طوال الليل دون نوم' },
              { expression: 'neural pathways', meaningAr: 'المسارات العصبية في الدماغ' },
            ],
            questions: [
              {
                question: 'ماذا يفعل الدماغ بالمعلومات الدراسية الجديدة أثناء النوم العميق؟',
                answer: 'يعيد معالجتها وترسيخها عبر تقوية المسارات العصبية ونقلها إلى الذاكرة طويلة المدى.',
              },
            ],
          },
          listening: {
            title: 'تنظيم روتين المساء لطلبة الجامعات',
            titleEn: 'Building a Better Evening Routine',
            contextAr:
              'نصيحة صوتية قصيرة من مرشد أكاديمي حول خطوات عملية لتحسين جودة النوم قبل الدراسة.',
            speakers: ['Advisor Khalid'],
            dialogue: [
              {
                speaker: 'Advisor Khalid',
                text: 'If you want stronger vocabulary retention this semester, treat your bedtime like an important appointment.',
                translationAr: 'إذا كنت تريد احتفاظاً أقوى بالمفردات هذا الفصل، فعامل موعد نومك كموعد مهم.',
              },
              {
                speaker: 'Advisor Khalid',
                text: 'Dim your room lights forty-five minutes before sleep, put your phone on silent, and review a brief written summary instead of scrolling.',
                translationAr: 'خفّض إضاءة الغرفة قبل النوم بخمس وأربعين دقيقة، واضبط هاتفك على الصامت، وراجع ملخصاً مكتوباً موجزاً بدلاً من التصفح.',
              },
              {
                speaker: 'Advisor Khalid',
                text: 'Within one week, your circadian rhythm will settle and morning focus will feel noticeably easier.',
                translationAr: 'خلال أسبوع واحد، سيستقر إيقاع ساعتك البيولوجية وسيصبح التركيز الصباحي أسهل بشكل ملحوظ.',
              },
            ],
            keyPhrases: [
              { phrase: 'dim the lights', meaningAr: 'تخفيض الإضاءة' },
              { phrase: 'review a brief summary', meaningAr: 'مراجعة ملخص موجز' },
            ],
            comprehensionQuestions: [
              {
                question: 'كم المدة التي نصح المرشد بتخفيض الإضاءة قبل النوم خلالها؟',
                options: ['عشر دقائق', 'خمس وأربعون دقيقة', 'ثلاث ساعات'],
                correctIndex: 1,
                explanationAr: 'أوصى المرشد خالد بتخفيض الإضاءة وإبعاد الهاتف قبل النوم بـ 45 دقيقة.',
              },
            ],
          },
        },
        {
          id: 'u3-l3',
          number: 3,
          title: 'الرياضة والوقاية الصحية',
          titleEn: 'Fitness & Preventive Care',
          objective:
            'فهم مفردات اللياقة البدنية والوقاية والاستمرارية في بناء عادات صحية طويلة الأمد.',
          vocabulary: [
            {
              id: 'u3-l3-v1',
              term: 'stamina',
              translation: 'قوة التحمّل',
              phonetic: '/ˈstæm.ɪ.nə/',
              partOfSpeech: 'اسم',
              definitionAr: 'القدرة الجسدية أو الذهنية على مواصلة الجهد لفترة طويلة دون تعب سريع.',
              example: 'Brisk walking thirty minutes a day gradually builds cardiovascular stamina.',
              exampleAr: 'المشي السريع ثلاثين دقيقة يومياً يبني قوة التحمّل القلبي تدريجياً.',
              synonyms: ['endurance', 'resilience'],
            },
            {
              id: 'u3-l3-v2',
              term: 'preventive',
              translation: 'وقائي',
              phonetic: '/prɪˈven.tɪv/',
              partOfSpeech: 'صفة',
              definitionAr: 'إجراء يُتّخذ مسبقاً لتجنّب المشكلات الصحية قبل حدوثها.',
              example: 'Routine checkups and daily stretching are cornerstones of preventive care.',
              exampleAr: 'الفحوصات الدورية وتمارين الإطالة اليومية من ركائز الرعاية الوقائية.',
              synonyms: ['protective', 'proactive'],
            },
            {
              id: 'u3-l3-v3',
              term: 'posture',
              translation: 'وضعية الجلوس أو الوقوف',
              phonetic: '/ˈpɒs.tʃər/',
              partOfSpeech: 'اسم',
              definitionAr: 'الطريقة التي يُبقي بها الإنسان ظهره وكتفيه أثناء الجلوس أو المشي.',
              example: 'Adjusting your desk height improves posture during long study sessions.',
              exampleAr: 'ضبط ارتفاع المكتب يحسّن وضعية الجلوس خلال جلسات الدراسة الطويلة.',
              synonyms: ['stance', 'alignment'],
            },
            {
              id: 'u3-l3-v4',
              term: 'consistency',
              translation: 'الاستمرارية والمواظبة',
              phonetic: '/kənˈsɪs.tən.si/',
              partOfSpeech: 'اسم',
              definitionAr: 'الالتزام المنتظم بعادة أو عمل على المدى الطويل لتحقيق نتائج حقيقية.',
              example: 'Consistency beats intensity when building a lifelong fitness habit.',
              exampleAr: 'تتفوق الاستمرارية على الشدة المؤقتة عند بناء عادة لياقة مدى الحياة.',
              synonyms: ['regularity', 'steadiness'],
            },
          ],
          reading: {
            title: 'قوة الحركة البسيطة المستمرة',
            titleEn: 'The Power of Small Daily Movement',
            summaryAr:
              'يركز النص على أن اللياقة الصحية لا تتطلب ساعات شاقة في النادي الرياضي، بل تبدأ بخطوات متدرجة كالمشي السريع، وتحسين وضعية الجلوس أثناء الدراسة، والاستراحة الحركية كل ساعة.',
            passage:
              'Preventive health rarely depends on dramatic overnight changes. Research consistently shows that moderate daily activity—such as brisk walking, stretching between study sessions, and maintaining healthy desk posture—improves mood, protects joints, and increases stamina. Above all, consistency is what transforms occasional exercise into lasting vitality.',
            mainIdeas: [
              'الوقاية الصحية تعتمد على عادات يومية معتدلة لا على تغييرات مفاجئة شاقة.',
              'الحركة بين جلسات الدراسة تحسّن المزاج وتحمي المفاصل وترفع قوة التحمّل.',
              'الاستمرارية هي العامل الحاسم في تحويل التمرين إلى أسلوب حياة.',
            ],
            keyExpressions: [
              { expression: 'dramatic overnight changes', meaningAr: 'تغييرات جذرية مفاجئة بين ليلة وضحاها' },
              { expression: 'lasting vitality', meaningAr: 'حيوية ونشاط دائمان' },
            ],
            questions: [
              {
                question: 'ما العامل الأهم لتحويل الرياضة إلى عادة دائمة بحسب النص؟',
                answer: 'الاستمرارية والمواظبة على حركة معتدلة يومياً بدلاً من الجهد المتقطع الشاق.',
              },
            ],
          },
          listening: {
            title: 'استراحات الحركة أثناء الدراسة',
            titleEn: 'Active Study Breaks',
            contextAr:
              'حوار بين صديقين حول التخلص من آلام الظهر والرقبة أثناء المذاكرة الطويلة.',
            speakers: ['Fares', 'Nabil'],
            dialogue: [
              {
                speaker: 'Fares',
                text: 'My shoulders always ache after studying at my laptop for three hours straight.',
                translationAr: 'تؤلمني كتفاي دائماً بعد المذاكرة على الحاسوب ثلاث ساعات متواصلة.',
              },
              {
                speaker: 'Nabil',
                text: 'Try setting a fifty-minute timer. Stand up, stretch for five minutes, and check your posture when you sit back down.',
                translationAr: 'جرّب ضبط مؤقت لخمسين دقيقة. قف ومارس الإطالة لخمس دقائق، وصحّح وضعية جلوسك عند العودة.',
              },
              {
                speaker: 'Fares',
                text: 'Does it really help your focus too?',
                translationAr: 'هل يساعد ذلك فعلاً على التركيز أيضاً؟',
              },
              {
                speaker: 'Nabil',
                text: 'Absolutely. You return to your notes refreshed and keep your stamina all evening.',
                translationAr: 'بالتأكيد. تعود إلى ملاحظاتك منتعشاً وتحافظ على طاقتك طوال المساء.',
              },
            ],
            keyPhrases: [
              { phrase: 'for three hours straight', meaningAr: 'لثلاث ساعات متواصلة دون انقطاع' },
              { phrase: 'return refreshed', meaningAr: 'العودة بنشاط متجدد' },
            ],
            comprehensionQuestions: [
              {
                question: 'ما قاعدة الوقت التي اقترحها نبيل للاستراحة الحركية؟',
                options: [
                  'ثلاث ساعات دراسة ثم استراحة قصيرة',
                  'خمسون دقيقة دراسة ثم خمس دقائق حركة وإطالة',
                  'عشر دقائق دراسة ثم ساعة راحة',
                ],
                correctIndex: 1,
                explanationAr: 'اقترح نبيل ضبط مؤقت لـ 50 دقيقة يتبعها 5 دقائق وقوف وإطالة.',
              },
            ],
          },
        },
      ],
    },
    {
      id: 'u4',
      number: 4,
      title: 'العمل والمستقبل المهني',
      titleEn: 'Work, Leadership & Future Careers',
      overview:
        'تُعدّ الوحدة الرابعة المتعلم لسوق العمل الحديث عبر مفردات المهارات المهنية، وريادة الأعمال وحل المشكلات، وإدارة المقابلات الوظيفية والعمل الجماعي.',
      lessons: [
        {
          id: 'u4-l1',
          number: 1,
          title: 'مهارات القرن الحادي والعشرين',
          titleEn: '21st-Century Career Skills',
          objective:
            'تحديد المهارات المهنية المطلوبة مستقبلاً وإتقان مصطلحات التعلّم المستمر والتكيّف.',
          vocabulary: [
            {
              id: 'u4-l1-v1',
              term: 'adaptability',
              translation: 'القدرة على التكيّف',
              phonetic: '/əˌdæp.təˈbɪl.ə.ti/',
              partOfSpeech: 'اسم',
              definitionAr: 'المرونة في التعامل مع المتغيرات والتقنيات والظروف المهنية الجديدة.',
              example: 'Employers value adaptability alongside technical expertise in rapidly evolving fields.',
              exampleAr: 'يقدّر أصحاب العمل القدرة على التكيّف إلى جانب الخبرة التقنية في المجالات سريعة التطور.',
              synonyms: ['flexibility', 'versatility'],
            },
            {
              id: 'u4-l1-v2',
              term: 'initiative',
              translation: 'المبادرة',
              phonetic: '/ɪˈnɪʃ.ə.tɪv/',
              partOfSpeech: 'اسم',
              definitionAr: 'البدء بتحمّل المسؤولية واقتراح الحلول دون انتظار التوجيه المباشر.',
              example: 'Taking initiative on a challenging project quickly earns a team’s respect.',
              exampleAr: 'المبادرة في مشروع مليء بالتحديات تكسب احترام الفريق بسرعة.',
              synonyms: ['proactivity', 'enterprise', 'drive'],
            },
            {
              id: 'u4-l1-v3',
              term: 'analytical',
              translation: 'تحليلي',
              phonetic: '/ˌæn.əˈlɪt.ɪ.kəl/',
              partOfSpeech: 'صفة',
              definitionAr: 'قدرة منهجية على تفكيك المشكلات المعقدة وفحص البيانات للوصول لاستنتاج دقيق.',
              example: 'Strong analytical thinking helps managers interpret market trends accurately.',
              exampleAr: 'يساعد التفكير التحليلي القوي المديرين على تفسير اتجاهات السوق بدقة.',
              synonyms: ['logical', 'systematic', 'methodical'],
            },
            {
              id: 'u4-l1-v4',
              term: 'mentor',
              translation: 'موجّه / مرشد مهني',
              phonetic: '/ˈmen.tɔːr/',
              partOfSpeech: 'اسم',
              definitionAr: 'شخص ذو خبرة يقدّم النصح والتوجيه لتطوير المسار العلمي أو المهني لغيره.',
              example: 'Finding an experienced mentor shortened her learning curve during her first job.',
              exampleAr: 'اختصر العثور على مرشد مهني خبير منحنى التعلّم لديها في وظيفتها الأولى.',
              synonyms: ['advisor', 'coach', 'guide'],
            },
          ],
          reading: {
            title: 'التعلّم مدى الحياة كميزة مهنية',
            titleEn: 'Lifelong Learning as a Career Advantage',
            summaryAr:
              'يشرح النص أن الشهادة الجامعية تمثل نقطة البداية وليست النهاية، وأن الموظف الناجح يجمع بين التفكير التحليلي والقدرة على التكيّف والتعلّم المستمر لمواكبة تطور المهن.',
            passage:
              'Careers today rarely follow a single straight line. As industries adopt new digital tools, professionals who combine analytical skill with adaptability stand out. Seeking constructive feedback, learning from a trusted mentor, and taking initiative on cross-functional tasks prepare graduates to thrive in roles that did not even exist ten years ago.',
            mainIdeas: [
              'المسارات المهنية الحديثة مرنة ومتغيرة وليست خطاً واحداً ثابتاً.',
              'الجمع بين المهارة التحليلية والقدرة على التكيّف يمنح ميزة تنافسية واضحة.',
              'الاستفادة من الإرشاد المهني وروح المبادرة يهيّئان الخريج لوظائف المستقبل.',
            ],
            keyExpressions: [
              { expression: 'stand out', meaningAr: 'يبرز ويتميّز عن الآخرين' },
              { expression: 'cross-functional tasks', meaningAr: 'مهام مشتركة بين عدة تخصصات' },
            ],
            questions: [
              {
                question: 'ما الصفات الثلاث التي يرشّحها النص للنجاح في وظائف المستقبل؟',
                answer: 'التفكير التحليلي، والقدرة على التكيّف، والمبادرة والتعلّم المستمر بمساعدة مرشدين.',
              },
            ],
          },
          listening: {
            title: 'نصيحة خريجة في عامها المهني الأول',
            titleEn: 'First-Year Career Reflections',
            contextAr:
              'لقاء قصير بين طالبة متخرجة ومستشارة التوظيف حول أهم ما تعلمته في سنتها الأولى.',
            speakers: ['Reem', 'Hana'],
            dialogue: [
              {
                speaker: 'Hana',
                text: 'Reem, what surprised you most during your first year working as a product analyst?',
                translationAr: 'ريم، ما أكثر ما فاجأكِ خلال سنتكِ الأولى في العمل كمحللة منتجات؟',
              },
              {
                speaker: 'Reem',
                text: 'Honestly, how valuable clear writing and adaptability are. Tools change fast, so asking thoughtful questions matters more than knowing every answer.',
                translationAr: 'بصراحة، مدى قيمة الكتابة الواضحة والقدرة على التكيّف. الأدوات تتغير سريعاً، لذا طرح أسئلة ذكية أهم من معرفة كل إجابة.',
              },
              {
                speaker: 'Hana',
                text: 'Did having a mentor make a noticeable difference?',
                translationAr: 'هل أحدث وجود مرشد مهني فرقاً ملحوظاً؟',
              },
              {
                speaker: 'Reem',
                text: 'Huge difference—my mentor gave me honest feedback every two weeks and encouraged me to take initiative early.',
                translationAr: 'فرق كبير جداً؛ كان مرشدي يقدّم لي ملاحظات صادقة كل أسبوعين ويشجعني على المبادرة مبكراً.',
              },
            ],
            keyPhrases: [
              { phrase: 'thoughtful questions', meaningAr: 'أسئلة عميقة ومدروسة' },
              { phrase: 'honest feedback', meaningAr: 'تغذية راجعة صادقة وبنّاءة' },
            ],
            comprehensionQuestions: [
              {
                question: 'ما الذي رأته ريم أهم من معرفة كل الإجابات في بداية العمل؟',
                options: [
                  'طرح أسئلة ذكية والقدرة على التكيّف',
                  'العمل بشكل منفرد دون مرشد',
                  'تجنب المبادرة في المشاريع',
                ],
                correctIndex: 0,
                explanationAr: 'أكدت ريم أن الأدوات تتغير سريعاً، لذلك فإن التكيف وطرح الأسئلة المدروسة أهم.',
              },
            ],
          },
        },
        {
          id: 'u4-l2',
          number: 2,
          title: 'ريادة الأعمال وحل المشكلات',
          titleEn: 'Entrepreneurship & Problem Solving',
          objective:
            'فهم خطوات تحويل الفكرة إلى مشروع عملي وإتقان مفردات النماذج الأولية ودراسة الجدوى.',
          vocabulary: [
            {
              id: 'u4-l2-v1',
              term: 'prototype',
              translation: 'نموذج أوّلي',
              phonetic: '/ˈprəʊ.tə.taɪp/',
              partOfSpeech: 'اسم',
              definitionAr: 'نسخة تجريبية مبسطة لمنتج أو خدمة لاختبار الفكرة قبل الإنتاج الكامل.',
              example: 'Building a quick prototype allowed the founders to test user feedback early.',
              exampleAr: 'أَتاح بناء نموذج أوّلي سريع للمؤسسين اختبار آراء المستخدمين مبكراً.',
              synonyms: ['model', 'mock-up', 'sample'],
            },
            {
              id: 'u4-l2-v2',
              term: 'feasible',
              translation: 'قابل للتنفيذ / مجدٍ عملياً',
              phonetic: '/ˈfiː.zə.bəl/',
              partOfSpeech: 'صفة',
              definitionAr: 'مشروع أو حل يمكن تحقيقه واقعياً ضمن الوقت والميزانية المتاحة.',
              example: 'The team verified that the delivery schedule was financially feasible.',
              exampleAr: 'تحقق الفريق من أن جدول التوصيل قابل للتنفيذ ومجدٍ مالياً.',
              synonyms: ['practical', 'achievable', 'viable'],
            },
            {
              id: 'u4-l2-v3',
              term: 'iterate',
              translation: 'يُطوّر عبر التكرار والتحسين',
              phonetic: '/ˈɪt.ər.eɪt/',
              partOfSpeech: 'فعل',
              definitionAr: 'تعديل وتحسين المنتج على مراحل متتابعة بناءً على التجربة والبيانات.',
              example: 'Successful startups listen closely to customers and iterate rapidly.',
              exampleAr: 'تستمع الشركات الناشئة الناجحة بإنصات للعملاء وتطوّر منتجها بسرعة عبر التكرار.',
              synonyms: ['refine', 'improve', 'revise'],
            },
            {
              id: 'u4-l2-v4',
              term: 'resourceful',
              translation: 'واسع الحيلة / مُبدع في إيجاد الحلول',
              phonetic: '/rɪˈzɔːs.fəl/',
              partOfSpeech: 'صفة',
              definitionAr: 'قادر على إيجاد حلول ذكية وعملية حتى مع محدودية الإمكانات.',
              example: 'A resourceful leader turns tight constraints into creative breakthroughs.',
              exampleAr: 'يحوّل القائد واسع الحيلة القيود المحدودة إلى ابتكارات إبداعية.',
              synonyms: ['inventive', 'ingenious', 'capable'],
            },
          ],
          reading: {
            title: 'من مشكلة يومية إلى مشروع ناجح',
            titleEn: 'From Everyday Problem to Practical Venture',
            summaryAr:
              'يعرض النص المنهجية العملية لريادة الأعمال: البدء بفهم مشكلة حقيقية يواجهها الناس، وبناء نموذج أولي بسيط، والتحقق من جدواه، ثم التحسين المتدرج بناءً على ملاحظات المستفيدين.',
            passage:
              'Great ventures rarely begin with a flawless blueprint; they begin with an observed problem worth solving. Resourceful entrepreneurs interview real users, sketch a feasible prototype, and test assumptions early. Rather than fearing revision, they iterate step by step until the solution fits everyday needs cleanly.',
            mainIdeas: [
              'تبدأ المشاريع الناجحة بملاحظة مشكلة حقيقية تستحق الحل لا بخطة مثالية نظرية.',
              'مقابلة المستخدمين وبناء نموذج أولي بسيط يكشفان الافتراضات الخاطئة مبكراً.',
              'التحسين المتكرر والمستمر هو الطريق للوصول إلى منتج يلبّي الاحتياج الفعلي.',
            ],
            keyExpressions: [
              { expression: 'flawless blueprint', meaningAr: 'مخطط مثالي خالٍ من العيوب' },
              { expression: 'test assumptions early', meaningAr: 'اختبار الفرضيات في وقت مبكر' },
            ],
            questions: [
              {
                question: 'ما الخطوة الأولى التي يتبعها رواد الأعمال قبل بناء المنتج النهائي؟',
                answer: 'ملاحظة مشكلة حقيقية ومقابلة المستخدمين ثم تصميم نموذج أولي بسيط لاختبار الفكرة.',
              },
            ],
          },
          listening: {
            title: 'عرض فكرة مشروع طلابي',
            titleEn: 'Pitching a Student Startup Idea',
            contextAr:
              'حوار بين مؤسِّس تطبيق لتبادل الكتب الجامعية ومحكِّمة في مسابقة ريادة أعمال.',
            speakers: ['Judge Mona', 'Sami'],
            dialogue: [
              {
                speaker: 'Judge Mona',
                text: 'Sami, how did you test whether your textbook-sharing app is truly feasible on campus?',
                translationAr: 'سامي، كيف اختبرت ما إذا كان تطبيقك لتبادل الكتب الجامعية قابلاً للتنفيذ فعلاً في الحرم الجامعي؟',
              },
              {
                speaker: 'Sami',
                text: 'We launched a simple prototype with sixty students last month and tracked every exchange.',
                translationAr: 'أطلقنا نموذجاً أولياً بسيطاً مع ستين طالباً الشهر الماضي وتابعنا كل عملية تبادل.',
              },
              {
                speaker: 'Judge Mona',
                text: 'What was the biggest lesson you learned from those users?',
                translationAr: 'ما أكبر درس تعلمتموه من أولئك المستخدمين؟',
              },
              {
                speaker: 'Sami',
                text: 'Students wanted quick unit summaries alongside the books, so we are iterating to include digital study guides.',
                translationAr: 'أراد الطلاب ملخصات سريعة للوحدات إلى جانب الكتب، لذلك نطوّر التطبيق لإضافة أدلة دراسة رقمية.',
              },
            ],
            keyPhrases: [
              { phrase: 'tracked every exchange', meaningAr: 'تابعنا كل عملية تبادل' },
              { phrase: 'digital study guides', meaningAr: 'أدلة دراسية رقمية' },
            ],
            comprehensionQuestions: [
              {
                question: 'ما الإضافة التي طلبها الطلاب خلال اختبار النموذج الأولي؟',
                options: [
                  'ألعاب ترفيهية داخل التطبيق',
                  'ملخصات سريعة للوحدات وأدلة دراسية رقمية',
                  'إلغاء تبادل الكتب الورقية',
                ],
                correctIndex: 1,
                explanationAr: 'أوضح سامي أن الطلاب طلبوا ملخصات سريعة للوحدات، فقام الفريق بتطوير أدلة دراسية رقمية.',
              },
            ],
          },
        },
        {
          id: 'u4-l3',
          number: 3,
          title: 'المقابلات المهنية والعمل الجماعي',
          titleEn: 'Job Interviews & Teamwork',
          objective:
            'إتقان لغة تقديم الإنجازات المهنية بوضوح والتعاون الفعّال داخل فرق العمل.',
          vocabulary: [
            {
              id: 'u4-l3-v1',
              term: 'accomplishment',
              translation: 'إنجاز ملموس',
              phonetic: '/əˈkʌm.plɪʃ.mənt/',
              partOfSpeech: 'اسم',
              definitionAr: 'نجاح أو نتيجة إيجابية تحققت بفضل الجهد والمهارة.',
              example: 'Describe each accomplishment with concrete outcomes during an interview.',
              exampleAr: 'صِف كل إنجاز بنتائج ملموسة خلال المقابلة الوظيفية.',
              synonyms: ['achievement', 'milestone', 'success'],
            },
            {
              id: 'u4-l3-v2',
              term: 'delegate',
              translation: 'يفوّض المهام',
              phonetic: '/ˈdel.ɪ.ɡeɪt/',
              partOfSpeech: 'فعل',
              definitionAr: 'توزيع المسؤوليات بوضوح على أعضاء الفريق وفق مهارات كل فرد.',
              example: 'Effective project leads delegate tasks clearly and trust their teammates.',
              exampleAr: 'يفوّض قادة المشاريع الناجحون المهام بوضوح ويثقون بزملائهم.',
              synonyms: ['assign', 'entrust', 'allocate'],
            },
            {
              id: 'u4-l3-v3',
              term: 'constructive',
              translation: 'بنّاء / هادف للتحسين',
              phonetic: '/kənˈstrʌk.tɪv/',
              partOfSpeech: 'صفة',
              definitionAr: 'نقد أو حوار يهدف إلى التطوير والحلول لا إلى اللوم.',
              example: 'Constructive feedback helped the design team polish the presentation before launch.',
              exampleAr: 'ساعدت الملاحظات البنّاءة فريق التصميم على صقل العرض قبل الإطلاق.',
              synonyms: ['helpful', 'productive', 'positive'],
            },
            {
              id: 'u4-l3-v4',
              term: 'accountability',
              translation: 'تحمّل المسؤولية',
              phonetic: '/əˌkaʊn.təˈbɪl.ə.ti/',
              partOfSpeech: 'اسم',
              definitionAr: 'الالتزام الكامل بالوعود المهنية والشفافية تجاه نتائج العمل.',
              example: 'Shared accountability keeps remote teams aligned and dependable.',
              exampleAr: 'يحافظ تحمّل المسؤولية المشترك على انسجام الفرق وموثوقيتها.',
              synonyms: ['responsibility', 'ownership', 'reliability'],
            },
          ],
          reading: {
            title: 'فن سرد الإنجازات في المقابلة الوظيفية',
            titleEn: 'Presenting Your Strengths in an Interview',
            summaryAr:
              'يعرض النص طريقة منظمة للإجابة عن أسئلة المقابلات السلوكية: تحديد الموقف، ثم الدور المطلوب، فالخطوات العملية التي نفذتها، وأخيراً النتيجة الملموسة، مع إبراز روح العمل الجماعي وتحمّل المسؤولية.',
            passage:
              'Strong interview answers rely on clarity rather than exaggeration. Instead of offering vague claims about teamwork, candidates who outline a specific challenge, explain how tasks were delegated, and highlight measurable accomplishments leave a lasting impression. Demonstrating accountability and openness to constructive feedback signals readiness for leadership.',
            mainIdeas: [
              'الإجابات المقنعة في المقابلات تعتمد على الوضوح والأمثلة الواقعية لا المبالغة.',
              'توضيح التحدي وطريقة توزيع المهام والنتائج الملموسة يترك انطباعاً قوياً.',
              'تحمّل المسؤولية وتقبّل النقد البنّاء يدلان على جاهزية المرشح للقيادة.',
            ],
            keyExpressions: [
              { expression: 'measurable accomplishments', meaningAr: 'إنجازات قابلة للقياس والتحقق' },
              { expression: 'lasting impression', meaningAr: 'انطباع إيجابي راسخ' },
            ],
            questions: [
              {
                question: 'كيف يجعل المرشح إجابته حول العمل الجماعي أكثر إقناعاً في المقابلة؟',
                answer: 'بذكر تحدٍ محدد وكيفية توزيع المهام والنتائج الملموسة بدلاً من العبارات العامة غير المحددة.',
              },
            ],
          },
          listening: {
            title: 'محاكاة سؤال مقابلة وظيفية',
            titleEn: 'Practicing a Behavioral Interview Question',
            contextAr:
              'تدريب عملي بين مدربة مهنية ومرشح لوظيفة هندسية حول صياغة إجابة قوية عن العمل ضمن فريق.',
            speakers: ['Coach Amal', 'Yousef'],
            dialogue: [
              {
                speaker: 'Coach Amal',
                text: 'Yousef, tell me about a time your team faced a tight deadline.',
                translationAr: 'يوسف، حدّثني عن موقف واجه فيه فريقك موعداً نهائياً ضيقاً.',
              },
              {
                speaker: 'Yousef',
                text: 'During our capstone project, a supplier delay cut our testing week in half. I helped delegate the remaining tests by specialty and set daily check-ins.',
                translationAr: 'خلال مشروع التخرج، قلّص تأخر أحد المورّدين أسبوع الاختبار إلى النصف. ساعدت في توزيع الاختبارات المتبقية حسب التخصص ووضعنا متابعة يومية.',
              },
              {
                speaker: 'Coach Amal',
                text: 'And what was the final accomplishment?',
                translationAr: 'وما الإنجاز النهائي الذي تحقق؟',
              },
              {
                speaker: 'Yousef',
                text: 'We delivered two days early with zero defects, and every member felt clear ownership and accountability.',
                translationAr: 'سلّمنا المشروع قبل الموعد بيومين دون أي أخطاء، وشعر كل عضو بمسؤولية وملكية واضحة.',
              },
            ],
            keyPhrases: [
              { phrase: 'tight deadline', meaningAr: 'موعد نهائي ضيق ومضغوط' },
              { phrase: 'zero defects', meaningAr: 'خالٍ تماماً من الأخطاء' },
            ],
            comprehensionQuestions: [
              {
                question: 'كيف تعامل يوسف وفريقه مع تأخر المورّد في مشروع التخرج؟',
                options: [
                  'أجّلوا تسليم المشروع شهراً كاملاً',
                  'وزّعوا الاختبارات حسب التخصص وأجروا متابعة يومية',
                  'توقفوا عن إجراء الاختبارات النهائية',
                ],
                correctIndex: 1,
                explanationAr: 'قام يوسف بتفويض وتوزيع الاختبارات حسب تخصص كل عضو مع متابعة يومية فسلّموا مبكراً دون أخطاء.',
              },
            ],
          },
        },
      ],
    },
  ],
};
