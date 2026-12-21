// Profile: level, skill bars, strengths and weaknesses, grammar map, links to words and settings.
import { app, esc, nav } from './ui.js';
import { icon } from './icons.js';
import * as store from './store.js';
import { strengthsWeaknesses, topicRanking } from './progress.js';
import { lessons } from './data/grammar.js';
import { skillBars, swHtml, levelLine } from './view-test.js';

const TR_DATE = (t) => new Date(t).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' });

export function profileView() {
  const s = store.get();
  const p = s.profile;
  const nWords = Object.keys(s.marked).length;
  const nLessons = Object.keys(s.lessonsDone).length;
  const nChats = Object.values(s.completed).reduce((a, c) => a + (c.times || 0), 0);
  const days = p ? Math.floor((Date.now() - p.testedAt) / 864e5) : 0;
  const ranked = topicRanking().filter((t) => t.score != null);

  app.innerHTML = `<main class="screen">
    <div class="page-head"><div class="mono label">YOLCU KARTI</div><h1>${s.name ? esc(s.name) : 'Profilin'}</h1></div>
    ${
      p
        ? `<section class="stamp level-stamp">
            <div class="mono label dark">SEVİYE · ${p.estimated?.length === 5 ? 'KENDİ SEÇİMİN' : `SINAV ${TR_DATE(p.testedAt).toUpperCase()}`}</div>
            <div class="level-big">${p.level}</div>
            <p>${levelLine(p.level)}</p>
          </section>
          ${skillBars(p)}
          ${swHtml(strengthsWeaknesses())}`
        : `<a class="row-card accent-card" href="#test"><span class="ic accent">${icon.target}</span><div class="row-text"><b>Seviyeni ölç</b><br><span class="small">15 dakikalık sınav. Güçlü ve zayıf yönlerin burada görünecek.</span></div>${icon.chevron}</a>`
    }
    <div class="stats">
      <div><b class="mono">${store.streak()}</b><span>gün seri</span></div>
      <div><b class="mono">${nChats}</b><span>sohbet</span></div>
      <div><b class="mono">${nLessons}</b><span>ders</span></div>
    </div>
    ${
      ranked.length
        ? `<h3 class="sub-h">Gramer haritan</h3><div class="sec-list">${ranked
            .slice(0, 8)
            .map(
              (t) => `<a class="topic-line" href="${lessons[t.id] ? `#lesson--${t.id}` : '#lessons'}"><span class="grow">${esc(t.title)}</span><span class="mini-bar ${t.score < 50 ? 'weak' : ''}"><i style="width:${t.score}%"></i></span><span class="mono small">${t.score}</span></a>`
            )
            .join('')}</div>`
        : ''
    }
    ${fluencyCard(s.fluency || [])}
    <a class="row-card" href="#review">${icon.check}<div class="row-text">Tekrar destesi · ${Object.keys(s.review || {}).length} kart</div>${icon.chevron}</a>
    <a class="row-card" href="#words"><span class="mono big accent-text">${nWords}</span><div class="row-text">Kelimelerim</div>${icon.chevron}</a>
    ${p ? `<a class="row-card ${days > 35 ? 'warn' : ''}" href="#test">${icon.target}<div class="row-text">${days > 35 ? 'Son sınavın üzerinden 5 hafta geçti. Tekrar ölçelim mi?' : 'Sınavı tekrar çöz'}</div>${icon.chevron}</a>` : ''}
    <a class="row-card" href="#settings">${icon.gear}<div class="row-text">Ayarlar</div>${icon.chevron}</a>
    <div class="nav-space"></div>
  </main>${nav('profile')}`;
}

// Fluency over time: the last round of each story drill, words per minute.
function fluencyCard(hist) {
  if (!hist.length) return `<a class="row-card subtle" href="#story">${icon.flame}<div class="row-text">Akıcılığını ölçmek için bir hikâye turu yap</div>${icon.chevron}</a>`;
  const pts = hist.slice(-10).map((h) => h.rounds[h.rounds.length - 1]?.wpm || 0);
  const max = Math.max(...pts, 60);
  const first = hist[0].rounds[hist[0].rounds.length - 1]?.wpm || 0;
  const last = pts[pts.length - 1];
  return `<div class="skills"><div class="skill-top"><span>Akıcılık (son tur, kelime/dk)</span><span class="mono accent-text">${last}</span></div>
    <div class="spark">${pts.map((p) => `<i style="height:${Math.max(6, Math.round((p / max) * 100))}%"></i>`).join('')}</div>
    <div class="muted small">${hist.length > 1 ? `İlk hikâye turundan beri ${last - first >= 0 ? '+' : ''}${last - first} kelime/dk` : 'İlk ölçüm alındı. Her turda buraya bir çubuk eklenecek.'}</div></div>`;
}
