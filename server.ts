import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '50mb' }));

// Shared server-side Gemini clients
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Dedicated v1beta client for Gemini 3.8 TTS models (speechMetadata / speechConfig)
const ttsAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const bookAnalysisSchema = {
  type: Type.OBJECT,
  properties: {
    title: {
      type: Type.STRING,
      description: 'عنوان الكتاب بالعربية أو بلغته الأصلية مع ترجمة عربية واضحة',
    },
    subtitle: {
      type: Type.STRING,
      description: 'وصف موجز للكتاب أو مرحلته الدراسية بالعربية',
    },
    level: {
      type: Type.STRING,
      description: 'المستوى الدراسي أو اللغوي (مثل: المستوى المتوسط، الصف الثاني الثانوي)',
    },
    sourceLanguage: {
      type: Type.STRING,
      description: 'لغة الكتاب الأساسية (مثل: الإنجليزية، العربية، الفرنسية)',
    },
    overview: {
      type: Type.STRING,
      description: 'ملخص عام وشامل لمحتوى الكتاب وأهدافه التعليمية بالعربية في فقرتين موجزتين',
    },
    units: {
      type: Type.ARRAY,
      description: 'قائمة جميع الوحدات الموجودة في الكتاب أو الصفحات المرفقة بالترتيب',
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          number: { type: Type.INTEGER },
          title: { type: Type.STRING, description: 'عنوان الوحدة بالعربية' },
          titleEn: { type: Type.STRING, description: 'عنوان الوحدة باللغة الأصلية إن وُجد' },
          overview: { type: Type.STRING, description: 'ملخص أهداف الوحدة ومحاورها بالعربية' },
          lessons: {
            type: Type.ARRAY,
            description: 'جميع الدروس داخل هذه الوحدة',
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                number: { type: Type.INTEGER },
                title: { type: Type.STRING, description: 'عنوان الدرس بالعربية' },
                titleEn: { type: Type.STRING, description: 'عنوان الدرس باللغة الأصلية إن وُجد' },
                objective: { type: Type.STRING, description: 'الهدف التعليمي الرئيسي للدرس بالعربية' },
                vocabulary: {
                  type: Type.ARRAY,
                  description: 'أهم الكلمات والمفردات والمصطلحات في الدرس (4 إلى 10 مفردات على الأقل)',
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      term: { type: Type.STRING, description: 'الكلمة أو المصطلح بلغة الكتاب' },
                      translation: { type: Type.STRING, description: 'المعنى الدقيق بالعربية' },
                      phonetic: { type: Type.STRING, description: 'النطق الصوتي أو التشكيل' },
                      partOfSpeech: { type: Type.STRING, description: 'نوع الكلمة بالعربية (اسم، فعل، صفة، ظرف، تعبير)' },
                      definitionAr: { type: Type.STRING, description: 'شرح مبسط لمعنى الكلمة واستخدامها بالعربية' },
                      example: { type: Type.STRING, description: 'جملة مثال طبيعية بلغة الكتاب' },
                      exampleAr: { type: Type.STRING, description: 'ترجمة جملة المثال بالعربية' },
                      synonyms: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING },
                        description: 'مرادفات الكلمة (1 إلى 3 مرادفات)',
                      },
                    },
                    required: [
                      'id',
                      'term',
                      'translation',
                      'phonetic',
                      'partOfSpeech',
                      'definitionAr',
                      'example',
                      'exampleAr',
                      'synonyms',
                    ],
                  },
                },
                reading: {
                  type: Type.OBJECT,
                  description: 'ملخص شامل لقسم القراءة والفهم في الدرس',
                  properties: {
                    title: { type: Type.STRING, description: 'عنوان نص القراءة بالعربية' },
                    titleEn: { type: Type.STRING, description: 'عنوان نص القراءة الأصلي' },
                    summaryAr: { type: Type.STRING, description: 'ملخص شامل وواضح لنص القراءة بالعربية' },
                    passage: { type: Type.STRING, description: 'النص القرائي المكثف أو المقتطف الرئيسي من الدرس بلغة الكتاب' },
                    mainIdeas: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                      description: 'الأفكار الرئيسية المستخلصة من القراءة بالعربية (3 إلى 5 نقاط)',
                    },
                    keyExpressions: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          expression: { type: Type.STRING },
                          meaningAr: { type: Type.STRING },
                        },
                        required: ['expression', 'meaningAr'],
                      },
                    },
                    questions: {
                      type: Type.ARRAY,
                      description: 'أسئلة فهم واستيعاب على القراءة مع إجاباتها النموذجية',
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          question: { type: Type.STRING },
                          answer: { type: Type.STRING },
                        },
                        required: ['question', 'answer'],
                      },
                    },
                  },
                  required: [
                    'title',
                    'titleEn',
                    'summaryAr',
                    'passage',
                    'mainIdeas',
                    'keyExpressions',
                    'questions',
                  ],
                },
                listening: {
                  type: Type.OBJECT,
                  description: 'ملخص شامل لقسم الاستماع والمحادثة في الدرس مع نص حواري أو استماعي جاهز للتشغيل الصوتي',
                  properties: {
                    title: { type: Type.STRING, description: 'عنوان درس الاستماع بالعربية' },
                    titleEn: { type: Type.STRING, description: 'عنوان الاستماع الأصلي' },
                    contextAr: { type: Type.STRING, description: 'ملخص وسياق النص المسموع بالعربية' },
                    speakers: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                      description: 'أسماء المتحدثين (متحدث واحد أو اثنان)',
                    },
                    dialogue: {
                      type: Type.ARRAY,
                      description: 'نص الاستماع أو الحوار مقسماً إلى جمل واضحة (4 إلى 8 أسطر)',
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          speaker: { type: Type.STRING },
                          text: { type: Type.STRING },
                          translationAr: { type: Type.STRING },
                        },
                        required: ['speaker', 'text', 'translationAr'],
                      },
                    },
                    keyPhrases: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          phrase: { type: Type.STRING },
                          meaningAr: { type: Type.STRING },
                        },
                        required: ['phrase', 'meaningAr'],
                      },
                    },
                    comprehensionQuestions: {
                      type: Type.ARRAY,
                      description: 'أسئلة اختيار من متعدد لتدريب الاستماع (2 إلى 4 أسئلة)',
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          question: { type: Type.STRING },
                          options: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                          },
                          correctIndex: { type: Type.INTEGER },
                          explanationAr: { type: Type.STRING },
                        },
                        required: ['question', 'options', 'correctIndex', 'explanationAr'],
                      },
                    },
                  },
                  required: [
                    'title',
                    'titleEn',
                    'contextAr',
                    'speakers',
                    'dialogue',
                    'keyPhrases',
                    'comprehensionQuestions',
                  ],
                },
              },
              required: ['id', 'number', 'title', 'titleEn', 'objective', 'vocabulary', 'reading', 'listening'],
            },
          },
        },
        required: ['id', 'number', 'title', 'titleEn', 'overview', 'lessons'],
      },
    },
  },
  required: ['title', 'subtitle', 'level', 'sourceLanguage', 'overview', 'units'],
};

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

