/* Varese FC — gallerie trascinabili e lightbox. Si carica dopo main.js. */
(() => {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- comparsa a cascata (solo un piccolo ritardo tra elementi vicini) ---------- */
  if (!reduce) {
    $$('.rv').forEach((el) => {
      const sibs = [...el.parentElement.children].filter((c) => c.classList.contains('rv'));
      const i = sibs.indexOf(el);
      if (i > 0) el.style.transitionDelay = `${Math.min(i, 5) * 60}ms`;
    });
  }

  /* ---------- gallerie trascinabili con frecce ---------- */
  $$('.gallery__track, .tour__track, .viv__track--drag').forEach((tr) => {
    let down = false, sx = 0, sl = 0, moved = false;
    tr.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = tr.scrollLeft; tr.classList.add('is-drag'); });
    window.addEventListener('pointerup', () => { down = false; tr.classList.remove('is-drag'); });
    tr.addEventListener('pointermove', (e) => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 4) moved = true; tr.scrollLeft = sl - dx; });
    tr.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
    const wrap = tr.closest('section');
    const prev = wrap && wrap.querySelector('[data-scroll="prev"]');
    const next = wrap && wrap.querySelector('[data-scroll="next"]');
    const by = () => Math.max(260, tr.clientWidth * .8);
    if (prev) prev.addEventListener('click', () => tr.scrollBy({ left: -by(), behavior: 'smooth' }));
    if (next) next.addEventListener('click', () => tr.scrollBy({ left: by(), behavior: 'smooth' }));
  });

  /* ---------- lightbox ---------- */
  const groups = [
    '.tour__track', '.gallery__track', '.bus__mosaic', '.yb__photos', '.camp__pics', '.intit',
  ];
  const lb = document.createElement('div');
  lb.className = 'lb';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Galleria fotografica');
  lb.innerHTML = '<button class="lb__x" aria-label="Chiudi">×</button><button class="lb__nav lb__prev" aria-label="Foto precedente">‹</button><figure class="lb__fig"><img alt=""><figcaption></figcaption></figure><button class="lb__nav lb__next" aria-label="Foto successiva">›</button><span class="lb__n"></span>';
  document.body.appendChild(lb);
  const lbImg = lb.querySelector('img'), lbCap = lb.querySelector('figcaption'), lbN = lb.querySelector('.lb__n');
  let set = [], idx = 0, lastFocus = null;
  const show = (i) => {
    idx = (i + set.length) % set.length;
    const im = set[idx];
    lbImg.src = im.currentSrc || im.src;
    lbImg.alt = im.alt;
    const cap = im.closest('figure')?.querySelector('figcaption')?.textContent || im.alt;
    lbCap.textContent = cap;
    lbN.textContent = `${idx + 1} / ${set.length}`;
  };
  const open = (imgs, i) => { set = imgs; lastFocus = document.activeElement; show(i); lb.classList.add('is-open'); document.body.classList.add('lb-open'); lb.querySelector('.lb__x').focus(); };
  const close = () => { lb.classList.remove('is-open'); document.body.classList.remove('lb-open'); if (lastFocus) lastFocus.focus(); };
  groups.forEach((g) => $$(g).forEach((box) => {
    const imgs = $$('img', box).filter((i) => !i.closest('[aria-hidden="true"]') && i.getAttribute('aria-hidden') !== 'true');
    imgs.forEach((im, i) => {
      const host = im.closest('figure') || im;
      host.classList.add('zoomable');
      host.setAttribute('tabindex', '0');
      host.setAttribute('role', 'button');
      host.setAttribute('aria-label', `Apri foto: ${im.alt || 'foto'}`);
      host.addEventListener('click', () => open(imgs, i));
      host.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(imgs, i); } });
    });
  }));
  lb.querySelector('.lb__x').addEventListener('click', close);
  lb.querySelector('.lb__prev').addEventListener('click', () => show(idx - 1));
  lb.querySelector('.lb__next').addEventListener('click', () => show(idx + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb) close(); });
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });
  let tsx = 0;
  lb.addEventListener('touchstart', (e) => { tsx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', (e) => { const dx = e.changedTouches[0].clientX - tsx; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); });
})();
