// Placement test: vocabulary and grammar (adaptive), reading, listening, speaking (rated by Claude).
import { app, esc, $, $$, go, toast, errorText, topbar, aiReady } from './ui.js';
import { icon } from './icons.js';
import { speak, stopSpeaking } from './speech.js';
import { voiceBox } from './voice.js';
import { rateSpeaking } from './ai.js';
import * as store from './store.js';
import { vocab, grammar, reading, listening, speaking, speakingEasy, speakingHard, LEVELS, STARTS } from './data/placement.js';
import { saveProfile, setTopic, bumpTopic, levelOf, overall, strengthsWeaknesses, recommendedLesson, SKILLS } from './progress.js';

const N_VOCAB = 10;
const N_GRAMMAR = 14;
const SECTIONS = [
  { key: 'vocab', label: 'KELİME', n: N_VOCAB },
  { key: 'grammar', label: 'GRAMER', n: N_GRAMMAR },
  { key: 'reading', label: 'OKUMA', n: 6 },
  { key: 'listening', label: 'DİNLEME', n: 5 },
  { key: 'speaking', label: 'KONUŞMA', n: speaking.length },
];

const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n));
const LO = -0.5;
const HI = LEVELS.length - 0.5;
// Ability runs from -0.5 (below A1) to 5.5 (top of C2); the score is the same scale as 0-100.
const toScore = (ability) => Math.round(clamp(((ability - LO) / (HI - LO)) * 100, 0, 100));
// Fixed item sets (reading, listening): each answer is evidence just above or below the item's level.
const evidence = (items) => items.reduce((a, x) => a + (x.ok ? x.lv + 1.25 : x.lv - 1), 0) / (items.length || 1);

// ---------- intro ----------
export function testIntroView() {
  const p = store.get().profile;
  app.innerHTML = `<main class="screen">
    ${topbar('Seviye tespit sınavı', '5 BÖLÜM · ~15 DK', p ? '#profile' : '#home')}
    <section class="ticket">
      <div class="ticket-top">
        <div class="mono ticket-meta"><span>BİNİŞ KARTI · SEVİYE</span><span>A1 → C2</span></div>
        <h2>Nereden başlıyoruz?</h2>
        <p>Hiç bilmeyenden çok iyi bilene kadar herkes için. Sorular cevaplarına göre zorlaşır ya da kolaylaşır. Bilmediğin soruda tahmin etme, “Bilmiyorum” de: sonuç daha doğru çıkar.</p>
      </div>
      <div class="ticket-cut"></div>
      <div class="ticket-bottom">
        <div class="mono ticket-time">SÜRE<br><b>~15 dk</b></div>
        <button class="btn-dark" id="start">${icon.play}Başla</button>
      </div>
    </section>
    <h3 class="sub-h">İngilizcen sence ne durumda?</h3>
    <p class="muted small">Sınav buna göre başlar; yanılıyorsan kendisi düzeltir.</p>
    <div class="start-pick">${STARTS.map((x, i) => `<button class="start-opt${i === 2 ? ' on' : ''}" data-start="${x.start}"><b>${esc(x.label)}</b><span>${esc(x.sub)}</span></button>`).join('')}</div>
    <div class="sec-list">
      ${SECTIONS.map((s, i) => `<div class="sec-item"><span class="mono accent-text">0${i + 1}</span><span class="grow">${s.label[0] + s.label.slice(1).toLocaleLowerCase('tr')}</span><span class="mono muted">${s.key === 'vocab' || s.key === 'grammar' ? 'en fazla ' : ''}${s.n} soru</span></div>`).join('')}
    </div>
    <p class="muted small">Konuşma bölümünde 3 soruya sesli cevap vereceksin; puanı Claude verir. İnternet yoksa bu bölüm atlanır ve tahmini puan yazılır.</p>
    <h3 class="sub-h">Sınav yerine seviyemi kendim seçeyim</h3>
    <div class="lvl-pick">${LEVELS.map((l) => `<button class="chip-btn" data-lvl="${l}">${l}</button>`).join('')}</div>
  </main>`;
  let start = 2;
  $$('[data-start]').forEach(
    (b) =>
      (b.onclick = () => {
        start = +b.dataset.start;
        $$('[data-start]').forEach((x) => x.classList.toggle('on', x === b));
      })
  );
  $('#start').onclick = () => (cleanupRun = testRun(start));
  $$('[data-lvl]').forEach(
    (b) =>
      (b.onclick = () => {
        const v = toScore(LEVELS.indexOf(b.dataset.lvl));
        const skills = Object.fromEntries(Object.keys(SKILLS).map((k) => [k, v]));
        saveProfile(skills, Object.keys(SKILLS));
        toast(`Seviye ${b.dataset.lvl} olarak kaydedildi`);
        go('#profile');
      })
  );
  return () => cleanupRun?.();
}

