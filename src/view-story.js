// Story round (4/3/2 style): tell the same story three times in 2:00, 1:30 and 1:00.
// Each round shows words per minute and long pauses; corrections come only at the end.
import { app, esc, $, $$, go, toast, errorText, topbar, aiReady } from './ui.js';
import { icon } from './icons.js';
import { canListen, createListener, speak, stopSpeaking } from './speech.js';
import { storyFeedback } from './ai.js';
import { markDaily } from './daily.js';
import * as store from './store.js';
import { bumpTopic, nudgeSkill } from './progress.js';

export const STORY_TOPICS = [
  { id: 'yesterday', tr: 'Dünkü günün', en: 'Tell me about your day yesterday.' },
  { id: 'place', tr: 'En sevdiğin yer', en: 'Describe your favourite place.' },
  { id: 'work', tr: 'İşin ya da okulun', en: 'Tell me about your work or school.' },
  { id: 'film', tr: 'Son izlediğin film ya da dizi', en: 'Tell me about a film or series you watched recently.' },
  { id: 'trip', tr: 'Unutamadığın bir yolculuk', en: 'Tell me about a trip you will never forget.' },
  { id: 'weekend', tr: 'Hafta sonu planın', en: 'What are your plans for the weekend?' },
  { id: 'friend', tr: 'Bir arkadaşını tanıt', en: 'Tell me about a good friend of yours.' },
  { id: 'city', tr: 'Yaşadığın şehir', en: 'Describe the city where you live.' },
];

const ROUNDS = [120, 90, 60];
const PREP = 45;
const PAUSE_MS = 2000;
const CHUNKS = ['Let me think…', 'The thing is,…', 'Anyway,…', 'What I mean is…', 'After that,…'];

