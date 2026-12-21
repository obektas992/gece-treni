// A small "speak or type" answer box used by the placement test and lessons.
import { canListen, createListener, stopSpeaking } from './speech.js';
import { ARTIFACT, esc, toast } from './ui.js';
import { icon } from './icons.js';

export function voiceBox(root, { placeholder = 'Konuş ya da yaz…', onChange } = {}) {
  root.innerHTML = `<div class="voice">
    <textarea class="voice-text" rows="3" placeholder="${esc(placeholder)}" aria-label="Cevabın"></textarea>
    <div class="voice-row">
      ${canListen ? `<button class="mic-btn" type="button" aria-label="Konuş">${icon.mic}</button>` : ''}
      <span class="mono label voice-status">${canListen ? (ARTIFACT ? 'DOKUN · KONUŞ · TEKRAR DOKUN' : 'BASILI TUT · KONUŞ · BIRAK') : 'YAZARAK CEVAPLA'}</span>
    </div>
  </div>`;
  const ta = root.querySelector('textarea');
  const btn = root.querySelector('.mic-btn');
  const status = root.querySelector('.voice-status');
  const idleLabel = status.textContent;
  let base = '';
  let live = false;
  ta.oninput = () => onChange?.(ta.value);

  const listener = canListen
    ? createListener({
        onInterim: (t) => {
          ta.value = (base + ' ' + t).trim();
        },
        onFinal: (t) => {
          live = false;
          ta.value = (base + ' ' + t).trim();
          btn.classList.remove('live');
          status.textContent = idleLabel;
          onChange?.(ta.value);
        },
        onError: (err) => {
          live = false;
          btn.classList.remove('live');
          status.textContent = idleLabel;
          toast(err === 'not-allowed' ? 'Mikrofon izni gerekiyor.' : 'Ses tanıma çalışmadı. Yazarak devam edebilirsin.');
        },
      })
    : null;

  const start = (e) => {
    e.preventDefault();
    if (live || !listener) return;
    stopSpeaking();
    base = ta.value.trim();
    live = true;
    btn.classList.add('live');
    status.textContent = 'DİNLİYORUM…';
    try {
      listener.start();
    } catch {
      live = false;
      btn.classList.remove('live');
    }
  };
  const stop = () => live && listener.stop();
  if (btn) {
    if (ARTIFACT) btn.addEventListener('click', (e) => (live ? stop() : start(e)));
    else {
      btn.addEventListener('pointerdown', start);
      ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) => btn.addEventListener(ev, stop));
    }
    btn.addEventListener('contextmenu', (e) => e.preventDefault());
  }
  return {
    value: () => ta.value.trim(),
    destroy: () => listener?.stop(),
  };
}
