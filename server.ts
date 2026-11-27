import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getGenAIClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY não configurada no ambiente do servidor.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const studyResponseSchema = {
  type: Type.OBJECT,
  properties: {
    reference: {
      type: Type.STRING,
      description: 'Referência bíblica padronizada em português (ex.: "João 3:16-17").',
    },
    title: {
      type: Type.STRING,
      description: 'Título editorial e teológico do estudo bíblico em português.',
    },
    subtitle: {
      type: Type.STRING,
      description: 'Subtítulo curto sintetizando o tema doutrinário.',
    },
    biblicalText: {
      type: Type.STRING,
      description:
        'Texto bíblico completo da passagem selecionada em português claro e fiel (estilo Almeida Revista e Atualizada), com numeração dos versículos.',
    },
    historicalContext: {
      type: Type.STRING,
      description:
        'Contexto histórico, literário e canônico da passagem (autor, destinatários e contexto imediato nas Escrituras).',
    },
    adventistExposition: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description:
        'De 3 a 4 parágrafos profundos de explicação bíblico-teológica fundamentada na doutrina da Igreja Adventista do Sétimo Dia (princípio Sola Scriptura, Grande Conflito, Santuário, Lei e Graça, Sábado, Estado dos Mortos, Segunda Vinda, conforme pertinente ao texto).',
    },
    ellenWhiteInsights: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          workTitle: {
            type: Type.STRING,
            description:
              'Título da obra de Ellen G. White em português (ex.: O Desejado de Todas as Nações, O Grande Conflito, Patriarcas e Profetas, Caminho a Cristo, Parábolas de Jesus, Atos dos Apóstolos, Testemunhos para a Igreja).',
          },
          chapterAndReference: {
            type: Type.STRING,
            description:
              'Nome preciso do capítulo e referência editorial conhecida (ex.: "Cap. 38 — A Lei e o Evangelho"). Não invente páginas incertas se não tiver certeza; priorize o título exato do capítulo.',
          },
          keyExcerpt: {
            type: Type.STRING,
            description:
              'Trecho fiel ou síntese precisa de um pensamento central de Ellen G. White na obra citada que ilumina esta passagem.',
          },
          commentary: {
            type: Type.STRING,
            description:
              'Explicação de como esse escrito do Espírito de Profecia amplia a compreensão espiritual e doutrinária do texto bíblico.',
          },
        },
        required: ['workTitle', 'chapterAndReference', 'keyExcerpt', 'commentary'],
      },
      description: 'De 2 a 3 comentários baseados nas obras de Ellen G. White.',
    },
    practicalApplicationSummary: {
      type: Type.STRING,
      description:
        'Síntese clara da aplicação prática da mensagem do texto para a vida cotidiana atual.',
    },
    practicalSteps: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          area: {
            type: Type.STRING,
            description:
              'Área da vida cotidiana (ex.: "Vida Devocional", "Família e Lar", "Trabalho e Ética", "Saúde e Mordomia", "Relacionamentos e Missão").',
          },
          action: {
            type: Type.STRING,
            description: 'Ação concreta, realista e aplicável hoje na rotina diária.',
          },
          whyItMatters: {
            type: Type.STRING,
            description: 'Fundamento espiritual de por que essa prática reflete o ensino do texto.',
          },
        },
        required: ['area', 'action', 'whyItMatters'],
      },
      description: 'Exatamente 4 passos práticos para a vida cotidiana.',
    },
    dailyReflectionQuestions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: {
            type: Type.STRING,
            description: 'Identificador curto único (ex.: "q1", "q2", "q3", "q4").',
          },
          question: {
            type: Type.STRING,
            description:
              'Pergunta profunda e pessoal para reflexão diária ao final do estudo.',
          },
          meditationPrompt: {
            type: Type.STRING,
            description:
              'Breve orientação de meditação ou verso complementar para guiar a resposta pessoal.',
          },
        },
        required: ['id', 'question', 'meditationPrompt'],
      },
      description: 'De 4 a 5 perguntas transformadoras para reflexão diária ao final do estudo.',
    },
    closingPrayer: {
      type: Type.STRING,
      description:
        'Oração breve, reverente e cristocêntrica inspirada no texto estudado, terminando obrigatoriamente com a expressão exata "em nome de Jesus, amém.".',
    },
  },
  required: [
    'reference',
    'title',
    'subtitle',
    'biblicalText',
    'historicalContext',
    'adventistExposition',
    'ellenWhiteInsights',
    'practicalApplicationSummary',
    'practicalSteps',
    'dailyReflectionQuestions',
    'closingPrayer',
  ],
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/study', async (req: Request, res: Response) => {
    try {
      const { reference, customText } = req.body as {
        reference?: string;
        customText?: string;
      };

      const cleanReference = (reference ?? '').trim();
      const cleanCustomText = (customText ?? '').trim();

      if (!cleanReference && !cleanCustomText) {
        res.status(400).json({
          error: 'Informe uma referência bíblica (ex.: João 3:16) ou cole um trecho bíblico para estudar.',
        });
        return;
      }

      const ai = getGenAIClient();

      const userPrompt = [
        `Prepare um estudo bíblico completo e fiel em português do Brasil para:`,
        cleanReference ? `- Referência selecionada: ${cleanReference}` : '- Referência: identificar a partir do texto fornecido',
        cleanCustomText ? `- Texto fornecido pelo leitor:\n"""\n${cleanCustomText}\n"""` : '',
        '',
        'Diretrizes obrigatórias:',
        '1. Baseie a exegese na hermenêutica histórico-gramatical adventista (Sola Scriptura) e nas 28 Crenças Fundamentais da Igreja Adventista do Sétimo Dia, mas apresente o conteúdo de forma direta e natural, sem usar rótulos repetitivos como "Na doutrina adventista" ou "Segundo a teologia adventista".',
        '2. Cite referências reais e verificáveis às obras de Ellen G. White em português (O Grande Conflito, O Desejado de Todas as Nações, Patriarcas e Profetas, Profetas e Reis, Atos dos Apóstolos, Caminho a Cristo, Parábolas de Jesus, O Maior Discurso de Cristo, Testemunhos para a Igreja, Mente Caráter e Personalidade, Ciência do Bom Viver). Nunca invente citações falsas ou números de página aleatórios; indique com precisão o livro e o título do capítulo.',
        '3. Inclua referências bíblicas cruzadas precisas ao longo da própria explicação (a Bíblia interpreta a própria Bíblia).',
        '4. Ofereça uma Aplicação Prática para a Vida Cotidiana concreta, aplicável à família, trabalho, saúde, decisões éticas e vida devocional.',
        '5. Ao final do estudo, elabore 4 a 5 Perguntas para Reflexão Diária profundas, pessoais e transformadoras.',
        '6. A oração de encerramento (closingPrayer) deve terminar obrigatoriamente com a expressão exata: "em nome de Jesus, amém.".',
      ]
        .filter(Boolean)
        .join('\n');

      const systemInstruction =
        'Você é um teólogo e educador bíblico adventista do sétimo dia, profundo conhecedor das Escrituras Sagradas, da teologia adventista e dos escritos de Ellen G. White. Escreva em português culto, claro, acolhedor, cristocêntrico e reverente. Apresente a explicação bíblica diretamente, sem preâmbulos nem rótulos como "Segundo a doutrina adventista", deixando que a própria exposição bíblica transmita a verdade com fidelidade e clareza.';

      const isTransientError = (err: unknown): boolean => {
        const msg = err instanceof Error ? err.message : String(err);
        const status =
          typeof err === 'object' && err !== null && 'status' in err
            ? Number((err as { status?: unknown }).status)
            : 0;
        return (
          status === 503 ||
          status === 429 ||
          /503|429|UNAVAILABLE|RESOURCE_EXHAUSTED|high demand|overloaded|ECONNRESET|ETIMEDOUT/i.test(
            msg
          )
        );
      };

      const sleep = (ms: number) =>
        new Promise((resolve) => setTimeout(resolve, ms));

      const callModel = async (
        model: string,
        thinkingLevel: ThinkingLevel
      ) => {
        return ai.models.generateContent({
          model,
          contents: userPrompt,
          config: {
            systemInstruction,
            responseMimeType: 'application/json',
            responseSchema: studyResponseSchema,
            thinkingConfig: { thinkingLevel },
          },
        });
      };

      let response;
      let lastError: unknown;
      const retryDelays = [900, 2200];

      for (let attempt = 0; attempt <= retryDelays.length; attempt++) {
        try {
          response = await callModel('gemini-4-hydrogen', ThinkingLevel.LOW);
          break;
        } catch (err) {
          lastError = err;
          if (!isTransientError(err) || attempt === retryDelays.length) {
            break;
          }
          await sleep(retryDelays[attempt]);
        }
      }

      if (!response && lastError && isTransientError(lastError)) {
        try {
          response = await callModel(
            'gemini-3.1-flash-lite',
            ThinkingLevel.MINIMAL
          );
        } catch (fallbackErr) {
          lastError = fallbackErr;
        }
      }

      if (!response) {
        throw lastError ?? new Error('Falha ao consultar o modelo de estudo.');
      }

      const rawText = response.text?.trim();
      if (!rawText) {
        res.status(502).json({
          error: 'Não foi possível gerar a explicação bíblica no momento. Tente novamente.',
        });
        return;
      }

      const parsed = JSON.parse(rawText);
      let closingPrayer = String(parsed.closingPrayer ?? '').trim();
      if (/em\s+nome\s+de\s+jesus,\s*am[eé]m[.!]?$/i.test(closingPrayer)) {
        closingPrayer = closingPrayer.replace(
          /em\s+nome\s+de\s+jesus,\s*am[eé]m[.!]?$/i,
          'em nome de Jesus, amém.'
        );
      } else {
        closingPrayer = closingPrayer
          .replace(
            /(?:,?\s*em\s+nome\s+de\s+jesus)?[.,;!\s]*(?:am[eé]m)[.!\s]*$/i,
            ''
          )
          .trim();
        if (closingPrayer && !/[.!?]$/.test(closingPrayer)) {
          closingPrayer = `${closingPrayer}, em nome de Jesus, amém.`;
        } else if (closingPrayer) {
          closingPrayer = `${closingPrayer} Pedimos em nome de Jesus, amém.`;
        } else {
          closingPrayer =
            'Senhor, guia-nos pela Tua Palavra e pelo Teu Espírito, em nome de Jesus, amém.';
        }
      }

      const study = {
        ...parsed,
        closingPrayer,
        id: `study-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };

      res.json({ study });
    } catch (err) {
      console.error('Erro em /api/study:', err);
      const rawMsg = err instanceof Error ? err.message : String(err);

      if (/503|UNAVAILABLE|high demand|overloaded/i.test(rawMsg)) {
        res.status(503).json({
          error:
            'O serviço está com alta demanda temporária no momento. Aguarde alguns instantes e clique em "Explicar Texto Bíblico" novamente.',
        });
        return;
      }

      if (/429|RESOURCE_EXHAUSTED|quota/i.test(rawMsg)) {
        res.status(429).json({
          error:
            'Limite temporário de solicitações atingido. Aguarde alguns instantes ou verifique sua chave em Settings > Secrets.',
        });
        return;
      }

      if (/403|400|PERMISSION_DENIED|API_KEY_INVALID|GEMINI_API_KEY/i.test(rawMsg)) {
        res.status(400).json({
          error:
            'Não foi possível validar a chave da API Gemini. Verifique a configuração em Settings > Secrets.',
        });
        return;
      }

      res.status(500).json({
        error:
          'Ocorreu um erro temporário ao gerar o estudo bíblico. Por favor, tente novamente.',
      });
    }
  });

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
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Servidor Lâmpada & Testemunho ativo em http://localhost:${PORT}`);
  });
}

startServer();
