/* Mmesoma Ugwuanyi portfolio, 2027 redesign */
(() => {
  const $ = (s, r = document) => r.querySelector(s);

  /* theme toggle, remembered per visitor when storage is available */
  const root = document.documentElement;
  try { const t = localStorage.getItem('theme'); if (t) root.dataset.theme = t; } catch (e) {}
  const themeBtn = $('.theme');
  if (themeBtn) themeBtn.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
  });

  /* "hear me say hi": plays assets/hi.mp3 once it exists */
  const me = $('.hero-me'), hi = $('.hero-hi');
  if (me && hi) {
    me.addEventListener('mousemove', e => { const r = me.parentElement.getBoundingClientRect(); hi.style.left = (e.clientX - r.left + 16) + 'px'; hi.style.top = (e.clientY - r.top - 10) + 'px'; });
    me.addEventListener('click', () => { const a = new Audio('assets/hi.mp3'); a.play().catch(() => {}); });
  }

  /* the entrance: she walks in from the left, MMESOMA writes itself behind her, she turns and the rest of the name appears */
  const walk = $('.hero-walk'), still = $('.hero-still'), name = $('.hero-name');
  if (walk && still && name) {
    const hero = $('.hero'), floor = $('.hero-floor'), fadeEls = [...document.querySelectorAll('.hero-text, .now, .down')];
    const isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
    const calmMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const endX = .475, WALK = 82 / 24;
    const showStill = () => { walk.style.display = 'none'; still.style.display = 'block'; name.style.clipPath = 'none'; fadeEls.forEach(e => e.style.opacity = 1); };
    if (calmMotion || isSafari || !walk.canPlayType('video/webm') || matchMedia('(max-width:820px)').matches) { showStill(); walk.removeAttribute('src'); walk.querySelectorAll('source').forEach(s => s.remove()); }
    else {
      still.style.display = 'none'; fadeEls.forEach(e => { e.style.opacity = 0; e.style.transition = 'opacity .8s'; });
      name.style.clipPath = 'inset(0 100% 0 0)';
      hero.classList.add('cine');
      const spot = document.createElement('div'); spot.className = 'hero-spot'; hero.appendChild(spot);
      const endFrac = () => (innerWidth <= 820 ? .5 : endX);
      const frame = () => {
        const t = walk.currentTime, W = hero.clientWidth;
        const p = Math.min(t / WALK, 1), e = endFrac(), x = (-0.12 + (e + 0.12) * p) * W, s = .9 + .1 * (1 - Math.pow(1 - p, 2));
        walk.style.left = x + 'px'; walk.style.transform = `translateX(-50%) scale(${s})`; if (floor) floor.style.left = x + 'px'; spot.style.left = x + 'px';
        if (t > WALK - .3) hero.classList.remove('cine');
        let edge = x + walk.clientWidth * .05;
        if (t > WALK) edge += (W - edge) * Math.min((t - WALK) / 1.1, 1);
        name.style.clipPath = `inset(0 ${Math.max(0, W - edge)}px 0 0)`;
        if (t > WALK + .6) fadeEls.forEach(e => e.style.opacity = 1);
        if (!walk.ended) requestAnimationFrame(frame); else { hero.classList.remove('cine'); name.style.clipPath = 'none'; walk.style.left = ''; walk.style.transform = ''; if (floor) floor.style.left = ''; }
      };
      walk.addEventListener('playing', () => requestAnimationFrame(frame), { once: true });
      walk.play().catch(showStill);
      setTimeout(() => { if (walk.paused && !walk.ended) showStill(); }, 2500);
    }
  }

  /* typewriter under the name */
  const tw = $('.type');
  if (tw) {
    const lines = ['I design interfaces people trust', 'I build in Unity & AR', 'I model in Blender', 'I study how people move in 3D', 'I teach girls to code'];
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) tw.textContent = lines[0];
    else { let li = 0, ci = 0, del = false;
      (function tick() { const t = lines[li]; tw.textContent = t.slice(0, ci);
        if (!del && ci < t.length) ci++; else if (!del) { del = true; return setTimeout(tick, 1600); }
        else if (ci > 0) ci--; else { del = false; li = (li + 1) % lines.length; }
        setTimeout(tick, del ? 35 : 70); })(); }
  }

  /* numbers count up when they come into view */
  document.querySelectorAll('[data-count]').forEach(n => {
    const end = parseFloat(n.dataset.count), dec = (n.dataset.count.split('.')[1] || '').length, pre = n.dataset.pre || '', suf = n.dataset.suf || '';
    const fmt = v => pre + v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }) + suf;
    n.textContent = fmt(0);
    new IntersectionObserver((es, o) => { if (!es[0].isIntersecting) return; o.disconnect(); const t0 = performance.now();
      (function f(t) { const k = Math.min((t - t0) / 1400, 1), e = 1 - Math.pow(1 - k, 3); n.textContent = fmt(end * e); if (k < 1) requestAnimationFrame(f); })(t0); }, { threshold: .6 }).observe(n);
  });

  /* sections fade up as you reach them */
  const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); } }), { threshold: .15 });
  document.querySelectorAll('.reveal').forEach(r => rv.observe(r));

  /* ---------- the work deck ---------- */
  const PROJECTS = [
    { id: 'vitdaa', year: '2026', title: 'VITDAA', chip: 'UX & UI · Collaboration · Live', cats: ['ux', 'live'],
      text: 'An African super-app for food, luxury and travel, designed with John Oyebamiji. Most of the UX and wireframes, half the UI. Now live.',
      try: 'Hover the card: it plays the onboarding like a new user would see it.',
      world: '#E30613', ink: '#FFFFFF', cbg: '#111111', cink: '#FFFFFF', href: 'case.html?p=vitdaa', mode: 'frames',
      frames: ['vitdaa/splash', 'vitdaa/splash-2', 'vitdaa/onboard-1', 'vitdaa/onboard-2', 'vitdaa/onboard-3', 'vitdaa/onboard-4'],
      art: `<img src="assets/work/vitdaa/onboard-2.webp" alt="" style="width:100%;height:100%;object-fit:cover;object-position:top">` },
    { id: 'enginemart', year: '2026', title: 'ENGINE MART', chip: 'Wireframes · Collaboration', cats: ['ux'],
      text: 'A marketplace for booking services, designed with John Oyebamiji. Live for members only, so the wireframes tell the story.',
      try: 'Move your cursor over the card: the wireframe tilts in 3D.',
      world: '#2A2A2A', ink: '#FFFFFF', cbg: '#F2F2F2', cink: '#111111', href: 'case.html?p=enginemart', mode: 'tilt',
      art: `<img src="assets/work/enginemart/wireframes.webp" alt="" style="width:100%;height:100%;object-fit:cover;object-position:left top">` },
    { id: 'elevateher', year: '2025', title: 'ELEVATEHER', chip: 'Shipped website · Front-end', cats: ['live'],
      text: 'The live website for ElevateHER Innovation Space. My designs became the templates, and I built parts of it in React.',
      try: 'Hover the card: it scrolls through the live site.',
      world: '#5B2A86', ink: '#FFFFFF', cbg: '#FFFFFF', cink: '#5B2A86', href: 'case.html?p=elevateher', mode: 'frames',
      frames: ['elevateher/live-home', 'elevateher/live-pathways'],
      art: `<img src="assets/work/elevateher/live-home.webp" alt="" style="width:100%;height:100%;object-fit:cover;object-position:left top">` },
    { id: 'depth', year: '2026', title: 'DEPTH GUIDES', chip: 'Research · Unity', cats: ['research', '3d'],
      text: "Can a pole and a floor shadow help first-time players judge depth? It did. They just couldn't feel it.",
      try: 'Move your cursor over the card: it tilts in 3D and its shadow moves with it.',
      world: '#111111', ink: '#FFFFFF', cbg: '#1A1A1A', cink: '#FFFFFF', href: 'case.html?p=depth', mode: 'tilt',
      art: `<svg viewBox="0 0 260 300" fill="none"><path d="M20 250 L130 215 L240 250 L130 285 Z" stroke="#3a3a3a" stroke-width="2"/><g class="dg-cube"><rect x="100" y="60" width="60" height="60" stroke="#F26A1B" stroke-width="3"/><path d="M100 60 l18-16 h60 l-18 16 M160 60 l18-16 v60 l-18 16" stroke="#F26A1B" stroke-width="3"/></g><line x1="130" y1="120" x2="130" y2="244" stroke="#F26A1B" stroke-width="2"/><ellipse class="dg-shadow" cx="130" cy="248" rx="30" ry="7" fill="#F26A1B" fill-opacity=".45"/><circle cx="200" cy="110" r="22" stroke="#fff" stroke-width="2" stroke-dasharray="5 6"/></svg>` },
    { id: 'plenty', year: '2022', title: 'PLENTYWAKA', chip: 'UX case study', cats: ['ux'],
      text: 'Research, personas and flows for booking a ride across Lagos without the chaos.',
      try: 'Hover the card: the ride books itself along the route.',
      world: '#F5BC1B', ink: '#111111', cbg: '#111111', cink: '#F5BC1B', href: 'case.html?p=plenty', mode: 'route',
      art: `<svg viewBox="0 0 260 300" fill="none"><rect width="260" height="300" fill="#1c1c1c"/><path d="M0 70 H260 M0 170 H260 M70 0 V300 M190 0 V300" stroke="#2a2a2a" stroke-width="14"/><path class="route" d="M40 250 C90 230 90 170 130 160 S200 120 210 60" stroke="#F5BC1B" stroke-width="4"/><circle cx="210" cy="60" r="9" fill="#F5BC1B"/><g class="bus"><rect x="22" y="232" width="40" height="24" rx="6" fill="#F5BC1B"/><circle cx="32" cy="258" r="5" fill="#fff"/><circle cx="52" cy="258" r="5" fill="#fff"/></g></svg>` },
    { id: 'soup', year: '2023', title: 'JUST SOUP', chip: 'School project', cats: ['ux'],
      text: 'A food-ordering app taken from user flow, to wireframe, to final screen.',
      try: 'Hover the card: it flips from the final screen back to my wireframe.',
      world: '#1F5135', ink: '#FFFFFF', cbg: '#F4A62A', cink: '#111111', href: 'case.html?p=soup', mode: 'flip',
      art: `<img src="assets/work/soup/home.webp" alt="" style="width:100%;height:100%;object-fit:cover;object-position:top">`,
      back: `<img src="assets/work/soup/wf-food.webp" alt="" style="width:100%;height:100%;object-fit:cover;object-position:top">` },
    { id: 'connect', year: '2025', title: 'CONNECT', chip: 'Wireframes & low fidelity', cats: ['ux'],
      text: 'A hiring platform where people prove their skills. The client asked for wireframes and low fidelity: research, flows and both journeys.',
      try: 'Hover the card: it flips from the candidate side to the employer side.',
      world: '#23286B', ink: '#FFFFFF', cbg: '#EEF0FF', cink: '#23286B', href: 'case.html?p=connect', mode: 'flip',
      art: `<img src="assets/work/connect/c-hired.webp" alt="" style="width:100%;height:100%;object-fit:cover;object-position:top">`,
      back: `<img src="assets/work/connect/e-matters.webp" alt="" style="width:100%;height:100%;object-fit:cover;object-position:top">` },
    { id: 'yochat', year: '2025', title: 'YO! CHAT', chip: 'Pitch, not selected', cats: ['ux'],
      text: 'Making a chat-and-payments app feel safe from the very first screen.',
      try: 'Hover the card: the logo assembles itself, like the real splash screen.',
      world: '#6C5CE7', ink: '#FFFFFF', cbg: '#FFFFFF', cink: '#4B3CC4', href: 'case.html?p=yochat', mode: 'frames',
      art: `<img src="assets/work/yochat/splash-final.webp" alt="" style="width:100%;height:100%;object-fit:cover;object-position:top">` }
  ];

  /* newest first: the deck reads as growth, from where I am now back to where I started */
  const ORDER = ['depth', 'vitdaa', 'enginemart', 'connect', 'yochat', 'elevateher', 'soup', 'plenty'];
  PROJECTS.sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
  const work = $('.work'); if (!work) return;
  const deck = $('.deck'), info = $('.work-info'), ghost = $('.work-ghost'), nav = $('.nav');
  let list = PROJECTS.slice(), active = 0;

  function build() {
    deck.innerHTML = '';
    list.forEach((p, i) => {
      const c = document.createElement('a');
      c.className = 'card' + (p.mode === 'flip' ? ' flip' : '');
      c.href = p.href; c.dataset.i = i;
      c.style.setProperty('--c-bg', p.cbg); c.style.setProperty('--c-ink', p.cink);
      c.innerHTML = `<div class="face front"><div class="art">${p.art}</div><div class="cap"><small>${p.year} · ${p.chip}</small><h3>${p.title}</h3></div><span class="hint">try me</span></div>` +
        (p.back ? `<div class="face back"><div class="art">${p.back}</div><div class="cap"><small>${p.chip}</small><h3>${p.title}</h3></div></div>` : '');
      c.addEventListener('click', e => { if (+c.dataset.i !== active) { e.preventDefault(); go(+c.dataset.i); } else if (p.href === '#') e.preventDefault(); });
      if (p.mode === 'frames') {
        const fr = (p.frames || ['yochat/splash-1', 'yochat/splash-2', 'yochat/splash-3', 'yochat/splash-final']).map(f => `assets/work/${f}.webp`); let tm = [];
        c.addEventListener('mouseenter', () => { if (+c.dataset.i !== active) return; const im = c.querySelector('.art img'); im.dataset.orig = im.dataset.orig || im.src; fr.forEach((f, k) => tm.push(setTimeout(() => im.src = f, k * 420))); });
        c.addEventListener('mouseleave', () => { tm.forEach(clearTimeout); tm = []; c.querySelector('.art img').src = p.frames ? c.querySelector('.art img').dataset.orig || fr[0] : fr[3]; });
      }
      if (p.mode === 'tilt') {
        c.addEventListener('mousemove', e => {
          if (+c.dataset.i !== active) return;
          const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
          c.style.transform = c.dataset.pos + ` rotateY(${x * 22}deg) rotateX(${-y * 18}deg)`;
          const s = c.querySelector('.dg-shadow'); if (s) s.setAttribute('cx', 130 + x * 40);
        });
        c.addEventListener('mouseleave', () => { c.style.transform = c.dataset.pos; });
      }
      deck.appendChild(c);
    });
    layout(); paint();
  }

  function layout() {
    const narrow = innerWidth < 820, step = narrow ? 150 : 210;
    [...deck.children].forEach((c, i) => {
      const o = i - active, a = Math.abs(o);
      const pos = `translateX(${o * step}px) translateZ(${-a * 170}px) rotateY(${-o * 30}deg)`;
      c.dataset.pos = pos; c.style.setProperty('--pos', pos); c.style.transform = pos;
      c.style.zIndex = 100 - a; c.style.opacity = a > 2 ? 0 : 1; c.style.pointerEvents = a > 2 ? 'none' : 'auto';
      c.classList.toggle('active', o === 0);
    });
  }

  function paint() {
    const p = list[active];
    work.style.setProperty('--world', p.world); work.style.setProperty('--world-ink', p.ink);
    nav.style.setProperty('--world-ink', p.ink);
    info.classList.add('swap');
    setTimeout(() => {
      $('.chip', info).textContent = p.year + ' · ' + p.chip; $('h2', info).textContent = p.title; $('p', info).textContent = p.text;
      $('.try span', info).textContent = p.try; $('.open', info).href = p.href; ghost.textContent = p.title;
      $('.count').innerHTML = String(active + 1).padStart(2, '0') + `<span> / ${String(list.length).padStart(2, '0')}</span>`;
      const tl = $('.growth'); if (tl) { tl.innerHTML = list.map((q, k) => `<button class="${k === active ? 'on' : ''}" data-k="${k}" style="left:${list.length > 1 ? (1 - k / (list.length - 1)) * 100 : 50}%"><i></i><span>${q.year}</span><b>${q.title.toLowerCase()}</b></button>`).join('');
        tl.querySelectorAll('button').forEach(b => b.onclick = () => go(+b.dataset.k)); }
      info.classList.remove('swap');
    }, 280);
  }

  function go(i) { active = (i + list.length) % list.length; layout(); paint(); restart(); }

  /* the deck moves on its own every 4 seconds; resting on the front card for 3 seconds also moves it on.
     It pauses while you drag, while the deck is off screen, and never runs for people who turn motion off. */
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let auto = null, hoverT = null, inView = false, hovering = false;
  const prog = $('.auto-prog i');
  function restart() {
    clearTimeout(auto); if (prog) { prog.style.transition = 'none'; prog.style.width = '0'; }
    if (calm || !inView || hovering) return;
    requestAnimationFrame(() => { if (prog) { prog.style.transition = 'width 4s linear'; prog.style.width = '100%'; } });
    auto = setTimeout(() => go(active + 1), 4000);
  }
  deck.addEventListener('mouseover', e => { const c = e.target.closest('.card.active'); if (!c || hovering) return;
    hovering = true; clearTimeout(auto); if (prog) { prog.style.transition = 'width 3s linear'; prog.style.width = '100%'; }
    clearTimeout(hoverT); hoverT = setTimeout(() => { hovering = false; go(active + 1); }, 3000); });
  deck.addEventListener('mouseleave', () => { clearTimeout(hoverT); hovering = false; restart(); });
  new IntersectionObserver(es => { inView = es[0].isIntersecting; restart(); }, { threshold: .5 }).observe(work);
  $('.prev').addEventListener('click', () => go(active - 1));
  $('.next').addEventListener('click', () => go(active + 1));
  addEventListener('keydown', e => { const r = work.getBoundingClientRect(); if (r.top > innerHeight / 2 || r.bottom < innerHeight / 2) return; if (e.key === 'ArrowRight') go(active + 1); if (e.key === 'ArrowLeft') go(active - 1); });

  /* swipe / drag */
  let sx = null;
  deck.addEventListener('pointerdown', e => { sx = e.clientX; });
  addEventListener('pointerup', e => { if (sx === null) return; const d = e.clientX - sx; sx = null; if (Math.abs(d) > 50) go(active + (d < 0 ? 1 : -1)); });

  /* filters */
  document.querySelectorAll('.filters button').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.filters button').forEach(x => x.classList.toggle('on', x === b));
    const f = b.dataset.f; list = f === 'all' ? PROJECTS.slice() : PROJECTS.filter(p => p.cats.includes(f)); active = 0; build();
  }));

  /* nav takes the world's colours while over the deck */
  addEventListener('scroll', () => { const r = work.getBoundingClientRect(); nav.classList.toggle('on-world', r.top < 40 && r.bottom > 40); }, { passive: true });
  addEventListener('resize', layout);
  build();
})();

/* mobile menu */
(() => {
  const nav = document.querySelector('.nav'); if (!nav || nav.querySelector('.menu-btn')) return;
  const b = document.createElement('button'); b.className = 'menu-btn'; b.setAttribute('aria-expanded', 'false'); b.innerHTML = 'Menu <span aria-hidden="true">☰</span>';
  nav.appendChild(b);
  b.onclick = e => { e.stopPropagation(); const o = nav.classList.toggle('open'); b.setAttribute('aria-expanded', o); b.innerHTML = o ? 'Close <span aria-hidden="true">✕</span>' : 'Menu <span aria-hidden="true">☰</span>'; };
  nav.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); b.innerHTML = 'Menu <span aria-hidden="true">☰</span>'; }));
  document.addEventListener('click', e => { if (!nav.contains(e.target) && nav.classList.contains('open')) b.click(); });
})();

/* phone hero: tap her to wave (and say hi if the recording exists) */
(() => {
  const s = document.querySelector('.hero-sit'); if (!s) return;
  s.addEventListener('click', () => { s.classList.remove('hi'); void s.offsetWidth; s.classList.add('hi'); const a = new Audio('assets/hi.mp3'); a.play().catch(() => {}); });
})();
