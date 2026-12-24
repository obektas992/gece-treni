// Word games. They go from recognising a word to producing it:
// match → choose → type → say. The "ladder" runs all four on the same six words.
import { app, esc, $, $$, go, topbar, nav, norm, shuffle } from './ui.js';
import { icon } from './icons.js';
import { canListen, speak, stopSpeaking } from './speech.js';
import { voiceBox } from './voice.js';
import { markDaily } from './daily.js';
import * as store from './store.js';
import { bank } from './data/wordbank.js';
import { LEVELS } from './data/placement.js';
import { sync } from './review.js';

const GAMES = {
  ladder: { title: 'Kelime merdiveni', sub: '6 kelime · eşleştir, seç, yaz, söyle', steps: ['match', 'choose', 'type', 'say'], n: 6 },
  match: { title: 'Eşleştir', sub: 'İngilizceyi Türkçesiyle eşle', steps: ['match', 'match', 'match'], n: 5 },
  choose: { title: 'Hızlı seçim', sub: 'Doğru anlamı seç', steps: ['choose'], n: 10 },
  type: { title: 'Yaz bakalım', sub: 'Türkçesini gör, İngilizcesini yaz', steps: ['type'], n: 8 },
  say: { title: 'Söyle bakalım', sub: 'Türkçesini gör, İngilizcesini sesli söyle', steps: ['say'], n: 6 },
};
const STEP_NAMES = { match: 'Eşleştir', choose: 'Seç', type: 'Yaz', say: 'Söyle' };

function learnerLevel() {
  const p = store.get().profile;
  return p ? LEVELS.indexOf(p.level) : 1;
}

// The learner's own words first (least practised), then the bank around their level.
function pickWords(n, exclude = new Set()) {
  const s = store.get();
  const played = s.played || {};
  const own = Object.values(s.marked)
    .filter((w) => w.meaning && !exclude.has(w.word.toLowerCase()))
    .map((w) => ({ en: w.word, tr: w.meaning, own: true }));
  const lv = learnerLevel();
  const pool = bank.filter((w) => Math.abs(w.lv - lv) <= 1 && !exclude.has(w.en.toLowerCase()));
  const byPlay = (a, b) => (played[a.en.toLowerCase()] || 0) - (played[b.en.toLowerCase()] || 0) || Math.random() - 0.5;
  const mine = shuffle(own).sort(byPlay).slice(0, Math.ceil(n / 2));
  const rest = shuffle(pool)
    .sort(byPlay)
    .filter((w) => !mine.some((m) => m.en.toLowerCase() === w.en.toLowerCase()))
    .slice(0, n - mine.length);
  return shuffle([...mine, ...rest]);
}

const distractors = (w, key, k = 3) =>
  shuffle(bank.filter((x) => x[key] !== w[key] && Math.abs(x.lv - learnerLevel()) <= 1)).slice(0, k).map((x) => x[key]);

export function gamesView() {
  const s = store.get();
  const nOwn = Object.values(s.marked).filter((w) => w.meaning).length;
  app.innerHTML = `<main class="screen">
    <div class="page-head"><div class="mono label">KELİME OYUNLARI · ${s.profile?.level || 'A2'}</div><h1>Oyunlar</h1>
      <p class="muted">Önce tanı, sonra yaz, en son söyle. Kelimeler ${nOwn ? `işaretlediğin ${nOwn} kelimeden ve ` : ''}seviyene uygun bir havuzdan geliyor.</p></div>
    <a class="ticket mini" href="#game--ladder"><div class="ticket-top"><div class="mono ticket-meta"><span>ÖNERİLEN</span><span>~5 dk</span></div>
      <h2>${GAMES.ladder.title}</h2><p>6 yeni kelimeyi dört basamakta çalış: eşleştir, seç, yaz, söyle. Sonunda kelimeler tekrar destene eklenir.</p></div></a>
    <div class="tiles">
      ${['match', 'choose', 'type', 'say']
        .map((k) => `<a class="tile" href="#game--${k}"><span class="ic accent">${{ match: icon.words, choose: icon.check, type: icon.keyboard, say: icon.mic }[k]}</span><div class="tile-title">${GAMES[k].title}</div><div class="tile-sub">${GAMES[k].sub}</div></a>`)
        .join('')}
    </div>
    <div class="nav-space"></div>
  </main>${nav('home')}`;
}

