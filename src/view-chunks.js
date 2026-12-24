// Chunk bank: learn ready-made phrases by situation, then recall them out loud from a Turkish cue.
// Learned chunks go into the spaced review deck.
import { app, esc, $, $$, go, toast, topbar, nav, norm, shuffle } from './ui.js';
import { icon } from './icons.js';
import { speak, stopSpeaking } from './speech.js';
import { voiceBox } from './voice.js';
import * as store from './store.js';
import { addPhrase } from './review.js';
import { markDaily } from './daily.js';
import { situations, getSituation } from './data/chunks.js';

const learned = (id) => store.get().chunks?.[id]?.learned || [];

// ---------- list ----------
export function chunksView() {
  const total = situations.reduce((n, s) => n + s.chunks.length, 0);
  const got = situations.reduce((n, s) => n + learned(s.id).length, 0);
  app.innerHTML = `<main class="screen">
    <div class="page-head"><div class="mono label">KALIP BANKASI · ${got}/${total} KALIP</div><h1>Hazır kalıplar</h1></div>
    <p class="muted small">Konuşurken her cümleyi sıfırdan kurmak zorunda değilsin. Durumlara göre hazır kalıpları dinle, sesli söyle, sonra Türkçesinden hatırla. Öğrendiklerin tekrar kartlarına eklenir.</p>
    <div class="sit-list">${situations
      .map((s) => {
        const n = learned(s.id).length;
        return `<a class="row-card sit" href="#chunk--${s.id}">
          <div class="row-text"><span class="mono label">${s.level} · ${s.chunks.length} KALIP</span><br><b>${esc(s.title)}</b><br><span class="small muted">${esc(s.sub)}</span>
          <span class="mini-bar"><i style="width:${Math.round((n / s.chunks.length) * 100)}%"></i></span></div>
          ${n === s.chunks.length ? `<span class="ic accent">${icon.check}</span>` : icon.chevron}</a>`;
      })
      .join('')}</div>
    <div class="nav-space"></div>
  </main>${nav('talk')}`;
}

