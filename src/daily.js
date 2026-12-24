// Personal daily route: one ~20-minute plan that ties the parts of the app together.
// Stops: review → lesson → chunks → speaking → reading or listening. Each stop is ticked off
// when the learner finishes that kind of activity anywhere in the app on that day.
import * as store from './store.js';
import { dueCount } from './review.js';
import { nextLessonForMe } from './progress.js';
import { situations } from './data/chunks.js';

function todayState(s) {
  const t = store.today();
  if (s.daily?.date !== t) s.daily = { date: t, done: {} };
  return s.daily;
}

// Called by the views when an activity is finished.
export function markDaily(kind) {
  store.update((s) => {
    todayState(s).done[kind] = Date.now();
  });
}

export function dailyDone() {
  const d = store.get().daily;
  return d?.date === store.today() ? d.done : {};
}

const dayNumber = () => Math.floor(new Date(store.today()).getTime() / 864e5);

function lessonStop(s) {
  if (!s.profile) return { kind: 'lesson', title: 'Seviyeni ölç', sub: 'Planın sana göre ayarlansın', href: '#test', min: 15 };
  const t = nextLessonForMe();
  if (!t) return { kind: 'lesson', title: 'Gramer dersi', sub: 'Dersler', href: '#lessons', min: 6 };
  return { kind: 'lesson', title: 'Ders', sub: `${t.level} · ${t.title}`, href: `#lesson--${t.id}`, min: 6 };
}

function chunkStop(s) {
  const learned = (id) => s.chunks?.[id]?.learned?.length || 0;
  const open = situations.filter((x) => learned(x.id) < x.chunks.length);
  const pool = open.length ? open : situations;
  const sit = pool[dayNumber() % pool.length];
  return { kind: 'chunk', title: 'Kalıplar', sub: sit.title, href: `#chunk--${sit.id}`, min: 3 };
}

// helpers: { scenario, text } picked by the home screen.
export function todayPlan({ scenario, text }) {
  const s = store.get();
  const due = dueCount();
  const stops = [
    due
      ? { kind: 'review', title: 'Tekrar', sub: `${due} kart seni bekliyor`, href: '#review', min: Math.min(6, Math.max(2, Math.round(due * 0.4))) }
      : { kind: 'games', title: 'Kelime oyunu', sub: 'Isınma: eşleştir, seç, yaz, söyle', href: '#game--ladder', min: 3 },
    lessonStop(s),
    chunkStop(s),
    dayNumber() % 3 === 2
      ? { kind: 'talk', title: 'Hikâye turu', sub: 'Aynı hikâyeyi üç kez, her seferinde daha akıcı', href: '#story', min: 5 }
      : { kind: 'talk', title: 'Konuşma', sub: scenario.title, href: `#chat--${scenario.id}`, min: 5 },
    dayNumber() % 2
      ? { kind: 'read', title: 'Sesli ders', sub: 'Kaldığın yerden dinle', href: '#listen', min: 3 }
      : { kind: 'read', title: 'Okuma', sub: `“${text.title}”`, href: `#read--${text.id}`, min: 3 },
  ];
  const done = dailyDone();
  // The review stop also counts a games round, and the other way round.
  const isDone = (k) => !!done[k] || (k === 'games' && !!done.review) || (k === 'review' && !!done.games && !dueCount());
  return stops.map((x) => ({ ...x, done: isDone(x.kind) }));
}
