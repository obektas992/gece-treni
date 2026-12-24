// Review session: recall the English from a Turkish cue, out loud, then check.
import { app, esc, $, $$, topbar, norm, md } from './ui.js';
import { icon } from './icons.js';
import { speak, stopSpeaking } from './speech.js';
import { voiceBox } from './voice.js';
import { markDaily } from './daily.js';
import * as store from './store.js';
import { sync, dueCards, grade, topicExercise, INTERVALS } from './review.js';
import { getTopic } from './data/grammar.js';
import { bumpTopic } from './progress.js';

const NEW_TARGET = 3; // a new card is recalled 3 times in its first session

export function reviewView() {
  sync();
  const cards = dueCards();
  if (!cards.length) return emptyView();

  const queue = cards.map((c) => ({ ...c, isNew: c.reps === 0, hits: 0 }));
  const stats = { right: 0, wrong: 0, done: 0 };
  const total = queue.length;
  let voice = null;

  function frame(inner, sub) {
    voice?.destroy();
    voice = null;
    app.innerHTML = `<main class="screen review">
      ${topbar('Tekrar', sub, '#home', `<span class="mono accent-text">${stats.done}/${total}</span>`)}
      <div class="bar"><i style="width:${Math.round((stats.done / total) * 100)}%"></i></div>
      ${inner}
    </main>`;
    $$('[data-say]').forEach((b) => (b.onclick = () => speak(b.dataset.say)));
  }

  function finishCard(card, ok) {
    if (card.isNew && ok && card.hits + 1 < NEW_TARGET) {
      // Not yet: bring it back a few cards later in this session.
      card.hits++;
      queue.splice(Math.min(3, queue.length), 0, card);
      return next();
    }
    grade(card.id, ok);
    if (card.kind === 'topic') bumpTopic(card.topic, ok ? 4 : -6);
    if (ok) stats.right++;
    else stats.wrong++;
    stats.done++;
    if (!ok && card.kind !== 'topic') {
      // A miss comes back once more at the end of this session, without counting again.
      queue.push({ ...card, isNew: false, practice: true });
    }
    next();
  }

  function next() {
    stopSpeaking();
    const card = queue.shift();
    if (!card) return endView(stats);
    if (card.practice) return recallCard(card, () => next(), true);
    if (card.kind === 'topic') return topicCard(card);
    recallCard(card, (ok) => finishCard(card, ok));
  }

  function recallCard(card, done, practice = false) {
    const cue =
      card.kind === 'mistake'
        ? `<div class="mono label dark">DAHA DOĞAL SÖYLE</div><p class="q-en">“${esc(card.wrong)}”</p>${card.tr ? `<p class="hint-tr">${esc(card.tr)}</p>` : ''}`
        : `<div class="mono label dark">${card.kind === 'phrase' ? 'KALIP' : 'KELİME'} · İNGİLİZCESİ NE?</div><p class="q-tr-big">${esc(card.tr)}</p>`;
    const sub = practice ? 'BİR KEZ DAHA' : card.isNew ? `YENİ · ${card.hits + 1}/${NEW_TARGET}` : `KUTU ${card.box + 1}`;
    frame(`<div class="q-card col">${cue}</div>
      <p class="muted small">Önce kendin hatırla ve <b>sesli söyle</b>. Sonra cevaba bak.</p>
      <div id="vb"></div>
      <div id="ans"></div>
      <button class="btn-accent wide" id="show">Cevabı göster</button>`, sub);
    voice = voiceBox($('#vb'), { placeholder: 'Söyle ya da yaz (isteğe bağlı)…' });
    $('#show').onclick = () => {
      const said = voice.value();
      const match = said && norm(said).includes(norm(card.en).replace(/^(to|a|an|the) /, ''));
      $('#show').remove();
      $('#vb').remove();
      $('#ans').innerHTML = `<div class="answer">
          <div class="answer-en"><span>${esc(card.en)}</span><button class="round-btn sm" data-say="${esc(card.en)}" aria-label="Dinle">${icon.speaker}</button></div>
          ${card.ex ? `<div class="muted small">“${esc(card.ex)}”</div>` : ''}
          ${said ? `<div class="small ${match ? 'accent-text' : 'muted'}">Sen: “${esc(said)}”${match ? ' ✓' : ''}</div>` : ''}
        </div>
        ${
          practice
            ? `<button class="btn-accent wide" id="ok">Devam</button>`
            : `<div class="two"><button class="btn-ghost" id="no">Bilemedim</button><button class="btn-accent" id="ok">Bildim</button></div>`
        }`;
      speak(card.en);
      $('#ok').onclick = () => done(true);
      $('#no')?.addEventListener('click', () => done(false));
    };
  }

  function topicCard(card) {
    const x = topicExercise(card.topic);
    if (!x) return finishCard(card, true);
    const T = getTopic(card.topic);
    const q = (s) => esc(s).replace('___', '<span class="gap">_____</span>');
    let body = '';
    if (x.t === 'choice') body = `<div class="opts">${x.opts.map((o, i) => `<button class="opt" data-o="${i}">${esc(o)}</button>`).join('')}</div>`;
    else body = `<form class="ans-row" id="f"><input id="in" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${x.t === 'tr' ? 'İngilizce yaz' : 'Cevabın'}"><button class="round-btn accent" aria-label="Kontrol">${icon.check}</button></form>`;
    frame(`<div class="q-card col"><div class="mono label dark">HATIRLATMA · ${esc(T.title.toUpperCase())}</div>
        <p class="${x.t === 'tr' ? 'q-tr-big' : 'q-en'}">${x.t === 'tr' ? esc(x.tr) : q(x.q)}</p></div>
      ${body}<div id="fb"></div>`, 'GRAMER');
    const show = (ok, right) => {
      $$('.opt, #f input, #f button').forEach((el) => (el.disabled = true));
      $('#fb').innerHTML = `<div class="feedback ${ok ? 'ok' : 'no'}"><b>${ok ? 'Doğru!' : 'Olmadı.'}</b>${ok ? '' : `<div>Doğrusu: <b class="accent-text">${esc(right)}</b></div>`}<div class="small">${md(x.why)}</div></div>
        <button class="btn-accent wide" id="go">Devam</button>${!ok && x.t === 'tr' ? '<button class="link-btn center" id="mine">Benimki de doğruydu</button>' : ''}`;
      $('#go').onclick = () => finishCard(card, ok);
      $('#mine')?.addEventListener('click', () => finishCard(card, true));
    };
    if (x.t === 'choice')
      $$('.opt').forEach(
        (b) =>
          (b.onclick = () => {
            const ok = +b.dataset.o === x.a;
            b.classList.add(ok ? 'right' : 'wrong');
            show(ok, x.opts[x.a]);
          })
      );
    else
      $('#f').onsubmit = (e) => {
        e.preventDefault();
        const v = $('#in').value;
        if (!v.trim()) return;
        show(x.a.some((a) => norm(a) === norm(v)), x.a[0]);
      };
  }

  next();
  return () => {
    stopSpeaking();
    voice?.destroy();
  };
}

