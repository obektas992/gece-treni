// Skill profile: levels, topic scores, strengths and weaknesses.
import * as store from './store.js';
import { topics, lessons, getTopic } from './data/grammar.js';
import { LEVELS } from './data/placement.js';

export const SKILLS = {
  speaking: 'Konuşma',
  listening: 'Dinleme',
  reading: 'Okuma',
  vocab: 'Kelime',
  grammar: 'Gramer',
};

const clamp = (n) => Math.max(0, Math.min(100, Math.round(n)));

// Six equal bands over 0-100: A1, A2, B1, B2, C1, C2.
export function levelOf(score) {
  return LEVELS[Math.min(LEVELS.length - 1, Math.floor((clamp(score) / 100) * LEVELS.length))];
}

export function overall(skills) {
  const v = Object.values(skills);
  return v.length ? v.reduce((a, b) => a + b, 0) / v.length : 0;
}

export function setTopic(id, score, weight = 1) {
  if (!getTopic(id)) return;
  store.update((s) => {
    const t = s.topics[id];
    const next = t ? t.score * (1 - 0.5 * weight) + score * 0.5 * weight : score;
    s.topics[id] = { score: clamp(next), seen: (t?.seen || 0) + 1, lastSeen: Date.now() };
  });
}

export function bumpTopic(id, delta) {
  if (!getTopic(id)) return;
  store.update((s) => {
    const t = s.topics[id] || { score: 50, seen: 0 };
    s.topics[id] = { score: clamp(t.score + delta), seen: t.seen + 1, lastSeen: Date.now() };
  });
}

// Move a skill a little toward new evidence (lessons, chats).
export function nudgeSkill(skill, score, weight = 0.15) {
  store.update((s) => {
    if (!s.profile) return;
    s.profile.skills[skill] = clamp(s.profile.skills[skill] * (1 - weight) + score * weight);
    s.profile.estimated = (s.profile.estimated || []).filter((k) => k !== skill);
    s.profile.level = levelOf(overall(s.profile.skills));
  });
}

export function saveProfile(skills, estimated) {
  store.update((s) => {
    s.profile = { skills, estimated, level: levelOf(overall(skills)), testedAt: Date.now() };
  });
}

// Topics sorted weakest first. Untested topics count as unknown and come after the weak ones.
export function topicRanking() {
  const t = store.get().topics;
  return topics
    .map((x) => ({ ...x, score: t[x.id]?.score ?? null }))
    .sort((a, b) => (a.score ?? 55) - (b.score ?? 55));
}

export function strengthsWeaknesses() {
  const p = store.get().profile;
  const out = { strong: [], weak: [] };
  if (!p) return out;
  const skills = Object.entries(p.skills).sort((a, b) => b[1] - a[1]);
  const avg = overall(p.skills);
  skills.forEach(([k, v]) => {
    if (v >= avg + 5) out.strong.push(SKILLS[k]);
    if (v <= avg - 5) out.weak.push(SKILLS[k]);
  });
  const ranked = topicRanking().filter((x) => x.score != null);
  ranked.filter((x) => x.score >= 75).slice(-3).reverse().forEach((x) => out.strong.push(x.title));
  ranked.filter((x) => x.score < 50).slice(0, 3).forEach((x) => out.weak.push(x.title));
  return out;
}

// The next lesson worth doing: weakest topic that has a lesson, skipping ones done in the last 2 days.
export function recommendedLesson() {
  const done = store.get().lessonsDone;
  const recent = (id) => done[id] && Date.now() - done[id].at < 2 * 864e5;
  const withLesson = topicRanking().filter((x) => lessons[x.id] && isUnlocked(x.id));
  return withLesson.find((x) => !recent(x.id) && !done[x.id]) || withLesson.find((x) => !recent(x.id)) || withLesson[0];
}

// ---------- lesson order and unlocking ----------
// Lessons run A1 → C2. A lesson opens when the one before it is passed (end-of-lesson exam ≥ 70%).
// Lessons below the level found by the placement test are open, and so is the first lesson of that level.
export const lessonOrder = () => topics.filter((t) => lessons[t.id]);

export function passed(id) {
  const d = store.get().lessonsDone[id];
  return !!(d && (d.passed || (d.passed === undefined && d.pct >= 70)));
}

export function isUnlocked(id) {
  const list = lessonOrder();
  const i = list.findIndex((t) => t.id === id);
  if (i <= 0 || passed(id)) return true;
  const lv = store.get().profile?.level;
  const li = lv ? LEVELS.indexOf(lv) : 0;
  const ti = LEVELS.indexOf(list[i].level);
  if (ti < li) return true;
  if (ti === li && list[i - 1].level !== list[i].level) return true;
  return passed(list[i - 1].id);
}

export function nextLesson(id) {
  const list = lessonOrder();
  return list[list.findIndex((t) => t.id === id) + 1] || null;
}

export function prevLesson(id) {
  const list = lessonOrder();
  return list[list.findIndex((t) => t.id === id) - 1] || null;
}

// The next lesson on the learner's own path: the first open, not yet passed lesson
// at or above their level. Falls back to the weakest-topic recommendation.
export function nextLessonForMe() {
  const lv = store.get().profile?.level;
  const li = lv ? LEVELS.indexOf(lv) : 0;
  return lessonOrder().find((t) => LEVELS.indexOf(t.level) >= li && isUnlocked(t.id) && !passed(t.id)) || recommendedLesson();
}
