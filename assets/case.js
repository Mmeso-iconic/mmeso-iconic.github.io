/* builds a story page from STORIES, using ?p=<id> */
(() => {
  const id = new URLSearchParams(location.search).get('p') || 'connect';
  const S = window.STORIES[id]; if (!S) { location.href = 'index.html#work'; return; }
  const ids = ['depth', 'vitdaa', 'enginemart', 'connect', 'yochat', 'elevateher', 'soup', 'plenty'].filter(k => window.STORIES[k]), nextId = ids[(ids.indexOf(id) + 1) % ids.length], N = window.STORIES[nextId];
  const W = 'assets/work/', el = document.querySelector('.case');
  el.style.setProperty('--w', S.world); el.style.setProperty('--wi', S.ink); el.style.setProperty('--acc', S.accent);
  document.title = S.title.charAt(0) + S.title.slice(1).toLowerCase() + ' · Mmesoma Ugwuanyi';
  const ph = (src, cls = '') => `<div class="phone ${cls}"><img src="${W + src}" alt="" loading="lazy"></div>`;

  /* hero */
  el.querySelector('.case-hero').innerHTML = `<div class="ghost">${S.title}</div>
    <div><a class="back" href="index.html#work">← All work</a><br><span class="chip">${S.chip}</span><h1>${S.title}</h1>
    <p class="line">${S.line}</p><div class="facts">${S.facts.map(f => `<span><b>${f[0]}</b>${f[1]}</span>`).join('')}</div>
    <button class="start">Start the story →</button>${S.live ? ` <a class="start" style="background:transparent;color:var(--wi);border:1px solid var(--wi)" href="${S.live}" target="_blank" rel="noopener">Visit the live site ↗</a>` : ''}${(S.links || []).map((l, i) => ` <a class="start" style="${i ? 'background:transparent;color:var(--wi);border:1px solid var(--wi)' : ''}" href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a>`).join('')}</div>
    <div class="fan">${S.cover.map(c => ph(c, S.wide ? 'wide' : '')).join('')}</div>`;

  /* chapters */
  const vis = c => {
    switch (c.type) {
      case 'quote': return `<div class="quote-card">${c.quote}</div>`;
      case 'compare-list': return `<div class="cmp"><div class="col"><h4>${c.lt}</h4><ul>${c.left.map(x => `<li>${x}</li>`).join('')}</ul></div><div class="ar">→</div><div class="col r"><h4>${c.rt}</h4><ul>${c.right.map(x => `<li>${x}</li>`).join('')}</ul></div></div>`;
      case 'path': return `<div class="flow">${c.screens.map((s, i) => (i ? '<span class="arrow"></span>' : '') + `<div class="step">${ph(s[0])}<small>${s[1]}</small></div>`).join('')}</div>`;
      case 'fork': { const L = Object.keys(c.lanes); return `<div class="fork"><div class="start">${ph(c.start)}</div><span class="arrow"></span><div class="side"><div class="toggle">${L.map((l, i) => `<button class="${i ? '' : 'on'}" data-l="${l}">${l}</button>`).join('')}</div><div class="lane" data-lanes='${JSON.stringify(c.lanes)}'></div></div></div>`; }
      case 'cards': return `<div class="cardgrid">${c.cards.map(k => `<div class="kcard"><h4>${k[0]}</h4><p>${k[1]}</p></div>`).join('')}</div>`;
      case 'pan': return `<div class="pan"><img src="${W + c.image}" alt="" draggable="false"></div>`;
      case 'image': return `<img class="framed zoom" src="${W + c.image}" alt="" loading="lazy">`;
      case 'compare': return `<div style="display:flex;gap:40px;align-items:center"><div class="compare"><img src="${W + c.before}" alt="Wireframe"><div class="after"><img src="${W + c.after}" alt="Final screen"></div><div class="handle"></div><span class="lbl" style="left:16px">Wireframe</span><span class="lbl" style="right:16px">Final</span></div>${c.extra ? `<div class="step">${ph(c.extra[0])}<small>${c.extra[1]}</small></div>` : ''}</div>`;
      case 'flipbook': return `<div class="flip" data-frames='${JSON.stringify(c.frames)}'>${ph(c.frames[c.frames.length - 1])}<div class="dots">${c.frames.map((f, i) => `<i class="${i === c.frames.length - 1 ? 'on' : ''}"></i>`).join('')}</div><button class="play">▶ Play it</button></div>`;
      case 'end': return `<div class="endcard"><span class="chip" style="background:var(--or-t)">Next project</span><a class="next-card" href="case.html?p=${nextId}" style="background:${N.world}">${ph(N.cover[0], N.wide ? 'wide' : '')}<div><small>${N.chip}</small><h3>${N.title}</h3></div></a><a href="index.html#work" style="font-size:14px;color:var(--muted)">← Back to all work</a></div>`;
    }
  };
  const nav = el.querySelector('.chapters-nav'), track = el.querySelector('.track');
  nav.innerHTML = S.chapters.map((c, i) => `<button data-i="${i}"><i>${String(i + 1).padStart(2, "0")}</i>${c.kicker}</button>`).join('') + `<div class="arrows"><button class="pv" aria-label="Previous chapter">←</button><button class="nx" aria-label="Next chapter">→</button></div>`;
  track.innerHTML = S.chapters.map((c, i) => `<section class="chapter"><div class="txt"><div class="kicker"><b>${String(i + 1).padStart(2, "0")}</b>${c.kicker}</div><h2>${c.title}</h2><p>${c.text}</p>${i < S.chapters.length - 1 ? '<div class="swipe-hint">Swipe, scroll sideways or press → to continue</div>' : ''}</div><div class="vis">${vis(c)}</div></section>`).join('');

  /* chapter navigation */
  const chs = [...track.children], btns = [...nav.querySelectorAll('button[data-i]')];
  let cur = 0;
  const goTo = i => { cur = Math.max(0, Math.min(chs.length - 1, i)); track.scrollTo({ left: chs[cur].offsetLeft, behavior: 'smooth' }); };
  btns.forEach(b => b.onclick = () => goTo(+b.dataset.i));
  nav.querySelector('.pv').onclick = () => goTo(cur - 1); nav.querySelector('.nx').onclick = () => goTo(cur + 1);
  el.querySelector('.start').onclick = () => { track.scrollIntoView({ behavior: 'smooth' }); };
  addEventListener('keydown', e => { if (e.key === 'ArrowRight') goTo(cur + 1); if (e.key === 'ArrowLeft') goTo(cur - 1); });
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && e.intersectionRatio > .55) { e.target.classList.add('seen'); cur = chs.indexOf(e.target); btns.forEach((b, i) => b.classList.toggle('on', i === cur)); } }), { root: track, threshold: [.55] });
  chs.forEach(c => io.observe(c));

  /* drag to scroll (flows, pan) */
  document.querySelectorAll('.flow,.pan').forEach(s => { let x, y, sl, st, d = false;
    s.addEventListener('pointerdown', e => { d = true; x = e.clientX; y = e.clientY; sl = s.scrollLeft; st = s.scrollTop; s.setPointerCapture(e.pointerId); });
    s.addEventListener('pointermove', e => { if (!d) return; s.scrollLeft = sl - (e.clientX - x); s.scrollTop = st - (e.clientY - y); });
    s.addEventListener('pointerup', () => d = false); });

  /* fork toggle */
  document.querySelectorAll('.fork').forEach(f => { const lane = f.querySelector('.lane'), L = JSON.parse(lane.dataset.lanes);
    const show = k => { lane.classList.add('swap'); setTimeout(() => { lane.innerHTML = L[k].map((s, i) => (i ? '<span class="arrow"></span>' : '') + ph(s)).join(''); lane.classList.remove('swap'); }, 250); };
    f.querySelectorAll('.toggle button').forEach(b => b.onclick = () => { f.querySelectorAll('.toggle button').forEach(x => x.classList.toggle('on', x === b)); show(b.dataset.l); });
    lane.innerHTML = L[Object.keys(L)[0]].map((s, i) => (i ? '<span class="arrow"></span>' : '') + ph(s)).join(''); });

  /* before / after slider */
  document.querySelectorAll('.compare').forEach(c => { const a = c.querySelector('.after'), h = c.querySelector('.handle');
    const set = x => { const r = c.getBoundingClientRect(), p = Math.max(0, Math.min(1, (x - r.left) / r.width)); a.style.clipPath = `inset(0 0 0 ${p * 100}%)`; h.style.left = p * 100 + '%'; };
    let d = false; c.addEventListener('pointerdown', e => { d = true; set(e.clientX); c.setPointerCapture(e.pointerId); });
    c.addEventListener('pointermove', e => d && set(e.clientX)); c.addEventListener('pointerup', () => d = false); });

  /* flipbook */
  document.querySelectorAll('.flip').forEach(f => { const fr = JSON.parse(f.dataset.frames), img = f.querySelector('img'), dots = [...f.querySelectorAll('.dots i')];
    fr.forEach(s => { const i = new Image(); i.src = W + s; });
    const play = () => { fr.forEach((s, i) => setTimeout(() => { img.src = W + s; dots.forEach((d, j) => d.classList.toggle('on', j === i)); }, i * 650)); };
    f.querySelector('.play').onclick = play; f.querySelector('.phone').onclick = e => { e.stopPropagation(); play(); }; });

  /* lightbox: every screen opens here, never in Figma */
  const lb = document.querySelector('.lb'), lbi = lb.querySelector('img'); let gal = [], gi = 0;
  const open = (list, i) => { gal = list; gi = i; lbi.src = gal[gi]; lb.classList.add('on'); };
  document.addEventListener('click', e => { const t = e.target.closest('.phone img, img.zoom'); if (!t || t.closest('.flip') || t.closest('.compare')) return;
    const scope = t.closest('.vis, .fan'); const list = [...scope.querySelectorAll('.phone img, img.zoom')].map(i => i.src); open(list, list.indexOf(t.src)); });
  lb.querySelector('.x').onclick = () => lb.classList.remove('on');
  lb.querySelector('.p').onclick = () => { gi = (gi - 1 + gal.length) % gal.length; lbi.src = gal[gi]; };
  lb.querySelector('.n').onclick = () => { gi = (gi + 1) % gal.length; lbi.src = gal[gi]; };
  lb.addEventListener('click', e => { if (e.target === lb) lb.classList.remove('on'); });
})();
/* nav stays white over the coloured hero, dark after it */
(() => { const nav = document.querySelector('.nav'), hero = document.querySelector('.case-hero');
  const f = () => nav.classList.toggle('on-world', hero.getBoundingClientRect().bottom > 40);
  addEventListener('scroll', f, { passive: true }); f(); })();