export function gameView(kind) {
  const g = GAMES[kind];
  if (!g) return go('#games');
  let steps = g.steps.filter((x) => x !== 'say' || canListen);
  if (!steps.length) steps = ['type'];
  const words = pickWords(g.n);
  if (words.length < 4) {
    app.innerHTML = `<main class="screen">${topbar(g.title, '', '#games')}<p class="muted">Yeterli kelime yok.</p></main>`;
    return;
  }
  const res = Object.fromEntries(words.map((w) => [w.en, true]));
  let si = 0;
  let score = 0;
  let total = 0;
  let voice = null;
  const used = new Set(words.map((w) => w.en.toLowerCase()));

  function frame(inner) {
    voice?.destroy();
    voice = null;
    app.innerHTML = `<main class="screen game">
      ${topbar(g.title, `${si + 1}/${steps.length} · ${STEP_NAMES[steps[si]].toUpperCase()}`, '#games', `<span class="mono accent-text">${score}</span>`)}
      ${steps.length > 1 ? `<div class="steps">${steps.map((_, i) => `<span class="${i < si ? 'done' : i === si ? 'now' : ''}"></span>`).join('')}</div>` : ''}
      ${inner}
    </main>`;
  }

  const nextStep = () => {
    si++;
    if (si >= steps.length) return end();
    run();
  };
  const run = () => ({ match, choose, type, say })[steps[si]]();

  // --- match: tap an English word, then its Turkish meaning ---
  function match() {
    // A match-only game takes fresh words each round.
    const set = kind === 'match' && si > 0 ? pickWords(g.n, used) : words.slice(0, 6);
    set.forEach((w) => used.add(w.en.toLowerCase()));
    const left = shuffle(set.map((w, i) => ({ t: w.en, i })));
    const right = shuffle(set.map((w, i) => ({ t: w.tr, i })));
    let pick = null;
    let left_ = set.length;
    const start = Date.now();
    frame(`<p class="muted small">Soldan bir kelimeye, sonra sağdan anlamına dokun.</p>
      <div class="match"><div class="col">${left.map((x) => `<button class="m-card en" data-i="${x.i}">${esc(x.t)}</button>`).join('')}</div>
      <div class="col">${right.map((x) => `<button class="m-card tr" data-i="${x.i}">${esc(x.t)}</button>`).join('')}</div></div>`);
    $$('.m-card.en').forEach(
      (b) =>
        (b.onclick = () => {
          $$('.m-card.en').forEach((x) => x.classList.remove('sel'));
          b.classList.add('sel');
          pick = b;
          speak(set[+b.dataset.i].en);
        })
    );
    $$('.m-card.tr').forEach(
      (b) =>
        (b.onclick = () => {
          if (!pick) return;
          total++;
          if (pick.dataset.i === b.dataset.i) {
            score++;
            [pick, b].forEach((x) => {
              x.classList.remove('sel');
              x.classList.add('done');
              x.disabled = true;
            });
            pick = null;
            if (--left_ === 0) {
              const secs = Math.round((Date.now() - start) / 1000);
              setTimeout(() => interstitial(`${secs} saniyede eşleştirdin!`), 350);
            }
          } else {
            res[set[+pick.dataset.i].en] = false;
            b.classList.add('bad');
            setTimeout(() => b.classList.remove('bad'), 450);
          }
        })
    );
  }

  // --- choose: English → Turkish, then Turkish → English ---
  function choose() {
    let qi = 0;
    const qs = words.map((w, i) => ({ w, rev: i % 2 === 1 }));
    const ask = () => {
      if (qi >= qs.length) return interstitial('Seçme tamam!');
      const { w, rev } = qs[qi];
      const opts = shuffle([rev ? w.en : w.tr, ...distractors(w, rev ? 'en' : 'tr')]);
      const correct = rev ? w.en : w.tr;
      frame(`<div class="ex-count mono label">${qi + 1} / ${qs.length}</div>
        <div class="q-card"><p class="${rev ? 'q-tr-big' : 'q-en'}">${esc(rev ? w.tr : w.en)}</p>${rev ? '' : `<button class="round-btn sm" id="say" aria-label="Dinle">${icon.speaker}</button>`}</div>
        <div class="opts">${opts.map((o) => `<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>`);
      $('#say')?.addEventListener('click', () => speak(w.en));
      $$('.opt').forEach(
        (b) =>
          (b.onclick = () => {
            total++;
            const ok = b.dataset.o === correct;
            if (ok) score++;
            else res[w.en] = false;
            b.classList.add(ok ? 'right' : 'wrong');
            $$('.opt').forEach((x) => {
              x.disabled = true;
              if (x.dataset.o === correct) x.classList.add('right');
            });
            if (rev || !ok) speak(w.en);
            setTimeout(() => (qi++, ask()), ok ? 600 : 1400);
          })
      );
    };
    ask();
  }

  // --- type: Turkish → write the English, hints cost nothing but show the letters ---
  function type() {
    let qi = 0;
    const ask = () => {
      if (qi >= words.length) return interstitial('Yazma tamam!');
      const w = words[qi];
      let shown = 1;
      const hint = () => w.en.split(' ').map((p) => p.slice(0, shown) + '·'.repeat(Math.max(0, p.length - shown))).join(' ');
      frame(`<div class="ex-count mono label">${qi + 1} / ${words.length}</div>
        <div class="q-card col"><div class="mono label dark">İNGİLİZCESİNİ YAZ</div><p class="q-tr-big">${esc(w.tr)}</p><div class="mono hint-letters" id="hl">${esc(hint())}</div></div>
        <form class="ans-row" id="f"><input id="in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="İngilizce"><button class="round-btn accent" aria-label="Kontrol">${icon.check}</button></form>
        <button class="link-btn center" id="more">${icon.bulb}<span>Bir harf daha göster</span></button>
        <div id="fb"></div>`);
      $('#in').focus();
      $('#more').onclick = () => {
        shown++;
        $('#hl').textContent = hint();
      };
      $('#f').onsubmit = (e) => {
        e.preventDefault();
        const v = $('#in').value;
        if (!v.trim()) return;
        total++;
        const ok = norm(v) === norm(w.en);
        if (ok) score++;
        else res[w.en] = false;
        $$('#f input, #f button, #more').forEach((x) => (x.disabled = true));
        $('#fb').innerHTML = `<div class="feedback ${ok ? 'ok' : 'no'}"><b>${ok ? 'Doğru!' : 'Olmadı.'}</b>${ok ? '' : `<div>Doğrusu: <b class="accent-text">${esc(w.en)}</b></div>`}</div><button class="btn-accent wide" id="go">Devam</button>`;
        speak(w.en);
        $('#go').onclick = () => (qi++, ask());
      };
    };
    ask();
  }

  // --- say: Turkish → say the English out loud ---
  function say() {
    let qi = 0;
    const list = words.slice(0, 6);
    const ask = () => {
      if (qi >= list.length) return interstitial('Söyleme tamam!');
      const w = list[qi];
      frame(`<div class="ex-count mono label">${qi + 1} / ${list.length}</div>
        <div class="q-card col"><div class="mono label dark">İNGİLİZCESİNİ SÖYLE</div><p class="q-tr-big">${esc(w.tr)}</p></div>
        <div id="vb"></div><div id="fb"></div>
        <button class="btn-accent wide" id="check">Kontrol et</button>
        <button class="link-btn center" id="skip">Bilmiyorum, göster</button>`);
      voice = voiceBox($('#vb'), { placeholder: 'Mikrofona dokun ve söyle…' });
      const show = (ok, said) => {
        total++;
        if (ok) score++;
        else res[w.en] = false;
        $('#check').remove();
        $('#skip').remove();
        $('#fb').innerHTML = `<div class="feedback ${ok ? 'ok' : 'no'}"><b>${ok ? 'Harika!' : 'Doğrusu:'}</b><div class="better"><span>${esc(w.en)}</span><button class="round-btn sm" data-say="${esc(w.en)}" aria-label="Dinle">${icon.speaker}</button></div>${said && !ok ? `<div class="small">Duyduğum: “${esc(said)}”</div>` : ''}</div><button class="btn-accent wide" id="go">Devam</button>`;
        $('[data-say]').onclick = () => speak(w.en);
        speak(w.en);
        $('#go').onclick = () => (qi++, ask());
      };
      $('#check').onclick = () => {
        const v = voice.value();
        if (!v) return;
        show(norm(v).includes(norm(w.en)), v);
      };
      $('#skip').onclick = () => show(false, '');
    };
    ask();
  }

  function interstitial(msg) {
    if (si === steps.length - 1) return end();
    frame(`<section class="stamp center-text"><div class="mono label dark">BASAMAK ${si + 1} BİTTİ</div><div class="level-big">${score}/${total}</div><p>${esc(msg)} Sıradaki: <b>${STEP_NAMES[steps[si + 1]]}</b>.</p></section>
      <button class="btn-accent wide" id="go">Devam</button>`);
    $('#go').onclick = nextStep;
  }

  function end() {
    stopSpeaking();
    // Every word from the game joins the learner's words and the review deck.
    const all = kind === 'match' ? [...used].map((en) => [...words, ...bank].find((w) => w.en.toLowerCase() === en)).filter(Boolean) : words;
    store.update((s) => {
      s.played ||= {};
      all.forEach((w) => (s.played[w.en.toLowerCase()] = (s.played[w.en.toLowerCase()] || 0) + 1));
    });
    all.forEach((w) => store.markWord({ word: w.en, meaning: w.tr, example: '', source: 'Oyun' }));
    sync();
    store.markPractice();
    markDaily('games');
    app.innerHTML = `<main class="screen">
      ${topbar(g.title, 'SONUÇ', '#games')}
      <section class="stamp"><div class="mono label dark">PUAN</div><div class="level-big">${score}/${total}</div>
        <p>${score === total ? 'Kusursuz!' : score / total >= 0.7 ? 'Çok iyi gidiyorsun.' : 'Zorlandığın kelimeler tekrar destende; birkaç gün içinde tekrar gelecekler.'}</p></section>
      ${kind !== 'match' ? `<div class="sec-list">${words.map((w) => `<div class="sec-item"><span class="${res[w.en] ? 'accent-text' : 'coral-text'}">${res[w.en] ? '✓' : '✗'}</span><span class="grow">${esc(w.en)}</span><span class="muted small">${esc(w.tr)}</span></div>`).join('')}</div>` : ''}
      <p class="muted small">Bu kelimeler Kelimelerim'e ve tekrar destene eklendi.</p>
      <div class="two"><a class="btn-ghost" href="#games">Oyunlar</a><button class="btn-accent" id="again">Yeni tur</button></div>
    </main>`;
    $('#again').onclick = () => gameView(kind);
  }

  run();
  return () => {
    voice?.destroy();
    stopSpeaking();
  };
}