// Is the answer using the chunk? The frame's own words must be there (the rest is free).
const CONTRACT = [
  [/\bi'm\b/g, 'i am'], [/\bit's\b/g, 'it is'], [/\bthat's\b/g, 'that is'], [/\bthere's\b/g, 'there is'], [/\bi'll\b/g, 'i will'],
  [/\bi'd\b/g, 'i would'], [/\bi've\b/g, 'i have'], [/\bdon't\b/g, 'do not'], [/\bdidn't\b/g, 'did not'], [/\bdoesn't\b/g, 'does not'], [/\bwhat's\b/g, 'what is'],
];
const expand = (s) => CONTRACT.reduce((t, [re, r]) => t.replace(re, r), norm(s).replace(/…|\.\.\./g, ' '));
const tokens = (s) => expand(s).split(/\s+/).filter(Boolean);

export function usesChunk(answer, chunk) {
  const said = new Set(tokens(answer));
  const variants = chunk.en.split(' / ');
  return variants.some((v) => {
    const need = tokens(v).filter((w) => w.length > 1 || w === 'i' || w === 'a');
    if (!need.length) return false;
    const hit = need.filter((w) => said.has(w)).length;
    return hit / need.length >= 0.8;
  });
}

// ---------- drill ----------
export function chunkView(id) {
  const S = getSituation(id);
  if (!S) return go('#chunks');
  const st = { phase: 'learn', i: 0, right: 0, order: [], got: new Set() };
  let voice = null;

  function frame(sub, inner, label = 'Devam', disabled = false) {
    voice?.destroy();
    voice = null;
    app.innerHTML = `<main class="screen lesson">
      ${topbar(S.title, sub, '#chunks')}
      ${inner}
      <div class="grow"></div>
      <button class="btn-accent wide" id="next" ${disabled ? 'disabled' : ''}>${label}</button>
    </main>`;
  }

  function learn() {
    if (st.i >= S.chunks.length) {
      st.phase = 'recall';
      st.i = 0;
      st.order = shuffle(S.chunks.map((_, k) => k));
      return recallIntro();
    }
    const c = S.chunks[st.i];
    frame(
      `ÖĞREN · ${st.i + 1}/${S.chunks.length}`,
      `<div class="steps">${S.chunks.map((_, k) => `<span class="${k < st.i ? 'done' : k === st.i ? 'now' : ''}"></span>`).join('')}</div>
      <div class="mono label">${esc(c.when.toUpperCase())}</div>
      <section class="stamp chunk-card">
        <div class="chunk-frame">${esc(c.en)}</div>
        <p class="chunk-say">“${esc(c.say)}”</p>
        <p class="small">${esc(c.tr)}</p>
        <div class="two"><button class="btn-dark" id="hear">${icon.speaker}Dinle</button><button class="btn-ghost dark" id="slow">Yavaş</button></div>
      </section>
      <p class="muted small">Dinle, sonra cümleyi sesli söyle. Mikrofonla söylersen kontrol ederim.</p>
      <div id="vb"></div><div id="fb"></div>`,
      st.i === S.chunks.length - 1 ? 'Hatırlama turuna geç' : 'Sonraki kalıp'
    );
    $('#hear').onclick = () => speak(c.say);
    $('#slow').onclick = () => speak(c.say, { rate: 0.62 });
    voice = voiceBox($('#vb'), {
      placeholder: 'Söyle ya da yaz…',
      onChange: (v) => {
        if (v.trim().split(/\s+/).length < 2) return;
        const ok = usesChunk(v, c);
        $('#fb').innerHTML = ok ? `<div class="feedback ok"><b>Güzel!</b> Kalıbı kullandın.</div>` : '';
      },
    });
    setTimeout(() => speak(c.say), 300);
    $('#next').onclick = () => {
      stopSpeaking();
      st.i++;
      learn();
    };
  }

  function recallIntro() {
    frame(
      'HATIRLA',
      `<section class="stamp"><div class="mono label dark">HATIRLAMA TURU</div>
        <p>Şimdi sana Türkçesini ve durumu göstereceğim. İngilizcesini sesli söyle ya da yaz. Tam aynı cümle olmak zorunda değil, kalıbı kullanman yeterli.</p></section>`,
      'Başla'
    );
    $('#next').onclick = recall;
  }

  function recall() {
    if (st.i >= st.order.length) return result();
    const c = S.chunks[st.order[st.i]];
    frame(
      `HATIRLA · ${st.i + 1}/${st.order.length}`,
      `<div class="ex-count mono label">DOĞRU ${st.right}</div>
      <div class="mono label">${esc(c.when.toUpperCase())}</div>
      <div class="q-card"><p class="q-tr-big">${esc(c.tr)}</p></div>
      <div id="vb"></div>
      <div id="fb"></div>
      <div class="two"><button class="btn-ghost" id="show">Bilmiyorum, göster</button><button class="btn-ghost" id="check">${icon.check}Kontrol et</button></div>`,
      'Sonraki',
      true
    );
    voice = voiceBox($('#vb'), { placeholder: 'İngilizcesini söyle ya da yaz…' });
    const finish = (ok, text) => {
      if (ok) {
        st.right++;
        st.got.add(st.order[st.i]);
      }
      $('#fb').innerHTML = `<div class="feedback ${ok ? 'ok' : 'no'}"><b>${ok ? 'Doğru!' : text ? 'Neredeyse.' : 'Böyle söylenir:'}</b><div>“${esc(c.say)}” <button class="round-btn sm" id="say" aria-label="Dinle">${icon.speaker}</button></div><div class="small">Kalıp: <b>${esc(c.en)}</b></div></div>`;
      $('#say').onclick = () => speak(c.say);
      speak(c.say);
      $('#check').disabled = true;
      $('#show').disabled = true;
      $('#next').disabled = false;
    };
    $('#check').onclick = () => {
      const v = voice.value();
      if (!v.trim()) return toast('Önce söyle ya da yaz.');
      finish(usesChunk(v, c), v);
    };
    $('#show').onclick = () => finish(false, '');
    $('#next').onclick = () => {
      stopSpeaking();
      st.i++;
      recall();
    };
  }

  function result() {
    const got = [...st.got].map((k) => S.chunks[k]);
    got.forEach((c) => addPhrase({ en: c.say, tr: c.tr, ex: c.en }));
    store.update((s) => {
      s.chunks ||= {};
      const prev = new Set(s.chunks[id]?.learned || []);
      got.forEach((c) => prev.add(c.en));
      s.chunks[id] = { learned: [...prev], at: Date.now() };
    });
    store.markPractice();
    markDaily('chunk');
    const n = S.chunks.length;
    const missed = S.chunks.filter((_, k) => !st.got.has(k));
    voice?.destroy();
    app.innerHTML = `<main class="screen lesson">
      ${topbar(S.title, 'SONUÇ', '#chunks')}
      <section class="stamp">
        <div class="mono label dark">HATIRLADIĞIN KALIPLAR</div>
        <div class="level-big">${st.right}/${n}</div>
        <p>${st.right === n ? 'Hepsi tamam! Bu kalıplar birkaç gün sonra tekrar kartı olarak karşına çıkacak.' : 'Hatırladıkların tekrar kartlarına eklendi. Kalanlar için bu turu bir kez daha yapabilirsin.'}</p>
      </section>
      ${missed.length ? `<h3 class="sec-title">Tekrar bakmaya değer</h3>${missed.map((c) => `<div class="phrase card"><div class="phrase-main"><div class="phrase-en">${esc(c.say)}</div><div class="phrase-tr">${esc(c.tr)}</div></div><button class="round-btn sm" data-say="${esc(c.say)}" aria-label="Dinle">${icon.speaker}</button></div>`).join('')}` : ''}
      <div class="two"><button class="btn-ghost" id="again">Turu tekrarla</button><a class="btn-accent" href="#chunks">Kalıplara dön</a></div>
      <div class="nav-space"></div>
    </main>`;
    $$('[data-say]').forEach((b) => (b.onclick = () => speak(b.dataset.say)));
    $('#again').onclick = () => {
      Object.assign(st, { phase: 'learn', i: 0, right: 0, order: [], got: new Set() });
      learn();
    };
  }

  learn();
  return () => {
    stopSpeaking();
    voice?.destroy();
  };
}
