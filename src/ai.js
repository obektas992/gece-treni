import Anthropic from '@anthropic-ai/sdk';
import { get } from './store.js';
import { turnSpec, feedbackSpec, lookupSpec, checkSpec, rateSpec, storySpec, translateSpec } from './prompts.js';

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

export async function chatTurn(scenario, history) {
  const spec = turnSpec(scenario, history, get().mistakes, get().comfort);
  // The partner speaks first; the API conversation starts with a user turn.
  const messages = [{ role: 'user', content: '(The learner walks up. Start the scene.)' }, ...spec.messages];
  return ask({ ...spec, messages });
}

export async function feedback(scenario, history) {
  return ask(feedbackSpec(scenario, history));
}

export async function lookup(word, sentence) {
  return ask(lookupSpec(word, sentence));
}

export async function checkAnswer(opts) {
  return ask(checkSpec(opts));
}

export async function rateSpeaking(items) {
  return ask(rateSpec(items));
}

export async function storyFeedback(prompt, texts) {
  return ask(storySpec(prompt, texts));
}

export async function translateWord(tr) {
  return ask(translateSpec(tr));
}