app.post('/api/analyze-book', async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({
        error: 'لم يتم العثور على مفتاح Gemini API على الخادم. يرجى التحقق من إعدادات المفاتيح في Settings > Secrets.',
      });
      return;
    }

    const { bookTitle, instructions, textContent, files } = req.body as {
      bookTitle?: string;
      instructions?: string;
      textContent?: string;
      files?: Array<{ name: string; mimeType: string; data: string }>;
    };

    const hasFiles = Array.isArray(files) && files.length > 0;
    const hasText = typeof textContent === 'string' && textContent.trim().length > 0;

    if (!hasFiles && !hasText) {
      res.status(400).json({
        error: 'يرجى رفع ملف PDF أو صور صفحات الكتاب أو لصق نص الكتاب للبدء بالتلخيص.',
      });
      return;
    }

    const parts: Array<
      | { text: string }
      | { inlineData: { mimeType: string; data: string } }
    > = [];

    if (hasFiles) {
      for (const file of files!) {
        if (!file.data || !file.mimeType) continue;
        parts.push({
          inlineData: {
            mimeType: file.mimeType,
            data: file.data,
          },
        });
      }
    }

    const promptLines = [
      'أنت خبير مناهج تعليمية ولغوية متخصص في إعداد الملخصات الشاملة للكتب الدراسية.',
      'المطلوب: حلّل محتوى الكتاب أو الصفحات المرفقة بدقة، وابنِ ملخصاً شاملاً ومنظماً لجميع الوحدات (Units) والدروس (Lessons) يتضمن في كل درس:',
      '1. الكلمات والمفردات (Vocabulary): أهم الكلمات والمصطلحات مع معناها الدقيق بالعربية، النطق الصوتي، نوع الكلمة، شرح مبسط، مثال سياقي وترجمته، والمرادفات.',
      '2. القراءة والفهم (Reading): ملخص عربي وافٍ للنص، مقتطف/نص القراءة، الأفكار الرئيسية، التعبيرات المحورية، وأسئلة فهم مع الإجابات النموذجية.',
      '3. الاستماع والمحادثة (Listening): سياق الاستماع، نص حواري أو استماعي منظم (يفضل من متحدثَين عند وجود حوار أو متحدث واحد عند وجود عرض/قصة) مع الترجمة العربية لكل سطر، العبارات المهمة، وأسئلة اختيار من متعدد مع شرح الإجابة الصحيحة.',
      'احرص على الدقة التعليمية والشمول لكل وحدة ودرس وارد في المصدر. إذا كان الكتاب باللغة العربية بالكامل، ضع المصطلحات والنصوص بالعربية الفصحى السليمة واملأ الحقول الإنجليزية بترجمة مناسبة أو عنوان مختصر. وإذا كان الكتاب بلغة أجنبية (مثل الإنجليزية)، حافظ على الكلمات والنصوص الأصلية في حقولها وقدم جميع الشروحات والترجمات باللغة العربية الواضحة.',
      'تأكد أن كل معرف (id) فريد وواضح مثل u1 و u1-l1 و u1-l1-v1.',
    ];

    if (bookTitle && bookTitle.trim()) {
      promptLines.push(`اسم الكتاب المقدم من المستخدم: ${bookTitle.trim()}`);
    }
    if (instructions && instructions.trim()) {
      promptLines.push(`ملاحظات إضافية من المستخدم: ${instructions.trim()}`);
    }
    if (hasText) {
      promptLines.push(`--- نص الكتاب أو الفهرس ---\n${textContent!.trim()}`);
    }

    parts.push({ text: promptLines.join('\n\n') });

    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: { parts },
      config: {
        responseMimeType: 'application/json',
        responseSchema: bookAnalysisSchema,
      },
    });

    const rawText = (response.text ?? '').trim();
    if (!rawText) {
      res.status(502).json({
        error: 'لم يُرجع النموذج بيانات صالحة. يرجى المحاولة مرة أخرى بملف أوضح أو نص أطول.',
      });
      return;
    }

    const parsed = JSON.parse(rawText);
    res.json({ book: parsed });
  } catch (err: unknown) {
    console.error('Error in /api/analyze-book:', err);
    const message = err instanceof Error ? err.message : 'حدث خطأ غير متوقع أثناء تحليل الكتاب.';
    res.status(500).json({
      error: `تعذّر تحليل الكتاب حالياً: ${message}`,
    });
  }
});

