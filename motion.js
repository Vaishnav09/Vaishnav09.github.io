// Motion and interactivity. Everything here is progressive: the page works without it,
// and visitors with "reduce motion" switched on get a calm, static version.
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const onView = (el, fn, opts = { threshold: 0.25 }) => {
    if (!el) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (fn(e.target), io.unobserve(e.target))), opts);
    io.observe(el);
  };

  // ---------- scroll progress + nav state ----------
  const bar = $(".progress");
  const navWrap = $(".nav-wrap");
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const h = document.documentElement.scrollHeight - innerHeight;
      if (bar) bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
      navWrap.classList.toggle("scrolled", scrollY > 24);
      updateTimeline();
      ticking = false;
    });
  };
  addEventListener("scroll", onScroll, { passive: true });

  // ---------- experience timeline fill ----------
  const expList = $(".exp-list");
  function updateTimeline() {
    if (!expList) return;
    const r = expList.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (innerHeight * 0.6 - r.top) / r.height));
    expList.style.setProperty("--p", p.toFixed(3));
  }

  // ---------- typed roles ----------
  const sub = $(".hero-sub");
  const roles = ["Data & Analytics Consultant", "Process Mining Consultant", "ERP & BI Analyst", "AI Automation Builder"];
  if (sub) {
    sub.setAttribute("aria-label", roles.join(", "));
    sub.innerHTML = `<span class="typed" aria-hidden="true">${roles[0]}</span><span class="caret" aria-hidden="true"></span>`;
    const typed = $(".typed", sub);
    if (!reduced) {
      let r = 0, i = roles[0].length, deleting = true;
      const tick = () => {
        const word = roles[r];
        if (deleting) {
          i--;
          if (i <= 0) { deleting = false; r = (r + 1) % roles.length; }
        } else {
          i++;
        }
        typed.textContent = roles[r].slice(0, Math.max(0, i));
        let delay = deleting ? 35 : 70;
        if (!deleting && i >= roles[r].length) { deleting = true; delay = 2200; }
        if (deleting && i === 0) delay = 300;
        setTimeout(tick, delay);
        void word;
      };
      setTimeout(tick, 2600);
    }
  }

  // ---------- hero data-network canvas ----------
  const canvas = $(".hero-canvas");
  if (canvas && !reduced) {
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, dpr = 1, nodes = [], running = true, mouse = { x: -999, y: -999 };
    const resize = () => {
      dpr = Math.min(2, devicePixelRatio || 1);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(70, Math.max(26, (w * h) / 22000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.6 + 0.8,
      }));
    };
    const LINK = 140;
    const draw = () => {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      for (const n of nodes) {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;
      }
      for (let a = 0; a < nodes.length; a++) {
        const p = nodes[a];
        for (let b = a + 1; b < nodes.length; b++) {
          const q = nodes[b];
          const dx = p.x - q.x, dy = p.y - q.y, d = Math.hypot(dx, dy);
          if (d < LINK) {
            ctx.strokeStyle = `rgba(68,168,231,${(1 - d / LINK) * 0.22})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        const md = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (md < 180) {
          ctx.strokeStyle = `rgba(86,182,187,${(1 - md / 180) * 0.45})`;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
        ctx.fillStyle = "rgba(120,190,240,.75)";
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      requestAnimationFrame(draw);
    };
    resize();
    addEventListener("resize", () => { clearTimeout(resize.t); resize.t = setTimeout(resize, 150); });
    const hero = $(".hero");
    hero.addEventListener("pointermove", (e) => {
      const r = canvas.getBoundingClientRect();
      mouse = { x: e.clientX - r.left, y: e.clientY - r.top };
    });
    hero.addEventListener("pointerleave", () => (mouse = { x: -999, y: -999 }));
    new IntersectionObserver(([e]) => {
      const was = running;
      running = e.isIntersecting && !document.hidden;
      if (running && !was) requestAnimationFrame(draw);
    }).observe(canvas);
    document.addEventListener("visibilitychange", () => {
      const was = running;
      running = !document.hidden;
      if (running && !was) requestAnimationFrame(draw);
    });
    requestAnimationFrame(draw);
  }

  // ---------- staggered card entrances ----------
  [".stats", ".info-cards", ".highlights", ".track", ".contact-links"].forEach((sel) => {
    const group = $(sel);
    if (!group) return;
    group.classList.add("stagger");
    [...group.children].forEach((c, i) => c.style.setProperty("--i", i));
    onView(group, (g) => g.classList.add("in"), { threshold: 0.12 });
  });
  // each experience card animates on its own, as you reach it
  $$(".exp").forEach((c) => onView(c, (el) => el.classList.add("seen"), { threshold: 0.15 }));

  // ---------- career staircase pop-in ----------
  const stairsCard = $(".stairs-card");
  if (stairsCard) {
    $$(".step", stairsCard).forEach((s, i) => s.style.setProperty("--i", i));
    $$(".stairs-copy li", stairsCard).forEach((s, i) => s.style.setProperty("--i", i));
    onView(stairsCard, (el) => el.classList.add("play"), { threshold: 0.3 });
  }

  // ---------- count-up numbers ----------
  const countUp = (el) => {
    const raw = el.textContent.trim();
    const m = raw.match(/^([^\d]*)([\d.,]+)(.*)$/);
    if (!m || reduced) return;
    const [, pre, num, post] = m;
    const target = parseFloat(num.replace(/,/g, ""));
    const decimals = (num.split(".")[1] || "").length;
    const t0 = performance.now(), dur = 1400;
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      el.textContent = pre + (target * e).toFixed(decimals) + post;
      if (k < 1) requestAnimationFrame(step); else el.textContent = raw;
    };
    requestAnimationFrame(step);
  };
  $$(".stats b, .metrics b, .highlights b").forEach((b) => onView(b, countUp, { threshold: 0.6 }));

  // ---------- project cards: spotlight + tilt ----------
  if (finePointer && !reduced) {
    $$(".project").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        card.style.setProperty("--mx", `${x * 100}%`);
        card.style.setProperty("--my", `${y * 100}%`);
        card.style.transform = `perspective(1000px) rotateX(${(0.5 - y) * 5}deg) rotateY(${(x - 0.5) * 6}deg) translateY(-4px)`;
      });
      card.addEventListener("pointerleave", () => (card.style.transform = ""));
    });
  }

  // ---------- carousel: dots + autoplay ----------
  const track = $("#track");
  const carousel = $(".carousel");
  if (track && carousel) {
    const dots = document.createElement("div");
    dots.className = "dots";
    dots.setAttribute("aria-label", "Project position");
    carousel.after(dots);
    const visible = () => $$(".project:not(.hidden)", track);
    const stepW = () => {
      const c = visible()[0];
      return c ? c.getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 0) : track.clientWidth;
    };
    const pages = () => Math.max(1, Math.round((track.scrollWidth - track.clientWidth) / stepW()) + 1);
    const renderDots = () => {
      const n = pages();
      dots.innerHTML = Array.from({ length: n }, (_, i) => `<button aria-label="Go to position ${i + 1}" data-i="${i}"></button>`).join("");
      dots.style.display = n > 1 ? "" : "none";
      markDot();
    };
    const markDot = () => {
      const i = Math.round(track.scrollLeft / stepW());
      $$("button", dots).forEach((b, j) => b.classList.toggle("on", j === i));
    };
    dots.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      track.scrollTo({ left: +b.dataset.i * stepW() });
      hold();
    });
    track.addEventListener("scroll", () => requestAnimationFrame(markDot), { passive: true });
    addEventListener("resize", renderDots);
    $$(".toggle button").forEach((b) => b.addEventListener("click", () => setTimeout(renderDots, 0)));
    renderDots();

    // autoplay
    let paused = false, inView = false, holdUntil = 0;
    const hold = () => (holdUntil = Date.now() + 9000);
    carousel.addEventListener("pointerenter", () => (paused = true));
    carousel.addEventListener("pointerleave", () => (paused = false));
    carousel.addEventListener("focusin", () => (paused = true));
    carousel.addEventListener("focusout", () => (paused = false));
    track.addEventListener("touchstart", hold, { passive: true });
    $$(".arrow").forEach((a) => a.addEventListener("click", hold));
    new IntersectionObserver(([e]) => (inView = e.isIntersecting), { threshold: 0.4 }).observe(carousel);
    if (!reduced) {
      setInterval(() => {
        if (paused || !inView || document.hidden || Date.now() < holdUntil) return;
        const atEnd = track.scrollLeft >= track.scrollWidth - track.clientWidth - 4;
        track.scrollTo({ left: atEnd ? 0 : track.scrollLeft + stepW() });
      }, 4500);
    }
  }

  onScroll();
})();
