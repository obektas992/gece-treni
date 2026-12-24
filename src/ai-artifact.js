// Trial build that runs inside a Claude artifact: Claude is reached through the page's
// `sample` capability, so no API key is needed.
import { get } from './store.js';
import { turnSpec, feedbackSpec, lookupSpec, checkSpec, rateSpec, storySpec, translateSpec } from './prompts.js';

export class NoKeyError extends Error {}

let samplePromise = null;
function sampler() {
  samplePromise ||= window.claude?.use ? window.claude.use('sample') : Promise.resolve(null);
  return samplePromise;
}

async function ask({ system, messages, schema, tier = 'default' }) {
  const sample = await sampler();
  if (!sample) throw new Error('Bu görünümde Claude’a ulaşılamıyor. Sayfayı Claude içinde aç.');
  const instructions = `${system}\n\nAnswer with only a JSON object matching this JSON schema, no other text:\n${JSON.stringify(schema)}`;
  const convo = messages.map((m) => ({ role: m.role, content: m.content }));
  // sample is memoryless: put the instructions in the first user turn.
  if (convo.length && convo[0].role === 'user') convo[0] = { role: 'user', content: `${instructions}\n\n---\n\n${convo[0].content}` };
  else convo.unshift({ role: 'user', content: `${instructions}\n\n---\n\n(The conversation starts below.)` }, { role: 'assistant', content: 'Understood.' });
  try {
    return await sample.json(convo, { modelTier: tier, cache: false });
  } catch (e) {
    if (e?.code === 'rate_limited') throw new Error('Kısa bir süre çok istek gitti. Biraz bekleyip tekrar dene.');
    if (e?.code === 'not_granted') throw new Error('Claude’a erişim izni verilmedi. Sayfayı yenileyip izin verebilirsin.');
    throw new Error(e?.message || 'Yanıt alınamadı.');
  }
}

export async function chatTurn(scenario, history) {
  const spec = turnSpec(scenario, history, get().mistakes, get().comfort);
  // The API needs the first message from the user; the partner speaks first here.
  const messages = [{ role: 'user', content: '(The learner walks up. Start the scene.)' }, ...spec.messages];
  return ask({ ...spec, messages });
}

export async function feedback(scenario, history) {
  return ask({ ...feedbackSpec(scenario, history), tier: 'complex' });
}

export async function lookup(word, sentence) {
  return ask(lookupSpec(word, sentence));
}

export async function checkAnswer(opts) {
  return ask(checkSpec(opts));
}

export async function rateSpeaking(items) {
  return ask({ ...rateSpec(items), tier: 'complex' });
}

export async function storyFeedback(prompt, texts) {
  return ask({ ...storySpec(prompt, texts), tier: 'complex' });
}

export async function translateWord(tr) {
  return ask(translateSpec(tr));
}
