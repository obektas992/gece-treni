import Anthropic from '@anthropic-ai/sdk';
import { get } from './store.js';

const MODEL = 'claude-opus-5-5';

function client() {
  const key = get().apiKey;
  if (!key) throw new NoKeyError();
  // Personal app: the key is the user's own and never leaves their phone except to the API.
  return new Anthropic({ apiKey: key, dangerouslyAllowBrowser: true });
}

export class NoKeyError extends Error {
  constructor() {
    super('API anahtarı yok');
  }
}

async function ask({ system, messages, schema, effort = 'low', maxTokens = 4000 }) {
  const res = await client().beta.messages.create({
    model: MODEL,
    max_tokens: maxTokens,
    system,
    messages,
    betas: ['server-side-fallback-2026-07-01'],
    fallbacks: 'default',
    output_config: { effort, format: { type: 'json_schema', schema } },
  });
  if (res.stop_reason === 'refusal') throw new Error('Yanıt alınamadı. Farklı söylemeyi dene.');
  if (res.stop_reason === 'max_tokens') throw new Error('Yanıt yarıda kaldı. Tekrar dene.');
  const text = res.content.find((b) => b.type === 'text');
  if (!text) throw new Error('Boş yanıt geldi.');
  return JSON.parse(text.text);
}

const PROFILE = `The learner is a Turkish native speaker at about B1 level who hasn't practised for a long time. They read well but freeze when speaking. They want practical, everyday English.`;

const turnSchema = {
  type: 'object',
  additionalProperties: false,
  required: ['reply', 'better', 'note_tr', 'goals_done', 'hint', 'finished'],
  properties: {
    reply: { type: 'string', description: "Your next line in character, spoken English." },
    better: { type: 'string', description: "A more natural version of the learner's last line, or empty string if it was already natural." },
    note_tr: { type: 'string', description: 'Very short Turkish explanation of the correction, or empty string.' },
    goals_done: { type: 'array', items: { type: 'integer' }, description: 'Zero-based indices of all goals the learner has completed so far.' },
    hint: { type: 'string', description: 'One short example line the learner could say next.' },
    finished: { type: 'boolean', description: 'True when the conversation has reached a natural end.' },
  },
};

export async function chatTurn(scenario, history) {
  const recent = get().mistakes.slice(-6).map((m) => `- "${m.original}" → "${m.better}"`).join('\n');
  const system = `You are role-playing ${scenario.partner.name}, ${scenario.partner.role}. Stay in character.
${PROFILE}

Scene: ${scenario.brief}
The learner's goals (by index): ${scenario.goals.map((g, i) => `${i}: ${g}`).join('; ')}.

How to talk:
- Reply like a real person in this situation: 1 to 2 short sentences, everyday spoken English, at about B1 level.
- Keep the conversation moving so the learner can complete the goals, one at a time. Ask a question when it helps them speak.
- The learner's lines come from speech recognition, so ignore missing punctuation and small transcription slips.
- If the learner writes in Turkish or seems stuck, stay in character but make your next question simpler.
- Do not correct them inside your reply. Corrections go only in "better" and "note_tr", and only for real mistakes or clearly unnatural phrasing.
- Set "finished" to true once all goals are done and you have said a natural goodbye, or if the learner says goodbye.
${recent ? `\nThe learner made these mistakes in earlier sessions. When it fits naturally, create a chance for them to use the correct form again:\n${recent}` : ''}`;

  const messages = history.map((m) => ({ role: m.role, content: m.text }));
  return ask({ system, messages, schema: turnSchema });
}

const feedbackSchema = {
  type: 'object',
  additionalProperties: false,
  required: ['summary_tr', 'strengths_tr', 'corrections', 'new_phrases', 'score', 'next_tip_tr'],
  properties: {
    summary_tr: { type: 'string', description: 'Two sentences in Turkish summarising how the learner did, warm and honest.' },
    strengths_tr: { type: 'array', items: { type: 'string' }, description: 'Up to 3 things they did well, in Turkish.' },
    corrections: {
      type: 'array',
      description: 'Up to 4 of the most useful corrections from their lines.',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['original', 'better', 'note_tr'],
        properties: { original: { type: 'string' }, better: { type: 'string' }, note_tr: { type: 'string' } },
      },
    },
    new_phrases: {
      type: 'array',
      description: 'Up to 4 useful phrases for this situation they could learn next.',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['en', 'tr'],
        properties: { en: { type: 'string' }, tr: { type: 'string' } },
      },
    },
    score: { type: 'integer', description: 'Overall speaking score from 1 to 5.' },
    next_tip_tr: { type: 'string', description: 'One concrete tip in Turkish for the next conversation.' },
  },
};

export async function feedback(scenario, history) {
  const transcript = history
    .map((m) => `${m.role === 'user' ? 'Learner' : scenario.partner.name}: ${m.text}`)
    .join('\n');
  const system = `You are a kind, practical English speaking coach. ${PROFILE}
Give feedback on a role-play conversation. Focus on what will help them speak more naturally in real life. Write Turkish explanations simply. Never invent lines the learner didn't say.`;
  return ask({
    system,
    messages: [{ role: 'user', content: `Scenario: ${scenario.title} (${scenario.brief})\nGoals: ${scenario.goals.join('; ')}\n\nTranscript:\n${transcript}` }],
    schema: feedbackSchema,
    effort: 'medium',
    maxTokens: 8000,
  });
}

const lookupSchema = {
  type: 'object',
  additionalProperties: false,
  required: ['meaning_tr', 'example'],
  properties: {
    meaning_tr: { type: 'string', description: 'Short Turkish meaning as used in this sentence.' },
    example: { type: 'string', description: 'A short, simple English example sentence.' },
  },
};

export async function lookup(word, sentence) {
  return ask({
    system: 'You are a concise English-Turkish dictionary for a B1 learner.',
    messages: [{ role: 'user', content: `Word: "${word}"\nSentence: "${sentence}"` }],
    schema: lookupSchema,
    maxTokens: 2000,
  });
}