// ---------- the test ----------
function pickNear(pool, used, ability) {
  const left = pool.map((x, i) => ({ x, i })).filter(({ i }) => !used.has(i));
  left.sort((a, b) => Math.abs(a.x.lv - ability) - Math.abs(b.x.lv - ability) || Math.random() - 0.5);
  return left[0];
}

let cleanupRun = null;

function testRun(start) {
  const st = {
    sec: 0,
    q: 0,
    ability: { vocab: start, grammar: start },
    trail: { vocab: [], grammar: [] },
    used: { vocab: new Set(), grammar: new Set() },
    readItems: [],
    listenItems: [],
    texts: [],
    clips: [],
    prompts: speaking,
    topicHits: [],
    spoken: [],
  };
  let voice = null;
  let current = null;

  const total = SECTIONS.reduce((a, s) => a + s.n, 0);
  const doneCount = () => SECTIONS.slice(0, st.sec).reduce((a, s) => a + s.n, 0) + st.q;

  function frame(inner) {
    const sec = SECTIONS[st.sec];
    app.innerHTML = `<main class="screen test">
      ${topbar(`${st.sec + 1}/5 · ${sec.label}`, `SORU ${st.q + 1} / ${sec.n}`, '#home', `<button class="link-btn" id="quit">Çık</button>`)}
      <div class="bar"><i style="width:${Math.round((doneCount() / total) * 100)}%"></i></div>
      ${inner}
    </main>`;
    $('#quit').onclick = () => {
      stopSpeaking();
      voice?.destroy();
      go('#home');
    };
  }

  function optionsHtml(opts, withIdk = true) {
    return `<div class="opts">${opts.map((o, i) => `<button class="opt" data-o="${i}">${esc(o)}</button>`).join('')}${withIdk ? `<button class="opt idk" data-o="-1">Bilmiyorum</button>` : ''}</div>`;
  }

  function onAnswer(handler) {
    $$('.opt').forEach(
      (b) =>
        (b.onclick = () => {
          $$('.opt').forEach((x) => (x.disabled = true));
          b.classList.add('picked');
          setTimeout(() => handler(+b.dataset.o), 220);
        })
    );
  }

  function adaptive(key, pool, n) {
    // Stop early when the learner is clearly at the floor or the ceiling.
    const a = st.ability[key];
    const settled = st.q >= 6 && (a <= LO + 0.3 || a >= HI - 0.3);
    if (st.q >= n || settled) return nextSection();
    current = pickNear(pool, st.used[key], st.ability[key]);
    st.used[key].add(current.i);
    const it = current.x;
    const body =
      key === 'vocab'
        ? `<p class="muted small">İşaretli kelime bu cümlede ne anlama geliyor?</p>
           <div class="q-card"><p class="q-en">${esc(it.s).replace(/\*(.+?)\*/, '<mark>$1</mark>')}</p></div>`
        : `<p class="muted small">Boşluğa hangisi gelir?</p>
           <div class="q-card"><p class="q-en">${esc(it.q).replace('___', '<span class="gap">_____</span>')}</p></div>`;
    frame(body + optionsHtml(it.opts));
    onAnswer((o) => {
      const ok = o === it.a;
      const step = st.q < 3 ? 0.75 : st.q < 7 ? 0.5 : 0.35;
      st.ability[key] = clamp(st.ability[key] + (ok ? step : -step), LO, HI);
      st.trail[key].push(st.ability[key]);
      if (key === 'grammar') st.topicHits.push({ topic: it.topic, ok, lv: it.lv });
      st.q++;
      adaptive(key, pool, n);
    });
  }

  function readingStep() {
    let k = st.q;
    let ti = 0;
    while (ti < st.texts.length && k >= st.texts[ti].qs.length) k -= st.texts[ti++].qs.length;
    if (ti >= st.texts.length) return nextSection();
    const r = st.texts[ti];
    const it = r.qs[k];
    frame(`<article class="paper"><div class="mono label dark">${esc(r.title.toUpperCase())}</div><p>${esc(r.text)}</p></article>
      <p class="q-tr">${esc(it.q)}</p>${optionsHtml(it.opts)}`);
    onAnswer((o) => {
      st.readItems.push({ lv: r.lv, ok: o === it.a });
      st.q++;
      readingStep();
    });
  }

  function listeningStep() {
    if (st.q >= st.clips.length) return nextSection();
    const it = st.clips[st.q];
    let plays = 0;
    frame(`<p class="muted small">Cümleyi dinle (en fazla 2 kez), sonra soruyu cevapla. Metni göremezsin.</p>
      <div class="listen"><button class="play-big" id="play" aria-label="Dinle">${icon.speaker}</button><span class="mono label" id="plays">2 DİNLEME HAKKI</span></div>
      <p class="q-tr">${esc(it.q)}</p>${optionsHtml(it.opts)}`);
    const play = () => {
      if (plays >= 2) return;
      plays++;
      $('#plays').textContent = plays >= 2 ? 'DİNLEME HAKKI BİTTİ' : '1 DİNLEME HAKKI';
      $('#play').disabled = plays >= 2;
      speak(it.say, { rate: 0.85 });
    };
    $('#play').onclick = play;
    onAnswer((o) => {
      stopSpeaking();
      st.listenItems.push({ lv: it.lv, ok: o === it.a });
      st.q++;
      listeningStep();
    });
  }

  function speakingStep() {
    if (st.q >= st.prompts.length) return finish();
    const it = st.prompts[st.q];
    frame(`<p class="q-tr">${esc(it.tr)}</p>
      <div class="q-card"><div class="q-en">“${esc(it.en)}”</div><button class="round-btn sm" id="say" aria-label="Dinle">${icon.speaker}</button></div>
      <p class="muted small">${st.prompts === speakingEasy ? 'Bildiğin kadarıyla söyle; tek kelime ya da kısa cümle de olur.' : '2-4 cümle yeterli. Mükemmel olması gerekmiyor; bildiğin gibi anlat.'}</p>
      <div id="vb"></div>
      <button class="btn-accent wide" id="next">${st.q === st.prompts.length - 1 ? 'Bitir' : 'Sonraki'}</button>
      <button class="link-btn center" id="skip">Konuşma bölümünü atla</button>`);
    $('#say').onclick = () => speak(it.en);
    voice = voiceBox($('#vb'), { placeholder: 'Mikrofona dokun ya da İngilizce yaz…' });
    $('#next').onclick = () => {
      st.spoken.push({ en: it.en, answer: voice.value() });
      voice.destroy();
      voice = null;
      st.q++;
      speakingStep();
    };
    $('#skip').onclick = () => {
      voice.destroy();
      voice = null;
      st.spoken = [];
      finish();
    };
  }

  // The estimate so far picks texts, clips and speaking prompts near the learner's level.
  const estimate = () => (st.ability.vocab + st.ability.grammar) / 2;

  function nextSection() {
    st.sec++;
    st.q = 0;
    const est = estimate();
    if (SECTIONS[st.sec]?.key === 'reading') {
      const i = clamp(Math.round(est - 0.5), 0, reading.length - 2);
      st.texts = [reading[i], reading[i + 1]];
    }
    if (SECTIONS[st.sec]?.key === 'listening') {
      st.clips = [...listening].sort((a, b) => Math.abs(a.lv - est) - Math.abs(b.lv - est)).slice(0, 5).sort((a, b) => a.lv - b.lv);
    }
    if (SECTIONS[st.sec]?.key === 'speaking') st.prompts = est < 1.5 ? speakingEasy : est >= 3.5 ? speakingHard : speaking;
    const key = SECTIONS[st.sec]?.key;
    if (key === 'grammar') return adaptive('grammar', grammar, N_GRAMMAR);
    if (key === 'reading') return readingStep();
    if (key === 'listening') return listeningStep();
    if (key === 'speaking') {
      if (!aiReady()) {
        toast('Konuşma bölümü için internet gerekiyor. Tahmini puan yazılacak.');
        return finish();
      }
      return speakingStep();
    }
    finish();
  }

  async function finish() {
    stopSpeaking();
    const fromTrail = (t) => {
      const last = t.slice(-5);
      const a = last.reduce((x, y) => x + y, 0) / (last.length || 1);
      return toScore(a);
    };
    const skills = {
      vocab: fromTrail(st.trail.vocab),
      grammar: fromTrail(st.trail.grammar),
      reading: toScore(evidence(st.readItems)),
      listening: toScore(evidence(st.listenItems)),
    };
    const estimated = [];
    let rated = null;
    const answered = st.spoken.filter((x) => x.answer.trim());
    if (answered.length) {
      app.innerHTML = `<main class="screen"><div class="center-load"><div class="spinner"></div><p class="muted">Konuşman değerlendiriliyor…</p></div></main>`;
      try {
        rated = await rateSpeaking(st.spoken);
      } catch (e) {
        toast(errorText(e));
      }
    }
    if (rated) skills.speaking = clamp(Math.round(rated.score), 0, 100);
    else {
      skills.speaking = clamp(Math.round(overall(skills) - 10), 0, 100);
      estimated.push('speaking');
    }

    // Grammar topics: each test item is evidence for one topic.
    const byTopic = {};
    st.topicHits.forEach((h) => (byTopic[h.topic] ||= []).push(h.ok ? 85 : 30));
    Object.entries(byTopic).forEach(([t, v]) => setTopic(t, v.reduce((a, b) => a + b, 0) / v.length, 2));
    rated?.weak_topics.forEach((t) => bumpTopic(t, -15));

    saveProfile(skills, estimated);
    store.markPractice();
    resultView(rated);
  }

  adaptive('vocab', vocab, N_VOCAB);
  return () => {
    stopSpeaking();
    voice?.destroy();
  };
}

