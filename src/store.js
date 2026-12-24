// Local storage helpers. Everything stays on the phone.
const KEY = 'ip:v1';

const defaults = {
  apiKey: '',
  speechRate: 0.82,
  streakDays: [],          // ISO dates the user practised
  completed: {},           // scenarioId -> { times, lastScore }
  marked: {},              // word -> { word, meaning, example, source, addedAt, seen, correct }
  mistakes: [],            // { original, better, note, scenarioId, at }
  readProgress: {},        // textId -> { done: bool }
  lookups: {},             // cached online lookups: word -> { meaning, example }
  profile: null,           // { level, testedAt, skills: {speaking, listening, reading, vocab, grammar}, estimated: [skill] }
  topics: {},              // grammar topicId -> { score 0-100, seen, lastSeen }
  lessonsDone: {},         // topicId -> { at, pct, times, passed, best }
  // Comfortable speaking: help after N seconds of silence (0 = off), corrections only at the end,
  // a slower and more patient partner, hidden chat timer.
  comfort: { help: 10, endFix: false, patient: false, hideTimer: false },
};

let state = load();

function load() {
  try {
    const s = { ...defaults, ...JSON.parse(localStorage.getItem(KEY) || '{}') };
    // v2: learners found 0.95 too fast; move old defaults to the calmer pace once.
    if (!s.rateV2) {
      if (s.speechRate >= 0.9) s.speechRate = 0.82;
      if (s.listen?.rate >= 0.9) s.listen.rate = 0.82;
      s.rateV2 = true;
    }
    return s;
  } catch {
    return { ...defaults };
  }
}

export function get() {
  return state;
}

export function update(fn) {
  fn(state);
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage unavailable: keep in memory for this visit */
  }
}

export function today() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function markPractice() {
  update((s) => {
    const t = today();
    if (!s.streakDays.includes(t)) s.streakDays.push(t);
    s.streakDays = s.streakDays.slice(-60);
  });
}

export function streak() {
  const days = new Set(state.streakDays);
  let n = 0;
  const d = new Date();
  // Today not practised yet still keeps yesterday's streak alive.
  if (!days.has(fmt(d))) d.setDate(d.getDate() - 1);
  while (days.has(fmt(d))) {
    n++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

function fmt(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function markWord(entry) {
  update((s) => {
    const k = entry.word.toLowerCase();
    if (!s.marked[k]) s.marked[k] = { seen: 0, correct: 0, addedAt: Date.now(), ...entry };
    else Object.assign(s.marked[k], entry);
  });
}

export function unmarkWord(word) {
  update((s) => {
    delete s.marked[word.toLowerCase()];
  });
}

export function isMarked(word) {
  return !!state.marked[word.toLowerCase()];
}
