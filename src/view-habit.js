// Daily one-minute "tell it in English" habit, tied to a moment of the learner's day.
import { app, esc, $, $$, toast, errorText, topbar, aiReady } from './ui.js';
import { icon } from './icons.js';
import { stopSpeaking } from './speech.js';
import { voiceBox } from './voice.js';
import { translateWord } from './ai.js';
import { markDaily } from './daily.js';
import * as store from './store.js';
import { sync } from './review.js';

export const TRIGGERS = ['Sabah kahvemi demlerken', 'İşe ya da okula giderken', 'Dişlerimi fırçalarken', 'Akşam yürüyüşünde', 'Yatmadan önce'];

const PROMPTS = [
  'Şu an ne yapıyorsun? Adım adım anlat.',
  'Etrafında ne görüyorsun? Beş şeyi anlat.',
  'Bugün ne yapacaksın? Planını anlat.',
  'Dün en güzel ne oldu?',
  'Şu an nasıl hissediyorsun ve neden?',
  'Bu sabahını anlat: kalktığından beri ne yaptın?',
  'Bugün kime ne söylemen gerekiyor? Provasını yap.',
  'Bu hafta seni ne zorladı?',
  'Hafta sonu ne yapmak istersin?',
  'Şu an bulunduğun yeri birine tarif et.',
];

const HABIT_GOAL = 66;

let timer = null;
let voice = null;
const stopAll = () => {
  clearInterval(timer);
  voice?.destroy();
  voice = null;
  stopSpeaking();
};

export const habitPrompt = () => PROMPTS[Math.floor(Date.now() / 864e5) % PROMPTS.length];
export const habitDoneToday = () => (store.get().habit?.days || []).includes(store.today());

// Days in a row, forgiving one missed day at a time: one gap doesn't break a habit.
export function habitStreak() {
  const days = new Set(store.get().habit?.days || []);
  const d = new Date();
  const fmt = (x) => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
  let n = 0;
  let miss = 0;
  if (!days.has(fmt(d))) d.setDate(d.getDate() - 1);
  while (miss < 2) {
    if (days.has(fmt(d))) {
      n++;
      miss = 0;
    } else miss++;
    d.setDate(d.getDate() - 1);
  }
  return n;
}

export function habitView() {
  const h = store.get().habit;
  stopAll();
  if (!h?.trigger) {
    setupView();
    return stopAll;
  }
  const done = habitDoneToday();
  const days = h.days || [];
  app.innerHTML = `<main class="screen">
    ${topbar('İçinden anlat', `${esc(h.trigger.toUpperCase())}`, '#home', `<button class="link-btn" id="change">Değiştir</button>`)}
    <section class="stamp"><div class="mono label dark">BUGÜNÜN GÖREVİ · 1 DAKİKA</div>
      <p class="q-tr-big">${esc(habitPrompt())}</p>
      <p class="small">İçinden ya da sesli, İngilizce anlat. Bilmediğin kelimede durma; etrafından dolaş (“the thing you use to…”) ve kelimeyi aşağıya not et.</p></section>
    <div class="clock" id="clock">1:00</div>
    <button class="btn-accent wide" id="start">${done ? 'Bugün yaptın · bir kez daha' : `${icon.play}Başlat`}</button>
    <div id="vb" hidden></div>
    <form class="ans-row" id="wf"><input id="w" autocomplete="off" placeholder="Bilmediğin kelime (Türkçe)"><button class="round-btn accent" aria-label="Ekle">${icon.check}</button></form>
    <div id="wres"></div>
    <h3 class="sub-h">66 günlük çizelge · ${days.length} gün</h3>
    <div class="habit-grid">${Array.from({ length: HABIT_GOAL }, (_, i) => `<i class="${i < days.length ? 'on' : ''}"></i>`).join('')}</div>
    <p class="muted small">Bir alışkanlığın oturması ortalama 66 gün sürüyor. Bir gün kaçırmak seriyi bozmaz; sadece iki gün üst üste kaçırmamaya çalış. Seri: <b class="accent-text">${habitStreak()} gün</b></p>
  </main>`;
  $('#change').onclick = () => setupView();
  $('#start').onclick = () => {
    let left = 60;
    $('#start').disabled = true;
    $('#vb').hidden = false;
    voice = voiceBox($('#vb'), { placeholder: 'İstersen sesli söyle ya da yaz (zorunlu değil)…' });
    timer = setInterval(() => {
      left--;
      if (!$('#clock')) return clearInterval(timer);
      $('#clock').textContent = `0:${String(left).padStart(2, '0')}`;
      if (left <= 0) {
        clearInterval(timer);
        $('#clock').classList.add('done');
        $('#clock').textContent = 'Bitti!';
        store.update((s) => {
          s.habit.days = [...new Set([...(s.habit.days || []), store.today()])];
        });
        store.markPractice();
        markDaily('habit');
        $('#start').textContent = 'Tamam. Yarın aynı anda görüşürüz';
      }
    }, 1000);
  };
  $('#wf').onsubmit = async (e) => {
    e.preventDefault();
    const tr = $('#w').value.trim();
    if (!tr) return;
    if (!aiReady()) return toast('Kelimeye bakmak için internet gerekiyor.');
    $('#wres').innerHTML = '<div class="feedback"><span class="spinner sm"></span> Bakılıyor…</div>';
    try {
      const r = await translateWord(tr);
      store.markWord({ word: r.en, meaning: tr, example: r.example, source: 'İçinden anlat' });
      sync();
      $('#wres').innerHTML = `<div class="feedback ok"><b>${esc(r.en)}</b><div class="small">“${esc(r.example)}” · Kelimelerine ve tekrar destene eklendi.</div></div>`;
      $('#w').value = '';
    } catch (err) {
      $('#wres').innerHTML = '';
      toast(errorText(err));
    }
  };
  return stopAll;
}

function setupView() {
  const h = store.get().habit;
  app.innerHTML = `<main class="screen">
    ${topbar('Günlük alışkanlık', '1 DAKİKA · HER GÜN', '#home')}
    <section class="stamp"><div class="mono label dark">İNGİLİZCE DÜŞÜNMEYE BAŞLA</div>
      <p>Her gün aynı anda, 1 dakika boyunca o an ne yaptığını içinden İngilizce anlatacaksın. Bunu günündeki bir ana bağlamak, alışkanlığı tutturmanın en etkili yolu: “<b>Kahve demlerken</b>, günümü içimden İngilizce anlatacağım.”</p></section>
    <h3 class="sub-h">Hangi an?</h3>
    <div class="start-pick">${TRIGGERS.map((t) => `<button class="start-opt${h?.trigger === t ? ' on' : ''}" data-t="${esc(t)}"><b>${esc(t)}</b></button>`).join('')}</div>
    <form class="ans-row" id="cf"><input id="custom" autocomplete="off" placeholder="Ya da kendin yaz: “Otobüste…”"><button class="round-btn accent" aria-label="Kaydet">${icon.check}</button></form>
  </main>`;
  const save = (t) => {
    store.update((s) => {
      s.habit = { days: [], ...(s.habit || {}), trigger: t };
    });
    toast('Kaydedildi');
    habitView();
  };
  $$('[data-t]').forEach((b) => (b.onclick = () => save(b.dataset.t)));
  $('#cf').onsubmit = (e) => {
    e.preventDefault();
    const v = $('#custom').value.trim();
    if (v) save(v);
  };
}