// ---------- result ----------
function resultView(rated) {
  const p = store.get().profile;
  const sw = strengthsWeaknesses();
  const rec = recommendedLesson();
  app.innerHTML = `<main class="screen">
    ${topbar('Sonucun', 'SEVİYE TESPİT', '#home')}
    <section class="stamp level-stamp">
      <div class="mono label dark">VARIŞ NOKTAN</div>
      <div class="level-big">${p.level}</div>
      <p>${levelLine(p.level)}</p>
    </section>
    ${skillBars(p)}
    ${rated ? `<div class="tip">${icon.mic}<span>${esc(rated.note_tr)}${rated.weaknesses_tr.length ? `<br><span class="muted">${rated.weaknesses_tr.map(esc).join(' · ')}</span>` : ''}</span></div>` : ''}
    ${swHtml(sw)}
    ${rec ? `<a class="row-card accent-card" href="#lesson--${rec.id}"><span class="ic accent">${icon.cap}</span><div class="row-text"><b>İlk dersin: ${esc(rec.title)}</b><br><span class="small">Sınavda en çok zorlandığın konulardan biri.</span></div>${icon.chevron}</a>` : ''}
    <div class="two"><a class="btn-ghost" href="#profile">Profilim</a><a class="btn-accent" href="#home">Rotaya dön</a></div>
  </main>`;
}

