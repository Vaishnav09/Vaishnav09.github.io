(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const STACK = window.STACK || [];
  const PROJECTS = window.PROJECTS || [];

  // ---------- tile markup ----------
  function tileHTML(t) {
    if (!t) return "";
    if (t.d) return `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="${t.c}" d="${t.d}"/></svg>`;
    return `<span class="tile-text" style="color:${t.c}">${t.t}</span>`;
  }

  // ---------- project cards (one source: assets/projects-data.js) ----------
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const ICON = { github: "#gh", live: "#ext", tableau: "#tab", doc: "#doc" };
  const cardHTML = (p) => `
    <article class="card project" data-cat="${esc(p.cat)}">
      <div class="project-img">${p.ai ? '<span class="ai-badge">AI</span>' : ""}<img src="${esc(p.img)}" alt="${esc(p.alt)}" loading="lazy" /></div>
      <div class="project-body">
        <ul class="chips">${p.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.desc)}</p>
        ${p.links.length ? `<div class="project-links">${p.links.map((l) => `<a class="icon-btn" href="${esc(l.href)}" target="_blank" rel="noopener" aria-label="${esc(l.label)}: ${esc(p.title)}" title="${esc(l.label)}"><svg viewBox="0 0 24 24"><use href="${ICON[l.icon] || "#ext"}"/></svg></a>`).join("")}</div>` : ""}
      </div>
    </article>`;
  $$("[data-projects]").forEach((box) => {
    const list = box.dataset.projects === "featured" ? PROJECTS.filter((p) => p.featured) : PROJECTS;
    box.innerHTML = list.map(cardHTML).join("");
  });
  $$("#project-count").forEach((el) => (el.textContent = PROJECTS.length));

  // ---------- mobile nav ----------
  const toggle = $(".nav-toggle");
  const links = $("#nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    $$("a", links).forEach((a) =>
      a.addEventListener("click", () => {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  // ---------- active nav link (home page sections) ----------
  const navMap = new Map(
    $$(".nav-links a").filter((a) => a.getAttribute("href").startsWith("#")).map((a) => [a.getAttribute("href").slice(1), a])
  );
  if (navMap.size) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const a = navMap.get(e.target.id);
          if (!a) return;
          $$(".nav-links a").forEach((x) => x.classList.remove("active"));
          a.classList.add("active");
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["home", "about", "projects", "experience", "stack", "contact"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) spy.observe(el);
    });
  }

  // ---------- reveal on scroll ----------
  const rev = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), rev.unobserve(e.target))),
    { threshold: 0.08 }
  );
  $$(".reveal").forEach((el) => rev.observe(el));

  // ---------- about: career staircase ----------
  const stairs = $("#stairs");
  if (stairs) {
    const logo = (src, alt) => `<img src="assets/logos/${src}" alt="${alt} logo" loading="lazy" />`;
    const steps = [
      { year: "2018", label: "University of Mumbai", html: logo("mumbai.svg", "University of Mumbai") },
      { year: "2021", label: "Deloitte", html: logo("deloitte-mark.svg", "Deloitte") },
      { year: "2024", label: "University of Arizona", html: logo("ua-mark.svg", "University of Arizona") },
      { year: "2025", label: "Eller Business Consulting", html: logo("ua-mark.svg", "Eller, University of Arizona") },
      { year: "2025", label: "First American", html: logo("first-american-mark.png", "First American") },
      { year: "2026", label: "UArizona, now", html: logo("ua-mark.svg", "University of Arizona") },
    ];
    const pos = [ [13, 88], [28, 76], [43, 64], [58, 52], [73, 40], [88, 28] ];
    let path = `M${pos[0][0]} ${pos[0][1]}`;
    for (let i = 1; i < pos.length; i++) path += ` V${pos[i][1]} H${pos[i][0]}`;
    stairs.innerHTML =
      `<svg class="links" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><defs><mask id="stairs-draw" maskUnits="userSpaceOnUse" x="-5" y="-5" width="110" height="110"><path class="draw" d="${path}" pathLength="1" fill="none" stroke="#fff" stroke-width="10" vector-effect="non-scaling-stroke"/></mask></defs><path d="${path}" mask="url(#stairs-draw)" fill="none" stroke="#44a8e7" stroke-opacity=".55" stroke-width="1.5" stroke-dasharray="5 6" vector-effect="non-scaling-stroke"/></svg>` +
      steps
        .map(
          (s, i) =>
            `<div class="step${i === steps.length - 1 ? " last" : ""}" style="left:${pos[i][0]}%;top:${pos[i][1]}%"><div class="tile" title="${s.label}">${s.html}</div></div>`
        )
        .join("");
    stairs.insertAdjacentHTML(
      "beforebegin",
      `<div class="stairs-copy"><div class="eyebrow">My path</div><ol>${steps.map((s) => `<li><b>${s.year}</b>${s.label}</li>`).join("")}</ol></div>`
    );
  }

  // ---------- home: flagship carousel ----------
  const track = $("#track");
  const prev = $(".arrow-prev");
  const next = $(".arrow-next");
  if (track && prev && next) {
    const step = () => {
      const card = $(".project:not(.hidden)", track);
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return card ? card.getBoundingClientRect().width + gap : track.clientWidth;
    };
    const updateArrows = () => {
      const max = track.scrollWidth - track.clientWidth - 4;
      prev.disabled = track.scrollLeft <= 4;
      next.disabled = track.scrollLeft >= max;
    };
    prev.addEventListener("click", () => track.scrollBy({ left: -step() }));
    next.addEventListener("click", () => track.scrollBy({ left: step() }));
    track.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    updateArrows();
  }

  // ---------- all projects page: filters ----------
  const grid = $("#all-grid");
  if (grid) {
    const buttons = $$(".toggle button");
    const shown = $("#shown-count");
    buttons.forEach((b) => {
      const f = b.dataset.filter;
      const n = f === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.cat === f).length;
      b.insertAdjacentHTML("beforeend", ` <span class="n">${n}</span>`);
    });
    const apply = (f) => {
      buttons.forEach((b) => {
        const on = b.dataset.filter === f;
        b.classList.toggle("on", on);
        b.setAttribute("aria-selected", on);
      });
      let count = 0;
      $$(".project", grid).forEach((c, i) => {
        const hide = f !== "all" && c.dataset.cat !== f;
        c.classList.toggle("hidden", hide);
        if (!hide) {
          c.style.setProperty("--i", count++);
          c.classList.remove("pop");
          void c.offsetWidth;
          c.classList.add("pop");
        }
      });
      if (shown) shown.textContent = count;
      history.replaceState(null, "", f === "all" ? location.pathname : `#${f}`);
    };
    buttons.forEach((b) => b.addEventListener("click", () => apply(b.dataset.filter)));
    const fromHash = () => {
      const h = location.hash.slice(1);
      apply(buttons.some((b) => b.dataset.filter === h) ? h : "all");
    };
    window.addEventListener("hashchange", fromHash);
    fromHash();
  }

  // ---------- stack: orbit ----------
  const orbit = $("#orbit");
  if (!orbit) return;
  const rings = [
    { r: 0.17, n: 7, dur: 120, rev: false },
    { r: 0.305, n: 12, dur: 170, rev: true },
    { r: 0.44, n: 17, dur: 240, rev: false },
  ];
  let k = 0;
  let html = "";
  rings.forEach((ring, ri) => {
    html += `<div class="ring-line" style="width:${ring.r * 200}cqw;height:${ring.r * 200}cqw"></div>`;
    let slots = "";
    const offset = ri * 17;
    for (let i = 0; i < ring.n && k < STACK.length; i++, k++) {
      const t = STACK[k];
      const a = offset + (360 / ring.n) * i;
      slots += `<div class="slot" role="listitem" style="transform:rotate(${a}deg) translateX(${ring.r * 100}cqw) rotate(${-a}deg)"><div class="tile" title="${t.n}" aria-label="${t.n}">${tileHTML(t)}</div></div>`;
    }
    html += `<div class="ring${ring.rev ? " rev" : ""}" style="--dur:${ring.dur}s">${slots}</div>`;
  });
  orbit.innerHTML = html + '<div class="orbit-core" aria-hidden="true"></div>';
})();
