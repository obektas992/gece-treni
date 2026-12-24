import '@fontsource/space-grotesk/latin-500.css';
import '@fontsource/space-grotesk/latin-ext-500.css';
import '@fontsource/space-grotesk/latin-700.css';
import '@fontsource/space-grotesk/latin-ext-700.css';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-ext-400.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-ext-600.css';
import '@fontsource/jetbrains-mono/latin-500.css';
import '@fontsource/jetbrains-mono/latin-ext-500.css';
import '@fontsource/literata/latin-400.css';
import '@fontsource/literata/latin-ext-400.css';
import '@fontsource/literata/latin-600.css';
import '@fontsource/literata/latin-ext-600.css';
import './style.css';

import { icon } from './icons.js';
import * as store from './store.js';
import { scenarios, getScenario } from './data/scenarios.js';
import { texts, getText, readingMinutes } from './data/texts.js';
import { phraseOfDay } from './data/phrases.js';
import { chatTurn, feedback, lookup, NoKeyError } from './ai.js';
import { canListen, createListener, speak, stopSpeaking, ready } from './speech.js';
import { ARTIFACT, app, esc, $, $$, go, toast, errorText, nav, topbar } from './ui.js';
import { testIntroView } from './view-test.js';
import { lessonsView, lessonView, lessonScenario } from './view-lessons.js';
import { listenView } from './view-listen.js';
import { chunksView, chunkView } from './view-chunks.js';
import { markDaily, todayPlan } from './daily.js';
import { chunksFor } from './data/chunks.js';
import { profileView } from './view-profile.js';
import { bumpTopic, nudgeSkill, recommendedLesson } from './progress.js';
import { reviewView } from './view-review.js';
import { gamesView, gameView } from './view-games.js';
import { storyListView, storyView } from './view-story.js';
import { habitView, habitDoneToday, habitPrompt } from './view-habit.js';
import { sync as syncReview, dueCount, addPhrase } from './review.js';

let cleanup = null;

function nextScenario() {
  const done = store.get().completed;
  return scenarios.find((s) => !done[s.id]) || scenarios[Math.floor(Math.random() * scenarios.length)];
}

function nextText() {
  const prog = store.get().readProgress;
  return texts.find((t) => !prog[t.id]?.done) || texts[texts.length - 1];
}

const TR_DAYS = ['PAZAR', 'PAZARTESİ', 'SALI', 'ÇARŞAMBA', 'PERŞEMBE', 'CUMA', 'CUMARTESİ'];
const TR_MONTHS = ['OCAK', 'ŞUBAT', 'MART', 'NİSAN', 'MAYIS', 'HAZİRAN', 'TEMMUZ', 'AĞUSTOS', 'EYLÜL', 'EKİM', 'KASIM', 'ARALIK'];

// ---------- route bar ----------
function routeBar(current) {
  const idx = scenarios.findIndex((s) => s.id === current.id);
  const start = Math.max(0, Math.min(idx - 2, scenarios.length - 4));
  const stops = scenarios.slice(start, start + 4);
  const done = store.get().completed;
  let html = '<div class="route">';
  stops.forEach((s, i) => {
    const cls = s.id === current.id ? 'now' : done[s.id] ? 'done' : 'todo';
    html += `<div class="stop ${cls}"></div>`;
    if (i < stops.length - 1) {
      const next = stops[i + 1];
      const lit = done[s.id] && (done[next.id] || next.id === current.id);
      html += `<div class="track ${lit ? 'lit' : ''}"></div>`;
    }
  });
  html += '</div><div class="route-labels">';
  stops.forEach((s) => (html += `<span class="${s.id === current.id ? 'cur' : ''}">${esc(s.stop)}</span>`));
  return html + '</div>';
}

