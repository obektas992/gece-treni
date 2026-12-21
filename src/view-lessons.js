// Grammar lessons: list by unit, and a six-step lesson (scene, explanation, examples, exercises, speaking, mini chat).
import { app, esc, $, $$, go, toast, errorText, topbar, nav, aiReady, md, norm, shuffle } from './ui.js';
import { icon } from './icons.js';
import { speak, stopSpeaking } from './speech.js';
import { voiceBox } from './voice.js';
import { checkAnswer } from './ai.js';
import * as store from './store.js';
import { units, topics, lessons, getTopic } from './data/grammar.js';
import { setTopic, nudgeSkill, recommendedLesson } from './progress.js';
import { listenResume } from './view-listen.js';

// ---------- list ----------
export function lessonsView() {
  const s = store.get();
  const rec = recommendedLesson();
  const ready = topics.filter((t) => lessons[t.id]).length;
  const lr = listenResume();
  app.innerHTML = `<main class="screen">
    <div class="page-head"><div class="mono label">GRAMER HATTI · ${ready}/${topics.length} DERS HAZIR</div><h1>Dersler</h1></div>
    ${
      !s.profile
        ? `<a class="row-card accent-card" href="#test"><span class="ic accent">${icon.target}</span><div class="row-text"><b>Önce seviyeni ölçelim</b><br><span class="small">Sınav, hangi konudan başlaman gerektiğini gösterir.</span></div>${icon.chevron}</a>`
        : rec
          ? `<a class="ticket mini" href="#lesson--${rec.id}"><div class="ticket-top"><div class="mono ticket-meta"><span>SANA ÖNERİLEN</span><span>${rec.level}</span></div><h2>${esc(rec.title)}</h2><p>${rec.score != null ? `Bu konudaki puanın ${rec.score}/100. Bir tur yapalım.` : 'Henüz denenmedi. Başlamak için iyi bir yer.'}</p></div></a>`
          : ''
    }
    <a class="row-card listen-card" href="#listen"><span class="ic accent">${icon.speaker}</span><div class="row-text"><b>${lr ? 'Sesli derslere devam et' : 'Baştan sona dinle'}</b><br><span class="small">${lr ? `${lr.level} · ${esc(lr.title)} · ${lr.heard}/${ready} ders dinlendi` : `A1'den C2'ye ${ready} ders: Türkçe anlatım, İngilizce örnekler.`}</span></div>${icon.play}</a>
    ${units
      .map((u, ui) => {
        const list = topics.filter((t) => t.unit === u.id);
        return `<section class="unit"><div class="unit-head"><span class="mono accent-text">${u.id}</span><span>${esc(u.title)}</span></div>
        ${list
          .map((t) => {
            const has = !!lessons[t.id];
            const sc = s.topics[t.id]?.score;
            const done = s.lessonsDone[t.id];
            return has
              ? `<div class="lesson-line"><a class="lesson-row" href="#lesson--${t.id}">
                  <span class="ldot ${done ? 'done' : sc != null && sc < 50 ? 'weak' : ''}"></span>
                  <span class="grow"><span class="lr-title">${esc(t.title)}</span>${sc != null ? `<span class="mini-bar"><i style="width:${sc}%"></i></span>` : ''}</span>
                  ${icon.chevron}</a><a class="round-btn sm listen-btn" href="#listen--${t.id}" aria-label="${esc(t.title)} dersini dinle">${icon.speaker}</a></div>`
              : `<div class="lesson-row locked"><span class="ldot"></span><span class="grow"><span class="lr-title">${esc(t.title)}</span></span><span class="mono small muted">yakında</span></div>`;
          })
          .join('')}</section>`;
      })
      .join('')}
    <div class="nav-space"></div>
  </main>${nav('lessons')}`;
}

// ---------- lesson ----------
const STEPS = ['Sahne', 'Konu', 'Örnekler', 'Isınma', 'Alıştırma', 'Konuş', 'Sohbet'];
// Exercises go from recognising to producing: choose, fill in, order, translate.
const EX_ORDER = { choice: 0, gap: 1, order: 2, tr: 3 };

