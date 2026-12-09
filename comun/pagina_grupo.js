/* Plantilla única de página de grupo. grupo.html?g=<id>
   1. Lee el id de la URL y comprueba que esté en datos/indice.js.
   2. Carga datos/grupos/<id>.js (generado por herramientas/construir_datos.py).
   3. Arma las secciones del método. Una sección sin datos no aparece; las que salen solas de
      _plantilla_grupo (cascada, comparación, acumulación, gráficas de sistema/) aparecen aunque falte el texto.
   Los textos pueden traer HTML mínimo (<em>, <b>, <code>): vienen de grupos/<id>.json, que escribe el equipo. */
(function () {
  const P = window.Plataforma, esc = P.esc;
  const qs = new URLSearchParams(location.search);
  const raiz = document.getElementById("pagina");
  const id = qs.get("g") || raiz.dataset.grupo || "gmexico";
  const g = P.grupo(id);

  P.navegacion(document.querySelector("[data-nav]"), { actual: g && id });
  if (!g || g.muestra) {
    raiz.innerHTML = `<section class="portada reticula"><p class="volanta">Sin investigación</p><h1 class="titular-grupo">No hay un grupo «${esc(id)}»</h1><p class="bajada">Vuelve al <a href="index.html">inicio</a> para ver el índice de grupos.</p></section>`;
    return;
  }
  document.body.classList.add("grupo-" + id);
  document.body.style.setProperty("--acento-g", `var(--c-${id})`);
  document.title = `${g.nombre}${g.forma ? ": " + g.forma.toLowerCase() : ""} · Excedente`;

  const s = document.createElement("script");
  s.src = `datos/grupos/${id}.js`;
  s.onload = () => armar(window.EXCEDENTE_PAGINAS[id]);
  s.onerror = () => armar({ ...g, secciones: {} });
  document.head.appendChild(s);

  const parrafos = (arr, clase) => (arr || []).map(t => `<p${clase ? ` class="${clase}"` : ""}>${t}</p>`).join("");
  const figura = (gid, ancha, pie) => gid ? `<figure class="figura${ancha ? " ancha" : ""}" data-serie="${gid}"><p class="f-titulo"></p><div class="f-svg"></div><figcaption></figcaption></figure>` : "";

  function armar(d) {
    const S = d.secciones || {}, secciones = [];
    const agregar = (clave, titulo, paso, html) => { if (html) secciones.push({ clave, titulo, paso, html }); };
    const orden = P.grupos().findIndex(x => x.id === id) + 1;

    /* 00 · respuesta corta */
    agregar("respuesta", "La respuesta corta", "", S.respuesta && `<ol class="respuesta">${S.respuesta.map(r => `<li><div><b>${r.t}</b>${r.d}</div></li>`).join("")}</ol>`);

    /* 01 · control */
    const c = S.control;
    agregar("control", "Quién controla", "Paso 1 del método · delimitar el grupo", c && `
      <div class="s-texto">${c.destacado ? `<p class="destacado">${c.destacado}</p>` : ""}${parrafos(c.texto)}</div>
      ${c.arbol ? `<figure class="figura ancha arbol-fig"><div class="arbol">${arbol(c.arbol)}</div><figcaption>${c.pie || ""}</figcaption></figure>` : ""}`);

    /* 02 · circuitos y peso */
    const ci = S.circuitos, gCi = ci?.grafica || (d.graficas?.auto_emisoras ? "auto_emisoras" : null), subs = d.subsidiarias || [];
    agregar("circuitos", ci?.titulo || "Subsidiarias y circuitos", "Pasos 2 y 3 · subsidiarias por circuito y peso de cada división", (ci || gCi || subs.length) && `
      <div class="s-dos"><div class="s-texto">${ci?.destacado ? `<p class="destacado">${ci.destacado}</p>` : ""}${parrafos(ci?.texto)}</div>${figura(gCi)}</div>
      ${ci?.conteos ? `<div class="sociedades">${ci.conteos.map(k => `<div style="--n:${k.n}"${k.acento ? ' class="s-prod"' : ""}><b>${k.n}</b> ${k.t}</div>`).join("")}</div><p class="fuente">${ci.pie_conteos || ""}</p>` : ""}
      ${subs.length ? tablaSociedades(subs, d.carpeta) : ""}`);

    /* 03 · cuenta del excedente (sale sola de sistema/cascada.csv) */
    const cu = S.cuenta || {}, ca = d.cascada;
    agregar("cuenta", "La cuenta del excedente", `Paso 4 · de cada peso de excedente bruto, a dónde va (${(ca && ca.periodo) || P.E.periodo})`, (ca || cu.aparte) && `
      ${ca ? `<div class="s-texto"><p class="destacado">Suma ${(ca && ca.periodo) || P.E.periodo}: ${Graficas.fmt(ca.resumen.bruto)} millones de pesos de excedente bruto. ${ca.resumen.salarios_pct == null ? `No todas las emisoras separan los salarios. Los acreedores se llevan ${Graficas.fmt(ca.resumen.acreedores_pct, 1)}%;` : `Los salarios se llevan ${Graficas.fmt(ca.resumen.salarios_pct, 1)}%; los acreedores, ${Graficas.fmt(ca.resumen.acreedores_pct, 1)}%;`} el Estado, ${Graficas.fmt(ca.resumen.estado_pct, 1)}%. La utilidad neta es ${Graficas.fmt(ca.resumen.un_pct, 1)}%.</p></div>
      <figure class="figura ancha"><p class="f-titulo">Excedente bruto = 100. Suma ${(ca && ca.periodo) || P.E.periodo}${ca.emisoras.length > 1 ? " · " + ca.emisoras.join(", ") : ""}</p><div class="f-cascada"></div>
      <figcaption><span class="clave clave-total"></span>totales <span class="clave clave-baja"></span>salidas <span class="clave clave-estado"></span>Estado <span class="clave clave-familia"></span>familia <span class="clave clave-sube"></span>entradas y retención. ${ca.notas.map(esc).join(" ")} Fuente: <code>${d.carpeta}/${ca.archivo}</code>, generado por la plantilla común.</figcaption></figure>` : ""}
      ${cu.aparte || cu.cita ? `<div class="s-dos">${cu.aparte ? `<div class="s-texto"><h3>${cu.aparte.titulo}</h3>${parrafos(cu.aparte.texto)}</div>` : "<div></div>"}
        ${cu.cita ? `<aside class="nota-lateral"><p class="cita">«${cu.cita.frase}»</p><p>${cu.cita.texto}</p></aside>` : ""}</div>` : ""}`);

    /* 04 · circuito propio */
    const cp = S.circuito_propio;
    agregar("circuito-propio", cp?.titulo || "El circuito propio", "Paso 5 · el circuito propio del grupo", (cp || g.circuito) && `
      ${cp?.antes_despues ? `<div class="cifra-grande"><span class="cg-antes">${cp.antes_despues.antes}</span><span class="cg-flecha">→</span><span class="cg-despues">${cp.antes_despues.despues}</span><p>${cp.antes_despues.texto}</p></div>` : ""}
      <div class="s-dos">${g.circuito ? `<figure class="figura"><p class="f-titulo">El circuito, en esquema</p><div class="f-circuito"></div></figure>` : ""}${(cp?.graficas || []).slice(0, g.circuito ? 1 : 2).map(x => figura(x)).join("")}</div>
      ${g.circuito && cp?.graficas?.length > 1 ? `<div class="s-dos">${cp.graficas.slice(1).map(x => figura(x)).join("")}</div>` : ""}
      <div class="s-texto">${parrafos(cp?.texto)}${cp?.inferencia ? `<p class="inferencia"><em>Inferencia:</em> ${cp.inferencia}</p>` : ""}</div>
      ${cp?.donde ? `<div class="donde"><h3>${cp.donde.titulo}</h3><dl>${cp.donde.items.map(([t, x]) => `<div><dt>${t}</dt><dd>${x}</dd></div>`).join("")}</dl>${cp.donde.pie ? `<p class="fuente">${cp.donde.pie}</p>` : ""}</div>` : ""}`);

    /* 05 · familia */
    const fa = S.familia, gFa = fa?.grafica || (d.graficas?.auto_familia ? "auto_familia" : null);
    agregar("familia", "Cómo llega a la familia", "Paso 6 · flujos hacia la familia", (fa || gFa) && `
      <div class="s-dos"><div class="s-texto">
        ${fa?.cifra ? `<p class="cifra-media">${fa.cifra.valor} <small>${fa.cifra.unidad}</small></p>` : ""}
        ${fa?.destacado ? `<p class="destacado">${fa.destacado}</p>` : ""}
        ${fa?.tabla ? `<table class="tabla"><caption>${fa.tabla.caption}</caption>${fa.tabla.filas.map(f => `<tr${f[2] ? ' class="t-total"' : ""}><th>${f[0]}</th><td>${f[1]}</td></tr>`).join("")}</table>` : ""}
      </div>${figura(gFa)}</div>
      ${fa?.pie_grafica ? `<p class="fuente s-margen">${fa.pie_grafica}</p>` : ""}
      ${fa?.pregunta ? `<div class="s-texto"><h3>${fa.pregunta.titulo}</h3>${parrafos(fa.pregunta.texto)}</div>` : ""}`);

    /* 06 · el grupo como sistema: comparación con todos los grupos (sale sola) */
    const si = S.sistema || {};
    agregar("sistema", "El grupo como sistema", `Paso 7 · las mismas medidas para todos los grupos, ${P.E.periodo}`, `
      <div class="s-texto">${si.destacado ? `<p class="destacado">${si.destacado}</p>` : ""}</div>
      <figure class="figura ancha"><div class="f-comparacion"></div><figcaption>El punto grande es ${esc(g.nombre)}. Fuente: <code>sistema/medidas.csv</code> de cada grupo, generado por la plantilla común.</figcaption></figure>
      ${si.aparte || si.grafica ? `<div class="s-dos">${si.aparte ? `<div class="s-texto"><h3>${si.aparte.titulo}</h3>${parrafos(si.aparte.texto)}</div>` : "<div></div>"}${figura(si.grafica)}</div>` : ""}
      ${d.graficas?.auto_destinos && !si.grafica ? `<div class="s-dos"><div></div>${figura("auto_destinos")}</div>` : ""}`);

    /* 07 · acumulación (sale sola de acumulacion/eventos.csv) */
    const ac = S.acumulacion || {}, ev = d.eventos || [];
    agregar("acumulacion", "Cómo acumula", "Paso 8 · concentración, centralización, diversificación e internacionalización", (ev.length || ac.destacado) && `
      <div class="s-texto">${ac.destacado ? `<p class="destacado">${ac.destacado}</p>` : ""}${parrafos(ac.texto)}</div>
      ${ev.length && (d.lineas || []).length ? `<figure class="figura ancha la-figura"><h3>Líneas de acumulación: cada negocio en el tiempo</h3>${leyendaLineas(ev)}${lineasAcumulacion(ev, d.lineas)}<figcaption>Cada negocio nace con su primer movimiento documentado; la línea se corta cuando el grupo sale de él y sigue punteada si continúa hoy. Pasa el cursor (o toca) una estación para ver el movimiento, la contraparte y la fuente. Concentración: crece con inversión propia (círculo vacío). Centralización: compra capitales que ya existen (círculo lleno). ${ev.length} movimientos; la forma de cada uno es clasificación nuestra. Fuente: <code>${d.carpeta}/acumulacion/eventos.csv</code>.</figcaption>${listaMovimientos(ev)}</figure>`
        : ev.length ? `<figure class="figura ancha">${lineaTiempo(ev)}<figcaption><span class="clave clave-priv"></span>compra al Estado <span class="clave clave-compra"></span>compra <span class="clave clave-otro"></span>crea, se asocia o reorganiza <span class="clave clave-venta"></span>venta. ${ev.length} movimientos. Fuente: <code>${d.carpeta}/acumulacion/eventos.csv</code>.</figcaption></figure>` : ""}`);

    /* 08–10 */
    const ap = S.apropiacion;
    agregar("apropiacion", "Cómo circula el excedente y quién se lo queda", "", ap && `<div class="s-texto">${ap.destacado ? `<p class="destacado">${ap.destacado}</p>` : ""}${parrafos(ap.texto)}</div>`);
    agregar("huecos", "Lo que no sabemos", "", S.huecos && `<ol class="huecos">${S.huecos.map(h => `<li>${h}</li>`).join("")}</ol>`);
    const fu = S.fuentes || {}, archivos = [...new Set(Object.values(d.graficas || {}).map(x => x.archivo).concat(ca ? [ca.archivo] : [], ev.length ? ["acumulacion/eventos.csv"] : [], subs.length ? ["subsidiarias/subsidiarias_circuitos.csv"] : []))];
    agregar("fuentes", "Documentos y fuentes", "", (fu.documentos || fu.tabla || archivos.length) && `
      ${fu.documentos ? `<div class="documentos">${fu.documentos.map(x => `<figure class="foto"><div class="marcador${x.tipo === "facsimil" ? " doc" : ""}${x.imagen ? " con-imagen" : ""}"><span>${x.tipo === "facsimil" ? "Facsímil" : "Fotografía documental"}</span>${x.imagen ? `<img src="${esc(x.imagen)}" alt="${esc(x.pie)}" loading="lazy" onerror="this.remove()">` : ""}</div><figcaption>${x.pie} <span>${x.nota || ""}</span></figcaption></figure>`).join("")}</div>` : ""}
      ${fu.tabla ? `<table class="tabla fuentes-tabla">${fu.tabla.map(f => `<tr><th>${f[0]}</th><td>${f[1]}</td><td><code>${f[2]}</code></td></tr>`).join("")}</table>` : ""}
      ${archivos.length ? `<p class="fuente s-margen">Archivos del expediente que alimentan esta página: ${archivos.map(a => `<code>${a}</code>`).join(", ")}. Textos: la síntesis del expediente.</p>` : ""}`);

    /* --- composición --- */
    const sinDatos = !d.cascada && !S.respuesta;
    raiz.innerHTML = `
      <section class="portada reticula">
        <p class="volanta">Investigación ${String(orden).padStart(2, "0")} · ${esc(g.nombre)}${g.familia ? " · familia " + esc(g.familia) : ""}${d.carpeta ? " · 2015–2025" : ""}</p>
        <h1 class="titular-grupo">${esc(d.titulo || g.nombre)}</h1>
        ${d.bajada ? `<p class="bajada">${d.bajada}</p>` : `<p class="bajada">${esc(g.tesis || "")}</p>`}
        ${d.ficha ? `<dl class="ficha">${d.ficha.map(f => `<div><dt>${f.dt}</dt><dd>${f.dd}${f.sufijo ? `<small>${f.sufijo}</small>` : ""}</dd><p>${f.p}</p></div>`).join("")}</dl>` : ""}
      </section>
      ${sinDatos ? pendiente(d) : `
      <div class="cuerpo reticula">
        <nav class="indice-interno" aria-label="Secciones de esta investigación">
          <p class="rotulo">En esta investigación</p>
          <ol>${secciones.map((x, i) => `<li><a href="#${x.clave}"><span>${String(i).padStart(2, "0")}</span>${x.titulo}</a></li>`).join("")}</ol>
          <p class="convencion"><b>Dato</b> es lo que dice un documento. <em>Inferencia</em> es lo que deducimos, y se marca.</p>
          ${d.estado !== "publicado" ? `<p class="convencion estado">Estado: ${esc(d.estado || "borrador")}.</p>` : ""}
        </nav>
        <article class="contenido">
          ${secciones.map((x, i) => `<section class="seccion" id="${x.clave}"><header class="s-cabeza"><span class="s-num">${String(i).padStart(2, "0")}</span><h2>${x.titulo}</h2>${x.paso ? `<p class="s-paso">${x.paso}</p>` : ""}</header>${x.html}</section>`).join("")}
        </article>
      </div>`}
      <nav class="siguiente reticula" aria-label="Otras investigaciones">${siguientes()}</nav>`;

    /* gráficas */
    raiz.querySelectorAll("[data-serie]").forEach(f => {
      const spec = d.graficas?.[f.dataset.serie];
      if (!spec) { f.remove(); return; }
      f.querySelector(".f-titulo").textContent = spec.titulo || "";
      f.querySelector("figcaption").innerHTML = `${spec.pie ? esc(spec.pie) + " " : ""}Fuente: <code>${d.carpeta}/${spec.archivo}</code>.`;
      Graficas.serie(f.querySelector(".f-svg"), spec);
    });
    const fc = raiz.querySelector(".f-cascada"); if (fc) Graficas.cascada(fc, d.cascada.pasos);
    const fcomp = raiz.querySelector(".f-comparacion"); if (fcomp) Graficas.comparacion(fcomp, { resaltar: id });
    const fcir = raiz.querySelector(".f-circuito"); if (fcir) Circuitos.dibujar(fcir, id);
    const fsoc = raiz.querySelector(".sociedades-tabla"); if (fsoc) activarSociedades(fsoc);

    if (window.Glosario) Glosario.activar(raiz);

    /* índice activo */
    const enlaces = [...raiz.querySelectorAll(".indice-interno a")];
    const obs = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) enlaces.forEach(a => a.classList.toggle("activo", a.getAttribute("href") === "#" + e.target.id));
    }), { rootMargin: "-30% 0px -60% 0px" });
    raiz.querySelectorAll(".seccion").forEach(x => obs.observe(x));
    if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }

  function arbol(n, raiz = true) {
    const li = `<li class="ar-${n.tipo || "nodo"}"><span class="ar-nombre">${esc(n.nombre)}${n.pct ? ` <b>${esc(n.pct)}</b>` : ""}</span>${n.nota ? `<span class="ar-nota">${esc(n.nota)}</span>` : ""}` +
      (n.hijos?.length ? `<ul>${n.hijos.map(h => arbol(h, false)).join("")}</ul>` : "") + "</li>";
    return raiz ? `<ul>${li}</ul>` : li;
  }

  /* Líneas de acumulación (2026-12-07): la misma gráfica del expediente (nucleo/plantilla.html), en el estilo del sitio.
     Cada negocio (emisora + línea de eventos.csv) es una línea que nace con su primer movimiento y termina si el
     grupo sale de él; cada movimiento es una estación con su forma. */
  const FORMAS = { crea: "Crea (inversión propia)", compra: "Compra una empresa o negocio", compra_minoritarios: "Compra la parte de sus socios",
    asociacion: "Se asocia con otro capital", vende: "Vende", cierra: "Cierra o suspende", reorganiza: "Reorganiza dentro del grupo", coloca: "Coloca acciones en bolsa" };
  function marcaLA(x, y, f, fuera, ext, titulo) {
    const c = ext ? "var(--ext)" : "var(--tinta)";
    const t = { crea: "o", compra: "*", compra_minoritarios: "*", asociacion: "d", vende: "x", cierra: "s", reorganiza: ".", coloca: "t" }[f] || ".";
    let g = "";
    if (t === "o") g += `<circle cx="${x}" cy="${y}" r="5" fill="var(--papel)" stroke="${c}" stroke-width="2"/>`;
    if (t === "*") g += `<circle cx="${x}" cy="${y}" r="5.5" fill="${c}"/>`;
    if (t === "d") g += `<path d="M${x},${y - 6}L${x + 6},${y}L${x},${y + 6}L${x - 6},${y}Z" fill="${c}"/>`;
    if (t === "x") g += `<path d="M${x - 5},${y - 5}L${x + 5},${y + 5}M${x + 5},${y - 5}L${x - 5},${y + 5}" stroke="${c}" stroke-width="2.5"/>`;
    if (t === "s") g += `<rect x="${x - 4.5}" y="${y - 4.5}" width="9" height="9" fill="${c}"/>`;
    if (t === ".") g += `<circle cx="${x}" cy="${y}" r="3" fill="var(--tenue)"/>`;
    if (t === "t") g += `<path d="M${x},${y - 6}L${x + 6},${y + 5}L${x - 6},${y + 5}Z" fill="${c}"/>`;
    if (fuera) g += `<circle cx="${x}" cy="${y}" r="9.5" fill="none" stroke="var(--tinta)" stroke-width="1.5"/>`;
    return `<g class="la-estacion" tabindex="0">${titulo ? `<title>${esc(titulo)}</title>` : ""}${g}</g>`;
  }
  function leyendaLineas(ev) {
    const ico = (svg, w = 22) => `<svg width="${w}" height="22" viewBox="${-w / 2} -11 ${w} 22" aria-hidden="true">${svg}</svg>`;
    const formas = Object.keys(FORMAS).filter(f => ev.some(e => e.forma === f));
    return `<div class="la-leyenda">${formas.map(f => `<span>${ico(marcaLA(0, 0, f, false, false, ""))}${FORMAS[f]}</span>`).join("")}` +
      (ev.some(e => e.ext) ? `<span>${ico('<circle r="5.5" fill="var(--ext)"/>')}contraparte extranjera</span>` : "") +
      (ev.some(e => e.fuera) ? `<span>${ico('<circle r="9.5" fill="none" stroke="var(--tinta)" stroke-width="1.5"/>')}negocio fuera de México</span>` : "") +
      `<span>${ico('<line x1="-13" x2="13" stroke="var(--acento-g)" stroke-width="5" stroke-dasharray="2 5" opacity=".5"/>', 30)}sigue hasta hoy</span></div>`;
  }
  function lineasAcumulacion(ev, LN) {
    const hoy = Math.max(...ev.map(e => e.a)), a0 = Math.floor(Math.min(...ev.map(e => e.a)) / 10) * 10, a1 = hoy + 2;
    const W = 900, L = 250, R = 14, T = 22, rh = 30, emis = [...new Set(LN.map(l => l.em))], varias = emis.length > 1;
    const alto = T + LN.length * rh + (varias ? emis.length * 22 : 0) + 10;
    const X = a => (L + (a - a0) / (a1 - a0) * (W - L - R)).toFixed(1);
    let h = "";
    for (let a = Math.ceil(a0 / 10) * 10; a <= a1; a += 10)
      h += `<line class="la-reja" x1="${X(a)}" x2="${X(a)}" y1="${T - 6}" y2="${alto - 10}"/><text class="la-eje" x="${X(a)}" y="12" text-anchor="middle">${a}</text>`;
    let y = T, previa = null;
    LN.forEach(l => {
      if (varias && l.em !== previa) { y += 22; h += `<text class="la-emisora" x="4" y="${y - 6}">${esc(l.nombre)}</text>`; previa = l.em; }
      const yc = y + rh / 2, fin = l.fin || hoy;
      h += `<text class="la-negocio" x="${L - 10}" y="${yc + 4}" text-anchor="end">${esc(l.linea)}</text>`;
      h += `<line x1="${X(l.inicio)}" x2="${X(fin)}" y1="${yc}" y2="${yc}" stroke="var(--acento-g)" stroke-width="5" stroke-linecap="round" opacity=".85"/>`;
      if (!l.fin) h += `<line x1="${X(fin)}" x2="${X(a1)}" y1="${yc}" y2="${yc}" stroke="var(--acento-g)" stroke-width="5" stroke-dasharray="2 5" opacity=".5"/>`;
      const usados = {};
      ev.filter(e => e.em === l.em && e.linea === l.linea).forEach(e => {
        const n = usados[e.a] = (usados[e.a] || 0) + 1;
        const tit = `${e.a} · ${FORMAS[e.forma] || e.forma} · ${e.t}${e.fuera ? " (" + e.lugar + ")" : ""}\n${e.d}` +
          (e.cp ? `\nContraparte: ${e.cp}${e.cpais ? " (" + e.cpais + ")" : ""}` : "") + (e.monto ? `\nMonto: ${e.monto}` : "") + `\nFuente: ${e.fuente}`;
        h += marcaLA(+X(e.a) + (n - 1) * 7, yc, e.forma, e.fuera, e.ext, tit);
      });
      y += rh;
    });
    return `<div class="la-marco"><svg class="la-svg" viewBox="0 0 ${W} ${alto}" role="img" aria-label="Líneas de acumulación: cada negocio del grupo en el tiempo, con sus compras, ventas, creaciones y asociaciones">${h}</svg></div>`;
  }
  function listaMovimientos(ev) {
    const fila = e => `<li class="lt-${e.tipo}"><span class="lt-anio">${e.a}</span><b>${esc(e.t)}</b><span class="lt-lugar">${esc(e.lugar)}</span><p>${esc(e.d)}${e.monto ? ` <span class="lt-monto">${esc(e.monto)}</span>` : ""}</p></li>`;
    return `<details class="lt-mas"><summary>Ver los ${ev.length} movimientos</summary><ol class="lt-lista">${ev.map(fila).join("")}</ol></details>`;
  }

  function lineaTiempo(ev) {
    const a0 = Math.min(...ev.map(e => e.a)) - 3, a1 = Math.max(...ev.map(e => e.a)) + 3, pos = a => ((a - a0) / (a1 - a0) * 100).toFixed(2) + "%";
    let h = '<div class="lt-eje">';
    for (let a = Math.ceil(a0 / 10) * 10; a <= a1; a += 10) h += `<span class="lt-decada" style="left:${pos(a)}">${a}</span>`;
    ev.forEach(e => h += `<span class="lt-marca lt-${e.tipo}" style="left:${pos(e.a)}" title="${e.a} · ${esc(e.t)}"></span>`);
    const fila = e => `<li class="lt-${e.tipo}"><span class="lt-anio">${e.a}</span><b>${esc(e.t)}</b><span class="lt-lugar">${esc(e.lugar)}</span><p>${esc(e.d)}${e.monto ? ` <span class="lt-monto">${esc(e.monto)}</span>` : ""}</p></li>`;
    const corte = 12;
    h += `</div><ol class="lt-lista">${ev.slice(0, corte).map(fila).join("")}</ol>`;
    if (ev.length > corte) h += `<details class="lt-mas"><summary>Ver los ${ev.length - corte} movimientos restantes</summary><ol class="lt-lista">${ev.slice(corte).map(fila).join("")}</ol></details>`;
    return h;
  }

  /* Qué hace cada sociedad: tabla filtrable por circuito, con buscador. Sale sola de subsidiarias_circuitos.csv. */
  const ORDEN_CIRC = ["productivo", "mercantil", "dinerario", "cultural", "interno", "tenencia"];
  const CONF = { alta: "dicho en un informe", media: "actividad en un informe; circuito deducido", baja: "solo por el nombre" };
  function tablaSociedades(subs, carpeta) {
    const cuenta = {};
    subs.forEach(s => cuenta[s.c] = (cuenta[s.c] || 0) + 1);
    const circs = Object.keys(cuenta).sort((a, b) => ((ORDEN_CIRC.indexOf(a) + 1) || 99) - ((ORDEN_CIRC.indexOf(b) + 1) || 99) || a.localeCompare(b));
    const vigente = e => !e || /^vigente|^\?$/.test(e);
    const fila = s => `<tr data-c="${esc(s.c)}" data-txt="${esc((s.n + " " + s.act + " " + s.rama + " " + s.p).toLowerCase())}">
        <th>${esc(s.n)}${s.rama ? `<small>${esc(s.rama)}</small>` : ""}</th>
        <td class="so-act">${esc(s.act) || "<span class=\"so-vacio\">sin descripción</span>"}${!vigente(s.e) ? ` <span class="so-estado">${esc(s.e)}</span>` : ""}</td>
        <td class="so-circ">${esc(s.c)}</td><td>${esc(s.p)}</td>
        <td class="so-conf so-${esc(s.conf)}" title="${esc(CONF[s.conf] || "")}${s.ev ? " · " + esc(s.ev) : ""}">${esc(s.conf)}</td></tr>`;
    return `<div class="sociedades-tabla">
      <h3>Qué hace cada sociedad</h3>
      <div class="so-controles" role="group" aria-label="Filtrar por circuito">
        <button type="button" class="activo" data-f="">Todas <span>${subs.length}</span></button>
        ${circs.map(c => `<button type="button" data-f="${esc(c)}">${esc(c)} <span>${cuenta[c]}</span></button>`).join("")}
        <input type="search" placeholder="Buscar sociedad o actividad" aria-label="Buscar sociedad o actividad">
      </div>
      <div class="so-marco"><table class="so-tabla">
        <thead><tr><th>Sociedad</th><th>Qué hace</th><th>Circuito</th><th>País</th><th>Confianza</th></tr></thead>
        <tbody>${subs.map(fila).join("")}</tbody></table></div>
      <p class="fuente">${subs.length} sociedades, sin las sucursales ni los duplicados. Confianza: <b>alta</b>, la actividad la dice un informe anual o dictaminado; <b>media</b>, la actividad está en un informe pero el circuito es <em>inferencia</em>; <b>baja</b>, solo el nombre. Al pasar el cursor por la confianza se ve la evidencia. Fuente: <code>${esc(carpeta)}/subsidiarias/subsidiarias_circuitos.csv</code>.</p>
    </div>`;
  }
  function activarSociedades(cont) {
    let f = "", q = "";
    const filas = [...cont.querySelectorAll("tbody tr")];
    const aplicar = () => filas.forEach(tr => tr.hidden = (f && tr.dataset.c !== f) || (q && !tr.dataset.txt.includes(q)));
    cont.querySelectorAll("button[data-f]").forEach(b => b.addEventListener("click", () => {
      f = b.dataset.f;
      cont.querySelectorAll("button[data-f]").forEach(x => x.classList.toggle("activo", x === b));
      aplicar();
    }));
    cont.querySelector("input").addEventListener("input", e => { q = e.target.value.trim().toLowerCase(); aplicar(); });
  }

  function pendiente(d) {
    return `<section class="reticula pendiente-grupo"><div class="pg-texto"><p class="rotulo">En preparación</p>
      <p class="destacado">${esc(d.nota || "Esta investigación todavía no tiene cifras.")}</p>
      <p>Cuando el grupo pase por los ocho pasos del método con la plantilla común, esta página se llena sola con su cascada, sus medidas, su línea de tiempo y sus gráficas. Los textos se agregan en <code>grupos/${esc(id)}.json</code>.</p>
      <ol class="pasos-pend">${["Quién controla qué", "Subsidiarias por circuito", "Peso de bancos, seguros y pensiones", "Cuenta del excedente", "El circuito propio", "Flujos hacia la familia", "El grupo como sistema", "Estrategia de acumulación"].map((p, i) => `<li><span>${i + 1}</span>${p}</li>`).join("")}</ol></div></section>`;
  }

  function siguientes() {
    const lista = P.grupos().filter(x => !x.muestra), i = lista.findIndex(x => x.id === id);
    const sig = [lista[(i + 1) % lista.length], lista[(i + 2) % lista.length]].filter(x => x && x.id !== id);
    return sig.map((x, k) => `<a href="${P.enlaceGrupo(x)}" style="color:var(--c-${x.id})"><span>${k ? "Después" : "Siguiente"} · ${String(P.grupos().indexOf(x) + 1).padStart(2, "0")}${P.esPublicado(x) ? "" : " · " + esc(x.estado)}</span>${esc(x.nombre)}</a>`).join("") +
      `<a href="index.html#indice" class="sig-indice"><span>Todas</span>Índice de grupos</a>`;
  }
})();
