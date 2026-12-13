(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const M = window.Motion;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  const EASE = [0.16, 1, 0.3, 1];

  // Load reveal (masked hero lines)
  const start = () => requestAnimationFrame(() => document.body.classList.add('loaded'));
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(start);
  setTimeout(start, 1200);

  // Smooth scrolling
  let lenis = null;
  if (window.Lenis && !reduce) {
    lenis = new window.Lenis({ duration: 1.15, smoothWheel: true });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    const el = id === '#top' ? document.body : $(id);
    if (!el) return;
    e.preventDefault();
    nav.classList.remove('open');
    lenis ? lenis.scrollTo(el, { offset: id === '#top' ? 0 : -20 }) : el.scrollIntoView({ behavior: 'smooth' });
  }));

  // Nav state, mobile menu, scrollspy
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  $('#burger').addEventListener('click', () => nav.classList.toggle('open'));
  const links = $$('.nav-links a');
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) links.forEach((l) => l.classList.toggle('active', l.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('section[id]').forEach((s) => spy.observe(s));

  // Dynamic tenure numbers
  const now = new Date();
  const nowY = now.getFullYear() + now.getMonth() / 12;
  const aonYrs = Math.floor(nowY - 2009.42);
  const totalYrs = Math.floor(nowY - 2005.08);
  $('#aonYears').dataset.to = aonYrs; $('#aonYears').textContent = aonYrs;
  $('#legAon').textContent = aonYrs + '+ yrs';
  $('#year').textContent = now.getFullYear();
  const span0 = 2005.08, spanT = nowY - span0;
  $$('.span-row').forEach((r) => {
    const s = parseFloat(r.dataset.start), e = r.dataset.end === 'now' ? nowY : parseFloat(r.dataset.end);
    const bar = $('.span-bar', r);
    bar.style.left = ((s - span0) / spanT) * 100 + '%';
    bar.style.width = ((e - s) / spanT) * 100 + '%';
  });
  const aonShare = ((nowY - 2009.42) / (nowY - span0)) * 100;
  $('#ringAon').style.strokeDasharray = `${aonShare - 0.8} 100`;
  $('#ringTri').style.strokeDasharray = `${100 - aonShare - 0.8} 100`;
  $('#ringTri').style.strokeDashoffset = `${-aonShare}`;
  if (totalYrs < 19) console.warn('check experience dates');

  // Hero particle network
  const cvs = $('#heroCanvas');
  const ctx = cvs.getContext('2d');
  let W, H, pts = [], mouse = { x: -999, y: -999 };
  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = cvs.offsetWidth; H = cvs.offsetHeight;
    cvs.width = W * dpr; cvs.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const n = Math.round(Math.min(90, (W * H) / 16000));
    pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - 0.5) * 0.25, vy: (Math.random() - 0.5) * 0.25 }));
  };
  resize();
  window.addEventListener('resize', resize);
  $('#hero').addEventListener('pointermove', (e) => { const r = cvs.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
  let heroVisible = true;
  new IntersectionObserver(([en]) => { heroVisible = en.isIntersecting; }).observe($('#hero'));
  const draw = () => {
    if (heroVisible) {
      ctx.clearRect(0, 0, W, H);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (dm < 160) { p.x += (p.x - mouse.x) / dm * 0.6; p.y += (p.y - mouse.y) / dm * 0.6; }
      }
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 130) { ctx.strokeStyle = `rgba(0,166,232,${(1 - d / 130) * 0.35})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        ctx.fillStyle = 'rgba(213,225,236,.7)';
        ctx.beginPath(); ctx.arc(pts[i].x, pts[i].y, 1.4, 0, Math.PI * 2); ctx.fill();
      }
    }
    if (!reduce) requestAnimationFrame(draw);
  };
  draw();

  // 3D portrait tilt + globe parallax
  const tilt = $('#portraitTilt');
  const globe = $('#heroGlobe');
  if (fine && !reduce) {
    $('#hero').addEventListener('pointermove', (e) => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      tilt.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 16}deg)`;
      globe.style.translate = `${x * -30}px ${y * -20}px`;
    });
    $('#hero').addEventListener('pointerleave', () => { tilt.style.transform = ''; });
  }

  // Bento spotlight
  $$('.spot').forEach((c) => c.addEventListener('pointermove', (e) => {
    const r = c.getBoundingClientRect();
    c.style.setProperty('--mx', e.clientX - r.left + 'px');
    c.style.setProperty('--my', e.clientY - r.top + 'px');
  }));

  // Magnetic buttons
  if (fine && !reduce) $$('.magnetic').forEach((b) => {
    b.addEventListener('pointermove', (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
    });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });

  // Skills tabs
  $$('#skillTabs .tab').forEach((t) => t.addEventListener('click', () => {
    $$('#skillTabs .tab').forEach((x) => x.classList.toggle('active', x === t));
    $$('.panel').forEach((p) => {
      const on = p.dataset.panel === t.dataset.tab;
      p.classList.toggle('active', on);
      if (on && M && !reduce) M.animate($$('span', p), { opacity: [0, 1], y: [14, 0] }, { duration: 0.5, delay: M.stagger(0.04), ease: EASE });
    });
  }));

  // Copy email
  const toast = $('#toast');
  $('#copyEmail').addEventListener('click', async (e) => {
    const email = e.currentTarget.dataset.email;
    try { await navigator.clipboard.writeText(email); toast.textContent = 'Email copied'; }
    catch { toast.textContent = email; }
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 1800);
  });

  // Count-up
  const countUp = (el) => {
    const to = +el.dataset.to;
    if (!M || reduce) { el.textContent = to; return; }
    M.animate(0, to, { duration: 1.6, ease: EASE, onUpdate: (v) => { el.textContent = Math.round(v); } });
  };

  if (!M || reduce) return;
  const { animate, inView, scroll, stagger } = M;

  // Scroll reveals (content stays visible if Motion fails to load)
  $$('.reveal').forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight * 0.9) return;
    el.style.opacity = 0;
    el.style.transform = 'translateY(36px)';
    inView(el, () => { animate(el, { opacity: [0, 1], transform: ['translateY(36px)', 'translateY(0px)'] }, { duration: 1, ease: EASE }); }, { amount: 0.1 });
  });

  // Bento cards stagger
  const cards = $$('.bento .card');
  cards.forEach((c) => { c.style.opacity = 0; });
  inView('.bento', () => { animate(cards, { opacity: [0, 1], y: [60, 0], scale: [0.97, 1] }, { duration: 1.1, delay: stagger(0.09), ease: EASE }); }, { amount: 0.05 });

  // Counters
  $$('.count').forEach((el) => inView(el, () => { countUp(el); }, { amount: 0.5 }));

  // Career bars + ring
  const bars = $$('.span-bar');
  bars.forEach((b) => { b.style.transform = 'scaleX(0)'; });
  inView('#spanChart', () => { bars.forEach((b, i) => setTimeout(() => { b.style.transform = 'scaleX(1)'; }, i * 140)); }, { amount: 0.3 });

  // Timeline progress line
  scroll(animate('#tlProgress', { scaleY: [0, 1] }, { ease: 'linear' }), { target: $('#timeline'), offset: ['start 70%', 'end 60%'] });

  // Hero parallax on scroll
  scroll(animate('.hero-inner', { y: [0, 140], opacity: [1, 0.2] }, { ease: 'linear' }), { target: $('#hero'), offset: ['start start', 'end start'] });
  scroll(animate('#heroGlobe img', { scale: [1, 1.18], y: [0, -60] }, { ease: 'linear' }), { target: $('#hero'), offset: ['start start', 'end start'] });

  // Editorial images subtle parallax
  $$('.card-media img').forEach((img) => {
    scroll(animate(img, { y: [-18, 18] }, { ease: 'linear' }), { target: img.parentElement, offset: ['start end', 'end start'] });
  });
})();
