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

  /* ---------- the work deck ---------- */
  const PROJECTS = [
    { id: 'depth', title: 'DEPTH GUIDES', chip: 'Research · Unity · 2026', cats: ['research', '3d'],
      text: "Can a pole and a floor shadow help first-time players judge depth? It did. They just couldn't feel it.",
      try: 'Move your cursor over the card: it tilts in 3D and its shadow moves with it.',
      world: '#111111', ink: '#FFFFFF', cbg: '#1A1A1A', cink: '#FFFFFF', href: 'depth-guides-study.html', mode: 'tilt',
      art: `<svg viewBox="0 0 260 300" fill="none"><path d="M20 250 L130 215 L240 250 L130 285 Z" stroke="#3a3a3a" stroke-width="2"/><g class="dg-cube"><rect x="100" y="60" width="60" height="60" stroke="#F26A1B" stroke-width="3"/><path d="M100 60 l18-16 h60 l-18 16 M160 60 l18-16 v60 l-18 16" stroke="#F26A1B" stroke-width="3"/></g><line x1="130" y1="120" x2="130" y2="244" stroke="#F26A1B" stroke-width="2"/><ellipse class="dg-shadow" cx="130" cy="248" rx="30" ry="7" fill="#F26A1B" fill-opacity=".45"/><circle cx="200" cy="110" r="22" stroke="#fff" stroke-width="2" stroke-dasharray="5 6"/></svg>` },
    { id: 'plenty', title: 'PLENTYWAKA', chip: 'UX case study', cats: ['ux'],
      text: 'Research, personas and flows for booking a ride across Lagos without the chaos.',
      try: 'Hover the card: the ride books itself along the route.',
      world: '#F5BC1B', ink: '#111111', cbg: '#111111', cink: '#F5BC1B', href: '#', mode: 'route',
      art: `<svg viewBox="0 0 260 300" fill="none"><rect width="260" height="300" fill="#1c1c1c"/><path d="M0 70 H260 M0 170 H260 M70 0 V300 M190 0 V300" stroke="#2a2a2a" stroke-width="14"/><path class="route" d="M40 250 C90 230 90 170 130 160 S200 120 210 60" stroke="#F5BC1B" stroke-width="4"/><circle cx="210" cy="60" r="9" fill="#F5BC1B"/><g class="bus"><rect x="22" y="232" width="40" height="24" rx="6" fill="#F5BC1B"/><circle cx="32" cy="258" r="5" fill="#fff"/><circle cx="52" cy="258" r="5" fill="#fff"/></g></svg>` },
    { id: 'soup', title: 'JUST SOUP', chip: 'School project', cats: ['ux'],
      text: 'A food-ordering app taken from user flow, to wireframe, to final screen.',
      try: 'Hover the card: it flips from the final screen to my wireframe.',
      world: '#1F5135', ink: '#FFFFFF', cbg: '#F4A62A', cink: '#111111', href: '#', mode: 'flip',
      art: `<svg viewBox="0 0 260 300" fill="none"><rect width="260" height="300" fill="#FFF6E8"/><rect x="20" y="20" width="220" height="110" rx="14" fill="#F4A62A"/><path d="M70 95 h120 a60 60 0 0 1 -120 0z" fill="#fff"/><path d="M105 80 c-8-12 8-16 0-28 M130 80 c-8-12 8-16 0-28 M155 80 c-8-12 8-16 0-28" stroke="#fff" stroke-width="3"/><rect x="20" y="150" width="140" height="14" rx="7" fill="#1F5135"/><rect x="20" y="174" width="100" height="10" rx="5" fill="#c9bba3"/><rect x="20" y="236" width="220" height="44" rx="22" fill="#1F5135"/></svg>`,
      back: `<svg viewBox="0 0 260 300" fill="none" stroke="#999" stroke-width="2"><rect width="260" height="300" fill="#fff" stroke="none"/><rect x="20" y="20" width="220" height="110" rx="14" stroke-dasharray="6 6"/><path d="M20 20 L240 130 M240 20 L20 130"/><rect x="20" y="150" width="140" height="14" rx="7"/><rect x="20" y="174" width="100" height="10" rx="5"/><rect x="20" y="236" width="220" height="44" rx="22"/><text x="130" y="210" fill="#999" stroke="none" font-size="13" text-anchor="middle" font-family="DM Sans">wireframe</text></svg>` },
    { id: 'connect', title: 'CONNECT', chip: 'Unfinished brief', cats: ['ux'],
      text: 'A hiring platform where the brief changed under me. What I researched and designed before it did.',
      try: 'Hover the card: it flips between the candidate side and the employer side.',
      world: '#23286B', ink: '#FFFFFF', cbg: '#EEF0FF', cink: '#23286B', href: '#', mode: 'flip',
      art: `<svg viewBox="0 0 260 300" fill="none"><rect width="260" height="300" fill="#EEF0FF"/><text x="20" y="40" font-family="DM Sans" font-size="13" font-weight="700" fill="#23286B">Candidate</text><circle cx="60" cy="95" r="30" fill="#C9CDFB"/><rect x="105" y="78" width="120" height="12" rx="6" fill="#23286B"/><rect x="105" y="100" width="80" height="10" rx="5" fill="#A9AEEA"/><rect x="20" y="150" width="220" height="56" rx="12" fill="#fff"/><rect x="34" y="166" width="120" height="10" rx="5" fill="#A9AEEA"/><rect x="34" y="184" width="80" height="8" rx="4" fill="#C9CDFB"/><rect x="20" y="236" width="220" height="44" rx="22" fill="#23286B"/><text x="130" y="263" font-family="DM Sans" font-size="13" fill="#fff" text-anchor="middle">Take the skills quiz</text></svg>`,
      back: `<svg viewBox="0 0 260 300" fill="none"><rect width="260" height="300" fill="#23286B"/><text x="20" y="40" font-family="DM Sans" font-size="13" font-weight="700" fill="#fff">Employer</text><g fill="#3A40A0"><rect x="20" y="60" width="105" height="80" rx="12"/><rect x="135" y="60" width="105" height="80" rx="12"/><rect x="20" y="150" width="105" height="80" rx="12"/><rect x="135" y="150" width="105" height="80" rx="12"/></g><circle cx="72" cy="90" r="16" fill="#C9CDFB"/><circle cx="187" cy="90" r="16" fill="#C9CDFB"/><circle cx="72" cy="180" r="16" fill="#C9CDFB"/><circle cx="187" cy="180" r="16" fill="#C9CDFB"/><rect x="20" y="246" width="220" height="34" rx="17" fill="#fff"/><text x="130" y="268" font-family="DM Sans" font-size="12" fill="#23286B" text-anchor="middle">Found 10 candidates</text></svg>` },
    { id: 'yochat', title: 'YO! CHAT', chip: 'Pitch, not selected', cats: ['ux'],
      text: 'Making a chat-and-payments app feel safe from the very first screen.',
      try: 'Hover the card: the chat starts typing and a payment lands.',
      world: '#6C5CE7', ink: '#FFFFFF', cbg: '#FFFFFF', cink: '#4B3CC4', href: '#', mode: 'chat',
      art: `<svg viewBox="0 0 260 300" fill="none"><rect width="260" height="300" fill="#F3F0FF"/><g class="bubble"><path d="M30 60 h160 a20 20 0 0 1 20 20 v60 a20 20 0 0 1 -20 20 h-100 l-30 26 v-26 h-30 a20 20 0 0 1 -20 -20 v-60 a20 20 0 0 1 20 -20z" fill="#6C5CE7"/><g class="dots" fill="#fff"><circle cx="85" cy="110" r="7"/><circle cx="110" cy="110" r="7"/><circle cx="135" cy="110" r="7"/></g></g><g class="coin"><circle cx="190" cy="225" r="38" fill="#111"/><text x="190" y="240" text-anchor="middle" font-family="Anton" font-size="40" fill="#B9AEFF">₦</text></g></svg>` }
  ];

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
      c.innerHTML = `<div class="face front"><div class="art">${p.art}</div><div class="cap"><small>${p.chip}</small><h3>${p.title}</h3></div><span class="hint">try me</span></div>` +
        (p.back ? `<div class="face back"><div class="art">${p.back}</div><div class="cap"><small>${p.chip}</small><h3>${p.title}</h3></div></div>` : '');
      c.addEventListener('click', e => { if (+c.dataset.i !== active) { e.preventDefault(); go(+c.dataset.i); } else if (p.href === '#') e.preventDefault(); });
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
      $('.chip', info).textContent = p.chip; $('h2', info).textContent = p.title; $('p', info).textContent = p.text;
      $('.try span', info).textContent = p.try; $('.open', info).href = p.href; ghost.textContent = p.title;
      $('.count').innerHTML = String(active + 1).padStart(2, '0') + `<span> / ${String(list.length).padStart(2, '0')}</span>`;
      $('.deck-bar i').style.width = ((active + 1) / list.length * 100) + '%';
      info.classList.remove('swap');
    }, 280);
  }

  function go(i) { active = (i + list.length) % list.length; layout(); paint(); }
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
