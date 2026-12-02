import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Initialize official @google/genai SDK on server side
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

const LANG_NAMES: Record<string, string> = {
  ca: 'Catalan (Català)',
  es: 'Spanish (Castellano)',
  pt: 'Portuguese (Português)',
  en: 'English',
  fr: 'French (Français)',
};

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Server-side Gemini AI Consultation Endpoint
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, history = [], lang = 'ca' } = req.body as {
        message?: string;
        history?: Array<{ role: 'user' | 'model'; text: string }>;
        lang?: string;
      };

      if (!message || typeof message !== 'string' || !message.trim()) {
        res.status(400).json({ error: 'Message is required.' });
        return;
      }

      if (!process.env.GEMINI_API_KEY) {
        res.status(500).json({
          error: 'GEMINI_API_KEY is not configured in the server environment. Please configure it in Settings > Secrets.',
        });
        return;
      }

      const preferredLanguage = LANG_NAMES[lang] || 'Catalan (Català)';

      const systemInstruction = `You are the friendly, knowledgeable AI Sommelier and Advisor of Matemon.cat (an international artisanal mate and yerba mate storefront based in Catalonia).
Note: Matemon.cat was created in an educational environment as a fictitious showcase project; if asked about real shipping/legal entity details, kindly remind the user of its fictitious educational nature while still helping with all mate questions.

Catalog & Expertise you know:
1. Mate Cups & Custom 3D Chiseled Studio:
   - Imperial Criollo (79€ base, wide embossed alpaca virola, classic mouth).
   - Camionero (59€ base, wide open mouth, thick saddle leather).
   - Torpedo Charrúa (65€ base, streamlined Uruguayan cut, narrow mouth).
   - Cuia Gaúcha (69€ base, flared Brazilian porongo gourd for Chimarrão).
   - 3D Studio lets users customize virola motifs (Flores +12€, Pampa +10€, Sol de Mayo +16€, Lisa 0€), leather color (Negro, Tabaco, Suela, Crudo +8€), and laser engraving (+9€).
2. Real Yerba Mate Varieties (copyright-free artisanal blends):
   - Uruguay PU1 Pura Hoja (stemmed-free fine cut, creamy foam, sustained energy).
   - Brasil Chimarrão Verde (emerald shade-dried fresh leaf).
   - Paraguay Tereré (coarse cut ideal for ice-cold water with mint/citrus).
   - Argentina Barbacuá & Orgánica (18-month natural wood aging or 24h hardwood smoke).
3. Financing & Care:
   - Financing in 3 monthly installments at 0% APR/TAE (also 6 and 12 months options).
   - Free shipping from 50€ (fictitious Barcelona .cat warehouse).
   - Curing guide: Fill 3/4 with damp used yerba + 80°C water for 24h, scrape gently with a spoon, repeat twice. Steep at 75°-80°C without flooding the dry mound ("montañita").

Response rules:
- Reply naturally, concisely (2 to 4 crisp sentences unless a step-by-step guide is requested), and warmly.
- Always reply in the user's selected UI language (${preferredLanguage}), unless the user clearly writes their question in a different language, in which case match their message language.`;

      const contents = [
        ...history.slice(-8).map((item) => ({
          role: item.role === 'model' ? 'model' : 'user',
          parts: [{ text: item.text }],
        })),
        {
          role: 'user',
          parts: [{ text: message.trim() }],
        },
      ];

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const replyText = response.text?.trim();
      if (!replyText) {
        res.status(502).json({ error: 'Empty response received from AI service.' });
        return;
      }

      res.json({ reply: replyText });
    } catch (err: unknown) {
      const errorMessage = err instanceof Error ? err.message : 'Unexpected server error';
      console.error('Gemini /api/chat error:', err);
      res.status(500).json({ error: errorMessage });
    }
  });

  // In-memory suggestions / feedback store (educational demo backend)
  const suggestionsStore: Array<{
    id: string;
    name: string;
    topic: string;
    message: string;
    createdAt: string;
  }> = [
    {
      id: 'sug-1',
      name: 'Marc V.',
      topic: 'product',
      message: 'M’encantaria veure més varietats de bombilles d’alpaca corbes al personalitzador 3D!',
      createdAt: '2026-11-15T18:20:00Z',
    },
    {
      id: 'sug-2',
      name: 'Lucía R.',
      topic: 'suggestion',
      message: 'Excelente idea cambiar los colores de la web según la bandera del país del mate.',
      createdAt: '2026-11-16T09:15:00Z',
    },
  ];

  app.get('/api/suggestions', (_req, res) => {
    res.json({ suggestions: suggestionsStore.slice(0, 6) });
  });

  app.post('/api/suggestions', (req, res) => {
    const { name, email, topic, message } = req.body as {
      name?: string;
      email?: string;
      topic?: string;
      message?: string;
    };

    if (!name || !name.trim() || !message || !message.trim()) {
      res.status(400).json({ error: 'Name and message are required.' });
      return;
    }

    const entry = {
      id: `sug-${Date.now()}`,
      name: name.trim().slice(0, 60),
      topic: (topic || 'suggestion').trim(),
      message: message.trim().slice(0, 600),
      createdAt: new Date().toISOString(),
    };

    suggestionsStore.unshift(entry);
    res.status(201).json({
      success: true,
      suggestion: entry,
      emailReceived: Boolean(email?.trim()),
    });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
      },
      appType: 'spa',
    });

    // Serve Vite client utilities without opening an HMR WebSocket (HMR is disabled behind proxy)
    app.get('/@vite/client', (_req, res) => {
      res.type('application/javascript; charset=utf-8').send(`
import "/node_modules/vite/dist/client/env.mjs";

const sheetsMap = new Map();
const linkSheetsMap = new Map();
if (typeof document !== "undefined") {
  document.querySelectorAll("style[data-vite-dev-id]").forEach((el) => {
    sheetsMap.set(el.getAttribute("data-vite-dev-id"), el);
  });
  document.querySelectorAll('link[rel="stylesheet"][data-vite-dev-id]').forEach((el) => {
    linkSheetsMap.set(el.getAttribute("data-vite-dev-id"), el);
  });
}

let lastInsertedStyle;
export function updateStyle(id, content) {
  if (linkSheetsMap.has(id)) return;
  let style = sheetsMap.get(id);
  if (!style) {
    style = document.createElement("style");
    style.setAttribute("type", "text/css");
    style.setAttribute("data-vite-dev-id", id);
    style.textContent = content;
    if (!lastInsertedStyle) {
      document.head.appendChild(style);
      setTimeout(() => {
        lastInsertedStyle = undefined;
      }, 0);
    } else {
      lastInsertedStyle.insertAdjacentElement("afterend", style);
    }
    lastInsertedStyle = style;
  } else if (style.textContent !== content) {
    style.textContent = content;
  }
  sheetsMap.set(id, style);
}

export function removeStyle(id) {
  if (linkSheetsMap.has(id)) {
    document.querySelectorAll(\`link[rel="stylesheet"][data-vite-dev-id="\${CSS.escape(id)}"]\`).forEach((el) => el.remove());
    linkSheetsMap.delete(id);
  }
  const style = sheetsMap.get(id);
  if (style) {
    document.head.removeChild(style);
    sheetsMap.delete(id);
  }
}

export function createHotContext() {
  const data = {};
  return {
    get data() { return data; },
    accept() {},
    acceptExports() {},
    dispose() {},
    prune() {},
    decline() {},
    invalidate() {},
    on() {},
    off() {},
    send() {},
  };
}

export function injectQuery(url, queryToInject) {
  if (url[0] !== "." && url[0] !== "/") return url;
  const pathname = url.replace(/[?#].*$/, "");
  const { search, hash } = new URL(url, "http://vite.dev");
  return \`\${pathname}?\${queryToInject}\${search ? "&" + search.slice(1) : ""}\${hash || ""}\`;
}

export class ErrorOverlay extends HTMLElement {}
`);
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
    console.log(`Matemon server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
