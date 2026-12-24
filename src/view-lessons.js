// Grammar lessons: list by unit, and a six-step lesson (scene, explanation, examples, exercises, speaking, mini chat).
import { app, esc, $, $$, go, toast, errorText, topbar, nav, aiReady, md, norm, shuffle } from './ui.js';
import { icon } from './icons.js';
import { speak, stopSpeaking } from './speech.js';
import { voiceBox } from './voice.js';
import { checkAnswer } from './ai.js';
import { markDaily } from './daily.js';
import * as store from './store.js';
import { units, topics, lessons, getTopic } from './data/grammar.js';
import { setTopic, nudgeSkill, recommendedLesson, isUnlocked, nextLesson, prevLesson, passed } from './progress.js';
import { practiceSet, examSet, EXAM_SIZE, PASS } from './lesson-gen.js';
import { listenResume } from './view-listen.js';

// ---------- list ----------
export function lessonsView() {
  const s = store.get();
  const rec = recommendedLesson();
  const ready = topics.filter((t) => lessons[t.id]).length;
  const lr = listenResume();
  app.innerHTML = `<main class="screen">
    <div class="page-head"><div class="mono label">GRAMER HATTI · ${topics.filter((t) => passed(t.id)).length}/${ready} DERS GEÇİLDİ</div><h1>Dersler</h1></div>
    <p class="muted small">Her dersin sonunda kısa bir sınav var. %${PASS} ile geçince sıradaki ders açılır. Sesli dersler hep açık.</p>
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
            const done = passed(t.id);
            if (has && !isUnlocked(t.id))
              return `<div class="lesson-line"><button class="lesson-row locked" data-locked="${t.id}"><span class="ldot"></span><span class="grow"><span class="lr-title">${esc(t.title)}</span></span>${icon.lock}</button><a class="round-btn sm listen-btn" href="#listen--${t.id}" aria-label="${esc(t.title)} dersini dinle">${icon.speaker}</a></div>`;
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
  $$('[data-locked]').forEach(
    (b) =>
      (b.onclick = () => {
        const pv = prevLesson(b.dataset.locked);
        toast(pv ? `Bu ders, “${pv.title}” sınavını geçince açılır.` : 'Bu ders henüz kilitli.');
      })
  );
}

// ---------- lesson ----------
const STEPS = ['Sahne', 'Konu', 'Örnekler', 'Isınma', 'Alıştırma', 'Konuş', 'Sınav'];

export function lessonView(id) {
  const L = lessons[id];
  const T = getTopic(id);
  if (!L || !T) return go('#lessons');
  if (!isUnlocked(id)) {
    const pv = prevLesson(id);
    toast(pv ? `Önce “${pv.title}” dersinin sınavını geç.` : 'Bu ders henüz kilitli.');
    return go('#lessons');
  }
  const st = { step: 0, ex: 0, right: 0, speakOk: null, wu: 0, wuRight: 0, exam: null };
  // Practice: the written exercises plus listening, matching, correct-sentence and fix-it items, easy to hard.
  const practice = practiceSet(L);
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
        <button class="link-btn center" id="skip-exam">${icon.target}<span>Konuyu biliyorsan doğrudan sınava gir</span></button>
        <a class="link-btn center" href="#listen--${id}">${icon.speaker}<span>Bu dersi sesli dinle</span></a>`);
      $('#skip-exam').onclick = () => {
        stopSpeaking();
        st.step = 6;
        render();
      };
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
      examIntro();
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

  // ----- one question (practice or exam) -----
  // In the exam there is no feedback per question; answers are scored at the end.
  function ask(x, head, exam, onNext) {
    let answered = false;
    const qHtml = (q) => esc(q).replace('___', '<span class="gap">_____</span>');
    const input = (ph) => `<form class="ans-row" id="f"><input id="in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${ph}"><button class="round-btn accent" aria-label="Kontrol">${icon.check}</button></form>`;
    let body = '';
    if (x.t === 'choice') body = `<div class="q-card"><p class="q-en">${qHtml(x.q)}</p></div><div class="opts">${x.opts.map((o, i) => `<button class="opt" data-o="${i}">${esc(o)}</button>`).join('')}</div>`;
    else if (x.t === 'gap') body = `<p class="muted small">Boşluğu doldur.</p><div class="q-card"><p class="q-en">${qHtml(x.q)}</p></div>${input('Cevabın')}`;
    else if (x.t === 'order') body = `<p class="muted small">Kelimeleri sıraya diz.</p><div class="built" id="built"></div><div class="chips" id="pool">${shuffle(x.words.map((w, i) => ({ w, i }))).map(({ w, i }) => `<button class="word-chip" data-i="${i}">${esc(w)}</button>`).join('')}</div><button class="btn-ghost" id="check-order" disabled>Kontrol et</button>`;
    else if (x.t === 'tr') body = `<p class="muted small">İngilizceye çevir.</p><div class="q-card"><p class="q-tr-big">${esc(x.tr)}</p></div>${input('İngilizce yaz')}`;
    else if (x.t === 'listen') body = `<p class="muted small">Dinle ve anlamını seç.</p><div class="q-card listen-q"><button class="round-btn accent big" id="hear" aria-label="Dinle">${icon.speaker}</button><button class="link-btn" id="hear-slow">Yavaş dinle</button></div><div class="opts">${x.opts.map((o, i) => `<button class="opt" data-o="${i}">${esc(o)}</button>`).join('')}</div>`;
    else if (x.t === 'pick') body = `<p class="muted small">Hangi cümle doğru?</p><div class="opts">${x.opts.map((o, i) => `<button class="opt en" data-o="${i}">${esc(o)}</button>`).join('')}</div>`;
    else if (x.t === 'fix') body = `<p class="muted small">Bu cümlede bir hata var. Doğrusunu yaz.</p><div class="q-card"><p class="q-en wrong-line">${esc(x.wrong)}</p></div>${input('Doğru cümle')}`;
    else if (x.t === 'match') body = `<p class="muted small">Önce bir İngilizce cümleye, sonra anlamına dokun.</p><div class="match stack"><div class="col">${shuffle(x.pairs.map((p, i) => ({ p, i }))).map(({ p, i }) => `<button class="m-card en" data-i="${i}">${esc(p[0])}</button>`).join('')}</div><div class="col">${shuffle(x.pairs.map((p, i) => ({ p, i }))).map(({ p, i }) => `<button class="m-card tr" data-i="${i}">${esc(p[1])}</button>`).join('')}</div></div>`;
    frame(`${head}${body}<div id="fb"></div>`, exam ? 'Sonraki soru' : 'Sonraki', true);
    $('#next').onclick = () => {
      stopSpeaking();
      onNext();
    };

    const done = (ok, extra = '', given = '') => {
      if (answered) return;
      answered = true;
      x._ok = ok;
      x._given = given;
      if (exam) {
        $('#fb').innerHTML = `<div class="feedback"><b>Cevabın kaydedildi.</b></div>`;
        $$('.opt.right, .opt.wrong').forEach((b) => b.classList.remove('right', 'wrong'));
      } else {
        $('#fb').innerHTML = `<div class="feedback ${ok ? 'ok' : 'no'}"><b>${ok ? 'Doğru!' : 'Olmadı.'}</b>${extra ? `<div>${extra}</div>` : ''}${x.why ? `<div class="small">${esc(x.why)}</div>` : ''}</div>`;
      }
      $('#next').disabled = false;
      $$('.opt, #f input, #f button, .word-chip, #check-order, .m-card').forEach((el) => (el.disabled = true));
    };

    const choose = () =>
      $$('.opt').forEach(
        (b) =>
          (b.onclick = () => {
            const ok = +b.dataset.o === x.a;
            if (exam) b.classList.add('picked');
            else {
              b.classList.add(ok ? 'right' : 'wrong');
              if (!ok) $(`.opt[data-o="${x.a}"]`).classList.add('right');
            }
            done(ok, '', x.opts[+b.dataset.o]);
          })
      );

    if (x.t === 'choice' || x.t === 'pick') choose();
    else if (x.t === 'listen') {
      choose();
      $('#hear').onclick = () => speak(x.say);
      $('#hear-slow').onclick = () => speak(x.say, { rate: 0.62 });
      setTimeout(() => speak(x.say), 250);
    } else if (x.t === 'gap' || x.t === 'fix') {
      $('#in').focus();
      $('#f').onsubmit = (e) => {
        e.preventDefault();
        const v = $('#in').value;
        if (!v.trim()) return;
        const ok = x.a.some((a) => norm(a) === norm(v));
        done(ok, ok ? '' : `Doğrusu: <b>${esc(x.a[0])}</b>`, v);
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
        done(ok, ok ? '' : `Doğrusu: <b>${esc(x.a)}</b>`, v);
      };
      draw();
    } else if (x.t === 'match') {
      let pick = null;
      let left = x.pairs.length;
      let miss = 0;
      $$('.m-card.en').forEach(
        (b) =>
          (b.onclick = () => {
            $$('.m-card.en').forEach((c) => c.classList.remove('sel'));
            b.classList.add('sel');
            pick = b;
            speak(x.pairs[+b.dataset.i][0]);
          })
      );
      $$('.m-card.tr').forEach(
        (b) =>
          (b.onclick = () => {
            if (!pick) return;
            if (pick.dataset.i === b.dataset.i) {
              [pick, b].forEach((c) => {
                c.classList.remove('sel');
                c.classList.add('done');
                c.disabled = true;
              });
              pick = null;
              if (--left === 0) done(miss === 0, miss ? `${miss} kez yanlış eşleştirdin.` : '');
            } else {
              miss++;
              b.classList.add('bad');
              setTimeout(() => b.classList.remove('bad'), 400);
            }
          })
      );
    } else if (x.t === 'tr') {
      $('#in').focus();
      $('#f').onsubmit = async (e) => {
        e.preventDefault();
        const v = $('#in').value;
        if (!v.trim() || answered) return;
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

  // ----- practice -----
  const KIND = { choice: 'TEST', gap: 'BOŞLUK', order: 'SIRALA', tr: 'ÇEVİR', listen: 'DİNLE', pick: 'HANGİSİ DOĞRU', fix: 'DÜZELT', match: 'EŞLEŞTİR' };
  function exercise() {
    if (st.ex >= practice.length) {
      st.step++;
      return render();
    }
    const x = practice[st.ex];
    ask(x, `<div class="ex-count mono label">${KIND[x.t]} · ${st.ex + 1} / ${practice.length} · DOĞRU ${st.right}</div>`, false, () => {
      if (x._ok) st.right++;
      st.ex++;
      exercise();
    });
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

  // ----- end-of-lesson exam -----
  function examIntro() {
    const prev = store.get().lessonsDone[id];
    const nx = nextLesson(id);
    frame(`<h2 class="lesson-h">Ders bitirme sınavı</h2>
      ${st.ex ? `<p class="muted small">Alıştırmalarda ${st.right}/${practice.length} doğru yaptın.</p>` : ''}
      <section class="stamp exam-card">
        <div class="mono label dark">${EXAM_SIZE} SORU · GEÇME NOTU %${PASS}</div>
        <p>Karışık sorular: dinleme, doğru cümleyi bulma, boşluk doldurma, sıralama ve hata düzeltme. Sınav sırasında doğru ya da yanlış gösterilmez, sonuçları en sonda görürsün.</p>
        ${nx ? `<p class="small">Geçersen sıradaki ders açılır: <b>${esc(nx.title)}</b></p>` : ''}
      </section>
      ${prev?.passed ? `<p class="muted small center">Bu sınavı daha önce geçtin (en iyi: %${prev.best ?? prev.pct}). İstersen tekrar girebilirsin.</p>` : ''}`, 'Sınava başla');
    $('#next').onclick = () => {
      st.exam = { items: examSet(L), i: 0 };
      st.exam.items.forEach((x) => delete x._ok);
      examQ();
    };
  }

  function examQ() {
    const E = st.exam;
    if (E.i >= E.items.length) return examResult();
    ask(E.items[E.i], `<div class="ex-count mono label">SINAV · SORU ${E.i + 1} / ${E.items.length}</div><div class="exam-bar"><i style="width:${(E.i / E.items.length) * 100}%"></i></div>`, true, () => {
      E.i++;
      examQ();
    });
  }

  const answerText = (x) => (x.t === 'choice' || x.t === 'pick' || x.t === 'listen' ? x.opts[x.a] : Array.isArray(x.a) ? x.a[0] : x.a);
  const questionText = (x) =>
    x.t === 'listen' ? `Dinleme: “${x.say}”` : x.t === 'pick' ? 'Hangisi doğru?' : x.t === 'fix' ? `Düzelt: ${x.wrong}` : x.t === 'order' ? 'Sıralama' : x.q || x.tr || '';

  function examResult() {
    const items = st.exam.items;
    const right = items.filter((x) => x._ok).length;
    const pct = Math.round((right / items.length) * 100);
    const ok = pct >= PASS;
    const wasUnlocked = (nx) => nx && isUnlocked(nx.id);
    const nx = nextLesson(id);
    const nxWasOpen = wasUnlocked(nx);
    setTopic(id, pct, 1.6);
    nudgeSkill('grammar', pct, 0.12);
    store.update((s) => {
      const d = s.lessonsDone[id] || {};
      s.lessonsDone[id] = { at: Date.now(), pct, times: (d.times || 0) + 1, passed: !!(d.passed || ok), best: Math.max(d.best || 0, pct) };
    });
    store.markPractice();
    markDaily('lesson');
    const newlyOpen = ok && nx && !nxWasOpen;
    voice?.destroy();
    const wrong = items.filter((x) => !x._ok);
    app.innerHTML = `<main class="screen lesson">
      ${topbar(T.title, 'SINAV SONUCU', '#lessons')}
      <div class="steps">${STEPS.map(() => '<span class="done"></span>').join('')}</div>
      <section class="stamp ${ok ? '' : 'fail'}">
        <div class="mono label dark">${ok ? 'GEÇTİN' : 'BU SEFER OLMADI'}</div>
        <div class="level-big">${right}/${items.length}</div>
        <p>${ok ? `Tebrikler, %${pct} ile dersi bitirdin.` : `%${pct} aldın, geçmek için %${PASS} gerekiyor. Yanlışlarına bak, konuyu bir kez daha gözden geçir ve tekrar dene.`}</p>
      </section>
      ${
        wrong.length
          ? `<h3 class="sec-title">Yanlışların</h3><div class="wrong-list">${wrong
              .map((x) => `<div class="card wrong-item"><div class="small muted">${esc(questionText(x))}</div>${x._given ? `<div class="tl-wrong">${esc(x._given)}</div>` : ''}<div class="tl-right">✓ ${esc(answerText(x))}</div>${x.why ? `<div class="small">${esc(x.why)}</div>` : ''}</div>`)
              .join('')}</div>`
          : ''
      }
      ${
        ok && nx
          ? `<a class="ticket mini" href="#lesson--${nx.id}"><div class="ticket-top"><div class="mono ticket-meta"><span>${newlyOpen ? 'YENİ DERS AÇILDI' : 'SIRADAKİ DERS'}</span><span>${nx.level}</span></div><h2>${esc(nx.title)}</h2><p>Hazırsan hemen başla.</p></div></a>`
          : ''
      }
      ${
        ok
          ? `<section class="ticket">
        <div class="ticket-top">
          <div class="mono ticket-meta"><span>BONUS · MİNİ SOHBET</span><span>~3 dk</span></div>
          <h2>${esc(L.chat.partner.name)} ile konuş</h2>
          <p>${esc(L.chat.brief)}</p>
        </div>
        <div class="ticket-cut"></div>
        <div class="ticket-bottom"><div class="mono ticket-time">ODAK<br><b>${esc(T.title)}</b></div><a class="btn-dark" href="#lchat--${id}">${icon.mic}Başla</a></div>
      </section>`
          : ''
      }
      <div class="two">${ok ? `<button class="btn-ghost" id="retry">Sınavı tekrarla</button><a class="btn-accent" href="#lessons">Derslere dön</a>` : `<button class="btn-ghost" id="review">Konuyu tekrar çalış</button><button class="btn-accent" id="retry">Tekrar dene</button>`}</div>
      <div class="nav-space"></div>
    </main>`;
    $('#retry').onclick = () => {
      st.step = 6;
      st.ex = 0;
      render();
    };
    $('#review')?.addEventListener('click', () => {
      Object.assign(st, { step: 1, ex: 0, right: 0, speakOk: null, wu: 0, wuRight: 0 });
      render();
    });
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
