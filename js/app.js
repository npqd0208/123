/* Logic giao diện. Dữ liệu nằm ở js/data.js (GROUPS, MAPS). */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, attrs = {}, kids = []) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") n.className = v; else if (k === "text") n.textContent = v; else n.setAttribute(k, v);
    }
    [].concat(kids).forEach(c => n.append(c));
    return n;
  };
  const fold = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");

  const state = { group: "all", q: "", cur: null };
  const byId = Object.fromEntries(MAPS.map(m => [m.id, m]));
  MAPS.forEach(m => { m._hay = fold([m.title, m.short, m.summary, m.tags.join(" "), m.facts.join(" ")].join(" ")); });

  /* ---------- Thống kê, chip ---------- */
  function renderStats() {
    const s = $("#stats");
    [[MAPS.length, "bản vẽ"], [GROUPS.length, "chủ đề"], ["2025–2050", "thời kỳ quy hoạch"], ["100", "năm tầm nhìn"]].forEach(([v, l]) => {
      s.append(el("div", {}, [el("dt", { text: l }), el("dd", { text: String(v) })]));
    });
  }
  function renderChips() {
    const box = $("#chips");
    box.replaceChildren();
    const mk = (id, name, n) => {
      const b = el("button", { class: "chip", type: "button", "aria-pressed": String(state.group === id), "data-g": id });
      b.append(name, el("small", { text: String(n) }));
      b.addEventListener("click", () => { state.group = id; render(); });
      return b;
    };
    box.append(mk("all", "Tất cả", MAPS.length));
    GROUPS.forEach(g => box.append(mk(g.id, g.name, MAPS.filter(m => m.group === g.id).length)));
  }

  /* ---------- Lưới ---------- */
  function visible() {
    const q = fold(state.q.trim());
    const words = q ? q.split(/\s+/) : [];
    return MAPS.filter(m => (state.group === "all" || m.group === state.group) && words.every(w => m._hay.includes(w)));
  }
  function render() {
    renderChips();
    const list = visible();
    const grid = $("#grid");
    grid.replaceChildren();
    $("#count").textContent = list.length + " / " + MAPS.length + " bản vẽ" + (state.q ? " cho \"" + state.q + "\"" : "");
    if (!list.length) { grid.append(el("p", { class: "empty", text: "Không có bản vẽ nào khớp. Thử từ khóa ngắn hơn hoặc chọn \"Tất cả\"." })); return; }
    list.forEach(m => {
      const img = el("img", { src: "img/" + m.id + "t.webp", alt: "Thu nhỏ bản vẽ " + m.id, loading: "lazy", width: "640", height: "453" });
      const card = el("button", { class: "card", type: "button", "data-id": m.id }, [
        el("div", { class: "thumb" }, img),
        el("div", { class: "meta" }, [
          el("span", { class: "no", text: "BẢN VẼ " + m.id }),
          el("h3", { text: m.title }),
          el("p", { text: m.short })
        ])
      ]);
      card.addEventListener("click", () => openViewer(m.id));
      grid.append(card);
    });
  }

  /* ---------- Biểu đồ SVG ---------- */
  const NS = "http://www.w3.org/2000/svg";
  const s = (tag, a = {}, t) => { const n = document.createElementNS(NS, tag); for (const k in a) n.setAttribute(k, a[k]); if (t != null) n.textContent = t; return n; };
  function drawChart(fig, years, series, maxV, fmt, opts) {
    const W = 360, H = 200, L = 34, B = 24, T = 12, R = 8;
    const svg = s("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": opts.label });
    const ih = H - B - T, iw = W - L - R, bw = iw / years.length;
    for (let i = 0; i <= 4; i++) {
      const y = T + ih - (ih * i / 4), v = maxV * i / 4;
      svg.append(s("line", { x1: L, x2: W - R, y1: y, y2: y, class: "grid-l" }));
      svg.append(s("text", { x: L - 4, y: y + 3, "text-anchor": "end" }, fmt(v)));
    }
    years.forEach((yr, i) => {
      const x = L + i * bw + bw * 0.18, w = bw * 0.64;
      let acc = 0;
      series[i].forEach((seg, k) => {
        const h = ih * seg.v / maxV, y = T + ih - ih * acc / maxV - h;
        svg.append(s("rect", { x, y, width: w, height: Math.max(h, 1), rx: 2, fill: seg.fill, opacity: seg.op || 1 }));
        acc += seg.v;
      });
      svg.append(s("text", { x: x + w / 2, y: H - 8, "text-anchor": "middle" }, yr));
      svg.append(s("text", { x: x + w / 2, y: T + ih - ih * acc / maxV - 4, "text-anchor": "middle", class: "v" }, opts.top(i)));
    });
    fig.append(svg);
  }
  function renderCharts() {
    const c = byId["23"].chart;
    drawChart($("#chart-grdp"), c.years,
      c.grdp.map(([lo, hi]) => [{ v: lo, fill: "var(--accent)" }, { v: hi - lo, fill: "var(--accent)", op: .35 }]),
      2500, v => Math.round(v).toLocaleString("vi-VN"),
      { label: "GRDP theo mốc, tỷ USD", top: i => c.grdp[i][0] === c.grdp[i][1] ? String(c.grdp[i][0]) : c.grdp[i][0].toLocaleString("vi-VN") + "–" + c.grdp[i][1].toLocaleString("vi-VN") });
    drawChart($("#chart-pop"), c.years,
      c.pop.map(([a, b]) => [{ v: a, fill: "var(--accent)" }, { v: b, fill: "var(--mark)" }]),
      30, v => Math.round(v),
      { label: "Dân số theo mốc, triệu người", top: i => (c.pop[i][0] + c.pop[i][1]).toFixed(1).replace(".", ",") });
    $("#chart-pop").append(el("p", { class: "muted", style: "margin:8px 0 0;font-size:12px", text: "Màu xanh: dân số trung bình. Màu vàng: dân số quy đổi." }));
  }

  /* ---------- Khung xem ---------- */
  const stage = $("#stage"), img = $("#v-img");
  const view = { s: 1, x: 0, y: 0, fit: 1, w: 2200, h: 1556 };
  function apply() { img.style.transform = "translate(" + view.x + "px," + view.y + "px) scale(" + view.s + ")"; }
  function fit() {
    const r = stage.getBoundingClientRect();
    view.fit = Math.min(r.width / view.w, r.height / view.h);
    view.s = view.fit; view.x = (r.width - view.w * view.s) / 2; view.y = (r.height - view.h * view.s) / 2; apply();
  }
  function zoomAt(f, cx, cy) {
    const ns = Math.min(Math.max(view.s * f, view.fit * 0.8), view.fit * 8);
    const k = ns / view.s; view.x = cx - (cx - view.x) * k; view.y = cy - (cy - view.y) * k; view.s = ns; apply();
  }
  function mid() { const r = stage.getBoundingClientRect(); return [r.width / 2, r.height / 2]; }

  stage.addEventListener("wheel", e => {
    e.preventDefault(); const r = stage.getBoundingClientRect();
    zoomAt(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.clientX - r.left, e.clientY - r.top);
  }, { passive: false });
  const ptrs = new Map(); let lastDist = 0;
  stage.addEventListener("pointerdown", e => { if (e.target.closest(".zoom")) return; stage.setPointerCapture(e.pointerId); ptrs.set(e.pointerId, [e.clientX, e.clientY]); stage.classList.add("drag"); lastDist = 0; });
  stage.addEventListener("pointermove", e => {
    if (!ptrs.has(e.pointerId)) return;
    const p = ptrs.get(e.pointerId);
    if (ptrs.size === 1) { view.x += e.clientX - p[0]; view.y += e.clientY - p[1]; apply(); }
    ptrs.set(e.pointerId, [e.clientX, e.clientY]);
    if (ptrs.size === 2) {
      const [a, b] = [...ptrs.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]);
      if (lastDist) { const r = stage.getBoundingClientRect(); zoomAt(d / lastDist, (a[0] + b[0]) / 2 - r.left, (a[1] + b[1]) / 2 - r.top); }
      lastDist = d;
    }
  });
  const up = e => { ptrs.delete(e.pointerId); lastDist = 0; if (!ptrs.size) stage.classList.remove("drag"); };
  stage.addEventListener("pointerup", up); stage.addEventListener("pointercancel", up);
  stage.addEventListener("dblclick", e => { const r = stage.getBoundingClientRect(); zoomAt(2, e.clientX - r.left, e.clientY - r.top); });
  $("#z-in").addEventListener("click", () => { const [x, y] = mid(); zoomAt(1.4, x, y); });
  $("#z-out").addEventListener("click", () => { const [x, y] = mid(); zoomAt(1 / 1.4, x, y); });
  $("#z-fit").addEventListener("click", fit);
  window.addEventListener("resize", () => { if (state.cur) fit(); });

  function side(m) {
    const box = $("#v-side"); box.replaceChildren();
    const sec = (h, node) => box.append(el("section", {}, [el("h3", { text: h }), node]));
    sec("Tóm tắt", el("p", { text: m.summary }));
    sec("Điểm chính trên bản vẽ", el("ul", {}, m.facts.map(f => el("li", { text: f }))));
    if (m.pillars) sec("4 trụ cột, 10 nhóm ngành", el("div", { class: "pillars" }, m.pillars.map(p =>
      el("div", { class: "pillar" }, [el("b", {}, [p.n + ". " + p.name, el("span", { text: p.add + " điểm %" })]), el("ul", {}, p.items.map(i => el("li", { text: i })))]))));
    if (m.bars) sec("So sánh mốc", el("div", { class: "bars" }, m.bars.map(b => {
      const mx = Math.max(b.a, b.b);
      const row = (cls, v, lab) => el("div", { class: "bar " + cls }, [el("i", { style: "width:" + Math.round(v / mx * 70) + "%" }), el("em", { text: lab })]);
      return el("div", { class: "bar-row" }, [el("div", { class: "lab", text: b.label }), row("a", b.a, b.a + " (đầu mốc)"), row("b", b.b, b.b + " (cuối mốc)")]);
    })));
    sec("Từ khóa", el("div", { class: "tags" }, m.tags.map(t => el("span", { class: "tag", text: t }))));
    if (m.verify) box.append(el("p", { class: "note", text: "Số liệu đọc từ ảnh thu nhỏ của bản vẽ. Cần đối chiếu với bản vẽ gốc độ phân giải cao trước khi trích dẫn." }));
    const g = GROUPS.find(x => x.id === m.group);
    box.append(el("p", { class: "muted", style: "font-size:13px", text: "Chủ đề: " + g.name }));
  }

  function openViewer(id, push) {
    const m = byId[id]; if (!m) return;
    state.cur = id;
    $("#viewer").hidden = false; document.body.style.overflow = "hidden";
    $("#v-no").textContent = "BẢN VẼ " + id; $("#v-title").textContent = m.title;
    img.alt = "Bản vẽ " + id + ": " + m.title;
    img.onload = () => { view.w = img.naturalWidth; view.h = img.naturalHeight; img.style.width = view.w + "px"; img.style.height = view.h + "px"; fit(); };
    img.src = "img/" + id + ".webp";
    side(m);
    if (push !== false && location.hash !== "#bd-" + id) location.hash = "bd-" + id;
    $("#v-close").focus();
  }
  function closeViewer() {
    $("#viewer").hidden = true; document.body.style.overflow = ""; state.cur = null;
    if (location.hash) history.replaceState(null, "", location.pathname + location.search);
  }
  function step(d) {
    const list = visible().length ? visible() : MAPS;
    let i = list.findIndex(m => m.id === state.cur);
    if (i < 0) { i = MAPS.findIndex(m => m.id === state.cur); openViewer(MAPS[(i + d + MAPS.length) % MAPS.length].id); return; }
    openViewer(list[(i + d + list.length) % list.length].id);
  }
  $("#v-close").addEventListener("click", closeViewer);
  $("#v-prev").addEventListener("click", () => step(-1));
  $("#v-next").addEventListener("click", () => step(1));
  document.addEventListener("keydown", e => {
    if ($("#viewer").hidden) return;
    if (e.key === "Escape") closeViewer();
    else if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "ArrowRight") step(1);
    else if (e.key === "+" || e.key === "=") $("#z-in").click();
    else if (e.key === "-") $("#z-out").click();
    else if (e.key === "0") fit();
  });

  /* ---------- Tìm kiếm, giao diện sáng tối, địa chỉ ---------- */
  $("#q").addEventListener("input", e => { state.q = e.target.value; render(); });
  $("#brand").addEventListener("click", e => { e.preventDefault(); state.q = ""; state.group = "all"; $("#q").value = ""; render(); window.scrollTo(0, 0); });
  $("#theme").addEventListener("click", () => {
    const root = document.documentElement;
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
  });
  function route() {
    const m = /^#bd-(\d\d)$/.exec(location.hash);
    if (m && byId[m[1]]) { if (state.cur !== m[1]) openViewer(m[1], false); }
    else if (state.cur) { $("#viewer").hidden = true; document.body.style.overflow = ""; state.cur = null; }
  }
  window.addEventListener("hashchange", route);

  renderStats(); render(); renderCharts(); route();
})();