// ---------- HOME ----------
function homeView() {
  const s = store.get();
  const d = new Date();
  const sc = nextScenario();
  const tx = nextText();
  syncReview();
  const due = dueCount();
  const habitToday = s.habit?.trigger && !habitDoneToday();
  const ph = [0, 1, 2].map((i) => phraseOfDay(i));
  const nWords = Object.keys(s.marked).length;
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const greet = s.name ? `Merhaba ${esc(s.name)}` : 'Merhaba';
  const plan = todayPlan({ scenario: sc, text: tx });
  const planDone = plan.filter((p) => p.done).length;
  const planNext = plan.find((p) => !p.done);
  const planMin = plan.reduce((n, p) => n + p.min, 0);

  app.innerHTML = `<main class="screen home">
    <div class="home-head">
      <div>
        <div class="mono label">${TR_DAYS[d.getDay()]} · ${d.getDate()} ${TR_MONTHS[d.getMonth()]}</div>
        <h1 class="greet">${greet}</h1>
      </div>
      <div class="head-right">
        <div class="chip accent">${icon.flame}<span>${store.streak()} gün</span></div>
        <a href="#settings" class="icon-btn" aria-label="Ayarlar">${icon.gear}</a>
      </div>
    </div>

    <section class="day-plan">
      <div class="dp-head">
        <div><div class="mono label">BUGÜNÜN ROTASI · ~${planMin} DK</div><h2>${planDone === plan.length ? 'Bugünlük tamam!' : `${planDone}/${plan.length} durak`}</h2></div>
        <div class="dp-ring" style="--p:${Math.round((planDone / plan.length) * 100)}"><span class="mono">${planDone}/${plan.length}</span></div>
      </div>
      <ol class="dp-list">${plan
        .map(
          (p, i) => `<li><a class="dp-stop ${p.done ? 'done' : p === planNext ? 'next' : ''}" href="${p.href}">
          <span class="dp-dot">${p.done ? icon.check : i + 1}</span>
          <span class="grow"><b>${esc(p.title)}</b><span class="small">${esc(p.sub)}</span></span>
          <span class="mono small">${p.done ? 'BİTTİ' : `~${p.min} dk`}</span></a></li>`
        )
        .join('')}</ol>
      ${planNext ? `<a class="btn-accent wide" href="${planNext.href}">${icon.play}Sıradaki durak: ${esc(planNext.title)}</a>` : '<p class="small dp-done">Harika iş! Yarın yeni bir rota hazırlarım. İstersen aşağıdan serbestçe devam edebilirsin.</p>'}
    </section>

    <section class="pad">
      <div class="mono label">KONUŞMA HATTI</div>
      ${routeBar(sc)}
    </section>

    <section class="ticket">
      <div class="ticket-top">
        <div class="mono ticket-meta"><span>BİNİŞ KARTI · KONUŞMA</span><span>${esc(sc.level)}</span></div>
        <h2>${esc(sc.title)}</h2>
        <p>${esc(sc.brief)}</p>
      </div>
      <div class="ticket-cut"></div>
      <div class="ticket-bottom">
        <div class="mono ticket-time">SÜRE<br><b>~${sc.minutes} dk</b></div>
        <a class="btn-dark" href="#chat--${sc.id}">${icon.mic}Konuşmaya başla</a>
      </div>
    </section>

    ${
      !s.profile
        ? `<a class="row-card accent-card" href="#test"><span class="ic accent">${icon.target}</span><div class="row-text"><b>Seviyeni ölç</b><br><span class="small">15 dakikalık sınav; güçlü ve zayıf yönlerini bulup derslerini ona göre seçeyim.</span></div>${icon.chevron}</a>`
        : ''
    }

    ${due ? `<a class="row-card accent-card" href="#review"><span class="mono big accent-text">${due}</span><div class="row-text"><b>Tekrar zamanı</b><br><span class="small">Kelime, kalıp ve hatalarından ${due} kart seni bekliyor. ~${Math.max(2, Math.round(due * 0.4))} dk</span></div>${icon.chevron}</a>` : ''}
    ${
      habitToday
        ? `<a class="row-card" href="#habit"><span class="ic accent">${icon.chat}</span><div class="row-text"><span class="mono label">1 DK · ${esc(s.habit.trigger.toUpperCase())}</span><br>${esc(habitPrompt())}</div>${icon.chevron}</a>`
        : !s.habit?.trigger
          ? `<a class="row-card subtle" href="#habit"><span class="ic accent">${icon.chat}</span><div class="row-text">Her gün 1 dakika İngilizce düşünme alışkanlığı kur</div>${icon.chevron}</a>`
          : ''
    }

    <div class="tiles">
      <a class="tile" href="#read--${tx.id}">
        <div class="tile-top"><span class="ic coral">${icon.book}</span><span class="badge coral">ÇEVRİMDIŞI</span></div>
        <div class="tile-title">Okuma</div>
        <div class="tile-sub">Seviye ${tx.level} · “${esc(tx.title)}”</div>
      </a>
      <button class="tile" id="phrase-tile">
        <span class="ic accent">${icon.chat}</span>
        <div class="tile-title">Günün kalıpları</div>
        <div class="tile-sub">“${esc(ph[0].en)}”</div>
      </button>
    </div>

    <a class="row-card accent-card" href="#games"><span class="ic accent">${icon.words}</span><div class="row-text"><b>Kelime oyunları</b><br><span class="small">Eşleştir, seç, yaz, söyle: kolaydan zora 6 kelime.</span></div>${icon.chevron}</a>

    <a class="row-card" href="#words">
      <div class="mono big accent-text">${nWords}</div>
      <div class="row-text">${nWords ? 'işaretli kelimen var. Tekrar etmek için dokun.' : 'Okurken bilmediğin kelimelere dokun, burada toplansın.'}</div>
      ${icon.chevron}
    </a>

    ${!standalone && !ARTIFACT ? `<div class="row-card subtle"><div class="row-text">Telefonda uygulama gibi açmak için: tarayıcı menüsünden <b>Ana ekrana ekle</b>. iPhone’da Paylaş düğmesinin içinde.</div></div>` : ''}
    ${!s.apiKey && !ARTIFACT ? `<a class="row-card warn" href="#settings"><div class="row-text">Sesli sohbet için API anahtarını ekle. Okuma şimdiden çalışıyor.</div>${icon.chevron}</a>` : ''}
    <div class="nav-space"></div>
  </main>${nav('home')}
  <dialog class="sheet" id="phrase-sheet">
    <div class="sheet-handle"></div>
    <div class="mono label dark">BUGÜNÜN KALIPLARI</div>
    ${ph
      .map(
        (p, i) => `<div class="phrase">
        <div class="phrase-main"><div class="phrase-en">${esc(p.en)}</div><div class="phrase-tr">${esc(p.tr)}</div><div class="phrase-ex">“${esc(p.ex)}”</div></div>
        <button class="round-btn" data-say="${i}" aria-label="Dinle">${icon.speaker}</button>
      </div>`
      )
      .join('')}
    <p class="muted small">Bu kalıplar tekrar destene eklendi; birkaç gün içinde senden İngilizcesini isteyeceğim.</p>
    <button class="btn-dark wide" data-close>Kapat</button>
  </dialog>`;

  const sheet = $('#phrase-sheet');
  $('#phrase-tile').onclick = () => {
    ph.forEach((p) => addPhrase(p));
    sheet.showModal();
  };
  $('[data-close]', sheet).onclick = () => sheet.close();
  sheet.onclick = (e) => e.target === sheet && sheet.close();
  $$('[data-say]', sheet).forEach((b) => (b.onclick = () => speak(ph[+b.dataset.say].ex)));
}