export function levelLine(level) {
  return {
    A1: 'Sıfırdan başlıyoruz, hiç sorun değil. Önce en temel kelime ve cümlelerle ilerleyeceğiz.',
    A2: 'Günlük basit konuşmaları yapabiliyorsun. Şimdi cümleleri uzatma zamanı.',
    B1: 'Günlük hayatın çoğunu idare ediyorsun. Hedef: takılmadan, daha doğal konuşmak.',
    B2: 'Rahat iletişim kuruyorsun. Şimdi incelikler ve akıcılık.',
    C1: 'Çok iyi seviyedesin. Nüanslar ve doğal ifadeler üzerinde çalışalım.',
    C2: 'Neredeyse ana dili gibi. Deyimler, üslup ve ince ayrımlar üzerinde parlatma yapalım.',
  }[level];
}

export function skillBars(p) {
  return `<div class="skills">${Object.entries(SKILLS)
    .map(([k, label]) => {
      const v = p.skills[k] ?? 0;
      const est = p.estimated?.includes(k);
      return `<div class="skill"><div class="skill-top"><span>${label}${est ? ' <em class="muted">tahmini</em>' : ''}</span><span class="mono">${levelOf(v)}</span></div><div class="bar"><i style="width:${v}%"></i></div></div>`;
    })
    .join('')}</div>`;
}

export function swHtml(sw) {
  if (!sw.strong.length && !sw.weak.length) return '';
  return `<div class="sw">
    <div class="sw-col"><div class="mono label">GÜÇLÜ YÖNLER</div>${sw.strong.length ? sw.strong.map((x) => `<div class="sw-item plus">+ ${esc(x)}</div>`).join('') : '<div class="muted small">Biraz daha veri gerek.</div>'}</div>
    <div class="sw-col"><div class="mono label">GELİŞTİRİLECEK</div>${sw.weak.length ? sw.weak.map((x) => `<div class="sw-item minus">− ${esc(x)}</div>`).join('') : '<div class="muted small">Belirgin bir zayıf nokta yok.</div>'}</div>
  </div>`;
}

