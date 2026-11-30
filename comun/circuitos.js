/* Ilustraciones conceptuales: el circuito propio de cada grupo (paso 5 del método).
   El contenido viene de "circuito" en grupos/<id>.json (vía datos/indice.js).
   Uso: <div data-circuito="gmexico"></div>, o Circuitos.dibujar(el, id). Sin datos, no dibuja nada. */
(function () {
  const NS = "http://www.w3.org/2000/svg";
  function el(tag, a, p, t) { const e = document.createElementNS(NS, tag); for (const k in a) e.setAttribute(k, a[k]); if (t != null) e.textContent = t; p && p.appendChild(e); return e; }

  function dibujar(cont, id) {
    id = id || cont.dataset.circuito;
    const g = window.Plataforma && Plataforma.grupo(id), d = g && g.circuito;
    if (!d) return false;
    const notas = cont.dataset.notas !== "no";
    const W = 600, H = 470, cx = 300, cy = 222, r = 96;
    const s = el("svg", { viewBox: `0 0 ${W} ${H}`, class: "circ", role: "img", "aria-label": "Circuito propio de " + g.nombre, style: `--cg:var(--c-${id})` });
    const mk = el("marker", { id: "fl-" + id, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto-start-reverse" }, el("defs", {}, s));
    el("path", { d: "M0,0 L10,5 L0,10 z", class: "circ-punta" }, mk);
    const ang = [-90, 0, 90, 180].map(a => a * Math.PI / 180);
    for (let i = 0; i < 4; i++) {
      const a0 = ang[i] + 0.36, a1 = ang[(i + 1) % 4] + (i === 3 ? 2 * Math.PI : 0) - 0.36;
      el("path", { d: `M${cx + r * Math.cos(a0)},${cy + r * Math.sin(a0)} A${r},${r} 0 0 1 ${cx + r * Math.cos(a1)},${cy + r * Math.sin(a1)}`, class: "circ-arco", "marker-end": `url(#fl-${id})` }, s);
    }
    el("text", { x: cx, y: cy - 4, "text-anchor": "middle", class: "circ-centro" }, s, d.centro[0]);
    el("text", { x: cx, y: cy + 18, "text-anchor": "middle", class: "circ-centro" }, s, d.centro[1] || "");
    ang.forEach((a, i) => {
      const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a);
      el("circle", { cx: x, cy: y, r: 5, class: "circ-nodo" }, s);
      const anc = i === 1 ? "start" : i === 3 ? "end" : "middle";
      const dx = i === 1 ? 12 : i === 3 ? -12 : 0, nota = notas && d.notas && d.notas[i];
      const dy = i === 0 ? (nota ? -66 : -44) : i === 2 ? 26 : -6;
      const t = el("text", { x: x + dx, y: y + dy, "text-anchor": anc, class: "circ-etq" }, s);
      el("tspan", { x: x + dx }, t, d.nodos[i][0]);
      el("tspan", { x: x + dx, dy: "1.15em" }, t, d.nodos[i][1] || "");
      if (nota) el("tspan", { x: x + dx, dy: "1.3em", class: "circ-nota" }, t, nota);
    });
    el("line", { x1: cx, y1: cy + r + 66, x2: cx, y2: H - 30, class: "circ-salida", "marker-end": `url(#fl-${id})` }, s);
    el("text", { x: cx, y: H - 12, "text-anchor": "middle", class: "circ-familia" }, s, "a la familia: " + d.salida);

    /* Animación (solo si la página la pide con data-animar y el lector no pidió menos movimiento):
       los arcos se trazan al entrar en pantalla, un punto recorre el circuito y, cada vuelta,
       otro baja hacia la familia. Cada grupo gira a su propio ritmo para no verse en serie. */
    if (cont.dataset.animar != null && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      s.classList.add("circ-animado");
      s.querySelectorAll(".circ-arco").forEach(p => p.setAttribute("pathLength", "1"));
      const dur = (5 + (hash(id) % 30) / 10).toFixed(1) + "s";
      const ruta = el("path", { id: "ruta-" + id, d: `M${cx},${cy - r} A${r},${r} 0 1 1 ${cx},${cy + r} A${r},${r} 0 1 1 ${cx},${cy - r}`, fill: "none", stroke: "none" }, s);
      const viajero = el("circle", { r: 6, class: "circ-viajero" }, s);
      el("mpath", { href: "#ruta-" + id }, el("animateMotion", { dur, repeatCount: "indefinite", rotate: "auto" }, viajero));
      const estela = el("circle", { r: 3.5, class: "circ-viajero circ-estela" }, s);
      el("mpath", { href: "#ruta-" + id }, el("animateMotion", { dur, begin: "-0.35s", repeatCount: "indefinite" }, estela));
      const gota = el("circle", { cx, cy: cy + r + 66, r: 4, class: "circ-gota" }, s);
      el("animate", { attributeName: "cy", values: `${cy + r + 62};${H - 34}`, dur, repeatCount: "indefinite", keyTimes: "0;1", calcMode: "spline", keySplines: "0.4 0 0.6 1" }, gota);
      el("animate", { attributeName: "opacity", values: "0;1;1;0", keyTimes: "0;0.1;0.8;1", dur, repeatCount: "indefinite" }, gota);
      void ruta;
      s.pauseAnimations();
      observador().observe(s);
    }
    cont.replaceChildren(s);
    return true;
  }

  const hash = t => [...t].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  let obs;
  function observador() {
    // solo se mueve lo que está a la vista; al entrar, se trazan los arcos
    return obs ||= new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("vivo"); e.target.unpauseAnimations(); }
      else e.target.pauseAnimations();
    }), { threshold: 0.35 });
  }
  document.addEventListener("DOMContentLoaded", () => document.querySelectorAll("[data-circuito]").forEach(c => dibujar(c)));
  window.Circuitos = { dibujar };
})();
