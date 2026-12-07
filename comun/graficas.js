/* Gráficas mínimas en SVG, sin dependencias. Toman color y tipografía del CSS de cada propuesta:
   --tinta, --tenue, --linea, --reja, --acento-g y --c-<grupo>.
   Todas se dibujan desde datos (datos/indice.js o datos/grupos/<id>.js) y se redibujan al cambiar el ancho.

   Uso:
     Graficas.serie(el, spec)                 spec de una gráfica (tipo "lineas" o "barras")
     Graficas.cascada(el, pasos)              a dónde va el excedente bruto
     Graficas.comparacion(el, {resaltar})     las medidas comunes, un punto por grupo
   o, en el HTML: <div data-grafica="comparacion" data-resaltar="gmexico" data-medidas="id,id"></div> */
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const fmt = (n, d = 0) => n.toLocaleString("es-MX", { minimumFractionDigits: d, maximumFractionDigits: d });
  const registro = new Map();   // elemento → función que lo dibuja (para redibujar al cambiar el ancho)

  function svg(w, h, etiqueta) {
    const s = document.createElementNS(NS, "svg");
    s.setAttribute("viewBox", `0 0 ${w} ${h}`);
    s.setAttribute("width", w); s.setAttribute("height", h);
    s.setAttribute("role", "img");
    if (etiqueta) s.setAttribute("aria-label", etiqueta);
    s.classList.add("g");
    return s;
  }
  function el(tag, attrs, parent, text) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  }
  const escala = (d0, d1, r0, r1) => v => r0 + (v - d0) / ((d1 - d0) || 1) * (r1 - r0);
  const redondo = v => { const p = Math.pow(10, Math.floor(Math.log10(Math.abs(v) || 1))); return Math.ceil(v / p) * p; };
  function montar(cont, f) { registro.set(cont, f); f(); }

  /* ---------- líneas y barras desde un spec ---------- */
  function serie(cont, spec) { montar(cont, () => (spec.tipo === "barras" ? barras : lineas)(cont, spec)); }

  function lineas(cont, o) {
    const W = cont.clientWidth || 600, H = Math.max(220, Math.min(330, W * 0.55));
    const y0 = o.y || {}, d = y0.decimales ?? 0, pre = y0.prefijo || "", suf = y0.sufijo || "";
    const todos = o.series.flatMap(s => s.valores).filter(v => v != null);
    const ymin = y0.min ?? Math.min(0, ...todos), ymax = y0.max ?? redondo(Math.max(...todos));
    const etq = v => pre + fmt(v, d) + suf;
    const m = { t: 18, r: W < 420 ? 86 : 118, b: 26, l: 40 };
    const s = svg(W, H, o.titulo);
    const x = escala(0, o.x.length - 1, m.l, W - m.r), y = escala(ymin, ymax, H - m.b, m.t);
    [0, 0.5, 1].map(f => ymin + f * (ymax - ymin)).forEach(v => {
      el("line", { x1: m.l, x2: W - m.r, y1: y(v), y2: y(v), class: "g-reja" }, s);
      el("text", { x: m.l - 6, y: y(v) + 4, "text-anchor": "end", class: "g-eje" }, s, fmt(v, v % 1 ? 1 : 0));
    });
    const cada = o.x.length > 12 ? 4 : 2;
    o.x.forEach((a, i) => { if (i % cada === 0 || i === o.x.length - 1) el("text", { x: x(i), y: H - 6, "text-anchor": "middle", class: "g-eje" }, s, a); });
    const camino = vals => vals.map((v, i) => v == null ? "" : `${i && vals[i - 1] != null ? "L" : "M"}${x(i)},${y(v)}`).join("");
    if (o.area && o.series.length >= 2) {
      const [a, b] = o.series;
      el("path", { d: camino(a.valores) + b.valores.map((v, i) => [i, v]).reverse().map(([i, v]) => `L${x(i)},${y(v)}`).join("") + "Z", class: "g-area" }, s);
    }
    // etiquetas finales sin encimarse
    const finales = o.series.map((se, k) => { const n = se.valores.length - 1; return { k, n, v: se.valores[n], py: y(se.valores[n] ?? ymin) }; })
      .sort((a, b) => a.py - b.py);
    for (let i = 1; i < finales.length; i++) if (finales[i].py - finales[i - 1].py < 30) finales[i].py = finales[i - 1].py + 30;
    o.series.forEach((se, k) => {
      const clase = se.acento ? "g-acento" : "g-tenue";
      el("path", { d: camino(se.valores), class: "g-linea " + clase }, s);
      const f = finales.find(z => z.k === k);
      if (f.v == null) return;
      el("circle", { cx: x(f.n), cy: y(f.v), r: 3, class: "g-punto " + clase }, s);
      const t = el("text", { x: x(f.n) + 8, y: f.py + 4, class: "g-etq " + clase }, s);
      el("tspan", { x: x(f.n) + 8, class: "g-etq-valor" }, t, etq(f.v));
      el("tspan", { x: x(f.n) + 8, dy: "1.2em" }, t, se.nombre);
    });
    cont.replaceChildren(s);
  }

  function barras(cont, o) {
    const W = cont.clientWidth || 600, H = Math.max(200, Math.min(290, W * 0.45));
    const m = { t: 22, r: 8, b: 26, l: 8 };
    const vals = o.series[0].valores, n = vals.length, d = o.decimales ?? 0;
    const s = svg(W, H, o.titulo);
    const paso = (W - m.l - m.r) / n, ancho = Math.max(3, paso * 0.56);
    const max = Math.max(...vals.filter(v => v != null)), y = escala(0, max, H - m.b, m.t);
    const imax = vals.indexOf(max);
    el("line", { x1: m.l, x2: W - m.r, y1: H - m.b, y2: H - m.b, class: "g-base" }, s);
    vals.forEach((v, i) => {
      const cx = m.l + paso * (i + 0.5);
      if (v != null) {
        const dest = i === n - 1 || i === imax;
        el("rect", { x: cx - ancho / 2, y: Math.min(y(v), y(0)), width: ancho, height: Math.abs(y(0) - y(v)), class: "g-barra" + (dest ? " g-destacada" : "") }, s);
        if (dest) el("text", { x: cx, y: y(v) - 6, "text-anchor": "middle", class: "g-etq-barra" }, s, fmt(v, d));
      }
      if (i % (n > 12 ? 4 : 2) === 0 || i === n - 1) el("text", { x: cx, y: H - 7, "text-anchor": "middle", class: "g-eje" }, s, o.x[i]);
    });
    cont.replaceChildren(s);
  }

  /* ---------- comparación: escala común, un punto por grupo ----------
     Con pocos grupos cada punto lleva su color y su sigla.
     Con muchos, los puntos van en gris; solo el resaltado, el mínimo y el máximo llevan sigla. */
  function comparacion(cont, op = {}) {
    montar(cont, () => {
      const P = window.Plataforma, E = P.E;
      const lista = P.grupos().filter(g => g.tiene_datos);
      const pendientes = P.grupos().filter(g => !g.tiene_datos);
      const filas = op.medidas ? E.medidas.filter(m => op.medidas.includes(m.id)) : E.medidas;
      const pocos = lista.length <= 5, resaltar = op.resaltar;
      const W = cont.clientWidth || 700, lab = W < 560 ? 0 : Math.min(250, W * 0.3);
      const fila = lab ? 64 : 92, H = filas.length * fila + 30;
      const s = svg(W, H, "Comparación de los grupos en las medidas comunes");
      const x0 = lab + 14, x1 = W - 24, max = op.max || 150, x = escala(0, max, x0, x1);
      [0, 50, 100, 150].filter(v => v <= max).forEach(v => {
        el("line", { x1: x(v), x2: x(v), y1: 6, y2: H - 20, class: v === 100 ? "g-reja g-cien" : "g-reja" }, s);
        el("text", { x: x(v), y: H - 4, "text-anchor": "middle", class: "g-eje" }, s, v + "%");
      });
      filas.forEach((f, i) => {
        const top = 6 + i * fila, yy = top + (lab ? fila / 2 + 4 : 62);
        el("line", { x1: x0, x2: x1, y1: yy, y2: yy, class: "g-carril" }, s);
        el("text", { x: lab ? 0 : x0, y: lab ? yy - 3 : top + 14, class: "g-medida" }, s, f.medida);
        el("text", { x: lab ? 0 : x0, y: lab ? yy + 13 : top + 29, class: "g-detalle" }, s, f.detalle);
        const ac = g => (g.aclaraciones || {})[f.id];   // fase B: D2 (solo una emisora o sin medida del conglomerado), cotas, D7
        const vals = lista.map(g => ({ g, v: g.medidas[f.id], p: (g.periodos || {})[f.id], a: ac(g) })).filter(d => d.v != null).sort((a, b) => a.v - b.v);
        const sinDato = lista.filter(g => g.medidas[f.id] == null);
        const extremos = new Set([vals[0]?.g.id, vals[vals.length - 1]?.g.id]);
        let ultimo = -1e9, nivel = 0;
        vals.forEach(d => {
          const px = x(Math.min(d.v, max)), es = d.g.id === resaltar;
          const clase = es ? "g-dot g-resaltado" : pocos ? "g-dot" : "g-dot g-gris";
          const c = el("circle", { cx: px, cy: yy, r: es ? 7 : pocos ? 6 : 4.5, class: clase, style: pocos || es ? `fill:var(--c-${d.g.id})` : "" }, s);
          el("title", {}, c, `${d.g.nombre}: ${P.fmtPct(d.v)}` + (d.p ? ` (${d.p})` : "") + (d.a ? `. ${d.a.largo}` : ""));
          if (pocos || es || extremos.has(d.g.id)) {
            nivel = px - ultimo < 46 ? nivel + 1 : 0; ultimo = px;
            el("text", { x: px, y: yy - 11 - nivel * 13, "text-anchor": "middle", class: "g-dot-valor" + (es ? " g-fuerte" : ""), style: pocos || es ? `fill:var(--c-${d.g.id})` : "" }, s,
              `${d.g.sigla || d.g.nombre} ${P.fmtPct(d.v)}` + (d.p ? "*" : "") + (d.a ? "†" : ""));
          }
        });
        // fase B (2026-12-03): las cifras con periodo propio llevan «*» y aquí su periodo
        const propios = vals.filter(d => d.p).map(d => `*${d.g.sigla || d.g.nombre}: ${d.p}`);
        const acl = lista.filter(ac).map(g => `†${g.sigla || g.nombre}: ${ac(g).corto}`);
        const pie = (sinDato.length ? ["s/d: " + sinDato.map(g => g.sigla || g.nombre).join(", ")] : []).concat(propios, acl);
        if (pie.length) el("text", { x: x1, y: yy + 17, "text-anchor": "end", class: "g-detalle" }, s, pie.join(" · "));
      });
      cont.replaceChildren(s);
      if (op.alPie && pendientes.length) op.alPie(pendientes);
    });
  }

  /* ---------- cascada horizontal: % del excedente bruto ---------- */
  function cascada(cont, pasos) {
    montar(cont, () => {
      const W = cont.clientWidth || 700, angosto = W < 560, fila = angosto ? 40 : 30, lab = angosto ? 0 : Math.min(320, W * 0.4);
      const H = pasos.length * fila + 26;
      const s = svg(W, H, "A dónde va el excedente bruto");
      let nivel = 0, minimo = 0;
      pasos.forEach(p => { nivel = p.total ? p.v : nivel + p.v; minimo = Math.min(minimo, nivel); });
      const lo0 = Math.min(0, Math.floor(minimo / 10) * 10);
      const x0 = lab + 8, x1 = W - 56, x = escala(lo0, 100, x0, x1);
      [lo0, 0, 25, 50, 75, 100].filter((v, i, a) => a.indexOf(v) === i).forEach(v => {
        el("line", { x1: x(v), x2: x(v), y1: 4, y2: H - 20, class: v === 0 ? "g-base" : "g-reja" }, s);
        el("text", { x: x(v), y: H - 4, "text-anchor": "middle", class: "g-eje" }, s, v);
      });
      nivel = 0;
      pasos.forEach((p, i) => {
        const top = 4 + i * fila, alto = angosto ? 12 : fila - 10, by = angosto ? top + 22 : top + 5;
        const a = p.total ? 0 : nivel, b = p.total ? p.v : nivel + p.v; nivel = b;
        const lo = Math.min(a, b), hi = Math.max(a, b);
        const clase = p.total ? "g-total" : p.familia ? "g-familia" : p.estado ? "g-estado" : p.v > 0 ? "g-sube" : "g-baja";
        const r = el("rect", { x: x(lo), y: by, width: Math.max(1, x(hi) - x(lo)), height: alto, class: "g-casc " + clase }, s);
        if (p.mdp != null) el("title", {}, r, `${p.t}: ${fmt(p.mdp)} millones de pesos`);
        if (!p.total && i < pasos.length - 1 && !pasos[i + 1].total)
          el("line", { x1: x(b), x2: x(b), y1: by + alto, y2: by + fila, class: "g-conector" }, s);
        el("text", { x: angosto ? x0 : 0, y: angosto ? top + 15 : by + alto / 2 + 4, class: p.total ? "g-medida" : "g-detalle" }, s, p.t);
        const abs = Math.abs(p.v), txt = abs > 0 && abs < 0.1 ? "<0.1" : fmt(abs, 1);
        el("text", { x: x(hi) + 6, y: by + alto / 2 + 4, class: "g-etq-barra" + (p.total ? " g-fuerte" : "") }, s,
          (p.total ? (p.v < 0 ? "−" : "") : p.v > 0 ? "+" : "−") + txt);
      });
      cont.replaceChildren(s);
    });
  }

  function dibujarMarcados() {
    document.querySelectorAll("[data-grafica='comparacion']").forEach(c => {
      if (!registro.has(c)) comparacion(c, { resaltar: c.dataset.resaltar, medidas: c.dataset.medidas ? c.dataset.medidas.split(",") : null });
    });
  }
  let t;
  const redibujar = () => registro.forEach(f => f());
  window.addEventListener("resize", () => { clearTimeout(t); t = setTimeout(redibujar, 120); });
  document.addEventListener("DOMContentLoaded", dibujarMarcados);
  if (document.fonts) document.fonts.ready.then(redibujar);
  window.Graficas = { serie, comparacion, cascada, redibujar, fmt };
})();