const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.max(0, s) % 60).padStart(2, '0')}`;

export function storyListView() {
  const hist = store.get().fluency || [];
  app.innerHTML = `<main class="screen">
    ${topbar('Hikâye turu', '2:00 · 1:30 · 1:00', '#talk')}
    <section class="stamp"><div class="mono label dark">NASIL ÇALIŞIR</div>
      <p>Bir konu seç, 45 saniye hazırlan. Sonra aynı şeyi üç kez anlat: önce 2 dakikada, sonra 1,5, en son 1 dakikada. Her turda biraz daha hızlı ve daha az duraksayarak konuşursun. Düzeltmeler en sonda gelir, konuşurken kimse seni kesmez.</p></section>
    ${!canListen ? '<div class="row-card warn"><div class="row-text">Bu tarayıcıda ses tanıma yok. Hikâye turu için mikrofon gerekiyor; telefonda Chrome ya da Safari ile dene.</div></div>' : ''}
    <div class="sec-list">${STORY_TOPICS.map((t) => `<a class="topic-line" href="#story--${t.id}"><span class="grow">${esc(t.tr)}</span>${icon.chevron}</a>`).join('')}</div>
    ${hist.length ? `<p class="muted small">Son tur: ${hist[hist.length - 1].rounds.map((r) => `${r.wpm} kelime/dk`).join(' → ')}</p>` : ''}
  </main>`;
}

export function storyView(id) {
  const topic = STORY_TOPICS.find((t) => t.id === id);
  if (!topic) return go('#story');
  const st = { round: -1, text: '', results: [], timer: null, listening: false };
  let listener = null;

  function frame(inner) {
    app.innerHTML = `<main class="screen story">
      ${topbar(topic.tr, st.round < 0 ? 'HAZIRLIK' : `TUR ${st.round + 1}/3 · ${mmss(ROUNDS[st.round])}`, '#story')}
      <div class="steps">${[0, 1, 2, 3].map((i) => `<span class="${i < st.round + 1 ? 'done' : i === st.round + 1 ? 'now' : ''}"></span>`).join('')}</div>
      ${inner}
    </main>`;
  }

  // ----- preparation -----
  function prep() {
    let left = PREP;
    frame(`<div class="q-card col"><div class="mono label dark">KONU</div><p class="q-en">${esc(topic.en)}</p><button class="round-btn sm" id="say" aria-label="Dinle">${icon.speaker}</button></div>
      <div class="clock" id="clock">${mmss(left)}</div>
      <p class="muted small center-text">Ne anlatacağını düşün. İstersen Türkçe birkaç not al; konuşurken bakabilirsin.</p>
      <textarea class="voice-text" id="notes" rows="3" placeholder="Notların (isteğe bağlı)"></textarea>
      <div class="chunks"><span class="mono label">TAKILIRSAN</span>${CHUNKS.map((c) => `<span class="chunk">${esc(c)}</span>`).join('')}</div>
      <button class="btn-accent wide" id="go">${icon.mic}Hazırım, 1. turu başlat</button>`);
    $('#say').onclick = () => speak(topic.en);
    st.timer = setInterval(() => {
      left--;
      if ($('#clock')) $('#clock').textContent = mmss(left);
      if (left <= 0) {
        clearInterval(st.timer);
        $('#clock')?.classList.add('done');
      }
    }, 1000);
    $('#go').onclick = () => {
      st.notes = $('#notes').value;
      clearInterval(st.timer);
      startRound(0);
    };
  }

  // ----- a round -----
  function startRound(r) {
    st.round = r;
    const secs = ROUNDS[r];
    let left = secs;
    let base = '';
    let current = '';
    let lastGrow = 0;
    let pauses = 0;
    let started = 0;
    let ended = false;

    frame(`<div class="clock big" id="clock">${mmss(left)}</div>
      <div class="ring-wrap"><div class="ring live"></div><div class="mic-big">${icon.mic}</div></div>
      <p class="live-text" id="live">${r === 0 ? 'Başla, dinliyorum…' : 'Aynı hikâye, daha kısa sürede. Başla…'}</p>
      ${st.notes ? `<p class="muted small">Notların: ${esc(st.notes)}</p>` : ''}
      <div class="mono label center-text" id="pz">DURAKSAMA · 0</div>
      <button class="btn-ghost wide" id="stop">${icon.check}Bitirdim</button>`);

    const words = () => (base + ' ' + current).trim().split(/\s+/).filter(Boolean).length;
    listener = createListener({
      onInterim: (t) => {
        if (ended || !$('#live')) return;
        const now = Date.now();
        if (t.length > current.length) {
          if (lastGrow && now - lastGrow > PAUSE_MS) pauses++;
          lastGrow = now;
        }
        current = t;
        const all = (base + ' ' + current).trim();
        $('#live').textContent = all.split(/\s+/).slice(-14).join(' ');
        $('#pz').textContent = `DURAKSAMA · ${pauses}`;
      },
      onFinal: (t) => {
        base = (base + ' ' + t).trim();
        current = '';
        // The phone's recogniser can stop by itself after silence: keep going while time is left.
        if (!ended && !st.closed) {
          try {
            listener.start();
          } catch {
            /* the round ends with what we have */
          }
        } else finishRound();
      },
      onError: (err) => {
        if (err === 'not-allowed') toast('Mikrofon izni gerekiyor.');
      },
    });
    if (!listener) {
      toast('Ses tanıma yok. Hikâye turu için mikrofon gerekiyor.');
      return go('#story');
    }
    stopSpeaking();
    started = Date.now();
    lastGrow = started;
    listener.start();

    st.timer = setInterval(() => {
      left--;
      $('#clock').textContent = mmss(left);
      if (left <= 10) $('#clock').classList.add('warn');
      if (left <= 0) end();
    }, 1000);
    $('#stop').onclick = end;

    function end() {
      if (ended) return;
      ended = true;
      clearInterval(st.timer);
      $('#stop').disabled = true;
      listener.stop();
      // Some recognisers never call back after stop; don't hang the round.
      setTimeout(() => !st.results[r] && finishRound(), 2500);
    }

    function finishRound() {
      if (st.results[r]) return;
      const elapsed = Math.max(10, (Date.now() - started) / 1000 - 0.5);
      const n = words();
      st.results[r] = { words: n, secs: Math.round(elapsed), wpm: Math.round((n / elapsed) * 60), pauses, text: (base + ' ' + current).trim() };
      roundResult(r);
    }
  }

  function roundResult(r) {
    const res = st.results[r];
    const prev = st.results[r - 1];
    const last = r === 2;
    frame(`<section class="stamp"><div class="mono label dark">TUR ${r + 1} SONUCU</div>
        <div class="metrics">
          <div><b>${res.wpm}</b><span>kelime/dk</span>${prev ? delta(res.wpm - prev.wpm, true) : ''}</div>
          <div><b>${res.pauses}</b><span>uzun duraksama</span>${prev ? delta(res.pauses - prev.pauses, false) : ''}</div>
          <div><b>${res.words}</b><span>kelime</span></div>
        </div>
        <p>${res.words < 5 ? 'Seni pek duyamadım. Mikrofona daha yakın konuşmayı dene.' : last ? 'Üç tur bitti. Şimdi düzeltmelere bakalım.' : 'Güzel. Şimdi aynı hikâyeyi daha kısa sürede anlat; aynı kalıpları tekrar kullanmak serbest, hatta iyi.'}</p></section>
      <button class="btn-accent wide" id="go">${last ? 'Geri bildirimi gör' : `${icon.mic}${r + 2}. turu başlat (${mmss(ROUNDS[r + 1])})`}</button>`);
    $('#go').onclick = () => (last ? finish() : startRound(r + 1));
  }

  const delta = (d, upGood) => (d === 0 ? '' : `<em class="${(d > 0) === upGood ? 'up' : 'down'}">${d > 0 ? '+' : ''}${d}</em>`);

  // ----- end: delayed corrections -----
  async function finish() {
    const rounds = st.results.map(({ wpm, pauses, words, secs }) => ({ wpm, pauses, words, secs }));
    store.update((s) => {
      s.fluency = [...(s.fluency || []), { at: Date.now(), topic: topic.id, rounds }].slice(-60);
    });
    store.markPractice();
    markDaily('talk');
    const best = st.results[2] || st.results[st.results.length - 1];
    // About 120 wpm is comfortable native-like pace; map 30-130 wpm onto the speaking scale lightly.
    nudgeSkill('speaking', Math.max(0, Math.min(100, (best.wpm - 30) * 1.0)), 0.08);

    frame(`<div class="center-load"><div class="spinner"></div><p class="muted">Anlattıkların inceleniyor…</p></div>`);
    let fb = null;
    const texts = st.results.map((x) => x.text).filter((t) => t.split(/\s+/).length >= 5);
    if (texts.length && aiReady()) {
      try {
        fb = await storyFeedback(topic.en, texts);
      } catch (e) {
        toast(errorText(e));
      }
    }
    if (fb) {
      store.update((s) => {
        fb.corrections.forEach((c) => s.mistakes.push({ ...c, scenarioId: 'story', at: Date.now() }));
        s.mistakes = s.mistakes.slice(-60);
      });
      fb.corrections.forEach((c) => bumpTopic(c.topic, -6));
    }
    const first = st.results[0];
    app.innerHTML = `<main class="screen story">
      ${topbar('Hikâye turu bitti', topic.tr.toUpperCase(), '#story')}
      <section class="stamp"><div class="mono label dark">AKICILIK</div>
        <div class="flow">${st.results.map((x, i) => `<div><span class="mono">${mmss(ROUNDS[i])}</span><b>${x.wpm}</b><small>kelime/dk · ${x.pauses} duraksama</small></div>`).join('<i>→</i>')}</div>
        <p>${best.wpm > first.wpm ? `İlk turdan son tura hızın ${best.wpm - first.wpm} kelime/dk arttı.` : best.wpm === first.wpm ? 'Hız aynı kaldı. Bir dahaki sefere ilk turda kullandığın kalıpları aynen tekrar etmeyi dene; hız oradan gelir.' : 'Son turlarda hız biraz düştü, ilk denemelerde bu normal. İlk turdaki cümleleri aynen tekrar kullanmak hızlandırır.'}</p>
      </section>
      ${fb ? `<div class="tip">${icon.bulb}<span>${esc(fb.summary_tr)}</span></div>
        ${fb.corrections.length ? `<h3 class="sub-h">Düzeltmeler</h3>${fb.corrections.map((c) => `<div class="corr"><div class="was">${esc(c.original)}</div><div class="now"><span>${esc(c.better)}</span><button class="round-btn sm" data-say="${esc(c.better)}" aria-label="Dinle">${icon.speaker}</button></div><div class="muted small">${esc(c.note_tr)}</div></div>`).join('')}<p class="muted small">Bunlar tekrar destene eklendi.</p>` : ''}
        <div class="tip">${icon.target}<span>${esc(fb.tip_tr)}</span></div>` : '<p class="muted small">Düzeltmeler için internet bağlantısı gerekiyor.</p>'}
      <div class="two"><a class="btn-ghost" href="#story--${topic.id}">Tekrar</a><a class="btn-accent" href="#home">Rotaya dön</a></div>
    </main>`;
    $$('[data-say]').forEach((b) => (b.onclick = () => speak(b.dataset.say)));
  }

  prep();
  return () => {
    st.closed = true;
    clearInterval(st.timer);
    try {
      listener?.stop();
    } catch {
      /* not running */
    }
    stopSpeaking();
  };
}

