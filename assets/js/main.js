/* Varese Football Club — interazioni */
(() => {
  'use strict';

  /* ---------- header + menu ---------- */
  const hdr = document.querySelector('.hdr');
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  const onScroll = () => { hdr.classList.toggle('is-scrolled', window.scrollY > 10); if (window.innerWidth > 1080) document.querySelectorAll('.nav__grp.is-open').forEach((o) => { o.classList.remove('is-open'); o.querySelector('.nav__btn').setAttribute('aria-expanded', 'false'); }); };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const setMenu = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Chiudi menu' : 'Apri menu');
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
  };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- menu a tendina ---------- */
  document.querySelectorAll('.nav__grp').forEach((g) => {
    const b = g.querySelector('.nav__btn');
    b.addEventListener('click', () => {
      const open = !g.classList.contains('is-open');
      document.querySelectorAll('.nav__grp.is-open').forEach((o) => { if (o !== g) { o.classList.remove('is-open'); o.querySelector('.nav__btn').setAttribute('aria-expanded', 'false'); } });
      g.classList.toggle('is-open', open);
      b.setAttribute('aria-expanded', String(open));
    });
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav__grp') && window.innerWidth > 1080) document.querySelectorAll('.nav__grp.is-open').forEach((o) => { o.classList.remove('is-open'); o.querySelector('.nav__btn').setAttribute('aria-expanded', 'false'); });
  });

  /* ---------- filtro news ---------- */
  const ng = document.getElementById('newsGrid');
  if (ng) {
    const nt = document.querySelectorAll('.tabs--news [data-cat]');
    nt.forEach((btn) => btn.addEventListener('click', () => {
      nt.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
      const c = btn.dataset.cat;
      ng.querySelectorAll('.nc').forEach((n) => n.classList.toggle('is-hidden', c !== 'all' && n.dataset.cat !== c));
    }));
  }

  /* ---------- modulo contatti (apre il client di posta) ---------- */
  const cf = document.getElementById('cform');
  if (cf) {
    cf.addEventListener('submit', (e) => {
      e.preventDefault();
      const err = cf.querySelector('.cform__err');
      if (!cf.checkValidity()) { err.hidden = false; return; }
      err.hidden = true;
      const [to, subj] = cf.to.value.split('|');
      const label = cf.to.options[cf.to.selectedIndex].text;
      const body = `${cf.msg.value}\n\n${cf.name.value}\n${cf.email.value}`;
      window.location.href = `mailto:${to}?subject=${encodeURIComponent('Sito web – ' + (subj || label))}&body=${encodeURIComponent(body)}`;
    });
  }

  /* ---------- countdown ---------- */
  const cd = document.getElementById('countdown');
  if (cd) {
    const kickoff = new Date(cd.dataset.kickoff).getTime();
    const el = (k) => cd.querySelector(`[data-cd="${k}"]`);
    const pad = (n) => String(n).padStart(2, '0');
    const tick = () => {
      let diff = Math.max(0, kickoff - Date.now());
      const d = Math.floor(diff / 864e5); diff -= d * 864e5;
      const h = Math.floor(diff / 36e5);  diff -= h * 36e5;
      const m = Math.floor(diff / 6e4);   diff -= m * 6e4;
      const s = Math.floor(diff / 1e3);
      el('d').textContent = pad(d); el('h').textContent = pad(h);
      el('m').textContent = pad(m); el('s').textContent = pad(s);
      if (kickoff - Date.now() <= 0) { cd.classList.add('is-live'); clearInterval(t); }
    };
    const t = setInterval(tick, 1000);
    tick();
  }

  /* ---------- rosa 2026/27 ---------- */
  // Fonti: varesefc.com (rosa ufficiale), Transfermarkt (anno di nascita, provenienza),
  // formazioni Sofascore per abbinare le foto (in Serie D i numeri cambiano a ogni partita).
  // Capone e Tronci rimossi (risoluzione consensuale del 20/10/2026).
  // img: foto del club (WhatsApp 28/11/2026, con nome) in assets/img/rosa/; Bruzzone, Salera, Berbenni, Favale e
  // Ndagijimana identificati dal numero di maglia nelle formazioni (confermati dal club).
  const ROLES = { por: 'Portiere', dif: 'Difensore', cen: 'Centrocampista', att: 'Attaccante' };
  const SQUAD = [
    ['por', 'Giulio', 'Mangano', {y: 1999, from: 'Enna', img: 'rosa/mangano.jpg', pos: '50% 22%' }],
    ['por', 'Gabriele', 'Gruttadauria', {y: 2009, from: 'Pro Sesto', img: 'rosa/gruttadauria.jpg', pos: '45% 22%' }],
    ['por', 'Tommaso', 'Miglierina', {y: 2008, isNew: true, img: 'rosa/miglierina.jpg', pos: '45% 25%' }],
    ['dif', 'Matteo', 'Bruzzone', { y: 1994, from: "Sant'Angelo", cap: true, img: 'p18.jpg', pos: '45% 22%' }],
    ['dif', 'Vittorio', 'Salera', { y: 2007, from: 'Cremonese', img: 'p04.jpg', pos: '50% 24%' }],
    ['dif', 'Lorenzo', 'Berbenni', { y: 2002, from: 'Fossano', img: 'p03.jpg', pos: '55% 20%' }],
    ['dif', 'Manuel', 'Costante', {y: 2004, from: 'Oltrepò', img: 'rosa/costante.jpg', pos: '50% 22%' }],
    ['dif', 'Stefano', 'Molinari', {y: 2000, from: 'Trevigliese', img: 'rosa/molinari.jpg', pos: '50% 22%' }],
    ['dif', 'Elton', 'Dodaj', {y: 2009, from: 'Pro Patria', img: 'rosa/dodaj.jpg', pos: '50% 22%' }],
    ['dif', 'Gabriele', 'Castellucchio', {y: 2009, from: 'Cremonese', img: 'rosa/castellucchio.jpg', pos: '50% 22%' }],
    ['dif', 'Massimiliano', 'Montonati', {y: 2008, from: 'Vivaio Varese', img: 'rosa/montonati.jpg', pos: '50% 18%' }],
    ['cen', 'Orso Maria', 'De Ponti', {y: 2005, from: 'Fiorenzuola', img: 'rosa/de-ponti.jpg', pos: '50% 22%' }],
    ['cen', 'Roberto', 'Beretta', {y: 2001, from: 'Villa Valle', img: 'rosa/beretta.jpg', pos: '50% 22%' }],
    ['cen', 'Andrea', 'Piantoni', {y: 2006, from: 'Folgore Caratese', isNew: true, img: 'rosa/piantoni.jpg', pos: '50% 22%' }],
    ['cen', 'Andrea', 'Malinverno', {y: 2002, from: 'Lecco', since: 2022, img: 'rosa/malinverno.jpg', pos: '50% 22%' }],
    ['cen', 'Matteo', 'Carbone', {y: 2003, from: 'Univ. of the Pacific (USA)', isNew: true, img: 'rosa/carbone.jpg', pos: '50% 22%' }],
    ['cen', 'Edoardo', 'Fabris', {y: 2008, from: 'Vivaio Varese', img: 'rosa/fabris.jpg', pos: '50% 22%' }],
    ['cen', 'Mattia', 'Del Signore', {y: 2008, from: 'Vivaio Varese', img: 'rosa/del-signore.jpg', pos: '50% 22%' }],
    ['cen', 'Andrea', 'Bianchi', {y: 2008, from: 'Vivaio Varese', img: 'rosa/bianchi.jpg', pos: '50% 22%' }],
    ['att', 'Matteo', 'Barzotti', {y: 1992, from: 'Giana Erminio', img: 'rosa/barzotti.jpg', pos: '50% 22%' }],
    ['att', 'Daniele', 'Favale', { y: 2002, from: 'Chisola', img: 'p01.jpg', pos: '50% 30%' }],
    ['att', 'Abraham', 'Sovogui', {y: 2006, from: 'Brest B (Francia)', img: 'rosa/sovogui.jpg', pos: '50% 18%' }],
    ['att', 'Matthis', 'Ndagijimana', { y: 2007, from: 'Dunkerque U19 (Francia)', img: 'p02.jpg', pos: '45% 22%' }],
    ['att', 'Pietro', 'Cogliati', {y: 1992, from: 'Pro Palazzolo', img: 'rosa/cogliati.jpg', pos: '50% 22%' }],
    ['att', 'Edoardo', 'Gallotti', {y: 2008, from: 'Vivaio Varese', img: 'rosa/gallotti.jpg', pos: '50% 22%' }],
    ['att', 'Andrea', 'Zaffanelli', {y: 2009, from: 'Milan U17', img: 'rosa/zaffanelli.jpg', pos: '50% 20%' }]
  ];
  const card = ([role, fn, ln, o]) => {
    const li = document.createElement('li');
    li.className = 'player' + (o.img ? ' player--photo' : '');
    li.dataset.role = role;
    const ini = (fn[0] + ln.replace(/^(De |Del )/, '')[0]).toUpperCase();
    const meta = [o.y ? `Classe ${o.y}` : '', o.since ? `al Varese dal ${o.since}` : (o.from ? `da ${o.from}` : '')].filter(Boolean).join(' · ');
    li.innerHTML =
      (o.img ? `<img class="player__img" src="assets/img/${o.img}" alt="${fn} ${ln}" loading="lazy" style="object-position:${o.pos || '50% 25%'}">` : `<span class="player__ini" aria-hidden="true">${ini}</span>`) +
      (o.cap ? '<span class="player__cap" title="Capitano">C</span>' : '') +
      (o.isNew ? '<span class="player__new">Nuovo</span>' : '') +
      `<span class="player__txt"><span class="player__role">${ROLES[role]}${o.cap ? ' · Capitano' : ''}</span>` +
      `<span class="player__fn">${fn}</span><span class="player__ln">${ln}</span>` +
      (meta ? `<span class="player__meta">${meta}</span>` : '') + '</span>';
    return li;
  };

  // striscia in home: solo i giocatori con foto
  const strip = document.getElementById('homePlayers');
  if (strip) SQUAD.filter((p) => p[3].img).forEach((p) => strip.appendChild(card(p)));

  const list = document.getElementById('players');
  if (list) {
    const frag = document.createDocumentFragment();
    SQUAD.forEach((p) => frag.appendChild(card(p)));
    list.appendChild(frag);

    const tabs = document.querySelectorAll('.tabs [data-role]');
    tabs.forEach((btn) => btn.addEventListener('click', () => {
      tabs.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
      const r = btn.dataset.role;
      list.querySelectorAll('.player').forEach((p) => p.classList.toggle('is-hidden', r !== 'all' && p.dataset.role !== r));
    }));
  }

  /* ---------- mappa Bustecche ---------- */
  const ZONES = {
    anastasi:   ['Campo Pietro Anastasi', 'Campo principale · a 11 · sintetico', 'Il campo principale porta il nome di Pietro Anastasi, campione biancorosso. Qui si allena la prima squadra e giocano le giovanili e le squadre femminili, davanti alla tribuna coperta.'],
    maroso:     ['Campo Pietro Maroso', 'Secondo campo · a 11 · sintetico', 'Comunicante con il campo principale: prima squadra e Juniores possono allenarsi nello stesso momento. Sintetico di ultima generazione.'],
    tribuna:    ['Tribuna coperta', 'Oltre 350 posti · ledwall 6×3', 'La tribuna moderna sul campo Anastasi accoglie famiglie e tifosi nelle gare delle giovanili e delle squadre femminili. Disponibile anche per eventi privati.'],
    terra:      ['Campo a 9 in terra', 'Lavori specifici · aperto al quartiere', 'Usato per lavori tecnici e atletici mirati e messo a disposizione del quartiere in alcune fasce orarie.'],
    biasibetti: ['Campo Ottavio Biasibetti', 'Campo a 5 · sintetico', 'Il campo a 5 per lavori tecnici, attività di base e tornei.'],
    edificio:   ['Spogliatoi e servizi', '7 spogliatoi · palestra · area medica', 'Due blocchi spogliatoi completamente rinnovati, palestra attrezzata, infermeria e area fisioterapica, lavanderia, magazzini, uffici e bar.'],
    futuro:     ['La nuova area', 'Acquistata nel 2026 · in progettazione', 'Il club ha acquistato direttamente un terreno adiacente al centro. Ospiterà un nuovo edificio che accrescerà ancora il valore delle Bustecche.']
  };
  const info = document.getElementById('planInfo');
  if (info) {
    const zones = document.querySelectorAll('.zone');
    const chips = info.querySelectorAll('.plan__chips button');
    const show = (key) => {
      const z = ZONES[key]; if (!z) return;
      const ph = { anastasi: 'targhe', maroso: 'targhe', biasibetti: 'targhe', tribuna: 'maxischermo', terra: 'campo-terra', edificio: 'terrazza', futuro: 'aerea' }[key];
      let fig = info.querySelector('.plan__ph');
      if (!fig) { fig = document.createElement('figure'); fig.className = 'plan__ph'; fig.innerHTML = '<img alt="">'; info.insertBefore(fig, info.querySelector('.plan__chips')); }
      const im = fig.querySelector('img');
      if (ph) { fig.hidden = false; fig.classList.remove('swap'); void fig.offsetWidth; fig.classList.add('swap'); im.src = `assets/img/bustecche/${ph}.jpg`; im.alt = z[0]; } else fig.hidden = true;
      info.querySelector('[data-f="title"]').textContent = z[0];
      info.querySelector('[data-f="tag"]').textContent = z[1];
      info.querySelector('[data-f="text"]').textContent = z[2];
      zones.forEach((g) => g.classList.toggle('is-active', g.dataset.zone === key));
      chips.forEach((c) => c.classList.toggle('is-active', c.dataset.zone === key));
    };
    zones.forEach((g) => {
      g.addEventListener('click', () => show(g.dataset.zone));
      g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(g.dataset.zone); } });
    });
    chips.forEach((c) => c.addEventListener('click', () => show(c.dataset.zone)));
    show('anastasi');
  }

  /* ---------- contatori ---------- */
  const counters = document.querySelectorAll('[data-count]');
  const runCount = (el) => {
    const end = +el.dataset.count, suf = el.dataset.suffix || '', dur = 1200, t0 = performance.now();
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))) + suf;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  /* ---------- reveal on scroll ---------- */
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = document.querySelectorAll('.ps-par__main .pt, .ps-par__grid .pt, .ps-line, .ps-mom__head, .ps-fut__grid figure, .ps-leg__names li, .ps-casa__copy, .ps-end__copy, .bus__intro, .m, .stats li, .nc, .sco__list li, .legs__grid li, .tier, .tix__way, .price li, .accr__list li, .camp__card, .gteams li, .ystaff__block, .viv__head, .yb, .safe, .hviv__card, .sea__stats li, .sea__table, .cont__card, .place, .org__list li, .join__in, .hrosa__head, .plan, .who, .tl, .visit, .player, .staff, .card, .club__copy, .legends, .stadium, .partner__main div, .social__in, .next, .results');
  if ('IntersectionObserver' in window && !reduce) {
    targets.forEach((t) => t.classList.add('rv'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('in');
        io.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    targets.forEach((t) => io.observe(t));

    const co = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { runCount(e.target); co.unobserve(e.target); } });
    }, { threshold: .6 });
    counters.forEach((c) => co.observe(c));
  }
})();