// ---------- TALK (scenario list) ----------
function talkView() {
  const done = store.get().completed;
  const cur = nextScenario();
  app.innerHTML = `<main class="screen">
    <header class="page-head"><div class="mono label">KONUŞMA ROTASI</div><h1>Nereye gidiyoruz?</h1>
    <p class="muted">Her durak gerçek hayattan bir sahne. Takıldığın yerde ipucu var, sonunda Türkçe geri bildirim alırsın.</p></header>
    <a class="row-card accent-card" href="#chunks"><span class="ic accent">${icon.chat}</span><div class="row-text"><b>Hazır kalıplar</b><br><span class="small">Durumlara göre kalıpları öğren, sesli söyle. Konuşurken cümleyi sıfırdan kurmazsın.</span></div>${icon.chevron}</a>
    <a class="row-card accent-card" href="#story"><span class="ic accent">${icon.flame}</span><div class="row-text"><b>Hikâye turu</b><br><span class="small">Aynı hikâyeyi 2, 1,5 ve 1 dakikada anlat. Donmayı azaltmanın en etkili alıştırması.</span></div>${icon.chevron}</a>
    <ol class="line">
      ${scenarios
        .map((s) => {
          const st = done[s.id] ? 'done' : s.id === cur.id ? 'now' : 'todo';
          return `<li class="line-item ${st}">
          <span class="dot"></span>
          <a href="#chat--${s.id}" class="line-card">
            <div class="line-top"><span class="t">${esc(s.title)}</span><span class="mono lv">${esc(s.level)}</span></div>
            <div class="muted small">${esc(s.brief)}</div>
            ${done[s.id] ? `<div class="mono small accent-text">TAMAMLANDI · PUAN ${done[s.id].lastScore}/5</div>` : ''}
          </a></li>`;
        })
        .join('')}
    </ol>
    <div class="nav-space"></div>
  </main>${nav('talk')}`;
}

