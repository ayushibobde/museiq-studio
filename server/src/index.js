import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import { z } from 'zod';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load env from root or server folder.
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
dotenv.config();

const app = express();
const PORT = process.env.PORT || 8787;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json({ limit: '1mb' }));

const GenerateSchema = z.object({
  idea: z.string().min(5, 'Idea must be at least 5 characters').max(800),
  audience: z.string().min(2).max(200).default('young creators'),
  tone: z.enum(['Playful', 'Premium', 'Emotional', 'Educational', 'Futuristic']).default('Playful'),
  format: z.enum(['Story Pack', 'Design Pack', 'Game Concept', 'Social Campaign', 'All-in-One']).default('All-in-One'),
  iqMode: z.enum(['Foundry IQ Demo', 'Local Only']).default('Foundry IQ Demo')
});

async function readKnowledgeBase() {
  const filePath = path.resolve(__dirname, '../data/knowledge-base.json');
  const raw = await fs.readFile(filePath, 'utf-8');
  return JSON.parse(raw);
}

function scoreKnowledgeItem(item, query) {
  const haystack = `${item.title} ${item.tags.join(' ')} ${item.content}`.toLowerCase();
  const words = query.toLowerCase().split(/\W+/).filter(Boolean);
  return words.reduce((score, word) => score + (haystack.includes(word) ? 1 : 0), 0);
}

async function retrieveContext({ idea, audience, format, iqMode }) {
  if (iqMode === 'Local Only') return [];

  const kb = await readKnowledgeBase();
  const query = `${idea} ${audience} ${format} foundry iq creative app copilot citations`;

  return kb
    .map((item) => ({ ...item, score: scoreKnowledgeItem(item, query) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(({ score, ...item }) => ({
      id: item.id,
      title: item.title,
      source: item.source,
      quote: item.content
    }));
}

function buildSystemPrompt(citations) {
  const context = citations
    .map((c) => `[${c.id}] ${c.title} — ${c.quote}`)
    .join('\n');

  return `You are MuseIQ Studio, a creative AI assistant for a Microsoft League hackathon project.\n\nUse the grounded context below when useful and cite source ids in the output. Keep outputs safe, demo-friendly, practical, and creative.\n\nGrounded context:\n${context}`;
}

async function generateWithAzureOpenAI(payload, citations) {
  const endpoint = process.env.AZURE_OPENAI_ENDPOINT;
  const apiKey = process.env.AZURE_OPENAI_API_KEY;
  const deployment = process.env.AZURE_OPENAI_DEPLOYMENT;
  const apiVersion = process.env.AZURE_OPENAI_API_VERSION || '2024-10-21';

  if (!endpoint || !apiKey || !deployment) return null;

  const url = `${endpoint.replace(/\/$/, '')}/openai/deployments/${deployment}/chat/completions?api-version=${apiVersion}`;

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'api-key': apiKey
    },
    body: JSON.stringify({
      messages: [
        { role: 'system', content: buildSystemPrompt(citations) },
        {
          role: 'user',
          content: `Create a JSON creative pack for this idea.\nIdea: ${payload.idea}\nAudience: ${payload.audience}\nTone: ${payload.tone}\nFormat: ${payload.format}\n\nReturn only valid JSON with these keys: heroConcept, tagline, story, socialPosts, visualDirection, interactionIdea, puzzle, imagePrompts, implementationNotes.`
        }
      ],
      temperature: 0.8,
      max_tokens: 1200,
      response_format: { type: 'json_object' }
    })
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Azure OpenAI error: ${response.status} ${text}`);
  }

  const data = await response.json();
  return JSON.parse(data.choices?.[0]?.message?.content || '{}');
}

function generateLocalCreativePack({ idea, audience, tone, format }, citations) {
  const citeText = citations.length ? ` Grounded by ${citations.map((c) => c.id).join(', ')}.` : '';
  const cleanIdea = idea.trim();

  return {
    heroConcept: `MuseIQ transforms “${cleanIdea}” into a guided creative universe for ${audience}.`,
    tagline: `Create ${tone.toLowerCase()} experiences from one simple spark.`,
    story: `A creator enters MuseIQ with a rough idea: ${cleanIdea}. The app studies the creative goal, audience, and trusted context, then turns it into a polished ${format.toLowerCase()} with a concept, narrative, design direction, and interactive twist.${citeText}`,
    socialPosts: [
      `Post 1: What if your rough idea could become a complete creative campaign in minutes? Meet MuseIQ Studio.`,
      `Post 2: From prompt to story, visuals, captions, and game ideas — one workspace for creators.`,
      `Post 3: Built with GitHub Copilot and grounded intelligence so creativity stays meaningful.`
    ],
    visualDirection: {
      mood: tone,
      palette: ['midnight violet', 'electric blue', 'soft lavender', 'warm white'],
      typography: 'Rounded modern headings with clean readable body text',
      layout: 'Glassmorphism cards, creator workspace panels, citation badges, and preview sections'
    },
    interactionIdea: `A “Creative Remix Wheel” lets users rotate between story, design, game, and campaign outputs while preserving the same grounded meaning.`,
    puzzle: `Creative Constraint Puzzle: Users must turn the idea into a 6-word tagline, a 3-scene story, and a single image prompt while keeping the same audience and tone.`,
    imagePrompts: [
      `A futuristic creative studio dashboard showing AI-generated story cards, design boards, and glowing idea nodes, ${tone.toLowerCase()} mood`,
      `A creator holding a spark of light that branches into stories, visuals, games, and social posts, cinematic digital art`,
      `A polished product mockup for MuseIQ Studio, Microsoft-inspired clean interface, creative workspace panels`
    ],
    implementationNotes: [
      'Use React for the creative workspace UI.',
      'Use Node/Express for generation APIs.',
      'Retrieve knowledge snippets before generation to simulate Foundry IQ-style grounding.',
      'Show citations beside generated outputs for transparency.',
      'Document GitHub Copilot prompts and debugging help in the repo.'
    ]
  };
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', app: 'MuseIQ Studio', timestamp: new Date().toISOString() });
});

app.get('/api/knowledge', async (_req, res, next) => {
  try {
    const kb = await readKnowledgeBase();
    res.json({ items: kb });
  } catch (error) {
    next(error);
  }
});

app.post('/api/generate', async (req, res, next) => {
  try {
    const payload = GenerateSchema.parse(req.body);
    const citations = await retrieveContext(payload);

    let creativePack = null;
    let mode = 'local-demo';

    try {
      creativePack = await generateWithAzureOpenAI(payload, citations);
      if (creativePack) mode = 'azure-openai';
    } catch (error) {
      console.warn('Azure generation failed, falling back to local generator:', error.message);
    }

    if (!creativePack) {
      creativePack = generateLocalCreativePack(payload, citations);
    }

    res.json({ mode, citations, creativePack });
  } catch (error) {
    next(error);
  }
});

app.use((error, _req, res, _next) => {
  if (error instanceof z.ZodError) {
    return res.status(400).json({ message: 'Invalid request', details: error.errors });
  }

  console.error(error);
  res.status(500).json({ message: 'Something went wrong', error: error.message });
});

app.listen(PORT, () => {
  console.log(`MuseIQ server running on http://localhost:${PORT}`);
});