function emptyView() {
  const deck = Object.values(store.get().review || {});
  const soon = deck.filter((c) => c.due > Date.now()).sort((a, b) => a.due - b.due)[0];
  app.innerHTML = `<main class="screen">
    ${topbar('Tekrar', 'AKILLI TEKRAR', '#home')}
    <section class="stamp"><div class="mono label dark">BUGÜNLÜK BU KADAR</div>
      <p>${deck.length ? `Şu an tekrar zamanı gelen kart yok. Sıradaki ${soon ? new Date(soon.due).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' }) : 'yakında'}.` : 'Henüz kart yok. Okurken kelime işaretle, sohbet et ya da bir ders bitir; hepsi buraya gelir.'}</p></section>
    <div class="tip">${icon.info}<span>Her kart 1, 3, 7, 14 ve 30 gün sonra geri gelir. Bilemediğin kart baştan başlar. Bakarak değil, hatırlamaya çalışarak öğrenmek kalıcılığı en çok artıran yöntem.</span></div>
    <a class="btn-accent wide" href="#home">Rotaya dön</a>
  </main>`;
}

function endView(stats) {
  const deck = Object.values(store.get().review || {});
  const mastered = deck.filter((c) => c.box >= INTERVALS.length).length;
  app.innerHTML = `<main class="screen">
    ${topbar('Tekrar bitti', 'AKILLI TEKRAR', '#home')}
    <section class="stamp"><div class="mono label dark">BUGÜNKÜ TEKRAR</div>
      <div class="level-big">${stats.right}/${stats.right + stats.wrong}</div>
      <p>Bildiklerin bir sonraki aralığa geçti. Bilemediklerin yarın tekrar gelecek. Destede ${deck.length} kart var, ${mastered} tanesi kalıcı hale geldi.</p></section>
    <a class="btn-accent wide" href="#home">Rotaya dön</a>
  </main>`;
  store.markPractice();
  markDaily('review');
}

