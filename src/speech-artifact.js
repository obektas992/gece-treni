// Trial build: speech through the artifact's dictation and tts capabilities,
// with the browser's own speech synthesis as a fallback for speaking.
import { get } from './store.js';
import { sentences, wait, pauseAfter } from './sentences.js';

let dict = null;
let tts = null;
export let canListen = false;

let active = null; // current listener's callbacks

export const ready = (async () => {
  const use = window.claude?.use;
  if (!use) return;
  const timeout = new Promise((r) => setTimeout(() => r(null), 4000));
  [dict, tts] = await Promise.all([Promise.race([use('dictation'), timeout]), Promise.race([use('tts'), timeout])]);
  if (dict) {
    canListen = true;
    dict.onPartial(({ text }) => active?.partial(text));
    dict.onFinal(({ text }) => active?.final(text));
  }
})();

export function createListener({ onInterim, onFinal, onError }) {
  if (!dict) return null;
  let text = '';
  let guess = '';
  return {
    start() {
      text = '';
      guess = '';
      active = {
        partial: (t) => {
          guess = t;
          onInterim((text + ' ' + guess).trim());
        },
        final: (t) => {
          text = (text + ' ' + t).trim();
          guess = '';
          onInterim(text);
        },
      };
      // Must run straight from the press, with nothing awaited before it.
      dict.start().catch((e) => {
        active = null;
        onError?.(e?.code === 'not_granted' ? 'not-allowed' : 'failed');
      });
    },
    async stop() {
      try {
        await dict.stop();
      } catch {
        /* already stopped */
      }
      const out = (text + ' ' + guess).trim();
      active = null;
      onFinal(out);
    },
  };
}

function browserSpeak(text, rate, lang) {
  if (!('speechSynthesis' in window)) return Promise.resolve();
  speechSynthesis.cancel();
  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang === 'tr' ? 'tr-TR' : 'en-US';
    u.rate = rate;
    u.onend = resolve;
    u.onerror = resolve;
    speechSynthesis.speak(u);
  });
}

let run = 0;

// lang: 'en' (default) or 'tr'. English is read sentence by sentence with pauses;
// story: true reads even slower with longer pauses (reading texts).
export async function speak(text, { rate, lang = 'en', story = false } = {}) {
  if (!text) return;
  const my = ++run;
  let r = rate ?? get().speechRate;
  if (story && rate == null) r -= 0.07;
  r = Math.min(1.5, Math.max(0.6, r));
  const list = lang === 'en' ? sentences(text) : [text];
  for (let i = 0; i < list.length; i++) {
    if (my !== run) return;
    if (tts) await tts.speak(list[i], { rate: r, language: lang, voice: 'airy' }).catch(() => {});
    else await browserSpeak(list[i], r, lang);
    if (i < list.length - 1 && my === run) await wait(pauseAfter(list[i], story));
  }
}

export function stopSpeaking() {
  run++;
  try {
    tts?.stop();
  } catch {
    /* nothing playing */
  }
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}
