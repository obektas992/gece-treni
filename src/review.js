// Spaced review: words, chat mistakes, phrases and finished grammar topics come back
// after 1, 3, 7, 14 and 30 days. The learner recalls the English from a Turkish cue.
import * as store from './store.js';
import { lessons, getTopic } from './data/grammar.js';

export const INTERVALS = [1, 3, 7, 14, 30]; // days, by box
const DAY = 864e5;

function startOfDay(t = Date.now()) {
  const d = new Date(t);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

// Bring every source into the review deck. Existing cards keep their schedule.
export function sync() {
  store.update((s) => {
    s.review ||= {};
    const add = (id, card) => {
      if (!s.review[id]) s.review[id] = { ...card, box: 0, due: 0, reps: 0, added: Date.now() };
    };
    Object.values(s.marked).forEach((w) => {
      if (w.meaning) add(`w:${w.word.toLowerCase()}`, { kind: 'word', tr: w.meaning, en: w.word, ex: w.example || '' });
    });
    s.mistakes.forEach((m) => {
      if (m.better && m.original) add(`m:${m.better.toLowerCase()}`, { kind: 'mistake', tr: m.note_tr || m.note || '', en: m.better, wrong: m.original, topic: m.topic });
    });
    Object.keys(s.lessonsDone).forEach((id) => {
      if (lessons[id]) add(`t:${id}`, { kind: 'topic', topic: id, en: getTopic(id)?.title || id, tr: '' });
    });
    // A card whose source was deleted goes too.
    Object.keys(s.review).forEach((k) => {
      if (k.startsWith('w:') && !s.marked[k.slice(2)]) delete s.review[k];
    });
  });
}

export function addPhrase(p) {
  store.update((s) => {
    s.review ||= {};
    const id = `p:${p.en.toLowerCase()}`;
    if (!s.review[id]) s.review[id] = { kind: 'phrase', tr: p.tr, en: p.en, ex: p.ex || '', box: 0, due: 0, reps: 0, added: Date.now() };
  });
}

export function dueCards(limit = 15) {
  const now = Date.now();
  const all = Object.entries(store.get().review || {}).map(([id, c]) => ({ id, ...c }));
  const due = all.filter((c) => c.due <= now);
  // Old cards that are due first (they are at risk of being forgotten), then new ones.
  due.sort((a, b) => (a.reps === 0) - (b.reps === 0) || a.due - b.due);
  return due.slice(0, limit);
}

export const dueCount = () => {
  const now = Date.now();
  return Object.values(store.get().review || {}).filter((c) => c.due <= now).length;
};

// A recall finished in a session: right moves the card up a box, wrong sends it back to the start.
export function grade(id, ok) {
  store.update((s) => {
    const c = s.review[id];
    if (!c) return;
    c.reps++;
    c.last = Date.now();
    if (ok) {
      c.box = Math.min(INTERVALS.length, c.box + 1);
      c.due = startOfDay() + INTERVALS[c.box - 1] * DAY + 4 * 3600e3; // early morning of the due day
    } else {
      c.box = 0;
      c.due = startOfDay() + DAY;
    }
  });
}

export function nextLabel(box) {
  if (box >= INTERVALS.length) return '30 gün sonra';
  return `${INTERVALS[box]} gün sonra`;
}

// For a topic card: one exercise from the finished lesson that can be checked on the spot.
export function topicExercise(topicId) {
  const ex = (lessons[topicId]?.exercises || []).filter((x) => x.t === 'choice' || x.t === 'gap' || x.t === 'tr');
  return ex[Math.floor(Math.random() * ex.length)];
}