// ---------- CHAT ----------
function chatView(id) {
  const sc = typeof id === 'object' ? id : getScenario(id);
  if (!sc) return go('#talk');

  const comfort = store.get().comfort || {};
  // A patient partner also speaks a little slower.
  const say = (t) => speak(t, comfort.patient ? { rate: Math.max(0.6, store.get().speechRate - 0.08) } : undefined);
  const helpChunks = chunksFor(sc.id).slice(0, 3).flatMap((x) => x.chunks.slice(0, 3));
  let helpTimer = null;
  const st = {
    history: [{ role: 'assistant', text: sc.opening }],
    goalsDone: [],
    hint: sc.hint,
    showHint: false,
    status: 'idle', // idle | listening | thinking
    interim: '',
    typing: !canListen,
    started: Date.now(),
    finished: false,
  };

  app.innerHTML = `<main class="screen chat">
    ${topbar(sc.title, `${sc.partner.name.toUpperCase()} · ${sc.level}`, sc.back || '#talk', `<div class="mono accent-text" id="timer" ${comfort.hideTimer ? 'hidden' : ''}>00:00</div>`)}
    <div class="goals" id="goals"></div>
    <div class="goal-text muted small" id="goal-text"></div>
    ${
      !ARTIFACT && !store.get().apiKey
        ? `<a class="row-card accent-card key-note" href="#settings"><span class="ic accent">${icon.gear}</span><div class="row-text"><b>Sohbet için API anahtarı gerekiyor</b><br><span class="small">Yazdıkların Claude'a gidip cevap gelmesi için Ayarlar'a kendi Claude API anahtarını ekle. Anahtar sadece bu cihazda saklanır.</span></div>${icon.chevron}</a>`
        : ''
    }
    <div class="msgs" id="msgs"></div>
    <div class="dock">
      <div class="wave" id="wave" aria-hidden="true">${'<i></i>'.repeat(12)}</div>
      <div class="dock-status" id="status" aria-live="polite"></div>
      <form class="type-row" id="type-row" hidden>
        <input id="type-input" autocomplete="off" placeholder="İngilizce yaz…" aria-label="Mesajını yaz">
        <button class="round-btn accent" aria-label="Gönder">${icon.send}</button>
      </form>
      <div class="dock-row">
        <button class="ghost-btn" id="hint-btn" aria-label="İpucu göster">${icon.bulb}</button>
        <div class="ptt-wrap">
          <div class="ring" id="ring"></div>
          <button class="ptt" id="ptt" aria-label="Konuş">${icon.mic}</button>
        </div>
        <button class="ghost-btn" id="end-btn" aria-label="Bitir ve geri bildirim al">${icon.check}</button>
      </div>
      <div class="dock-foot">
        <span class="mono label">${canListen ? (ARTIFACT ? 'DOKUN · KONUŞ · TEKRAR DOKUN' : 'BASILI TUT · KONUŞ · BIRAK') : 'BU TARAYICIDA SES TANIMA YOK · YAZARAK DEVAM'}</span>
        <span class="foot-btns"><button class="link-btn" id="chunks-btn">${icon.chat}<span>Kalıplar</span></button><button class="link-btn" id="kb-btn">${icon.keyboard}<span>Yaz</span></button></span>
      </div>
    </div>
  </main>`;

  const msgs = $('#msgs');
  const timer = setInterval(() => {
    const s = Math.floor((Date.now() - st.started) / 1000);
    $('#timer').textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  }, 1000);

  function render() {
    $('#goals').innerHTML = sc.goals.map((_, i) => `<span class="${st.goalsDone.includes(i) ? 'on' : ''}"></span>`).join('');
    const nextGoal = sc.goals.find((_, i) => !st.goalsDone.includes(i));
    $('#goal-text').textContent = nextGoal ? `Görev: ${nextGoal}` : 'Tüm görevler tamam. İstersen bitirebilirsin.';

    msgs.innerHTML =
      st.history
        .map((m, i) => {
          if (m.role === 'assistant')
            return `<div class="msg them"><div class="avatar">${esc(sc.partner.initial)}</div><div class="bubble">
              <div>${esc(m.text)}</div>
              <div class="bubble-tools"><button data-replay="${i}">${icon.speaker}Tekrar</button><button data-slow="${i}">Yavaş</button></div>
            </div></div>`;
          if (m.attempt)
            return `<div class="msg me"><div class="bubble attempt">${esc(m.text)}</div></div>
              <div class="retry">${icon.bulb}<span><b>Tekrar dene:</b> ${esc(m.hint)}${
                m.reveal ? `<br><span class="accent-text">“${esc(m.better)}”</span>` : m.superseded || !m.better ? '' : ` <button class="link-inline" data-reveal="${i}">Doğrusunu göster</button>`
              }</span></div>`;
          return `<div class="msg me"><div class="bubble">${esc(m.text)}</div></div>${
            comfort.endFix ? '' : m.better ? `<div class="fix">${icon.info}<span>Daha doğal: “${esc(m.better)}”${m.note ? ` <em>${esc(m.note)}</em>` : ''}</span></div>` : m.retry ? `<div class="fix ok">${icon.check}<span>Düzelttin!</span></div>` : ''
          }`;
        })
        .join('') +
      (st.status === 'thinking' ? `<div class="msg them"><div class="avatar">${esc(sc.partner.initial)}</div><div class="bubble typing"><i></i><i></i><i></i></div></div>` : '') +
      (st.showHint && st.hint ? `<button class="hint" id="hint-say"><span class="mono tag">İPUCU</span><span>“${esc(st.hint)}”</span></button>` : '') +
      (st.helped && !st.showChunks ? `<div class="help-note">${icon.bulb}<span>Acele yok. İpucuna bak ya da bir kalıpla başla. <button class="link-inline" id="help-chunks">Kalıpları göster</button></span></div>` : '') +
      (st.showChunks
        ? `<div class="chunk-panel"><div class="mono label">İŞİNE YARAYABİLECEK KALIPLAR</div>${helpChunks
            .map((c, k) => `<button class="chunk-row" data-chunk="${k}"><b>${esc(c.en)}</b><span class="small muted">${esc(c.tr)}</span></button>`)
            .join('')}<a class="link-btn" href="#chunks">${icon.chat}<span>Tüm kalıp bankası</span></a></div>`
        : '') +
      (st.finished ? `<button class="btn-accent wide" id="fb-btn">Geri bildirimi gör</button>` : '');

    $$('[data-replay]').forEach((b) => (b.onclick = () => speak(st.history[+b.dataset.replay].text)));
    $$('[data-slow]').forEach((b) => (b.onclick = () => speak(st.history[+b.dataset.slow].text, { rate: 0.65 })));
    $$('[data-reveal]').forEach(
      (b) =>
        (b.onclick = () => {
          st.history[+b.dataset.reveal].reveal = true;
          render();
        })
    );
    $('#hint-say')?.addEventListener('click', () => speak(st.hint));
    $('#help-chunks')?.addEventListener('click', () => {
      st.showChunks = true;
      render();
    });
    $$('[data-chunk]').forEach((b) => (b.onclick = () => speak(helpChunks[+b.dataset.chunk].say)));
    armHelp();
    $('#fb-btn')?.addEventListener('click', finish);
    msgs.scrollTop = msgs.scrollHeight;

    const statusEl = $('#status');
    statusEl.classList.remove('err');
    statusEl.textContent =
      st.status === 'listening' ? (st.interim ? `“${st.interim}”` : 'Dinliyorum…') : st.status === 'thinking' ? `${sc.partner.name} düşünüyor…` : '';
    $('#wave').classList.toggle('live', st.status === 'listening');
    $('#ring').classList.toggle('live', st.status === 'listening');
    $('#ptt').disabled = st.status === 'thinking';
    $('#type-row').hidden = !st.typing;
  }

  async function send(text) {
    text = text.trim();
    if (!text) {
      toast('Seni duyamadım. Butona basılı tutup konuş, sonra bırak.');
      st.status = 'idle';
      return render();
    }
    const prev = st.history[st.history.length - 1];
    const retry = prev?.role === 'user' && prev.attempt;
    if (retry) prev.superseded = true;
    st.history.push({ role: 'user', text, retry });
    st.status = 'thinking';
    st.showHint = false;
    render();
    try {
      const r = await chatTurn(sc, st.history);
      const last = st.history[st.history.length - 1];
      if (r.try_again && !retry && r.hint_tr && !comfort.endFix) {
        // Hint first: the learner fixes the line before the partner answers.
        Object.assign(last, { attempt: true, hint: r.hint_tr, better: r.better, note: r.note_tr });
        st.status = 'idle';
        return render();
      }
      if (r.better && r.better.trim().toLowerCase() !== text.toLowerCase()) {
        last.better = r.better;
        last.note = r.note_tr;
      }
      st.draft = '';
      st.history.push({ role: 'assistant', text: r.reply });
      st.helped = false;
      st.showChunks = false;
      st.goalsDone = [...new Set([...st.goalsDone, ...r.goals_done.filter((i) => i >= 0 && i < sc.goals.length)])];
      st.hint = r.hint;
      st.finished = r.finished;
      st.status = 'idle';
      render();
      say(r.reply);
    } catch (e) {
      st.history.pop();
      if (retry) prev.superseded = false;
      st.status = 'idle';
      render();
      const msg = errorText(e);
      toast(msg);
      $('#status').textContent = msg;
      $('#status').classList.add('err');
      if (st.draft && $('#type-input')) $('#type-input').value = st.draft;
    }
  }

  const listener = createListener({
    onInterim: (t) => {
      st.interim = t;
      render();
    },
    onFinal: (t) => send(t),
    onError: (err) => {
      st.status = 'idle';
      render();
      toast(err === 'not-allowed' ? 'Mikrofon izni gerekiyor. Tarayıcı ayarlarından izin ver.' : 'Ses tanıma çalışmadı. Yazarak devam edebilirsin.');
    },
  });

  const ptt = $('#ptt');
  const startTalk = (e) => {
    e.preventDefault();
    if (!listener || st.status !== 'idle') return;
    stopSpeaking();
    st.status = 'listening';
    st.interim = '';
    render();
    try {
      listener.start();
    } catch {
      st.status = 'idle';
      render();
    }
  };
  const endTalk = () => {
    if (st.status === 'listening') listener.stop();
  };
  if (ARTIFACT) {
    // Tap to start, tap again to send: the dictation service needs a real click to start.
    ptt.addEventListener('click', (e) => (st.status === 'listening' ? endTalk() : startTalk(e)));
  } else {
    ptt.addEventListener('pointerdown', startTalk);
    ptt.addEventListener('pointerup', endTalk);
    ptt.addEventListener('pointercancel', endTalk);
    ptt.addEventListener('pointerleave', endTalk);
  }
  ptt.addEventListener('contextmenu', (e) => e.preventDefault());
  if (!listener) ptt.onclick = () => ((st.typing = true), render(), $('#type-input').focus());

  $('#kb-btn').onclick = () => {
    st.typing = !st.typing;
    render();
    if (st.typing) $('#type-input').focus();
  };
  $('#type-row').onsubmit = (e) => {
    e.preventDefault();
    const v = $('#type-input').value;
    if (!v.trim() || st.status !== 'idle') return;
    st.draft = v;
    $('#type-input').value = '';
    send(v);
  };
  $('#hint-btn').onclick = () => {
    st.showHint = !st.showHint;
    render();
  };
  $('#end-btn').onclick = finish;

  async function finish() {
    const userLines = st.history.filter((m) => m.role === 'user').length;
    if (userLines === 0) return go(sc.back || '#talk');
    stopSpeaking();
    clearInterval(timer);
    feedbackView(sc, st.history);
  }

  render();
  // Help after a silence: hint and chunks appear on their own, the partner never hurries.
  function armHelp() {
    clearTimeout(helpTimer);
    const last = st.history[st.history.length - 1];
    if (!comfort.help || st.status !== 'idle' || st.helped || st.finished || last.role !== 'assistant') return;
    helpTimer = setTimeout(() => {
      if (st.status !== 'idle' || ($('#type-input')?.value || '').trim()) return;
      st.helped = true;
      st.showHint = true;
      render();
    }, comfort.help * 1000);
  }
  $('#chunks-btn').onclick = () => {
    st.showChunks = !st.showChunks;
    render();
    if (st.showChunks) msgs.scrollTop = msgs.scrollHeight;
  };
  setTimeout(() => say(sc.opening), 300);
  cleanup = () => {
    clearInterval(timer);
    clearTimeout(helpTimer);
    listener?.stop();
    stopSpeaking();
  };
}