export function lessonView(id) {
  const L = lessons[id];
  const T = getTopic(id);
  if (!L || !T) return go('#lessons');
  const st = { step: 0, ex: 0, right: 0, answered: false, speakOk: null, wu: 0, wuRight: 0 };
  const exercises = [...L.exercises].sort((a, b) => EX_ORDER[a.t] - EX_ORDER[b.t]);
  // Warm-up: is this sentence right or wrong? Built from the lesson's common mistakes and examples.
  const warm = shuffle([
    ...L.mistakes.map((m) => ({ s: m.wrong, ok: false, fix: m.right, note: m.note })),
    ...L.mistakes.map((m) => ({ s: m.right, ok: true, note: m.note })),
    ...L.examples.slice(0, 2).map(([en]) => ({ s: en, ok: true })),
  ]).slice(0, 6);
  let voice = null;

  function frame(inner, nextLabel = 'Devam', nextDisabled = false) {
    voice?.destroy();
    voice = null;
    app.innerHTML = `<main class="screen lesson">
      ${topbar(T.title, `${T.level} · ${STEPS[st.step].toUpperCase()}`, '#lessons')}
      <div class="steps">${STEPS.map((s, i) => `<span class="${i < st.step ? 'done' : i === st.step ? 'now' : ''}"></span>`).join('')}</div>
      ${inner}
      <div class="grow"></div>
      <button class="btn-accent wide" id="next" ${nextDisabled ? 'disabled' : ''}>${nextLabel}</button>
    </main>`;
    $$('[data-say]').forEach((b) => (b.onclick = () => speak(b.dataset.say)));
    $('#next').onclick = () => {
      stopSpeaking();
      st.step++;
      render();
    };
  }

  function render() {
    window.scrollTo(0, 0);
    if (st.step === 0) {
      frame(`<h2 class="lesson-h">Önce dinle</h2>
        <p class="muted small">Konuyu gerçek bir konuşmada gör. Satırlara dokunup dinleyebilirsin.</p>
        <div class="scene">${L.scene
          .map(
            ([who, line]) => `<button class="scene-line ${who === 'A' ? 'a' : 'b'}" data-say="${esc(line)}"><span class="mono">${who}</span><span>${esc(line)}</span></button>`
          )
          .join('')}</div>
        <button class="btn-ghost" id="play-all">${icon.play}Hepsini dinle</button>
        <a class="link-btn center" href="#listen--${id}">${icon.speaker}<span>Bu dersi sesli dinle</span></a>`);
      $('#play-all').onclick = async () => {
        for (const [, line] of L.scene) await speak(line);
      };
    } else if (st.step === 1) {
      frame(`<h2 class="lesson-h">Konu anlatımı</h2>
        <div class="explain">${L.explain.map((p) => `<p>${md(p)}</p>`).join('')}</div>
        <h3 class="sub-h">Sık yapılan hatalar</h3>
        ${L.mistakes.map((m) => `<div class="corr"><div class="was">${esc(m.wrong)}</div><div class="now"><span>${esc(m.right)}</span></div><div class="muted small">${esc(m.note)}</div></div>`).join('')}`);
    } else if (st.step === 2) {
      frame(`<h2 class="lesson-h">Örnek cümleler</h2>
        <p class="muted small">Sesli tekrar et. Ağzının alışması konuşurken donmanı azaltır.</p>
        ${L.examples
          .map(([en, tr]) => `<div class="phrase card"><div class="phrase-main"><div class="phrase-en">${esc(en)}</div><div class="phrase-tr">${esc(tr)}</div></div><button class="round-btn sm" data-say="${esc(en)}" aria-label="Dinle">${icon.speaker}</button></div>`)
          .join('')}`, 'Isınmaya geç');
    } else if (st.step === 3) {
      warmUp();
    } else if (st.step === 4) {
      exercise();
    } else if (st.step === 5) {
      speakStep();
    } else if (st.step === 6) {
      result();
    }
  }

  // ----- warm-up: right or wrong? -----
  function warmUp() {
    if (st.wu >= warm.length) {
      st.step++;
      return render();
    }
    const w = warm[st.wu];
    frame(`<div class="ex-count mono label">ISINMA ${st.wu + 1} / ${warm.length} · DOĞRU ${st.wuRight}</div>
      <p class="muted small">Bu cümle doğru mu?</p>
      <div class="q-card"><p class="q-en">${esc(w.s)}</p></div>
      <div class="two"><button class="opt tf" data-v="0">${icon.x}Yanlış</button><button class="opt tf" data-v="1">${icon.check}Doğru</button></div>
      <div id="fb"></div>`, 'Sonraki', true);
    $('#next').onclick = () => {
      st.wu++;
      warmUp();
    };
    $$('.tf').forEach(
      (b) =>
        (b.onclick = () => {
          const ok = (b.dataset.v === '1') === w.ok;
          if (ok) st.wuRight++;
          b.classList.add(ok ? 'right' : 'wrong');
          $$('.tf').forEach((x) => (x.disabled = true));
          $('#fb').innerHTML = `<div class="feedback ${ok ? 'ok' : 'no'}"><b>${ok ? 'Bildin!' : 'Olmadı.'}</b><div>Bu cümle ${w.ok ? '<b>doğru</b>' : `<b>yanlış</b>. Doğrusu: <b class="accent-text">${esc(w.fix)}</b>`}</div>${w.note ? `<div class="small">${esc(w.note)}</div>` : ''}</div>`;
          $('#next').disabled = false;
        })
    );
  }

  // ----- exercises -----
  function exercise() {
    if (st.ex >= exercises.length) {
      st.step++;
      return render();
    }
    const x = exercises[st.ex];
    st.answered = false;
    const head = `<div class="ex-count mono label">SORU ${st.ex + 1} / ${exercises.length} · DOĞRU ${st.right}</div>`;
    const qHtml = (q) => esc(q).replace('___', '<span class="gap">_____</span>');
    let body = '';
    if (x.t === 'choice') body = `<div class="q-card"><p class="q-en">${qHtml(x.q)}</p></div><div class="opts">${x.opts.map((o, i) => `<button class="opt" data-o="${i}">${esc(o)}</button>`).join('')}</div>`;
    else if (x.t === 'gap') body = `<p class="muted small">Boşluğu doldur.</p><div class="q-card"><p class="q-en">${qHtml(x.q)}</p></div><form class="ans-row" id="f"><input id="in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Cevabın"><button class="round-btn accent" aria-label="Kontrol">${icon.check}</button></form>`;
    else if (x.t === 'order') body = `<p class="muted small">Kelimeleri sıraya diz.</p><div class="built" id="built"></div><div class="chips" id="pool">${shuffle(x.words.map((w, i) => ({ w, i }))).map(({ w, i }) => `<button class="word-chip" data-i="${i}">${esc(w)}</button>`).join('')}</div><button class="btn-ghost" id="check-order" disabled>Kontrol et</button>`;
    else if (x.t === 'tr') body = `<p class="muted small">İngilizceye çevir.</p><div class="q-card"><p class="q-tr-big">${esc(x.tr)}</p></div><form class="ans-row" id="f"><input id="in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="İngilizce yaz"><button class="round-btn accent" aria-label="Kontrol">${icon.check}</button></form>`;
    frame(`${head}${body}<div id="fb"></div>`, 'Sonraki', true);
    $('#next').onclick = () => {
      st.ex++;
      exercise();
    };

    const done = (ok, extra = '') => {
      if (st.answered) return;
      st.answered = true;
      if (ok) st.right++;
      $('#fb').innerHTML = `<div class="feedback ${ok ? 'ok' : 'no'}"><b>${ok ? 'Doğru!' : 'Olmadı.'}</b>${extra ? `<div>${extra}</div>` : ''}<div class="small">${esc(x.why)}</div></div>`;
      $('#next').disabled = false;
      $$('.opt, #f input, #f button, .word-chip, #check-order').forEach((el) => (el.disabled = true));
    };

    if (x.t === 'choice') {
      $$('.opt').forEach(
        (b) =>
          (b.onclick = () => {
            const ok = +b.dataset.o === x.a;
            b.classList.add(ok ? 'right' : 'wrong');
            if (!ok) $(`.opt[data-o="${x.a}"]`).classList.add('right');
            done(ok);
          })
      );
    } else if (x.t === 'gap') {
      $('#in').focus();
      $('#f').onsubmit = (e) => {
        e.preventDefault();
        const v = $('#in').value;
        if (!v.trim()) return;
        const ok = x.a.some((a) => norm(a) === norm(v));
        done(ok, ok ? '' : `Doğrusu: <b>${esc(x.a[0])}</b>`);
      };
    } else if (x.t === 'order') {
      const built = [];
      const draw = () => {
        $('#built').innerHTML = built.length ? built.map((i, k) => `<button class="word-chip on" data-k="${k}">${esc(x.words[i])}</button>`).join('') : '<span class="muted small">Aşağıdaki kelimelere sırayla dokun</span>';
        $$('#pool .word-chip').forEach((b) => (b.hidden = built.includes(+b.dataset.i)));
        $$('#built [data-k]').forEach((b) => (b.onclick = () => (built.splice(+b.dataset.k, 1), draw())));
        $('#check-order').disabled = built.length !== x.words.length;
      };
      $$('#pool .word-chip').forEach((b) => (b.onclick = () => (built.push(+b.dataset.i), draw())));
      $('#check-order').onclick = () => {
        const v = built.map((i) => x.words[i]).join(' ');
        const ok = norm(v) === norm(x.a);
        done(ok, ok ? '' : `Doğrusu: <b>${esc(x.a)}</b>`);
      };
      draw();
    } else if (x.t === 'tr') {
      $('#in').focus();
      $('#f').onsubmit = async (e) => {
        e.preventDefault();
        const v = $('#in').value;
        if (!v.trim() || st.answered) return;
        if (x.a.some((a) => norm(a) === norm(v))) return done(true);
        if (!aiReady()) return done(false, `Örnek cevap: <b>${esc(x.a[0])}</b>`);
        $('#fb').innerHTML = '<div class="feedback"><span class="spinner sm"></span> Claude kontrol ediyor…</div>';
        $('#f button').disabled = true;
        try {
          const r = await checkAnswer({ focus: T.title, task: `Translate into English: "${x.tr}"`, answer: v, reference: x.a[0] });
          done(r.ok, `${r.better ? `Daha iyi: <b class="accent-text">${esc(r.better)}</b><br>` : ''}${esc(r.note_tr)}`);
        } catch (err) {
          done(false, `Örnek cevap: <b>${esc(x.a[0])}</b>`);
          toast(errorText(err));
        }
      };
    }
  }

  // ----- speaking -----
  function speakStep() {
    const can = aiReady();
    frame(`<h2 class="lesson-h">Şimdi sen söyle</h2>
      <div class="q-card"><p class="q-tr-big">${esc(L.speak.task)}</p></div>
      <div id="vb"></div>
      <div id="fb"></div>
      ${can ? `<button class="btn-ghost" id="check">${icon.check}Kontrol et</button>` : `<p class="muted small">İnternet olmadığı için kontrol edilemiyor. Örnek: “${esc(L.speak.example)}”</p>`}
      <button class="link-btn center" id="ex-say">${icon.speaker}<span>Örnek cevabı dinle</span></button>`, 'Devam');
    voice = voiceBox($('#vb'));
    $('#ex-say').onclick = () => speak(L.speak.example);
    $('#check')?.addEventListener('click', async () => {
      const v = voice.value();
      if (v.split(/\s+/).length < 3) return toast('Biraz daha uzun bir cevap dene.');
      $('#check').disabled = true;
      $('#fb').innerHTML = '<div class="feedback"><span class="spinner sm"></span> Claude dinliyor…</div>';
      try {
        const r = await checkAnswer({ focus: T.title, task: L.speak.task, answer: v, reference: L.speak.example });
        st.speakOk = r.ok;
        $('#fb').innerHTML = `<div class="feedback ${r.ok ? 'ok' : 'no'}"><b>${r.ok ? 'Güzel!' : 'Neredeyse.'}</b><div>${esc(r.note_tr)}</div>${r.better ? `<div class="better">“${esc(r.better)}” <button class="round-btn sm" data-say="${esc(r.better)}" aria-label="Dinle">${icon.speaker}</button></div>` : ''}</div>`;
        $$('[data-say]', $('#fb')).forEach((b) => (b.onclick = () => speak(b.dataset.say)));
      } catch (err) {
        toast(errorText(err));
      }
      $('#check').disabled = false;
    });
  }

  // ----- result + mini chat -----
  function result() {
    const n = L.exercises.length;
    const pct = Math.round((st.right / n) * 100 * 0.85 + (st.speakOk === true ? 15 : st.speakOk === false ? 5 : 10));
    setTopic(id, pct, 1.4);
    nudgeSkill('grammar', pct, 0.1);
    store.update((s) => {
      const d = s.lessonsDone[id];
      s.lessonsDone[id] = { at: Date.now(), pct, times: (d?.times || 0) + 1 };
    });
    store.markPractice();
    const score = store.get().topics[id]?.score ?? pct;
    voice?.destroy();
    app.innerHTML = `<main class="screen lesson">
      ${topbar(T.title, 'DERS SONU', '#lessons')}
      <div class="steps">${STEPS.map((_, i) => `<span class="${i < STEPS.length - 1 ? 'done' : 'now'}"></span>`).join('')}</div>
      <section class="stamp">
        <div class="mono label dark">ALIŞTIRMALAR</div>
        <div class="level-big">${st.right}/${n}</div>
        <p>Konu puanın: <b>${score}/100</b>. ${score >= 75 ? 'Bu konu oturuyor. Birkaç gün sonra kısa bir tekrar yeterli.' : 'Biraz daha pratik iyi gelir. Sohbette bu yapıyı kullanmayı dene.'}</p>
      </section>
      <section class="ticket">
        <div class="ticket-top">
          <div class="mono ticket-meta"><span>SON ADIM · MİNİ SOHBET</span><span>~3 dk</span></div>
          <h2>${esc(L.chat.partner.name)} ile konuş</h2>
          <p>${esc(L.chat.brief)}</p>
        </div>
        <div class="ticket-cut"></div>
        <div class="ticket-bottom"><div class="mono ticket-time">ODAK<br><b>${esc(T.title)}</b></div><a class="btn-dark" href="#lchat--${id}">${icon.mic}Başla</a></div>
      </section>
      <div class="two"><button class="btn-ghost" id="again">Dersi tekrarla</button><a class="btn-accent" href="#lessons">Derslere dön</a></div>
    </main>`;
    $('#again').onclick = () => {
      Object.assign(st, { step: 0, ex: 0, right: 0, speakOk: null, wu: 0, wuRight: 0 });
      render();
    };
  }

  render();
  return () => {
    stopSpeaking();
    voice?.destroy();
  };
}

// A role-play built from a lesson, with the grammar point as focus.
export function lessonScenario(id) {
  const L = lessons[id];
  const T = getTopic(id);
  if (!L || !T) return null;
  return {
    id: `lesson-${id}`,
    topic: id,
    hash: `#lchat--${id}`,
    back: `#lesson--${id}`,
    title: `${T.title} · sohbet`,
    level: T.level,
    minutes: 3,
    partner: L.chat.partner,
    brief: L.chat.brief,
    goals: L.chat.goals,
    opening: L.chat.opening,
    hint: L.chat.hint,
    grammarFocus: T.title,
  };
}
