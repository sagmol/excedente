/* Plataforma: registro de grupos, navegación que crece y utilidades.
   Lee window.EXCEDENTE (datos/indice.js, generado). No depende de cuántos grupos haya.

   Prueba de escala: agregar ?muestra=15 a cualquier URL suma grupos ficticios
   («Grupo de muestra 05»…) para ver cómo aguanta la composición. Nunca se publica con eso. */
(function () {
  const E = window.EXCEDENTE || { grupos: [], medidas: [] };
  const qs = new URLSearchParams(location.search);

  /* --- grupos de muestra (solo para probar la composición) --- */
  const nMuestra = Math.min(40, parseInt(qs.get("muestra") || "0", 10) || 0);
  if (nMuestra > E.grupos.length) {
    let semilla = 7;
    const azar = () => (semilla = (semilla * 9301 + 49297) % 233280) / 233280;
    for (let i = E.grupos.length + 1; i <= nMuestra; i++) {
      const n = String(i).padStart(2, "0"), med = {};
      E.medidas.forEach(m => med[m.id] = Math.round(azar() * (m.id === "inversion_pct_exc_oper" ? 140 : 70)));
      E.grupos.push({
        id: "muestra" + n, nombre: "Grupo de muestra " + n, sigla: "M" + n, familia: "ficticia", color: "#8a8a8a",
        orden: 100 + i, estado: "muestra", forma: "Datos ficticios", tesis: "Grupo ficticio para probar la composición con muchos grupos.",
        medidas: med, tiene_datos: true, muestra: true, forma_larga: "Circuito ficticio para probar el carrusel",
        circuito: { centro: ["muestra", n], nodos: [["Entrada", "ficticia"], ["Paso", "dos"], ["Paso", "tres"], ["Retorno", "ficticio"]], notas: [], salida: "ficticia", palabra: "muestra" }
      });
    }
  }

  const grupos = () => E.grupos.slice().sort((a, b) => (a.orden || 99) - (b.orden || 99));
  const grupo = id => E.grupos.find(g => g.id === id);
  const esPublicado = g => g.estado === "publicado";

  /* colores de grupo como variables CSS: --c-<id> */
  const estilo = document.createElement("style");
  estilo.textContent = ":root{" + E.grupos.map(g => `--c-${g.id}:${g.color || "#777"};`).join("") + "}";
  document.head.appendChild(estilo);

  const fmtPct = v => v == null ? "s/d" : (v > 0 && v < 1 ? "<1%" : Math.round(v) + "%");
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* --- enlaces: cada propuesta dice dónde está la plantilla de grupo --- */
  let rutas = { grupo: "grupo.html", inicio: "index.html", metodo: "metodologia.html", mapas: "mapas.html", dentro: "dentro.html" };
  const enlaceGrupo = g => g.muestra ? "#" : `${rutas.grupo}?g=${encodeURIComponent(g.id)}${nMuestra ? "&muestra=" + nMuestra : ""}`;
  const estadoTexto = g => g.muestra ? "muestra" : g.estado === "publicado" ? "" : g.estado;

  /* --- navegación ---
     Hasta `maxEnLinea` grupos: van en la barra, uno por uno.
     Más que eso: un solo botón «Grupos (n)» que abre el índice completo. */
  function navegacion(el, op = {}) {
    rutas = Object.assign(rutas, op.rutas || {});
    const lista = grupos(), max = op.maxEnLinea ?? 4, actual = op.actual;
    const aIni = `<a href="${rutas.inicio}"${op.enInicio ? ' aria-current="page"' : ""}>Inicio</a>`;
    const aMap = `<a href="${rutas.mapas}"${op.enMapas ? ' aria-current="page"' : ""}>Mapas del dinero</a>`;
    const aDen = `<a href="${rutas.dentro}"${op.enDentro ? ' aria-current="page"' : ""}>Dentro de los grupos</a>`;
    const aMet = `<a href="${rutas.metodo}"${op.enMetodo ? ' aria-current="page"' : ""}>Metodología y fuentes</a>`;
    let medio;
    if (lista.length <= max) {
      medio = lista.map(g => `<a href="${enlaceGrupo(g)}" class="n-grupo${esPublicado(g) ? "" : " n-pendiente"}" style="--cg:var(--c-${g.id})"${g.id === actual ? ' aria-current="page"' : ""}${esPublicado(g) ? "" : ` title="${esc(estadoTexto(g))}"`}>${esc(g.nombre)}</a>`).join("");
    } else {
      const g0 = actual ? grupo(actual) : null;
      medio = (g0 ? `<a href="${enlaceGrupo(g0)}" class="n-grupo" style="--cg:var(--c-${g0.id})" aria-current="page">${esc(g0.nombre)}</a>` : "") +
        `<details class="nav-grupos"><summary>Grupos <span class="n-cuenta">${lista.length}</span></summary>` +
        `<div class="panel-grupos" role="list">${indiceGrupos(lista, actual)}</div></details>`;
    }
    el.innerHTML = aIni + medio + aMap + aDen + aMet;
    // cerrar el panel al hacer clic fuera o con Escape
    const d = el.querySelector(".nav-grupos");
    if (d) {
      document.addEventListener("click", e => { if (!d.contains(e.target)) d.open = false; });
      document.addEventListener("keydown", e => { if (e.key === "Escape") d.open = false; });
    }
  }

  function indiceGrupos(lista, actual) {
    return lista.map((g, i) => `<a role="listitem" href="${enlaceGrupo(g)}" class="pg${esPublicado(g) ? "" : " pg-pendiente"}" style="--cg:var(--c-${g.id})"${g.id === actual ? ' aria-current="page"' : ""}>` +
      `<span class="pg-num">${String(i + 1).padStart(2, "0")}</span><span class="pg-nombre">${esc(g.nombre)}</span>` +
      `<span class="pg-forma">${esc(g.forma || "")}</span>${estadoTexto(g) ? `<span class="pg-estado">${esc(estadoTexto(g))}</span>` : ""}</a>`).join("");
  }

  function avisoMuestra() {
    if (!nMuestra) return;
    const d = document.createElement("div");
    d.className = "aviso-muestra";
    d.textContent = `Prueba de escala: ${nMuestra} grupos. Los «grupos de muestra» son ficticios y solo sirven para ver la composición.`;
    document.body.prepend(d);
  }
  document.addEventListener("DOMContentLoaded", avisoMuestra);

  window.Plataforma = { E, grupos, grupo, esPublicado, navegacion, indiceGrupos, enlaceGrupo, estadoTexto, fmtPct, esc, nMuestra,
    set rutas(r) { rutas = Object.assign(rutas, r); } };
})();
