/* Glosario común. Cada término lleva:
   - llano: la explicación corta que aparece al pasar el cursor;
   - que: qué es, en palabras de todos los días;
   - informes: cómo aparece (o si no aparece) en los reportes y estados financieros;
   - tratamiento: la decisión de método que tomamos con él.
   En el HTML: <a class="termino" data-t="utilidad-neta">utilidad neta</a>
   En los textos de grupos/<id>.json: [[utilidad-neta|utilidad neta]] (lo convierte Glosario.marcar). */
(function () {
  const G = [
    // --- Las cuentas ---
    { id: "excedente-bruto", termino: "Excedente bruto", cat: "Las cuentas",
      llano: "Lo que queda de lo vendido después de pagar materias primas, energía y demás insumos.",
      que: "Lo que queda de las ventas después de pagar los insumos materiales: materias primas, energía, fletes, mantenimiento. De ahí se pagan los salarios, el desgaste del equipo, los intereses, los impuestos y la ganancia de los dueños.",
      informes: "No aparece en los informes con ese nombre. Lo calculamos a partir del estado de resultados y de la nota de costos y gastos.",
      tratamiento: "Es el punto de partida de la cuenta: «excedente bruto = 100», y todo lo demás se mide contra él." },
    { id: "salarios", termino: "Salarios", cat: "Las cuentas",
      llano: "Lo que la empresa paga a su propio personal, incluido el reparto de utilidades (PTU).",
      que: "Lo que la empresa paga a las personas que tiene en su nómina.",
      informes: "«Sueldos y salarios», «beneficios a los empleados» y PTU, en la nota de costos y gastos por naturaleza.",
      tratamiento: "Si la empresa presenta sus costos por función (costo de ventas, gastos de venta…), buscamos el renglón de personal en cada rubro. Cuando eso no es posible, lo advertimos: por eso la cifra de FEMSA no es del todo comparable." },
    { id: "trabajo-comprado", termino: "Trabajo comprado", cat: "Las cuentas",
      llano: "Trabajo que la empresa paga fuera de su nómina: contratistas, agentes, comisionistas.",
      que: "Trabajo que el grupo usa pero no tiene en nómina: contratistas en las minas, agentes que venden seguros, comisionistas que operan tiendas.",
      informes: "Aparece como «contratistas», «servicios de terceros», «comisiones a agentes» u «honorarios».",
      tratamiento: "Lo separamos de los gastos generales y lo ponemos junto a los salarios, porque también es trabajo. Sin esto, un grupo que subcontrata parecería pagar muy poco en salarios." },
    { id: "gastos-circulacion", termino: "Gastos de circulación", cat: "Las cuentas",
      llano: "Lo que cuesta vender y administrar, sin contar salarios.",
      que: "El costo de vender y administrar: publicidad, oficinas, sistemas, exploración y otros gastos que no son salarios ni insumos.",
      informes: "Gastos de venta, de administración y «otros gastos», sin la parte de personal.",
      tratamiento: "Las ganancias o pérdidas por valuar inversiones o por el tipo de cambio no van aquí: van más abajo, como «papeles». En Grupo México, por ejemplo, la exploración minera va dentro de estos gastos." },
    { id: "depreciacion", termino: "Depreciación", cat: "Las cuentas",
      llano: "El costo contable del desgaste de máquinas, edificios, minas y redes. No es un pago en efectivo.",
      que: "El desgaste de máquinas, edificios, minas, redes y concesiones, repartido a lo largo de los años que duran.",
      informes: "«Depreciación y amortización»; en minería también «agotamiento».",
      tratamiento: "La restamos antes del excedente de operación, porque reponer el equipo es condición para seguir produciendo. Algunas empresas no la separan (Profuturo) y entonces queda dentro de otros gastos." },
    { id: "excedente-operacion", termino: "Excedente de operación", cat: "Las cuentas",
      llano: "Lo que deja el negocio después de pagar insumos, trabajo, gastos y el desgaste del equipo.",
      que: "Lo que deja el negocio después de pagar insumos, salarios, trabajo comprado, gastos y el desgaste del equipo. De ahí cobran los acreedores, el Estado y los dueños.",
      informes: "Se parece a la «utilidad de operación» de los estados financieros, pero la armamos nosotros con los mismos conceptos para todas las empresas.",
      tratamiento: "Es la medida común para comparar grupos: casi todas las cifras de la portada son «de cada 100 pesos de excedente de operación»." },
    { id: "utilidad-neta", termino: "Utilidad neta", cat: "Las cuentas",
      llano: "La ganancia final: lo que queda después de pagar intereses e impuestos.",
      que: "La ganancia final de la empresa: lo que queda después de pagar también los intereses y los impuestos.",
      informes: "«Utilidad neta consolidada» o «utilidad del ejercicio», en el estado de resultados.",
      tratamiento: "Usamos la consolidada, que incluye la parte de los socios minoritarios. Cuando hablamos solo de la que corresponde al grupo, decimos «utilidad de la controladora»." },
    { id: "minoritarios", termino: "Minoritarios", cat: "Las cuentas",
      llano: "Socios de una filial que no son el grupo: por ejemplo, los accionistas de Southern Copper en Nueva York.",
      que: "Los otros dueños de una empresa del grupo: por ejemplo, el 11.1% de Southern Copper que cotiza en Nueva York y Lima.",
      informes: "«Participación no controladora».",
      tratamiento: "Sus dividendos van aparte de los que reciben los accionistas de la controladora, que es donde está la familia." },
    // --- A dónde va ---
    { id: "acreedores", termino: "Acreedores", cat: "A dónde va",
      llano: "Bancos y tenedores de bonos: a quienes la empresa les debe y les paga intereses.",
      que: "Quienes le prestaron dinero a la empresa (bancos, tenedores de bonos) y cobran intereses por ello.",
      informes: "«Gastos por intereses» y, del otro lado, «ingresos por intereses» o «productos financieros».",
      tratamiento: "Usamos el neto: intereses pagados menos intereses cobrados (en algunos grupos, también el resultado cambiario). Por eso en Grupo México, que tiene mucho efectivo guardado, la cifra es baja." },
    { id: "estado", termino: "Estado", cat: "A dónde va",
      llano: "Lo que el gobierno se lleva en impuestos sobre la ganancia, derechos y regalías.",
      que: "Lo que el gobierno se lleva del excedente: impuestos sobre la ganancia y, en minería, derechos y regalías.",
      informes: "«Impuestos a la utilidad» (ISR), «derechos» y regalías mineras; en Perú, impuesto especial a la minería.",
      tratamiento: "Sumamos los impuestos de la operación y los de la ganancia. No incluimos el IVA, que paga el consumidor." },
    { id: "dividendos", termino: "Dividendos", cat: "A dónde va",
      llano: "La parte de la ganancia que la empresa reparte en efectivo a sus dueños.",
      que: "La parte de la ganancia que la empresa reparte en efectivo entre sus accionistas.",
      informes: "«Dividendos pagados», en el estado de flujos de efectivo y en la nota de capital.",
      tratamiento: "Separamos los que van a los accionistas de la controladora de los que van a los minoritarios. Para saber cuánto llega a la familia, multiplicamos por su participación." },
    { id: "recompras", termino: "Recompras", cat: "A dónde va",
      llano: "Cuando la empresa compra sus propias acciones en la bolsa; la parte de quien no vende crece.",
      que: "Cuando la empresa usa su dinero para comprar sus propias acciones en la bolsa. Quedan menos acciones en manos del público y crece la parte de quien no vendió.",
      informes: "«Recompra de acciones» o «adquisición de acciones propias», en el estado de flujos.",
      tratamiento: "Las contamos netas: compras menos ventas de acciones propias." },
    { id: "retencion", termino: "Retención", cat: "A dónde va",
      llano: "Lo que queda de la ganancia después de dividendos y recompras: lo que el grupo guarda.",
      que: "Lo que el grupo guarda de su ganancia, después de dividendos y recompras, para invertir o acumular.",
      informes: "No aparece con ese nombre; en el balance se acumula en «utilidades retenidas».",
      tratamiento: "La calculamos como utilidad neta menos dividendos y recompras." },
    { id: "partes-relacionadas", termino: "Partes relacionadas", cat: "A dónde va",
      llano: "Empresas o personas ligadas a los dueños o directivos con las que la empresa hace negocios.",
      que: "Empresas o personas ligadas a los dueños o directivos con las que la empresa compra, vende o contrata.",
      informes: "Nota de «operaciones con partes relacionadas» de los estados financieros y sección 4.b de los reportes a la bolsa.",
      tratamiento: "De ahí salen los pagos a empresas privadas de la familia. Medimos lo que esas empresas cobran, no lo que ganan, porque su ganancia no es pública. Los pagos a otras empresas del mismo grupo no cuentan: son operaciones internas." },
    { id: "perimetro-familiar", termino: "Perímetro familiar", cat: "A dónde va",
      llano: "Las personas, holdings y fideicomisos por los que la familia controla el grupo.",
      que: "Las personas y vehículos (holdings, fideicomisos) por los que la familia controla el grupo.",
      informes: "Sección de accionistas de los reportes anuales y, cuando se publican, listas de asistencia a las asambleas.",
      tratamiento: "Separamos lo que la familia tiene a nombre propio de lo que los informes le atribuyen en cuentas de custodia." },
    // --- Circuitos y forma ---
    { id: "circuito", termino: "Circuito", cat: "Circuitos y formas",
      llano: "El camino que recorre el dinero dentro del grupo hasta volver con ganancia.",
      que: "El camino que recorre el dinero dentro de un negocio hasta volver con ganancia. Lo clasificamos por la mercancía con la que se obtiene el ingreso: productivo (producir), mercantil (comprar para vender), dinerario (prestar) y cultural (vender tiempo de pantalla o contenidos).",
      informes: "No aparece en los informes: es una clasificación nuestra, hecha sociedad por sociedad.",
      tratamiento: "Cada grupo tiene un circuito propio que lo distingue. Se busca primero en los documentos; el de un grupo no sirve de plantilla para otro." },
    { id: "brazo-financiero", termino: "Brazo financiero", cat: "Circuitos y formas",
      llano: "Las empresas del grupo que viven de prestar o administrar dinero: bancos, aseguradoras, afores.",
      que: "Las empresas del grupo cuyo negocio es el dinero: bancos, aseguradoras, administradoras de pensiones, financieras.",
      informes: "Información por segmentos de los reportes anuales.",
      tratamiento: "Medimos su peso por su parte en el excedente de operación y en la utilidad, su patrimonio, los dividendos que le pasa a la familia y el crédito que le da al resto del grupo. No por sus activos: los de un banco y los de una empresa no se suman (los activos van por separado)." },
    { id: "reservas", termino: "Reservas", cat: "Circuitos y formas",
      llano: "Dinero que una aseguradora o una administradora de pensiones debe apartar por ley para pagar lo que promete.",
      que: "Dinero que una aseguradora o una administradora de pensiones aparta para pagar los seguros y pensiones que promete. Mientras tanto, lo invierte.",
      informes: "«Reservas técnicas», en los estados financieros y en los reportes de solvencia a la CNSF.",
      tratamiento: "Seguimos en qué se invierten. En BAL, entre 78 y 97% está en deuda del gobierno." },
    { id: "renta", termino: "Renta", cat: "Circuitos y formas",
      llano: "Ganancia que no viene de trabajar ni producir más, sino de controlar algo escaso: un yacimiento, una marca, un buen local.",
      que: "Ganancia que no viene de producir más ni de trabajar más, sino de controlar algo escaso: un yacimiento rico, una concesión, una marca, un buen local.",
      informes: "No aparece con ese nombre. En los informes «renta» suele ser el arrendamiento (lo que se paga por un local), que es otra cosa.",
      tratamiento: "Hablamos de renta cuando el excedente crece por el precio o por la calidad del recurso y no por más producción: el cobre en Grupo México, la marca Coca-Cola y los locales en FEMSA." },
    { id: "financiarizacion", termino: "Financiarización", cat: "Circuitos y formas",
      llano: "Que las empresas ganen cada vez más con operaciones financieras y repartan más a sus accionistas en vez de invertir.",
      que: "Que las ganancias vengan cada vez más de operaciones financieras, o que las empresas repartan cada vez más a sus accionistas en lugar de invertir.",
      informes: "No es un renglón: se infiere de varias medidas (peso del brazo financiero, deuda, reparto, inversión).",
      tratamiento: "No la damos por supuesta. La medimos con las mismas cifras en todos los grupos y describimos la forma que toma en cada uno: «hacia abajo», «como acreedor», sin brazo financiero." },
    { id: "tasa-apropiacion", termino: "Tasa de apropiación", cat: "Circuitos y formas",
      llano: "Cuántos pesos de excedente obtiene la empresa por cada peso que paga en salarios.",
      que: "Cuántos pesos de excedente obtiene la empresa por cada peso que paga en salarios.",
      informes: "No aparece en los informes; la calculamos.",
      tratamiento: "No la llamamos tasa de plusvalía: cuando el ingreso es interés cobrado a hogares o renta de un yacimiento, el excedente no sale solo del trabajo de los empleados." },
    // --- Cómo acumula ---
    { id: "concentracion", termino: "Concentración", cat: "Cómo acumula",
      llano: "Crecer invirtiendo en lo propio: nuevas minas, plantas o tiendas.",
      que: "Crecer invirtiendo en lo propio: nuevas minas, plantas, tiendas o redes.",
      informes: "Inversión en activo fijo (capex), en el estado de flujos.",
      tratamiento: "Es la inversión que no compra empresas que ya existían." },
    { id: "centralizacion", termino: "Centralización", cat: "Cómo acumula",
      llano: "Crecer comprando empresas que ya existían o la parte de los socios.",
      que: "Crecer juntando capitales que ya existían: compras, fusiones, compra de la parte de los socios.",
      informes: "«Adquisición de subsidiarias» en el estado de flujos, y la historia de la emisora en los reportes anuales.",
      tratamiento: "Cada compra se registra con su contraparte y su país. Comprarle a un capital extranjero su parte de un negocio en México no es internacionalización." },
    // --- Reglas de lectura ---
    { id: "dato", termino: "Dato", cat: "Reglas de lectura",
      llano: "Lo que dice un documento público, con su fuente y su página.",
      que: "Lo que dice un documento público, con su fuente y su página.",
      informes: "Reportes a la bolsa, estados auditados, registros mercantiles, estadísticas oficiales.",
      tratamiento: "Cada cifra conserva su fuente; si no hay documento, no entra." },
    { id: "inferencia", termino: "Inferencia", cat: "Reglas de lectura",
      llano: "Lo que deducimos a partir de los datos. Siempre se marca.",
      que: "Lo que deducimos a partir de los datos.",
      informes: "No viene de los informes: es nuestra lectura.",
      tratamiento: "Se marca siempre como inferencia, para que se pueda discutir aparte de los datos." },
    { id: "pesos-nominales", termino: "Pesos nominales", cat: "Reglas de lectura",
      llano: "Pesos de cada año, sin descontar la inflación.",
      que: "Pesos de cada año, tal como los reportan las empresas, sin descontar la inflación.",
      informes: "Así vienen en los estados financieros.",
      tratamiento: "Las proporciones («de cada 100 pesos») no cambian con la inflación; las series largas en pesos sí la exageran." },
    { id: "periodo-comun", termino: "Periodo común", cat: "Reglas de lectura",
      llano: "2018–2025: los años en que comparamos a todos los grupos.",
      que: "Los años en que comparamos a todos los grupos: 2018–2025.",
      informes: "—",
      tratamiento: "Cada grupo se estudia en todos sus años, pero las comparaciones usan solo los años que comparten." }
  ];
  const porId = Object.fromEntries(G.map(e => [e.id, e]));
  const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  let pagina = "metodologia.html";

  /* [[id|texto]] → término consultable; el resto del texto se escapa */
  function marcar(texto) {
    return esc(texto).replace(/\[\[([a-z-]+)\|([^\]]+)\]\]/g, (m, id, t) => porId[id] ? `<a class="termino" data-t="${id}">${t}</a>` : t);
  }

  /* globo con la definición corta al pasar el cursor o al enfocar con el teclado */
  let globo;
  function activar(raiz = document) {
    raiz.querySelectorAll("a.termino[data-t]").forEach(a => {
      const e = porId[a.dataset.t]; if (!e) return;
      a.href = `${pagina}#g-${e.id}`;
      a.setAttribute("aria-describedby", "glosa");
      ["mouseenter", "focus"].forEach(ev => a.addEventListener(ev, () => mostrar(a, e)));
      ["mouseleave", "blur"].forEach(ev => a.addEventListener(ev, ocultar));
    });
  }
  function mostrar(a, e) {
    if (!globo) { globo = document.createElement("div"); globo.id = "glosa"; globo.className = "glosa"; globo.setAttribute("role", "tooltip"); document.body.appendChild(globo); }
    globo.innerHTML = `<b>${esc(e.termino)}</b>${esc(e.llano)}<span>Clic: ver en el glosario →</span>`;
    const r = a.getBoundingClientRect();
    globo.style.left = Math.max(8, Math.min(innerWidth - 328, r.left + scrollX)) + "px";
    globo.style.top = (r.bottom + scrollY + 8) + "px";
    globo.classList.add("visible");
  }
  function ocultar() { globo && globo.classList.remove("visible"); }

  /* glosario completo, por categoría (página de metodología) */
  function lista(el) {
    const cats = [...new Set(G.map(e => e.cat))];
    el.innerHTML = cats.map(c => `<h3 class="g-cat">${esc(c)}</h3><dl class="glosario">` +
      G.filter(e => e.cat === c).map(e => `<div id="g-${e.id}"><dt>${esc(e.termino)}</dt><dd class="g-que">${esc(e.que)}</dd>` +
        `<dd><span>En los informes</span>${esc(e.informes)}</dd><dd><span>Cómo lo tratamos</span>${esc(e.tratamiento)}</dd></div>`).join("") + "</dl>").join("");
  }

  window.Glosario = { entradas: G, marcar, activar, lista, set pagina(p) { pagina = p; } };
  document.addEventListener("DOMContentLoaded", () => activar());
})();