app.post('/api/tts', async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({
        error: 'لم يتم العثور على مفتاح Gemini API على الخادم.',
      });
      return;
    }

    const { text, dialogue, voiceName, style } = req.body as {
      text?: string;
      dialogue?: Array<{ speaker: string; text: string }>;
      voiceName?: string;
      style?: string;
    };

    // Determine if we should use dual-speaker dialogue TTS
    const validDialogue = Array.isArray(dialogue)
      ? dialogue.filter((line) => line.text && line.text.trim())
      : [];

    const uniqueSpeakers = Array.from(
      new Set(validDialogue.map((line) => line.speaker?.trim() || 'Speaker'))
    );

    if (validDialogue.length > 0 && uniqueSpeakers.length === 2) {
      const [speakerA, speakerB] = uniqueSpeakers;
      const parts = validDialogue.map((line) => ({
        text: `${line.speaker}: ${line.text}`,
        speechMetadata: {
          speaker: line.speaker,
          style: 'Clear, natural educational dialogue at a comfortable study pace',
        },
      }));

      const response = await ttsAi.models.generateContent({
        model: 'gemini-3.8-flash-tts',
        contents: [
          {
            role: 'user',
            parts,
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            multiSpeakerVoiceConfig: {
              speakerVoiceConfigs: [
                {
                  speaker: speakerA,
                  voiceConfig: {
                    prebuiltVoiceConfig: { voiceName: 'Puck' },
                  },
                },
                {
                  speaker: speakerB,
                  voiceConfig: {
                    prebuiltVoiceConfig: { voiceName: 'Kore' },
                  },
                },
              ],
            },
          },
        },
      });

      const base64Audio =
        response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (!base64Audio) {
        res.status(502).json({ error: 'تعذر توليد الصوت للحوار.' });
        return;
      }

      res.json({ audioBase64: base64Audio, mimeType: 'audio/wav' });
      return;
    }

    const spokenText =
      validDialogue.length > 0
        ? validDialogue.map((line) => line.text).join(' ')
        : (text ?? '').trim();

    if (!spokenText) {
      res.status(400).json({ error: 'يرجى توفير نص لتحويله إلى صوت.' });
      return;
    }

    const response = await ttsAi.models.generateContent({
      model: 'gemini-3.8-flash-lite-tts',
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: spokenText,
              speechMetadata: {
                style: style || 'Clear, articulate language teacher pronunciation',
              },
            },
          ],
        },
      ],
      config: {
        responseModalities: ['AUDIO'],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {
              voiceName: voiceName || 'Kore',
            },
          },
        },
      },
    });

    const base64Audio =
      response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!base64Audio) {
      res.status(502).json({ error: 'تعذر توليد الصوت للنص المطلوب.' });
      return;
    }

    res.json({ audioBase64: base64Audio, mimeType: 'audio/wav' });
  } catch (err: unknown) {
    console.error('Error in /api/tts:', err);
    const message = err instanceof Error ? err.message : 'حدث خطأ أثناء توليد الصوت.';
    res.status(500).json({ error: `تعذّر تشغيل الصوت: ${message}` });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
