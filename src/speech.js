import { get } from './store.js';
import { sentences, wait, pauseAfter } from './sentences.js';

const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
export const canListen = !!Recognition;

// Push-to-talk: start() while the button is held, stop() on release.
export function createListener({ onInterim, onFinal, onError }) {
  if (!Recognition) return null;
  let rec = null;
  let text = '';
  let interim = '';

  return {
    start() {
      text = '';
      interim = '';
      rec = new Recognition();
      rec.lang = 'en-US';
      rec.interimResults = true;
      rec.continuous = true;
      rec.onresult = (e) => {
        interim = '';
        for (let i = e.resultIndex; i < e.results.length; i++) {
          const r = e.results[i];
          if (r.isFinal) text += r[0].transcript + ' ';
          else interim += r[0].transcript;
        }
        onInterim((text + interim).trim());
      };
      rec.onerror = (e) => {
        if (e.error !== 'aborted' && e.error !== 'no-speech') onError?.(e.error);
      };
      rec.onend = () => {
        const final = (text + interim).trim();
        rec = null;
        onFinal(final);
      };
      rec.start();
    },
    stop() {
      rec?.stop();
    },
  };
}

let voice = null;
let trVoice = null;
function pickVoice() {
  const voices = speechSynthesis.getVoices();
  trVoice =
    voices.find((v) => /^tr/i.test(v.lang) && /natural|neural|premium|enhanced|google/i.test(v.name)) ||
    voices.find((v) => /^tr/i.test(v.lang)) ||
    null;
  voice =
    voices.find((v) => /en-(US|GB)/.test(v.lang) && /natural|neural|premium|enhanced|samantha|google/i.test(v.name)) ||
    voices.find((v) => /^en-(US|GB)/.test(v.lang)) ||
    voices.find((v) => v.lang.startsWith('en')) ||
    null;
}
if ('speechSynthesis' in window) {
  pickVoice();
  speechSynthesis.onvoiceschanged = pickVoice;
}

let run = 0;

function utter(text, rate, lang) {
  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(text);
    const v = lang === 'tr' ? trVoice : voice;
    u.lang = v?.lang || (lang === 'tr' ? 'tr-TR' : 'en-US');
    if (v) u.voice = v;
    u.rate = rate;
    u.onend = resolve;
    u.onerror = resolve;
    speechSynthesis.speak(u);
  });
}

// lang: 'en' (default) or 'tr'. English is read sentence by sentence with pauses;
// story: true reads even slower with longer pauses (reading texts).
export async function speak(text, { rate, lang = 'en', story = false } = {}) {
  if (!('speechSynthesis' in window) || !text) return;
  speechSynthesis.cancel();
  const my = ++run;
  let r = rate ?? get().speechRate;
  if (story && rate == null) r = Math.max(0.6, r - 0.07);
  const list = lang === 'en' ? sentences(text) : [text];
  for (let i = 0; i < list.length; i++) {
    if (my !== run) return;
    await utter(list[i], r, lang);
    if (i < list.length - 1 && my === run) await wait(pauseAfter(list[i], story));
  }
}

export function stopSpeaking() {
  run++;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}

export const ready = Promise.resolve();
