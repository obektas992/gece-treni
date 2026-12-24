// Audio lessons: every grammar lesson read aloud, Turkish narration with English examples.
// "Baştan sona dinle" plays the whole curriculum in order, A1 to C2, and remembers where you stopped.
import { app, esc, $, $$, md, topbar } from './ui.js';
import { icon } from './icons.js';
import { speak, stopSpeaking } from './speech.js';
import { markDaily } from './daily.js';
import * as store from './store.js';
import { units, topics, lessons, getTopic } from './data/grammar.js';

const playable = () => topics.filter((t) => lessons[t.id]);
const TR_WORDS = /\b(fiil|fiilin|hal|zaman|sonra|belliyse|ve|ile)\b/i;
const isEnglish = (s) => /[a-z]/i.test(s) && !/[çğıöşüÇĞİÖŞÜ]/.test(s) && !TR_WORDS.test(s);

// Turkish text that may hold **English** parts: split so each part is read in its own language.
function mixed(text) {
  const parts = [];
  text
    .replace(/→/g, ', ')
    .split(/\*\*(.+?)\*\*/)
    .forEach((seg, i) => {
      const clean = seg.replace(/["“”]/g, '').trim();
      if (!clean || !/[\p{L}\d]/u.test(clean)) return;
      parts.push({ text: clean, lang: i % 2 && isEnglish(clean) ? 'en' : 'tr' });
    });
  return parts;
}

const tr = (text) => ({ text, lang: 'tr' });
const en = (text) => ({ text, lang: 'en' });

// One lesson as a list of lines; each line is one or more spoken parts.
export function lessonScript(id) {
  const L = lessons[id];
  const T = getTopic(id);
  const lines = [];
  const add = (kind, parts, show, html) => lines.push({ kind, parts, show: show ?? parts.map((p) => p.text).join(' '), html });
  add('title', [tr(`${T.level} seviyesi. ${T.title.replace(/\s*\(([^)]*)\)/, ': $1')}.`)], `${T.level} · ${T.title}`);
  add('head', [tr('Önce kısa bir konuşma dinleyelim.')]);
  L.scene.forEach(([who, line]) => add('scene', [en(line)], `${who}: ${line}`));
  add('head', [tr('Şimdi konuyu anlatalım.')]);
  L.explain.forEach((p) => add('explain', mixed(p), p.replace(/\*\*/g, ''), md(p)));
  if (L.mistakes.length) {
    add('head', [tr('Sık yapılan hatalar.')]);
    L.mistakes.forEach((m) =>
      add('mistake', [tr('Yanlış:'), en(m.wrong), tr('Doğrusu:'), en(m.right), ...(m.note ? mixed(m.note) : [])], '', `<span class="tl-wrong">✗ ${esc(m.wrong)}</span><span class="tl-right">✓ ${esc(m.right)}</span>${m.note ? `<span class="tl-note">${md(m.note)}</span>` : ''}`)
    );
  }
  add('head', [tr('Örnek cümleler. Önce İngilizcesini, sonra Türkçesini dinle.')]);
  L.examples.forEach(([e, t]) => add('example', [en(e), tr(t)], `${e} · ${t}`));
  add('head', [tr(`${T.title.replace(/\s*\(([^)]*)\)/, ': $1')} dersi bitti.`)], 'Ders bitti');
  return lines;
}

const SPEEDS = [0.7, 0.82, 0.95];

// Stop the audio whenever we leave the player.
let current = null;
window.addEventListener('hashchange', () => {
  if (current && !location.hash.startsWith('#listen')) current.stop();
});

export function listenView(arg) {
  current?.stop();
  const s = store.get();
  const list = playable();
  const startId = arg && getTopic(arg) ? arg : s.listen?.id && getTopic(s.listen.id) ? s.listen.id : list[0].id;
  const st = {
    idx: Math.max(0, list.findIndex((t) => t.id === startId)),
    line: arg ? 0 : s.listen?.id === startId ? s.listen.line || 0 : 0,
    playing: false,
    run: 0,
    auto: s.listen?.auto ?? true,
    rate: SPEEDS.includes(s.listen?.rate) ? s.listen.rate : 0.82,
  };
  let lines = [];

  const save = () =>
    store.update((d) => {
      d.listen = { id: list[st.idx].id, line: st.line, auto: st.auto, rate: st.rate, heard: d.listen?.heard || {} };
    });

  function stop() {
    st.run++;
    st.playing = false;
    stopSpeaking();
  }
  current = { stop };

  async function play() {
    const my = ++st.run;
    st.playing = true;
    paintControls();
    while (my === st.run) {
      if (st.line >= lines.length) {
        store.update((d) => {
          d.listen = d.listen || {};
          d.listen.heard = { ...(d.listen.heard || {}), [list[st.idx].id]: Date.now() };
        });
        markDaily('read');
        if (!st.auto || st.idx >= list.length - 1) {
          st.playing = false;
          st.line = 0;
          save();
          render();
          return;
        }
        st.idx++;
        st.line = 0;
        save();
        render(true);
        await new Promise((r) => setTimeout(r, 700));
        continue;
      }
      highlight();
      save();
      for (const p of lines[st.line].parts) {
        if (my !== st.run) return;
        await speak(p.text, { rate: p.lang === 'tr' ? st.rate + 0.05 : st.rate, lang: p.lang });
      }
      if (my !== st.run) return;
      await new Promise((r) => setTimeout(r, lines[st.line].kind === 'head' ? 250 : 450));
      if (my !== st.run) return;
      st.line++;
    }
  }

  function toggle() {
    if (st.playing) {
      stop();
      paintControls();
    } else play();
  }

  function jumpTopic(d) {
    const was = st.playing;
    stop();
    st.idx = Math.min(list.length - 1, Math.max(0, st.idx + d));
    st.line = 0;
    save();
    render();
    if (was) play();
  }

  function highlight() {
    $$('.tl-line').forEach((el, i) => el.classList.toggle('now', i === st.line));
    const el = $(`.tl-line[data-i="${st.line}"]`);
    el?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    const pct = lines.length ? Math.round((st.line / lines.length) * 100) : 0;
    const bar = $('#lp-bar');
    if (bar) bar.style.width = pct + '%';
    const now = $('#lp-now');
    if (now) now.textContent = `${list[st.idx].level} · ${list[st.idx].title} · %${pct}`;
  }

  function paintControls() {
    const b = $('#lp-play');
    if (!b) return;
    b.innerHTML = st.playing ? icon.stop : icon.play;
    b.setAttribute('aria-label', st.playing ? 'Durdur' : 'Dinle');
  }

  function render(keepPlaying = false) {
    const T = list[st.idx];
    lines = lessonScript(T.id);
    if (st.line >= lines.length) st.line = 0;
    const heard = store.get().listen?.heard || {};
    app.innerHTML = `<main class="screen listen">
      ${topbar('Sesli ders', `${T.level} · ${st.idx + 1}/${list.length}`, '#lessons')}
      <div class="ticket mini"><div class="ticket-top">
        <div class="mono ticket-meta"><span>${esc(units.find((u) => u.id === T.unit)?.title || '')}</span><span>${T.level}</span></div>
        <h2>${esc(T.title)}</h2>
        <div class="lp-track"><i id="lp-bar"></i></div>
      </div></div>
      <div class="lp-dock"><div class="lp-now mono small" id="lp-now"></div><div class="lp-controls">
        <button class="round-btn" id="lp-prev" aria-label="Önceki ders" ${st.idx === 0 ? 'disabled' : ''}>${icon.back}</button>
        <button class="round-btn accent big" id="lp-play"></button>
        <button class="round-btn" id="lp-next" aria-label="Sonraki ders" ${st.idx === list.length - 1 ? 'disabled' : ''}><span class="flip">${icon.back}</span></button>
      </div></div>
      <div class="lp-opts">
        <div class="seg">${SPEEDS.map((r) => `<button class="${r === st.rate ? 'on' : ''}" data-rate="${r}">${r === 0.7 ? 'Yavaş' : r === 0.82 ? 'Normal' : 'Hızlı'}</button>`).join('')}</div>
        <label class="lp-auto"><input type="checkbox" id="lp-auto" ${st.auto ? 'checked' : ''}><span>Sonraki derse geç</span></label>
      </div>
      <div class="transcript">${lines
        .map(
          (l, i) =>
            `<button class="tl-line k-${l.kind} ${i === st.line ? 'now' : ''}" data-i="${i}">${l.html || (l.kind === 'scene' || l.kind === 'example' ? `<span class="tl-en">${esc(l.show)}</span>` : esc(l.show))}</button>`
        )
        .join('')}</div>
      <a class="link-btn center" href="#lesson--${T.id}">${icon.book}<span>Bu dersin alıştırmalarına geç</span></a>
      <details class="lp-list"><summary class="mono small">TÜM SESLİ DERSLER</summary>
        ${units
          .map(
            (u) => `<div class="unit-head"><span class="mono accent-text">${u.id}</span><span>${esc(u.title)}</span></div>
          ${list
            .filter((t) => t.unit === u.id)
            .map((t) => `<a class="lesson-row ${t.id === T.id ? 'now' : ''}" href="#listen--${t.id}"><span class="ldot ${heard[t.id] ? 'done' : ''}"></span><span class="grow"><span class="lr-title">${esc(t.title)}</span></span>${icon.play}</a>`)
            .join('')}`
          )
          .join('')}
      </details>
      <div class="nav-space"></div>
    </main>`;
    paintControls();
    highlight();
    $('#lp-play').onclick = toggle;
    $('#lp-prev').onclick = () => jumpTopic(-1);
    $('#lp-next').onclick = () => jumpTopic(1);
    $$('[data-rate]').forEach(
      (b) =>
        (b.onclick = () => {
          st.rate = +b.dataset.rate;
          $$('[data-rate]').forEach((x) => x.classList.toggle('on', x === b));
          save();
        })
    );
    $('#lp-auto').onchange = (e) => {
      st.auto = e.target.checked;
      save();
    };
    $$('.tl-line').forEach(
      (b) =>
        (b.onclick = () => {
          stop();
          st.line = +b.dataset.i;
          play();
        })
    );
    if (keepPlaying) {
      st.playing = true;
      paintControls();
    }
  }

  render();
  // Opening a specific lesson starts it right away (the tap counts as the user gesture for audio).
  if (arg) play();
  return stop;
}

// Where the "listen from start" card should continue.
export function listenResume() {
  const s = store.get();
  const T = s.listen?.id && getTopic(s.listen.id);
  return T ? { id: T.id, title: T.title, level: T.level, heard: Object.keys(s.listen.heard || {}).length } : null;
}