// ---------- FEEDBACK ----------
async function feedbackView(sc, history) {
  app.innerHTML = `<main class="screen">
    ${topbar('Yolculuk raporu', sc.title.toUpperCase(), sc.back || '#talk')}
    <div class="center-load"><div class="spinner"></div><p class="muted">Konuşman inceleniyor…</p></div>
  </main>`;
  let fb;
  try {
    fb = await feedback(sc, history);
  } catch (e) {
    $('.center-load').innerHTML = `<p>${esc(errorText(e))}</p><button class="btn-accent" id="retry">Tekrar dene</button>`;
    $('#retry').onclick = () => feedbackView(sc, history);
    return;
  }
  const score = Math.max(1, Math.min(5, fb.score));
  store.markPractice();
  markDaily('talk');
  store.update((s) => {
    const c = s.completed[sc.id] || { times: 0 };
    s.completed[sc.id] = { times: c.times + 1, lastScore: score };
    fb.corrections.forEach((c) => s.mistakes.push({ ...c, scenarioId: sc.id, at: Date.now() }));
    s.mistakes = s.mistakes.slice(-40);
  });
  // Every correction counts against its grammar topic; a clean lesson chat counts for it.
  fb.corrections.forEach((c) => bumpTopic(c.topic, -8));
  if (sc.topic && !fb.corrections.some((c) => c.topic === sc.topic)) bumpTopic(sc.topic, 6);
  nudgeSkill('speaking', score * 18, 0.12);

  $('.screen').innerHTML = `${topbar('Yolculuk raporu', sc.title.toUpperCase(), sc.back || '#talk')}
    <section class="report">
      <div class="stamp">
        <div class="mono label dark">PUAN</div>
        <div class="score">${'<i class="on"></i>'.repeat(score)}${'<i></i>'.repeat(5 - score)}</div>
        <p>${esc(fb.summary_tr)}</p>
      </div>
      ${fb.strengths_tr.length ? `<h3>İyi gidenler</h3><ul class="plain">${fb.strengths_tr.map((t) => `<li>${icon.check}<span>${esc(t)}</span></li>`).join('')}</ul>` : ''}
      ${
        fb.corrections.length
          ? `<h3>Düzeltmeler</h3>${fb.corrections
              .map(
                (c) => `<div class="corr"><div class="was">${esc(c.original)}</div><div class="now"><span>${esc(c.better)}</span><button class="round-btn sm" data-say="${esc(c.better)}" aria-label="Dinle">${icon.speaker}</button></div><div class="muted small">${esc(c.note_tr)}</div></div>`
              )
              .join('')}`
          : ''
      }
      ${
        fb.new_phrases.length
          ? `<h3>Öğrenmeye değer</h3>${fb.new_phrases
              .map(
                (p, i) => `<div class="phrase card"><div class="phrase-main"><div class="phrase-en">${esc(p.en)}</div><div class="phrase-tr">${esc(p.tr)}</div></div>
                <button class="round-btn sm" data-say="${esc(p.en)}" aria-label="Dinle">${icon.speaker}</button>
                <button class="chip-btn" data-add="${i}">Ekle</button></div>`
              )
              .join('')}`
          : ''
      }
      <div class="tip">${icon.bulb}<span>${esc(fb.next_tip_tr)}</span></div>
      <div class="two">
        <a class="btn-ghost" href="${sc.hash || `#chat--${sc.id}`}">Tekrar konuş</a>
        <a class="btn-accent" href="#home">Rotaya dön</a>
      </div>
    </section>`;
  $$('[data-say]').forEach((b) => (b.onclick = () => speak(b.dataset.say)));
  $$('[data-add]').forEach(
    (b) =>
      (b.onclick = () => {
        const p = fb.new_phrases[+b.dataset.add];
        store.markWord({ word: p.en, meaning: p.tr, example: '', source: sc.title });
        b.textContent = 'Eklendi';
        b.disabled = true;
      })
  );
}

// ---------- READ (library) ----------
function readListView() {
  const prog = store.get().readProgress;
  const next = nextText();
  app.innerHTML = `<main class="screen">
    <header class="page-head"><div class="mono label">OKUMA · İNTERNETSİZ ÇALIŞIR</div><h1>Yol arkadaşı metinler</h1>
    <p class="muted">Seviye seviye kısa hikâyeler. Bilmediğin kelimeye dokun; anlamını gör, listene ekle.</p></header>
    <div class="list">
      ${texts
        .map(
          (t) => `<a class="list-card ${t.id === next.id ? 'next' : ''}" href="#read--${t.id}">
          <div class="lvl mono">S${t.level}</div>
          <div class="grow"><div class="t">${esc(t.title)}</div><div class="muted small">${readingMinutes(t)} dk okuma${t.id === next.id ? ' · sıradaki' : ''}</div></div>
          ${prog[t.id]?.done ? `<span class="accent-text">${icon.check}</span>` : icon.chevron}
        </a>`
        )
        .join('')}
    </div>
    <div class="nav-space"></div>
  </main>${nav('read')}`;
}

// ---------- READER ----------
function tokenize(paragraph, glossary) {
  const keys = Object.keys(glossary).sort((a, b) => b.length - a.length);
  const re = new RegExp(`\\b(${keys.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`, 'gi');
  const parts = [];
  let last = 0;
  for (const m of paragraph.matchAll(re)) {
    if (m.index > last) parts.push(...splitWords(paragraph.slice(last, m.index)));
    parts.push({ word: m[0], key: m[0].toLowerCase(), gloss: true });
    last = m.index + m[0].length;
  }
  if (last < paragraph.length) parts.push(...splitWords(paragraph.slice(last)));
  return parts;
}

function splitWords(s) {
  return s.split(/([A-Za-z][A-Za-z'’-]*)/).map((piece, i) => (i % 2 ? { word: piece, key: piece.toLowerCase().replace(/’/g, "'") } : { text: piece }));
}

function readerView(id) {
  const t = getText(id);
  if (!t) return go('#read');
  const glossary = Object.fromEntries(Object.entries(t.glossary).map(([k, v]) => [k.toLowerCase(), v]));
  let reading = false;

  const paraHtml = () =>
    t.paragraphs
      .map(
        (p, pi) =>
          `<p>${tokenize(p, glossary)
            .map((tok) =>
              tok.text !== undefined
                ? esc(tok.text)
                : `<span class="w${store.isMarked(tok.key) ? ' marked' : ''}" role="button" tabindex="0" data-k="${esc(tok.key)}" data-p="${pi}">${esc(tok.word)}</span>`
            )
            .join('')}</p>`
      )
      .join('');

  app.innerHTML = `<main class="screen reader">
    <header class="topbar">
      <a href="#read" class="icon-btn" aria-label="Geri">${icon.back}</a>
      <div class="topbar-title"><div class="mono sub">SEVİYE ${t.level} · ${readingMinutes(t)} DK OKUMA</div></div>
      <span class="badge coral">${icon.download}ÇEVRİMDIŞI</span>
    </header>
    <div class="progress"><i id="prog"></i></div>
    <div class="reader-body" id="body">
      <h1 class="r-title">${esc(t.title)}</h1>
      <div class="muted small r-sub">Bilmediğin kelimeye dokun, işaretle.</div>
      <button class="link-btn" id="listen-all">${icon.play}<span>Metni dinle</span></button>
      <div class="r-text" id="rtext">${paraHtml()}</div>
      <button class="btn-accent wide" id="done-btn">Bitirdim</button>
      <div class="sheet-space"></div>
    </div>
  </main>
  <dialog class="sheet" id="word-sheet"></dialog>`;

  const body = $('#body');
  body.onscroll = () => {
    const p = body.scrollTop / Math.max(1, body.scrollHeight - body.clientHeight);
    $('#prog').style.width = `${Math.min(100, Math.round(p * 100))}%`;
  };

  const sheet = $('#word-sheet');
  sheet.onclick = (e) => e.target === sheet && sheet.close();

  function refreshMarks() {
    $$('.w').forEach((el) => el.classList.toggle('marked', store.isMarked(el.dataset.k)));
  }

  async function openWord(key, pi, el) {
    $$('.w.active').forEach((x) => x.classList.remove('active'));
    el.classList.add('active');
    const sentence = t.paragraphs[pi].split(/(?<=[.!?])\s+/).find((s) => s.toLowerCase().includes(key)) || t.paragraphs[pi];
    let entry = glossary[key] ? { meaning: glossary[key].tr, example: glossary[key].ex } : null;
    const cached = store.get().lookups[key];
    if (!entry && cached) entry = cached;

    const draw = (state) => {
      const marked = store.isMarked(key);
      sheet.innerHTML = `<div class="sheet-handle"></div>
        <div class="sheet-head"><div><div class="sheet-word">${esc(el.textContent)}</div><div class="mono muted small">${esc(sentence)}</div></div>
        <button class="round-btn dark" id="say" aria-label="Telaffuzu dinle">${icon.speaker}</button></div>
        ${
          entry
            ? `<div class="meaning">${esc(entry.meaning)}</div>${entry.example ? `<div class="example">“${esc(entry.example)}”</div>` : ''}`
            : state === 'loading'
              ? `<div class="meaning muted">Anlamı getiriliyor…</div>`
              : `<div class="meaning muted">${navigator.onLine ? 'Anlam alınamadı.' : 'Bu kelimenin anlamı internet gelince gelecek. Şimdilik işaretleyebilirsin.'}</div>`
        }
        <div class="sheet-actions">
          <button class="btn-dark grow" id="mark">${marked ? 'Listemden çıkar' : 'Kelimelerime ekle'}</button>
          <button class="btn-outline" id="practice">${canListen ? 'Sesli söyle' : 'Yavaş dinle'}</button>
        </div>
        <div class="mono small center muted" id="practice-out"></div>`;
      $('#say', sheet).onclick = () => speak(el.textContent);
      $('#mark', sheet).onclick = () => {
        if (store.isMarked(key)) store.unmarkWord(key);
        else store.markWord({ word: el.textContent.toLowerCase(), meaning: entry?.meaning || '', example: entry?.example || '', source: t.title });
        refreshMarks();
        draw();
      };
      $('#practice', sheet).onclick = () => practiceWord(el.textContent, $('#practice-out', sheet));
    };

    draw(entry ? null : 'loading');
    if (!sheet.open) sheet.showModal();
    if (!entry && navigator.onLine && (ARTIFACT || store.get().apiKey)) {
      try {
        const r = await lookup(el.textContent, sentence);
        entry = { meaning: r.meaning_tr, example: r.example };
        store.update((s) => (s.lookups[key] = entry));
        if (store.isMarked(key)) store.markWord({ word: key, meaning: entry.meaning, example: entry.example });
      } catch {
        /* shown as unavailable */
      }
      if (sheet.open) draw();
    } else if (!entry) draw();
  }

  $('#rtext').addEventListener('click', (e) => {
    const el = e.target.closest('.w');
    if (el) openWord(el.dataset.k, +el.dataset.p, el);
  });
  $('#rtext').addEventListener('keydown', (e) => {
    const el = e.target.closest('.w');
    if (el && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      openWord(el.dataset.k, +el.dataset.p, el);
    }
  });

  $('#listen-all').onclick = async () => {
    const btn = $('#listen-all');
    if (reading) {
      reading = false;
      stopSpeaking();
      btn.innerHTML = `${icon.play}<span>Metni dinle</span>`;
      return;
    }
    reading = true;
    btn.innerHTML = `${icon.stop}<span>Durdur</span>`;
    for (const p of t.paragraphs) {
      if (!reading) break;
      await speak(p, { story: true });
      if (reading) await new Promise((r) => setTimeout(r, 900));
    }
    reading = false;
    btn.innerHTML = `${icon.play}<span>Metni dinle</span>`;
  };

  $('#done-btn').onclick = () => {
    store.update((s) => (s.readProgress[t.id] = { done: true }));
    store.markPractice();
    markDaily('read');
    const nxt = texts[texts.findIndex((x) => x.id === t.id) + 1];
    toast(nxt ? `Harika! Sıradaki: ${nxt.title}` : 'Harika! Tüm metinleri bitirdin.');
    go(nxt ? `#read--${nxt.id}` : '#read');
  };

  cleanup = () => {
    reading = false;
    stopSpeaking();
  };
}

function practiceWord(word, out) {
  if (!canListen) {
    speak(word, { rate: 0.6 });
    return;
  }
  const target = word.toLowerCase().replace(/[^a-z' ]/g, '');
  out.textContent = 'Dinliyorum… söyle ve bekle';
  const l = createListener({
    onInterim: (t) => (out.textContent = `“${t}”`),
    onFinal: (t) => {
      const heard = t.toLowerCase().replace(/[^a-z' ]/g, '');
      out.textContent = heard.includes(target) ? 'Harika, doğru duydum!' : heard ? `“${t}” duydum. Bir daha dene.` : 'Duyamadım, tekrar dene.';
    },
    onError: () => (out.textContent = 'Mikrofon kullanılamadı.'),
  });
  l.start();
  setTimeout(() => l.stop(), 3500);
}

// ---------- WORDS ----------
function wordsView() {
  const list = Object.values(store.get().marked).sort((a, b) => b.addedAt - a.addedAt);
  app.innerHTML = `<main class="screen">
    <header class="page-head"><div class="mono label">KELİMELERİM · ${list.length}</div><h1>Topladığın kelimeler</h1>
    <p class="muted">Okurken işaretlediklerin ve sohbetlerden eklediklerin burada. Kelime oyunları bu listeden de beslenir.</p></header>
    ${
      list.length
        ? `<div class="list">${list
            .map(
              (w) => `<div class="word-card">
          <div class="grow"><div class="t">${esc(w.word)}</div>${w.meaning ? `<div class="small">${esc(w.meaning)}</div>` : ''}${w.example ? `<div class="muted small ex">“${esc(w.example)}”</div>` : ''}</div>
          <button class="round-btn sm" data-say="${esc(w.word)}" aria-label="Dinle">${icon.speaker}</button>
          <button class="round-btn sm ghost" data-del="${esc(w.word)}" aria-label="Sil">${icon.trash}</button>
        </div>`
            )
            .join('')}</div>`
        : `<div class="empty">${icon.book}<p>Henüz kelime yok. Bir metin aç ve bilmediğin kelimeye dokun.</p><a class="btn-accent" href="#read">Okumaya başla</a></div>`
    }
    <div class="nav-space"></div>
  </main>${nav('profile')}`;
  $$('[data-say]').forEach((b) => (b.onclick = () => speak(b.dataset.say)));
  $$('[data-del]').forEach(
    (b) =>
      (b.onclick = () => {
        store.unmarkWord(b.dataset.del);
        wordsView();
      })
  );
}

// ---------- SETTINGS ----------
function settingsView() {
  const s = store.get();
  app.innerHTML = `<main class="screen">
    ${topbar('Ayarlar', '', '#profile')}
    <section class="form">
      <label class="field"><span>Adın</span><input id="name" value="${esc(s.name || '')}" autocomplete="given-name"></label>
      ${ARTIFACT ? '<p class="muted small">Bu deneme sürümünde sohbet doğrudan Claude hesabınla çalışır, anahtar gerekmez.</p>' : `<label class="field"><span>Claude API anahtarı</span><input id="key" type="password" value="${esc(s.apiKey)}" placeholder="sk-ant-…" autocomplete="off"></label>
      <p class="muted small">Sesli sohbet ve geri bildirim için gerekiyor. Anahtar yalnızca bu telefonda saklanır. Anahtarı <b>console.anthropic.com</b> adresinde, API Keys bölümünden alabilirsin.</p>`}
      <label class="field"><span>Konuşma hızı · <b id="rate-v">${s.speechRate.toFixed(2)}</b></span><input id="rate" type="range" min="0.6" max="1.2" step="0.05" value="${s.speechRate}"></label>
      <button class="btn-outline light" id="test">${icon.speaker}Sesi dene</button>
      <h3 class="sec-title">Rahat konuşma</h3>
      <p class="muted small">Konuşurken geriliyorsan bunlar yardımcı olur.</p>
      <label class="field"><span>Takılınca yardım</span><select id="c-help">${[[0, 'Kapalı'], [5, '5 saniye sessiz kalınca'], [10, '10 saniye sessiz kalınca'], [20, '20 saniye sessiz kalınca']].map(([v, t]) => `<option value="${v}" ${s.comfort.help === v ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
      <label class="toggle"><input type="checkbox" id="c-endfix" ${s.comfort.endFix ? 'checked' : ''}><span><b>Düzeltmeleri sona bırak</b><br><span class="small muted">Sohbet sırasında hata gösterilmez, hepsi geri bildirimde.</span></span></label>
      <label class="toggle"><input type="checkbox" id="c-patient" ${s.comfort.patient ? 'checked' : ''}><span><b>Sabırlı konuşma arkadaşı</b><br><span class="small muted">Daha kısa ve basit cümleler, daha yavaş ses, acele yok.</span></span></label>
      <label class="toggle"><input type="checkbox" id="c-timer" ${s.comfort.hideTimer ? 'checked' : ''}><span><b>Sohbette süreyi gizle</b></span></label>
      <button class="btn-accent wide" id="save">Kaydet</button>
      <button class="link-btn danger" id="reset">${icon.trash}<span>Tüm ilerlemeyi sıfırla</span></button>
    </section>
  </main>`;
  $('#rate').oninput = (e) => ($('#rate-v').textContent = (+e.target.value).toFixed(2));
  $('#test').onclick = () => speak('Hi! Ready for some practice today?', { rate: +$('#rate').value });
  $('#save').onclick = () => {
    store.update((st) => {
      st.name = $('#name').value.trim();
      if ($('#key')) st.apiKey = $('#key').value.trim();
      st.speechRate = +$('#rate').value;
      st.comfort = { help: +$('#c-help').value, endFix: $('#c-endfix').checked, patient: $('#c-patient').checked, hideTimer: $('#c-timer').checked };
    });
    toast('Kaydedildi');
    go('#home');
  };
  let armed = false;
  $('#reset').onclick = () => {
    if (!armed) {
      armed = true;
      $('#reset span').textContent = 'Emin misin? Silmek için tekrar dokun';
      return;
    }
    store.update((st) => {
      st.streakDays = [];
      st.completed = {};
      st.marked = {};
      st.mistakes = [];
      st.readProgress = {};
      st.profile = null;
      st.review = {};
      st.fluency = [];
      st.habit = null;
      st.topics = {};
      st.lessonsDone = {};
    });
    toast('Sıfırlandı');
  };
}

// ---------- router ----------
function route() {
  if (typeof cleanup === 'function') cleanup();
  cleanup = null;
  const [view, arg] = (location.hash.replace(/^#\/?/, '') || 'home').split(/--|\//);
  window.scrollTo(0, 0);
  if (view === 'talk') talkView();
  else if (view === 'chat') chatView(arg);
  else if (view === 'read' && arg) readerView(arg);
  else if (view === 'read') readListView();
  else if (view === 'words') wordsView();
  else if (view === 'test') cleanup = testIntroView() || null;
  else if (view === 'lessons') lessonsView();
  else if (view === 'lesson') cleanup = lessonView(arg) || null;
  else if (view === 'listen') cleanup = listenView(arg) || null;
  else if (view === 'chunks') chunksView();
  else if (view === 'chunk') cleanup = chunkView(arg) || null;
  else if (view === 'lchat') chatView(lessonScenario(arg));
  else if (view === 'profile') profileView();
  else if (view === 'review') cleanup = reviewView() || null;
  else if (view === 'story' && arg) cleanup = storyView(arg) || null;
  else if (view === 'story') storyListView();
  else if (view === 'habit') cleanup = habitView() || null;
  else if (view === 'games') gamesView();
  else if (view === 'game') cleanup = gameView(arg) || null;
  else if (view === 'settings') settingsView();
  else homeView();
}

window.addEventListener('hashchange', route);
app.innerHTML = '<main class="screen"><div class="center-load"><div class="spinner"></div></div></main>';
ready.finally(route);

if (!ARTIFACT && 'serviceWorker' in navigator && import.meta.env.PROD) {
  navigator.serviceWorker.register('./sw.js');
  // Warm the offline cache with everything the first visit already loaded (scripts, styles, fonts).
  navigator.serviceWorker.ready.then(async () => {
    const urls = performance
      .getEntriesByType('resource')
      .map((e) => e.name)
      .filter((u) => new URL(u).origin === location.origin);
    const cache = await caches.open('gece-treni-v1');
    await Promise.all(urls.map((u) => cache.match(u).then((hit) => hit || cache.add(u).catch(() => {}))));
  });
}
