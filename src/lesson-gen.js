// Extra practice and the end-of-lesson exam, built from a lesson's own examples and common mistakes.
// New item types next to the written ones (choice, gap, order, tr):
//   listen: hear an English sentence, pick its Turkish meaning
//   pick:   which sentence is correct?
//   match:  match three sentences with their meanings
//   fix:    rewrite a wrong sentence correctly
import { shuffle } from './ui.js';

// Easy to hard: recognise first, then produce.
export const LEVEL_OF = { listen: 0, pick: 1, choice: 2, match: 3, gap: 4, order: 5, fix: 6, tr: 7 };
export const byLevel = (a, b) => LEVEL_OF[a.t] - LEVEL_OF[b.t];

const words = (s) => s.replace(/[.!?]+$/, '').split(/\s+/);

function listenItem(L, [en, tr]) {
  const others = shuffle(L.examples.filter((e) => e[1] !== tr)).slice(0, 2).map((e) => e[1]);
  const opts = shuffle([tr, ...others]);
  return { t: 'listen', say: en, opts, a: opts.indexOf(tr), why: `“${en}” → ${tr}` };
}

function pickItem(m) {
  const opts = shuffle([m.right, m.wrong]);
  return { t: 'pick', opts, a: opts.indexOf(m.right), why: m.note || `Doğrusu: ${m.right}` };
}

const fixItem = (m) => ({ t: 'fix', wrong: m.wrong, a: [m.right], why: m.note || '' });

function buildItem([en, tr]) {
  return { t: 'order', words: shuffle(words(en)), a: en.replace(/[.!?]+$/, ''), why: tr, built: true };
}

const buildable = (L) => L.examples.filter(([en]) => {
  const n = words(en).length;
  return n >= 4 && n <= 10;
});

// Practice after the lesson: the written exercises plus new kinds, sorted easy to hard.
export function practiceSet(L) {
  const ex = shuffle(L.examples);
  const out = [...L.exercises];
  ex.slice(0, 2).forEach((e) => out.push(listenItem(L, e)));
  L.mistakes.slice(0, 2).forEach((m) => out.push(pickItem(m)));
  if (L.examples.length >= 3) out.push({ t: 'match', pairs: ex.slice(0, 3), why: 'Cümleleri anlamlarıyla eşleştirdin.' });
  const b = shuffle(buildable(L))[0];
  if (b) out.push(buildItem(b));
  if (L.mistakes[2] || L.mistakes[0]) out.push(fixItem(L.mistakes[2] || L.mistakes[0]));
  return out.sort(byLevel);
}

// End-of-lesson exam: 10 questions that can be checked on the phone (no internet needed).
export const EXAM_SIZE = 10;
export const PASS = 70;

export function examSet(L) {
  const pools = {
    choice: shuffle(L.exercises.filter((x) => x.t === 'choice')),
    listen: shuffle(L.examples).map((e) => listenItem(L, e)),
    pick: shuffle(L.mistakes).map(pickItem),
    gap: shuffle(L.exercises.filter((x) => x.t === 'gap')),
    order: shuffle([...L.exercises.filter((x) => x.t === 'order'), ...buildable(L).map(buildItem)]),
    fix: shuffle(L.mistakes).map(fixItem),
  };
  const kinds = ['choice', 'listen', 'pick', 'gap', 'order', 'fix'];
  const out = [];
  for (let round = 0; out.length < EXAM_SIZE && round < 10; round++) {
    for (const k of kinds) {
      if (out.length >= EXAM_SIZE) break;
      const item = pools[k][round];
      if (item) out.push(item);
    }
  }
  return out.sort(byLevel);
}
