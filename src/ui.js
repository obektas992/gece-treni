import { icon } from './icons.js';
import { NoKeyError } from './ai.js';
import * as store from './store.js';

export const ARTIFACT = __ARTIFACT__;

export const app = document.getElementById('app');

// ---------- helpers ----------
export const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
export const $ = (sel, root = app) => root.querySelector(sel);
export const $$ = (sel, root = app) => [...root.querySelectorAll(sel)];
export const go = (hash) => (location.hash = hash);

export function toast(msg) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

export function errorText(e) {
  if (e instanceof NoKeyError) return 'Sohbet için Ayarlar’dan API anahtarını eklemelisin.';
  if (!navigator.onLine) return 'İnternet yok. Sohbet için bağlantı gerekiyor; okuma internetsiz çalışır.';
  if (e?.status === 401) return 'API anahtarı geçersiz görünüyor. Ayarlar’dan kontrol et.';
  if (e?.status === 429) return 'Çok sık istek gitti. Biraz bekleyip tekrar dene.';
  return e?.message || 'Bir şeyler ters gitti.';
}

export function nav(active) {
  const item = (hash, ic, label, key) =>
    `<a href="${hash}" class="nav-item${active === key ? ' on' : ''}">${ic}<span>${label}</span></a>`;
  return `<nav class="nav">
    ${item('#home', icon.home, 'Rota', 'home')}
    ${item('#lessons', icon.cap, 'Dersler', 'lessons')}
    ${item('#talk', icon.mic, 'Konuş', 'talk')}
    ${item('#read', icon.book, 'Oku', 'read')}
    ${item('#profile', icon.user, 'Profil', 'profile')}
  </nav>`;
}

export function topbar(title, sub, backHash = '#home', right = '') {
  return `<header class="topbar">
    <a href="${backHash}" class="icon-btn" aria-label="Geri">${icon.back}</a>
    <div class="topbar-title"><div class="t">${esc(title)}</div>${sub ? `<div class="mono sub">${esc(sub)}</div>` : ''}</div>
    ${right}
  </header>`;
}


// Claude is reachable: the artifact build always, the phone build with a key and a connection.
export const aiReady = () => navigator.onLine && (ARTIFACT || !!store.get().apiKey);

// Tiny markdown: **bold** only, everything else escaped.
export const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');

// Loose comparison for typed answers: case, apostrophes, punctuation and spaces don't matter.
export const norm = (s) =>
  String(s || '')
    .toLowerCase()
    .replace(/[’‘`]/g, "'")
    .replace(/[.,!?;:"“”]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

export function shuffle(a) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

// The visible height, kept in --app-h: follows window resizes and the phone keyboard.
const setAppH = () => document.documentElement.style.setProperty('--app-h', `${Math.round(window.visualViewport?.height || window.innerHeight)}px`);
setAppH();
window.addEventListener('resize', setAppH);
window.visualViewport?.addEventListener('resize', setAppH);
