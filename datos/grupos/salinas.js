/* Generado por herramientas/construir_datos.py. No editar a mano. */
(window.EXCEDENTE_PAGINAS = window.EXCEDENTE_PAGINAS || {})["salinas"] = {
 "id": "salinas",
 "carpeta": "08_grupo_salinas",
 "clave": "Salinas",
 "nombre": "Grupo Salinas",
 "sigla": "GS",
 "familia": "Salinas Pliego",
 "color": "#c0143c",
 "orden": 3,
 "estado": "publicado",
 "actualizado": "2026-12-01",
 "fuente_sintesis": "08_grupo_salinas/SINTESIS.md",
 "forma": "Financiarización «hacia abajo»",
 "forma_larga": "Crédito caro a los hogares que depositan en el mismo banco",
 "titulo": "El crédito a los hogares",
 "tesis": "Un sistema para cobrar intereses a los hogares de bajos ingresos. La tienda es el canal; el banco, el centro; las remesas, la materia prima.",
 "cifra": {
  "valor": "54%",
  "unidad": "tasa promedio del crédito personal",
  "texto": "Banco Azteca (sistema: 40.5%). Da 83% de los créditos personales del país.",
  "tipo": "dato"
 },
 "portada": {
  "resumen": "Entre 55% y 64% del excedente bruto de Elektra sale del crédito a hogares; vender mercancía aporta 13–15%. Banco Azteca da 83% de los créditos personales del país, a una tasa promedio de 54% (sistema: 40.5%), y se fondea con los depósitos de sus propios clientes, muchos de ellos receptores de remesas."
 },
 "circuito": {
  "centro": [
   "hacia",
   "abajo"
  ],
  "nodos": [
   [
    "Remesas, salarios",
    "y transferencias"
   ],
   [
    "Depósitos en",
    "Banco Azteca"
   ],
   [
    "Crédito a los",
    "mismos hogares"
   ],
   [
    "Interés a 54%",
    "promedio"
   ]
  ],
  "notas": [
   "240,847 mdp en 2025",
   "cartera 208,486 mdp",
   "55–64% del excedente bruto de Elektra",
   ""
  ],
  "salida": "recompras → salida de bolsa",
  "palabra": "crédito a hogares"
 },
 "bajada": "Grupo Salinas no es una empresa: es el conjunto de sociedades que controla Ricardo B. Salinas Pliego con su familia. Su centro es un banco dentro de una cadena de tiendas, que presta caro a los mismos hogares que depositan en él.",
 "ficha": [
  {
   "dt": "Elektra, familia",
   "dd": "73.9",
   "sufijo": "%",
   "p": "directamente (Refinitiv, 2024)"
  },
  {
   "dt": "Negocio financiero",
   "dd": "41",
   "sufijo": "%",
   "p": "de la utilidad de operación de Elektra (2018–2025)"
  },
  {
   "dt": "Créditos personales",
   "dd": "83",
   "sufijo": "%",
   "p": "de los otorgados en el país, por Banco Azteca"
  },
  {
   "dt": "Recompras, 2016–2025",
   "dd": "19,750",
   "p": "millones de pesos, contra 8,803 de dividendos"
  }
 ],
 "secciones": {
  "respuesta": [
   {
    "t": "Un sistema para cobrar intereses a los hogares de bajos ingresos.",
    "d": "La tienda es el canal, el banco es el centro y las remesas son la materia prima. El 55–64% del excedente bruto de Elektra sale del crédito a hogares; vender mercancía aporta 13–15%."
   },
   {
    "t": "El dinero para prestar viene de sus propios clientes.",
    "d": "Banco Azteca capta más de lo que presta. Esos depósitos entran en buena parte por las remesas que pagan sus tiendas: casi la mitad de las remesas que llegan a México en número de operaciones y 27% en monto."
   },
   {
    "t": "Es una financiarización «hacia abajo».",
    "d": "Un grupo comercial que se vuelve financiero para apropiarse de una parte de los salarios, las remesas y las transferencias de sus clientes."
   },
   {
    "t": "TV Azteca y Totalplay no generan excedente para la familia: lo consumen.",
    "d": "TV Azteca entrega a sus acreedores 44% de su excedente y pierde dinero en 5 de 9 años. Totalplay construyó su red de fibra con deuda (de 10.5 a 55.4 mil millones)."
   },
   {
    "t": "La familia recibe por Elektra, y más por recompras que por dividendos.",
    "d": "Entre 2016 y 2025 Elektra devolvió 28,553 millones: 8,803 en dividendos y 19,750 en recompras netas, 77% de su utilidad neta. Las recompras prepararon la salida de bolsa (2025–2026)."
   }
  ],
  "control": {
   "destacado": "No hay una holding que cotice. Cada empresa cuelga de la familia por un camino distinto.",
   "texto": [
    "Elektra tiene 35.85% de CASA en acciones sin voto. Por eso Refinitiv pone a Elektra como holding y cuelga de ella a TV Azteca, pero es una participación económica, no de control. De aquí salió la regla del paso 1: delimitar el grupo con los informes, no con Refinitiv."
   ],
   "arbol": {
    "nombre": "Familia Salinas Pliego",
    "tipo": "familia",
    "hijos": [
     {
      "nombre": "Grupo Elektra",
      "tipo": "grupo",
      "pct": "73.9%",
      "nota": "directo (Refinitiv, 2024); salida de bolsa 2025–2026",
      "hijos": [
       {
        "nombre": "Banco Azteca"
       },
       {
        "nombre": "Tiendas Elektra e Italika"
       },
       {
        "nombre": "Purpose Financial, EUA"
       },
       {
        "nombre": "Nueva Elektra del Milenio",
        "nota": "remesas; bonos garantizados con remesas futuras"
       }
      ]
     },
     {
      "nombre": "TV Azteca",
      "tipo": "grupo",
      "nota": "vía Comunicaciones Avanzadas (CASA); concurso mercantil en 2026"
     },
     {
      "nombre": "Totalplay",
      "tipo": "grupo",
      "nota": "vía Corporación RBS y Carey Propco Investments (España); hoy fideicomisos F/1402 y F/1410"
     }
    ]
   },
   "pie": "Fuente: informes anuales de Elektra, TV Azteca y Totalplay."
  },
  "circuitos": {
   "titulo": "La tienda se volvió un canal de crédito",
   "destacado": "En 2002 el 69% de las ventas de mercancía de Elektra eran a crédito en abonos semanales. Banco Azteca, abierto ese año, formalizó ese circuito.",
   "texto": [
    "El negocio financiero genera 41% de la utilidad de operación de Elektra en 2018–2025 (53% en 2025). Las comisiones y servicios, donde entran las remesas, ya superan al comercio."
   ],
   "grafica": "auto_destinos"
  },
  "circuito_propio": {
   "titulo": "Remesa → depósito → crédito → interés",
   "antes_despues": {
    "antes": "2.6%",
    "despues": "6.4%",
    "texto": "morosidad de Banco Azteca, 2016 → 2025. Cuatro de cada cinco préstamos personales del país los da Azteca, por menos de la mitad del monto promedio y a una tasa 13.5 puntos más alta que el sistema."
   },
   "graficas": [
    "auto_renta"
   ],
   "texto": [
    "Un banco individual puede captar más de lo que presta si sus clientes reciben ahí pagos que nacen fuera: remesas, salarios y programas sociales. La diferencia la coloca en bonos del gobierno. Los bonos de Nueva Elektra del Milenio son una bursatilización de remesas futuras: los salarios de los migrantes son la garantía de una deuda internacional."
   ],
   "inferencia": "cuánto de las remesas se queda como depósito en Banco Azteca no lo publica nadie: el enlace está documentado en el mecanismo, no en el monto.",
   "donde": {
    "titulo": "Dónde ocurre: la tienda, el banco y la fibra",
    "items": [
     [
      "Tiendas Elektra",
      "El mostrador del circuito. En la misma tienda se venden refrigeradores, motos y celulares, se cobran remesas y está la sucursal de Banco Azteca. En 2025 el banco le pagó a la parte comercial 26,664 millones de pesos por ofrecer crédito y depósitos en las tiendas, por la renta del espacio y por custodiar las prendas empeñadas."
     ],
     [
      "Banco Azteca",
      "Capta los depósitos de los mismos clientes y les presta en préstamos chicos y caros. Es el centro del grupo: el crédito a hogares da 55 a 64 de cada 100 pesos del excedente bruto de Elektra."
     ],
     [
      "Italika",
      "Motocicletas que el grupo ensambla y vende a crédito en sus tiendas. Es de lo poco productivo del grupo."
     ],
     [
      "Purpose Financial",
      "Crédito de consumo en Estados Unidos, dentro de Elektra."
     ],
     [
      "Totalplay",
      "Red de fibra óptica: internet, televisión de paga y telefonía. Es donde va la inversión: 107,409 millones de pesos en activo fijo en 2018–2025, casi dos tercios de lo que invirtieron Elektra y Totalplay juntas. Se pagó con deuda, que pasó de 10.5 a 55.4 mil millones, y perdió dinero en 7 de 8 años."
     ],
     [
      "TV Azteca",
      "Canales de televisión y contenidos. No entra en la serie de inversión."
     ]
    ],
    "pie": "Fuentes: reportes anuales de Elektra y Totalplay; flujos_partes_relacionadas.csv y acumulacion/flujos_inversion.csv del expediente de Salinas."
   }
  },
  "familia": {
   "cifra": {
    "valor": "19,750",
    "unidad": "millones de pesos en recompras netas, 2016–2025"
   },
   "destacado": "contra 8,803 de dividendos. Las recompras prepararon la salida de bolsa. Que además subieran la parte de la familia sin que pusiera dinero es hipótesis: falta la serie de su tenencia.",
   "tabla": {
    "caption": "Canales, 2016–2025, millones de pesos",
    "filas": [
     [
      "Dividendos (≈74% a la familia)",
      "8,803"
     ],
     [
      "Recompras netas",
      "19,750"
     ],
     [
      "Pagos de Elektra a empresas privadas de la familia (piso, 2017–2025)",
      "14,491"
     ],
     [
      "Aparte, no es canal hacia la familia: pagos de Elektra a TV Azteca y Totalplay (operación dentro del grupo)",
      "18,820"
     ]
    ]
   },
   "grafica": "auto_familia",
   "pregunta": {
    "titulo": "El dinero también sube dentro del grupo",
    "texto": [
     "Nueva Elektra del Milenio ganó 3,802 millones en 2019–2025 y le pagó a Grupo Elektra 13,883 en dividendos. Que esos dividendos financiaran las recompras es una <em>inferencia</em>, no un dato."
    ]
   }
  },
  "financiarizacion": {
   "destacado": "La financiarización ocurre dentro de la empresa y sobre el consumo popular.",
   "texto": [
    "No es una empresa productiva que deja de invertir: es un comerciante que descubrió que el crédito rinde más que la mercancía. El reparto no viene de dejar de invertir, y el destino final de las recompras no fue un mercado de accionistas dispersos sino la salida de bolsa: devolverle a la familia el control total."
   ]
  },
  "huecos": [
   "Cuánto de las remesas se queda como depósito en Banco Azteca.",
   "El renglón «Operación» de Elektra, el gasto que más crece y no se desglosa.",
   "Qué parte de la remuneración a consejeros y directivos recibe la familia.",
   "De dónde salió el dinero de Carey Propco para Totalplay.",
   "TV Azteca después de 2022: no hay estados."
  ],
  "fuentes": {
   "documentos": [
    {
     "tipo": "foto",
     "imagen": "imagenes/salinas_elektra_banamex.jpg",
     "pie": "El antiguo edificio del Banco Nacional de México en el centro de Aguascalientes (fachada fechada en 1906), hoy ocupado por una tienda Elektra y una sucursal de Banco Azteca. Julio de 2019.",
     "nota": "Foto: Luis Alvaz, vía Wikimedia Commons, CC BY-SA 4.0"
    },
    {
     "tipo": "facsimil",
     "pie": "Reporte de servicio del bono de remesas de Nueva Elektra del Milenio.",
     "nota": "Documento público · reproducir página"
    }
   ],
   "tabla": [
    [
     "Peso del banco",
     "Nueve informes anuales de Elektra",
     "serie_negocio_financiero.csv"
    ],
    [
     "Cuenta del excedente",
     "Estados de Elektra, TV Azteca y Totalplay",
     "cuenta_excedente/"
    ],
    [
     "Circuito del banco y las remesas",
     "Banxico, NEM, reportes del bono",
     "serie_circuito_banco.csv"
    ],
    [
     "Familia",
     "Dividendos, recompras y partes relacionadas",
     "elektra_dividendos_recompras.csv"
    ]
   ]
  }
 },
 "canal": {
  "titulo": "Recompras → salida de bolsa",
  "texto": "Elektra recompró 19,750 millones y pagó 8,803 de dividendos en 2016–2025. Que las recompras subieran la parte de la familia sin que pusiera dinero es hipótesis."
 },
 "explicacion": [
  "Muchas familias de ingresos bajos cobran en una tienda Elektra las remesas que les mandan sus parientes desde Estados Unidos. Una parte de ese dinero se queda depositada en Banco Azteca, que está dentro de la misma tienda.",
  "El banco les presta ese dinero a los mismos hogares, en préstamos chicos y caros: 54% de interés promedio al año, cuando el promedio de los bancos es 40.5%. Azteca da cuatro de cada cinco préstamos personales que se otorgan en el país.",
  "Por eso, de cada 100 pesos de [[excedente-bruto|excedente bruto]] de Elektra (lo que le queda después de pagar la mercancía y los demás insumos), entre 55 y 64 vienen de los intereses que cobra a esos hogares. Vender refrigeradores, motos y celulares aporta solo 13 a 15."
 ],
 "medidas": {
  "brazo_pct_exc_oper": 41.0,
  "salarios_pct_bruto": 34.3,
  "acreedores_pct_exc_oper": 48.0,
  "estado_pct_exc_oper": 20.3,
  "pagos_familia_pct_exc_oper": 13.2,
  "inversion_pct_exc_oper": 148.7,
  "reparto_pct_un": null
 },
 "cascada": {
  "pasos": [
   {
    "t": "Excedente bruto",
    "v": 100.0,
    "total": true,
    "mdp": 664180
   },
   {
    "t": "Salarios",
    "v": -34.3,
    "estado": false,
    "mdp": -228010
   },
   {
    "t": "Gastos de circulación y otros",
    "v": -40.9,
    "estado": false,
    "mdp": -271384
   },
   {
    "t": "Estado: derechos y contribuciones",
    "v": -0.7,
    "estado": true,
    "mdp": -4920
   },
   {
    "t": "Depreciación",
    "v": -9.7,
    "mdp": -64617
   },
   {
    "t": "Excedente de operación",
    "v": 14.3,
    "total": true,
    "mdp": 95249
   },
   {
    "t": "Acreedores, neto",
    "v": -3.8,
    "estado": false,
    "mdp": -24979
   },
   {
    "t": "Asociadas y papeles",
    "v": -2.0,
    "estado": false,
    "mdp": -13375
   },
   {
    "t": "Estado: impuestos a la utilidad",
    "v": -6.1,
    "estado": true,
    "mdp": -40509
   },
   {
    "t": "Utilidad neta",
    "v": 2.5,
    "total": true,
    "mdp": 16386
   },
   {
    "t": "Dividendos a los accionistas de la controladora",
    "v": -1.1,
    "mdp": -7463
   },
   {
    "t": "Recompras",
    "v": -2.4,
    "mdp": -15880
   },
   {
    "t": "Retención",
    "v": -1.0,
    "total": true,
    "mdp": -6957
   }
  ],
  "emisoras": [
   "Elektra"
  ],
  "notas": [
   "Pagos a empresas privadas de la familia: 12,564 millones, ya incluidos en los gastos de operación.",
   "TVAzteca no entra: su cuenta no separa el excedente bruto",
   "Totalplay no entra: su cuenta no separa el excedente bruto",
   "El excedente bruto de Elektra incluye su negocio financiero; la cascada no lo separa."
  ],
  "archivo": "sistema/cascada_homogenea.csv",
  "resumen": {
   "bruto": 664180,
   "salarios_pct": 34.3,
   "acreedores_pct": 3.8,
   "estado_pct": 6.8,
   "un_pct": 2.5
  }
 },
 "eventos": [
  {
   "a": 1993,
   "t": "Canales 7 y 13 (Imevisión)",
   "d": "Un grupo encabezado por Ricardo Salinas Pliego paga al gobierno unos 642 millones de dólares en la privatización",
   "lugar": "México",
   "tipo": "estado",
   "forma": "compra",
   "monto": "642 USD",
   "dato": "dato",
   "em": "TVAzteca",
   "linea": "Televisión abierta",
   "termina": "",
   "fuera": false,
   "ext": false,
   "cp": "Gobierno Mexicano",
   "cpais": "México",
   "fuente": "TV Azteca informe anual 2022, p.36"
  },
  {
   "a": 1996,
   "t": "CASA (controladora de TV Azteca)",
   "d": "Grupo Elektra adquiere 35.85% de CASA capitalizando cuentas por cobrar",
   "lugar": "México",
   "tipo": "otro",
   "forma": "reorganiza",
   "monto": "",
   "dato": "dato",
   "em": "Elektra",
   "linea": "Tenencia en CASA",
   "termina": "",
   "fuera": false,
   "ext": false,
   "cp": "",
   "cpais": "",
   "fuente": "Elektra informe anual 2008, p.103 (nota 7, inversiones en acciones)"
  },
  {
   "a": 1997,
   "t": "Elektra en Centroamérica y el Caribe",
   "d": "Primeras tiendas fuera de México: Guatemala, El Salvador, Honduras y República Dominicana",
   "lugar": "Guatemala, El Salvador, Honduras y República Dominicana",
   "tipo": "otro",
   "forma": "crea",
   "monto": "",
   "dato": "dato",
   "em": "Elektra",
   "linea": "Tiendas fuera de México",
   "termina": "",
   "fuera": true,
   "ext": false,
   "cp": "",
   "cpais": "",
   "fuente": "Elektra RA 2025, pp.58-61 (evolución de la emisora y subsidiarias)"
  },
  {
   "a": 1998,
   "t": "Elektra Perú",
   "d": "Inicia operaciones comerciales en Perú",
   "lugar": "Perú",
   "tipo": "otro",
   "forma": "crea",
   "monto": "",
   "dato": "dato",
   "em": "Elektra",
   "linea": "Tiendas fuera de México",
   "termina": "",
   "fuera": true,
   "ext": false,
   "cp": "",
   "cpais": "",
   "fuente": "Elektra RA 2025, pp.58-61 (evolución de la emisora y subsidiarias)"
  },
  {
   "a": 1999,
   "t": "Grupo SyR (Salinas y Rocha)",
   "d": "Elektra gana la subasta de Grupo SyR, cuya principal subsidiaria era Salinas y Rocha; consolida sus 86 tiendas",
   "lugar": "México",
   "tipo": "compra",
   "forma": "compra",
   "monto": "",
   "dato": "dato",
   "em": "Elektra",
   "linea": "Tiendas en México",
   "termina": "",
   "fuera": false,
   "ext": false,
   "cp": "sindicato de bancos accionista mayoritario y accionistas individuales",
   "cpais": "",
   "fuente": "Elektra informe anual 2005, sección Salinas y Rocha (adquisición de Grupo SyR)"
  },
  {
   "a": 1999,
   "t": "Diez tiendas departamentales de Salinas y Rocha",
   "d": "Vende a Liverpool diez tiendas departamentales de Salinas y Rocha",
   "lugar": "México",
   "tipo": "venta",
   "forma": "vende",
   "monto": "",
   "dato": "dato",
   "em": "Elektra",
   "linea": "Tiendas en México",
   "termina": "",
   "fuera": false,
   "ext": false,
   "cp": "El Puerto de Liverpool",
   "cpais": "México",
   "fuente": "Elektra informe anual 2005, sección Salinas y Rocha (adquisición de Grupo SyR)"
  },
  {
   "a": 2000,
   "t": "Grupo Elektra (fusión con Grupo SyR)",
   "d": "Fusión de Grupo Elektra con Grupo SyR, que subsiste con el nombre de Grupo Elektra",
   "lugar": "México",
   "tipo": "otro",
   "forma": "reorganiza",
   "monto": "",
   "dato": "dato",
   "em": "Elektra",
   "linea": "Tiendas en México",
   "termina": "",
   "fuera": false,
   "ext": false,
   "cp": "",
   "cpais": "",
   "fuente": "Elektra RA 2025, pp.58-61 (evolución de la emisora y subsidiarias)"
  },
  {
   "a": 2002,
   "t": "Banco Azteca",
   "d": "Constitución e inicio de operaciones de Banco Azteca",
   "lugar": "México",
   "tipo": "otro",
   "forma": "crea",
   "monto": "",
   "dato": "dato",
   "em": "Elektra",
   "linea": "Banca y crédito en México",
   "termina": "",
   "fuera": false,
   "ext": false,
   "cp": "",
   "cpais": "",
   "fuente": "Elektra RA 2025, pp.58-61 (evolución de la emisora y subsidiarias)"
  },
  {
   "a": 2002,
   "t": "Elektra Dominicana",
   "d": "Vende su participación en Elektra Dominicana, con pérdida de 31.2 millones",
   "lugar": "República Dominicana",
   "tipo": "venta",
   "forma": "vende",
   "monto": "86 MXN",
   "dato": "dato",
   "em": "Elektra",
   "linea": "Tiendas fuera de México",
   "termina": "",
   "fuera": true,
   "ext": false,
   "cp": "no se nombra",
   "cpais": "",
   "fuente": "Elektra informe anual 2008, p.19"
  },
  {
   "a": 2002,
   "t": "Tiendas en El Salvador",
   "d": "Cierre de operaciones comerciales en El Salvador",
   "lugar": "El Salvador",
   "tipo": "venta",
   "forma": "cierra",
   "monto": "",
   "dato": "dato",
   "em": "Elektra",
   "linea": "Tiendas fuera de México",
   "termina": "",
   "fuera": true,
   "ext": false,
   "cp": "",
   "cpais": "",
   "fuente": "Elektra RA 2025, pp.58-61 (evolución de la emisora y subsidiarias)"
  },
  {
   "a": 2003,
   "t": "Afore Azteca",
   "d": "Constituye e inicia la Afore Azteca",
   "lugar": "México",
   "tipo": "otro",
   "forma": "crea",
   "monto": "",
   "dato": "dato",
   "em": "Elektra",
   "linea": "Seguros y afore",
   "termina": "",
   "fuera": false,
   "ext": false,
   "cp": "",
   "cpais": "",
   "fuente": "Elektra RA 2025, pp.58-61 (evolución de la emisora y subsidiarias)"
  },
  {
   "a": 2003,
   "t": "Cigna Seguros (hoy Seguros Azteca)",
   "d": "Compra Cigna Seguros, que pasa a llamarse Seguros Azteca",
   "lugar": "México",
   "tipo": "compra",
   "forma": "compra",
   "monto": "",
   "dato": "dato",
   "em": "Elektra",
   "linea": "Seguros y afore",
   "termina": "",
   "fuera": false,
   "ext": true,
   "cp": "Cigna",
   "cpais": "Estados Unidos",
   "fuente": "Elektra RA 2025, pp.58-61 (evolución de la emisora y subsidiarias)"
  },
  {
   "a": 2005,
   "t": "Banco Azteca Panamá",
   "d": "Inicia operaciones Banco Azteca Panamá; se reanudan las operaciones financieras en El Salvador",
   "lugar": "Panamá",
   "tipo": "otro",
   "forma": "crea",
   "monto": "",
   "dato": "dato",
   "em": "Elektra",
   "linea": "Banca fuera de México",
   "termina": "",
   "fuera": true,
   "ext": false,
   "cp": "",
   "cpais": "",
   "fuente": "Elektra RA 2025, pp.58-61 (evolución de la emisora y subsidiarias)"
  },
  {
   "a": 2005,
   "t": "Italika",
   "d": "Lanza la línea propia de motocicletas Italika",
   "lugar": "México",
   "tipo": "otro",
   "forma": "crea",
   "monto": "",
   "dato": "dato",
   "em": "Elektra",
   "linea": "Motocicletas",
   "termina": "",
   "fuera": false,
   "ext": false,
   "cp": "",
   "cpais": "",
   "fuente": "Elektra RA 2025, pp.58-61 (evolución de la emisora y subsidiarias)"
  },
  {
   "a": 2006,
   "t": "Elektricity y Bodega de Remates",
   "d": "Se descontinúan los formatos Elektricity (abierto en 2003) y Bodega de Remates",
   "lugar": "México",
   "tipo": "venta",
   "forma": "cierra",
   "monto": "",
   "dato": "dato",
   "em": "Elektra",
   "linea": "Tiendas en México",
   "termina": "",
   "fuera": false,
   "ext": false,
   "cp": "",
   "cpais": "",
   "fuente": "Elektra RA 2025, pp.58-61 (evolución de la emisora y subsidiarias)"
  },
  {
   "a": 2007,
   "t": "Banco Azteca Honduras y Guatemala",
   "d": "Inicia Banco Azteca Honduras y obtiene la autorización para Banco Azteca Guatemala",
   "lugar": "Honduras y Guatemala",
   "tipo": "otro",
   "forma": "crea",
   "monto": "",
   "dato": "dato",
   "em": "Elektra",
   "linea": "Banca fuera de México",
   "termina": "",
   "fuera": true,
   "ext": false,
   "cp": "",
   "cpais": "",
   "fuente": "Elektra RA 2025, pp.58-61 (evolución de la emisora y subsidiarias)"
  },
  {
   "a": 2007,
   "t": "Elektra Argentina",
   "d": "Inicia operaciones comerciales en Argentina",
   "lugar": "Argentina",
   "tipo": "otro",
   "forma": "crea",
   "monto": "",
   "dato": "dato",
   "em": "Elektra",
   "linea": "Tiendas fuera de México",
   "termina": "",
   "fuera": true,
   "ext": false,
   "cp": "",
   "cpais": "",
   "fuente": "Elektra RA 2025, pp.58-61 (evolución de la emisora y subsidiarias)"
  },
  {
   "a": 2007,
   "t": "Automóviles FAW",
   "d": "Lanza la línea de automóviles FAW en México",
   "lugar": "México",
   "tipo": "otro",
   "forma": "crea",
   "monto": "",
   "dato": "dato",
   "em": "Elektra",
   "linea": "Automóviles",
   "termina": "",
   "fuera": false,
   "ext": true,
   "cp": "FAW",
   "cpais": "China",
   "fuente": "Elektra RA 2025, pp.58-61 (evolución de la emisora y subsidiarias)"
  },
  {
   "a": 2008,
   "t": "Banco Azteca del Perú",
   "d": "Inicia operaciones Banco Azteca del Perú",
   "lugar": "Perú",
   "tipo": "otro",
   "forma": "crea",
   "monto": "",
   "dato": "dato",
   "em": "Elektra",
   "linea": "Banca fuera de México",
   "termina": "",
   "fuera": true,
   "ext": false,
   "cp": "",
   "cpais": "",
   "fuente": "Elektra RA 2025, pp.58-61 (evolución de la emisora y subsidiarias)"
  },
  {
   "a": 2008,
   "t": "Lojas Elektra y Banco Azteca en Brasil",
   "d": "Inicia operaciones de Lojas Elektra y Banco Azteca en Brasil",
   "lugar": "Brasil",
   "tipo": "otro",
   "forma": "crea",
   "monto": "",
   "dato": "dato",
   "em": "Elektra",
   "linea": "Tiendas fuera de México",
   "termina": "",
   "fuera": true,
   "ext": false,
   "cp": "",
   "cpais": "",
   "fuente": "Elektra RA 2025, pp.58-61 (evolución de la emisora y subsidiarias)"
  },
  {
   "a": 2008,
   "t": "Ensamblika",
   "d": "Inicia la ensambladora de motocicletas Italika «Ensamblika»",
   "lugar": "México",
   "tipo": "otro",
   "forma": "crea",
   "monto": "",
   "dato": "dato",
   "em": "Elektra",
   "linea": "Motocicletas",
   "termina": "",
   "fuera": false,
   "ext": false,
   "cp": "",
   "cpais": "",
   "fuente": "Elektra RA 2025, pp.58-61 (evolución de la emisora y subsidiarias)"
  },
  {
   "a": 2009,
   "t": "Automóviles FAW",
   "d": "Cancela su registro como productor de vehículos por la contracción mundial del sector",
   "lugar": "México",
   "tipo": "venta",
   "forma": "cierra",
   "monto": "",
   "dato": "dato",
   "em": "Elektra",
   "linea": "Automóviles",
   "termina": "sí",
   "fuera": false,
   "ext": false,
   "cp": "",
   "cpais": "",
   "fuente": "Elektra RA 2025, pp.58-61 (evolución de la emisora y subsidiarias)"
  },
  {
   "a": 2010,
   "t": "Totalplay",
   "d": "Con la infraestructura de Grupo Iusacell empieza a ofrecer internet, televisión restringida y telefonía fija; en 2011 lanza fibra directa al hogar",
   "lugar": "México",
   "tipo": "otro",
   "forma": "crea",
   "monto": "",
   "dato": "dato",
   "em": "Totalplay",
   "linea": "Fibra al hogar",
   "termina": "",
   "fuera": false,
   "ext": false,
   "cp": "",
   "cpais": "",
   "fuente": "Totalplay RA 2021, pp.49-50 (historia y desarrollo de la emisora)"
  },
  {
   "a": 2011,
   "t": "38 puntos de venta y un centro de distribución",
   "d": "Compra 38 puntos comerciales y un centro de distribución en Brasil",
   "lugar": "Brasil",
   "tipo": "compra",
   "forma": "compra",
   "monto": "",
   "dato": "dato",
   "em": "Elektra",
   "linea": "Tiendas fuera de México",
   "termina": "",
   "fuera": true,
   "ext": false,
   "cp": "no se nombra",
   "cpais": "",
   "fuente": "Elektra RA 2025, pp.58-61 (evolución de la emisora y subsidiarias)"
  },
  {
   "a": 2012,
   "t": "Advance America (hoy Purpose Financial)",
   "d": "Compra Advance America, Cash Advance Centers, Inc.",
   "lugar": "Estados Unidos",
   "tipo": "compra",
   "forma": "compra",
   "monto": "",
   "dato": "dato",
   "em": "Elektra",
   "linea": "Préstamos en Estados Unidos",
   "termina": "",
   "fuera": true,
   "ext": true,
   "cp": "accionistas de Advance America",
   "cpais": "Estados Unidos",
   "fuente": "Elektra RA 2025, pp.58-61 (evolución de la emisora y subsidiarias)"
  },
  {
   "a": 2013,
   "t": "Elektra Argentina",
   "d": "Retiro y liquidación de operaciones en Argentina",
   "lugar": "Argentina",
   "tipo": "venta",
   "forma": "cierra",
   "monto": "",
   "dato": "dato",
   "em": "Elektra",
   "linea": "Tiendas fuera de México",
   "termina": "",
   "fuera": true,
   "ext": false,
   "cp": "",
   "cpais": "",
   "fuente": "Elektra RA 2025, pp.58-61 (evolución de la emisora y subsidiarias)"
  },
  {
   "a": 2013,
   "t": "TV Azteca Honduras",
   "d": "Obtiene una concesión de televisión digital nacional en Honduras por 15 años",
   "lugar": "Honduras",
   "tipo": "otro",
   "forma": "crea",
   "monto": "",
   "dato": "dato",
   "em": "TVAzteca",
   "linea": "Televisión en Centroamérica",
   "termina": "",
   "fuera": true,
   "ext": false,
   "cp": "",
   "cpais": "",
   "fuente": "TV Azteca informe anual 2016, p.50"
  },
  {
   "a": 2014,
   "t": "Blockbuster México",
   "d": "Compra Blockbuster en México; en 2015 convierte las tiendas a The B-Store",
   "lugar": "México",
   "tipo": "compra",
   "forma": "compra",
   "monto": "",
   "dato": "dato",
   "em": "Elektra",
   "linea": "Renta de películas",
   "termina": "",
   "fuera": false,
   "ext": false,
   "cp": "no se nombra",
   "cpais": "",
   "fuente": "Elektra RA 2025, pp.58-61 (evolución de la emisora y subsidiarias)"
  },
  {
   "a": 2015,
   "t": "Subsidiarias en Brasil",
   "d": "Inicia el retiro de sus subsidiarias en Brasil (sigue en 2017)",
   "lugar": "Brasil",
   "tipo": "venta",
   "forma": "cierra",
   "monto": "",
   "dato": "dato",
   "em": "Elektra",
   "linea": "Tiendas fuera de México",
   "termina": "",
   "fuera": true,
   "ext": false,
   "cp": "",
   "cpais": "",
   "fuente": "Elektra RA 2025, pp.58-61 (evolución de la emisora y subsidiarias)"
  },
  {
   "a": 2015,
   "t": "Grupo Iusacell",
   "d": "Grupo Salinas vende Grupo Iusacell a AT&T; Totalplay se escinde antes de la venta y se queda en el grupo",
   "lugar": "México",
   "tipo": "venta",
   "forma": "vende",
   "monto": "",
   "dato": "dato",
   "em": "Totalplay",
   "linea": "Telefonía móvil (Iusacell)",
   "termina": "sí",
   "fuera": false,
   "ext": true,
   "cp": "AT&T",
   "cpais": "Estados Unidos",
   "fuente": "Totalplay RA 2021, pp.49-50 (historia y desarrollo de la emisora)"
  },
  {
   "a": 2016,
   "t": "B-Store",
   "d": "Cierre de operaciones de B-Store; en 2017 se fusiona con la comercializadora de motocicletas",
   "lugar": "México",
   "tipo": "venta",
   "forma": "cierra",
   "monto": "",
   "dato": "dato",
   "em": "Elektra",
   "linea": "Renta de películas",
   "termina": "sí",
   "fuera": false,
   "ext": false,
   "cp": "",
   "cpais": "",
   "fuente": "Elektra RA 2025, pp.58-61 (evolución de la emisora y subsidiarias)"
  },
  {
   "a": 2017,
   "t": "Azteca America",
   "d": "Vende a HC2 los activos de Azteca America (transmisión, producción y publicidad)",
   "lugar": "Estados Unidos",
   "tipo": "venta",
   "forma": "vende",
   "monto": "",
   "dato": "dato",
   "em": "TVAzteca",
   "linea": "Televisión en Estados Unidos",
   "termina": "sí",
   "fuera": true,
   "ext": true,
   "cp": "HC2",
   "cpais": "Estados Unidos",
   "fuente": "TV Azteca informe anual 2019, p.16 y p.99"
  },
  {
   "a": 2017,
   "t": "Azteca Comunicaciones Colombia",
   "d": "Desinversión en el negocio de telecomunicaciones en Colombia (deterioro de 1,376.5 millones en 2016)",
   "lugar": "Colombia",
   "tipo": "venta",
   "forma": "vende",
   "monto": "",
   "dato": "dato",
   "em": "TVAzteca",
   "linea": "Fibra óptica en Colombia y Perú",
   "termina": "",
   "fuera": true,
   "ext": false,
   "cp": "no se nombra",
   "cpais": "",
   "fuente": "TV Azteca informe anual 2019, p.99"
  },
  {
   "a": 2019,
   "t": "Banco Azteca El Salvador",
   "d": "Anuncia la venta total de las acciones de Banco Azteca El Salvador",
   "lugar": "El Salvador",
   "tipo": "venta",
   "forma": "vende",
   "monto": "",
   "dato": "dato",
   "em": "Elektra",
   "linea": "Banca fuera de México",
   "termina": "",
   "fuera": true,
   "ext": false,
   "cp": "Grupo Perinversiones",
   "cpais": "no se dice",
   "fuente": "Elektra RA 2025, pp.58-61 (evolución de la emisora y subsidiarias)"
  },
  {
   "a": 2020,
   "t": "Banco Azteca del Perú",
   "d": "Anuncia la venta de la totalidad de Banco Azteca del Perú",
   "lugar": "Perú",
   "tipo": "venta",
   "forma": "vende",
   "monto": "",
   "dato": "dato",
   "em": "Elektra",
   "linea": "Banca fuera de México",
   "termina": "",
   "fuera": true,
   "ext": true,
   "cp": "inversionistas peruanos",
   "cpais": "Perú",
   "fuente": "Elektra RA 2025, pp.58-61 (evolución de la emisora y subsidiarias)"
  },
  {
   "a": 2020,
   "t": "Club de Fútbol Rojinegros (Atlas)",
   "d": "Pierde el control del club Atlas",
   "lugar": "México",
   "tipo": "venta",
   "forma": "vende",
   "monto": "",
   "dato": "dato",
   "em": "TVAzteca",
   "linea": "Fútbol",
   "termina": "sí",
   "fuera": false,
   "ext": false,
   "cp": "no se nombra",
   "cpais": "",
   "fuente": "TV Azteca informe anual 2022, p.17"
  },
  {
   "a": 2021,
   "t": "Azteca Comunicaciones Perú",
   "d": "Terminación anticipada del contrato de concesión de la red dorsal de fibra en Perú",
   "lugar": "Perú",
   "tipo": "venta",
   "forma": "cierra",
   "monto": "",
   "dato": "dato",
   "em": "TVAzteca",
   "linea": "Fibra óptica en Colombia y Perú",
   "termina": "sí",
   "fuera": true,
   "ext": true,
   "cp": "Gobierno del Perú",
   "cpais": "Perú",
   "fuente": "TV Azteca informe anual 2022, p.17"
  }
 ],
 "lineas": [
  {
   "em": "Elektra",
   "nombre": "Grupo Elektra",
   "linea": "Tenencia en CASA",
   "inicio": 1996,
   "fin": null
  },
  {
   "em": "Elektra",
   "nombre": "Grupo Elektra",
   "linea": "Tiendas fuera de México",
   "inicio": 1997,
   "fin": null
  },
  {
   "em": "Elektra",
   "nombre": "Grupo Elektra",
   "linea": "Tiendas en México",
   "inicio": 1999,
   "fin": null
  },
  {
   "em": "Elektra",
   "nombre": "Grupo Elektra",
   "linea": "Banca y crédito en México",
   "inicio": 2002,
   "fin": null
  },
  {
   "em": "Elektra",
   "nombre": "Grupo Elektra",
   "linea": "Seguros y afore",
   "inicio": 2003,
   "fin": null
  },
  {
   "em": "Elektra",
   "nombre": "Grupo Elektra",
   "linea": "Banca fuera de México",
   "inicio": 2005,
   "fin": null
  },
  {
   "em": "Elektra",
   "nombre": "Grupo Elektra",
   "linea": "Motocicletas",
   "inicio": 2005,
   "fin": null
  },
  {
   "em": "Elektra",
   "nombre": "Grupo Elektra",
   "linea": "Automóviles",
   "inicio": 2007,
   "fin": 2009
  },
  {
   "em": "Elektra",
   "nombre": "Grupo Elektra",
   "linea": "Préstamos en Estados Unidos",
   "inicio": 2012,
   "fin": null
  },
  {
   "em": "Elektra",
   "nombre": "Grupo Elektra",
   "linea": "Renta de películas",
   "inicio": 2014,
   "fin": 2016
  },
  {
   "em": "TVAzteca",
   "nombre": "TV Azteca",
   "linea": "Televisión abierta",
   "inicio": 1993,
   "fin": null
  },
  {
   "em": "TVAzteca",
   "nombre": "TV Azteca",
   "linea": "Televisión en Centroamérica",
   "inicio": 2013,
   "fin": null
  },
  {
   "em": "TVAzteca",
   "nombre": "TV Azteca",
   "linea": "Televisión en Estados Unidos",
   "inicio": 2017,
   "fin": 2017
  },
  {
   "em": "TVAzteca",
   "nombre": "TV Azteca",
   "linea": "Fibra óptica en Colombia y Perú",
   "inicio": 2017,
   "fin": 2021
  },
  {
   "em": "TVAzteca",
   "nombre": "TV Azteca",
   "linea": "Fútbol",
   "inicio": 2020,
   "fin": 2020
  },
  {
   "em": "Totalplay",
   "nombre": "Totalplay",
   "linea": "Fibra al hogar",
   "inicio": 2010,
   "fin": null
  },
  {
   "em": "Totalplay",
   "nombre": "Totalplay",
   "linea": "Telefonía móvil (Iusacell)",
   "inicio": 2015,
   "fin": 2015
  }
 ],
 "subsidiarias": [
  {
   "n": "Aero Taxis Metropolitanos SA de CV",
   "act": "Taxi aéreo; Totalplay le paga por vuelos",
   "c": "interno",
   "rama": "Grupo Elektra",
   "p": "Mexico",
   "e": "vigente",
   "conf": "alta",
   "ev": "Elektra informe anual 2025, partes relacionadas (taxi aéreo)"
  },
  {
   "n": "Afore Azteca SA de CV",
   "act": "Administradora de fondos de pensiones",
   "c": "dinerario",
   "rama": "Grupo Elektra",
   "p": "Mexico",
   "e": "vigente",
   "conf": "alta",
   "ev": "Elektra informe anual 2025 p.78 y p.154-155 (subsidiarias importantes)"
  },
  {
   "n": "Banco Azteca Panama Sa",
   "act": "Banco",
   "c": "dinerario",
   "rama": "Grupo Elektra",
   "p": "Panama",
   "e": "vigente",
   "conf": "alta",
   "ev": "Elektra informe anual 2025 p.78 y p.154-155 (subsidiarias importantes)"
  },
  {
   "n": "Banco Azteca SA Institucion de Banca Multiple",
   "act": "Banco Azteca México",
   "c": "dinerario",
   "rama": "Grupo Elektra",
   "p": "Mexico",
   "e": "vigente",
   "conf": "alta",
   "ev": "Elektra informe anual 2025 p.78 y p.154-155 (subsidiarias importantes)"
  },
  {
   "n": "Banco Azteca de Guatemala S A",
   "act": "Banco",
   "c": "dinerario",
   "rama": "Grupo Elektra",
   "p": "Guatemala",
   "e": "vigente",
   "conf": "alta",
   "ev": "Elektra informe anual 2025 p.78 y p.154-155 (subsidiarias importantes)"
  },
  {
   "n": "Banco Azteca de Honduras SA",
   "act": "Banco",
   "c": "dinerario",
   "rama": "Grupo Elektra",
   "p": "Honduras",
   "e": "vigente",
   "conf": "alta",
   "ev": "Elektra informe anual 2025 p.78 y p.154-155 (subsidiarias importantes)"
  },
  {
   "n": "Blockbuster de Mexico SA de CV",
   "act": "Renta de películas; tiendas convertidas a The B-Store",
   "c": "mercantil",
   "rama": "Grupo Elektra",
   "p": "Mexico",
   "e": "convertida",
   "conf": "alta",
   "ev": "Elektra informe anual 2016 p.29, cronología"
  },
  {
   "n": "Comercializadora De Motocicletas De Calidad SA de CV",
   "act": "Italika: comercializadora de motocicletas (Refinitiv la pone como fabricante)",
   "c": "mercantil",
   "rama": "Grupo Elektra",
   "p": "Mexico",
   "e": "vigente",
   "conf": "alta",
   "ev": "Elektra informe anual 2025 p.78 y p.154-155 (subsidiarias importantes)"
  },
  {
   "n": "Compania Operadora De Teatros SA de CV",
   "act": "COTSA: adquirida en 1999 (90%); en 2005 su actividad es arrendamiento de inmuebles",
   "c": "interno",
   "rama": "Grupo Elektra",
   "p": "Mexico",
   "e": "vigente?",
   "conf": "alta",
   "ev": "Elektra informe anual 2002 (adquisición) y 2005 (tabla de subsidiarias)"
  },
  {
   "n": "Comunicaciones Avanzadas SA de CV",
   "act": "CASA: controladora privada de TV Azteca; Elektra tiene acciones sin voto",
   "c": "sin control",
   "rama": "Grupo Elektra",
   "p": "Mexico",
   "e": "asociada",
   "conf": "alta",
   "ev": "Elektra informe anual 2016-2025; TV Azteca informe anual 2022 p.78"
  },
  {
   "n": "Deler Consultoria SA",
   "act": "Antes Banco Azteca do Brasil; licencia bancaria cancelada",
   "c": "dinerario",
   "rama": "Grupo Elektra",
   "p": "Brazil",
   "e": "en liquidación",
   "conf": "alta",
   "ev": "Elektra informe anual 2019-2025, retiro de Brasil"
  },
  {
   "n": "Direccion De Administracion Central SA de CV",
   "act": "Administración central del grupo",
   "c": "interno",
   "rama": "Grupo Elektra",
   "p": "Mexico",
   "e": "vigente",
   "conf": "baja",
   "ev": "TRBC Business Support + nombre"
  },
  {
   "n": "Eagle US Sub Inc",
   "act": "Sociedad intermedia en EUA",
   "c": "tenencia",
   "rama": "Grupo Elektra",
   "p": "United States of America",
   "e": "vigente",
   "conf": "baja",
   "ev": "TRBC Business Support + nombre"
  },
  {
   "n": "Elektra Trading & Consulting Group SA de CV",
   "act": "Escindida de Elektra del Milenio en la reestructura de 2003; actividad no descrita",
   "c": "interno",
   "rama": "Grupo Elektra",
   "p": "Mexico",
   "e": "?",
   "conf": "media",
   "ev": "Elektra informe anual 2005 y 2008"
  },
  {
   "n": "GS Distribucion SA de CV",
   "act": "Importación y venta de autos; registro de fabricante no renovado, planta en Michoacán nunca construida",
   "c": "mercantil",
   "rama": "Grupo Elektra",
   "p": "Mexico",
   "e": "inactiva?",
   "conf": "alta",
   "ev": "Elektra informe anual 2016 p.48-49, contingencias (GS Motors y GS Distribución)"
  },
  {
   "n": "Grupo Elektra Global SLU",
   "act": "Sociedad intermedia en España",
   "c": "tenencia",
   "rama": "Grupo Elektra",
   "p": "Spain",
   "e": "vigente",
   "conf": "baja",
   "ev": "TRBC Business Support + nombre"
  },
  {
   "n": "Grupo Elektra SAB de CV",
   "act": "Controladora: comercio y servicios financieros",
   "c": "cabeza",
   "rama": "Grupo Elektra",
   "p": "Mexico",
   "e": "vigente",
   "conf": "alta",
   "ev": "Elektra informe anual 2025 p.78 y p.154-155 (subsidiarias importantes)"
  },
  {
   "n": "Grupo Proasa SA de CV",
   "act": "Sin descripción (TRBC: Business Support Services)",
   "c": "interno",
   "rama": "Grupo Elektra",
   "p": "Mexico",
   "e": "vigente",
   "conf": "baja",
   "ev": "TRBC"
  },
  {
   "n": "Intra Mexicana SA de CV",
   "act": "Transferencias de dinero",
   "c": "dinerario",
   "rama": "Grupo Elektra",
   "p": "Mexico",
   "e": "vigente",
   "conf": "alta",
   "ev": "Elektra informe anual 2025 p.78 y p.154-155 (subsidiarias importantes)"
  },
  {
   "n": "Mercadotecnia Tezontle SA de CV",
   "act": "Casa de empeño: opera la sucursal Presta Prenda de Ameca, Jal. (DENUE, SCIAN 522452). El nombre y la TRBC (Business Support Services) apuntaban a mercadotecnia",
   "c": "dinerario",
   "rama": "Grupo Elektra",
   "p": "Mexico",
   "e": "vigente",
   "conf": "media",
   "ev": "DENUE (INEGI, consulta 2026-11-28, razón social exacta, revisada; ver denue_evaluacion/denue_cruce.csv). Antes: mercantil/baja por TRBC + nombre"
  },
  {
   "n": "Nueva Elektra del Milenio SA de CV",
   "act": "Tiendas Elektra: comercializadora y prestadora de servicios; emite bonos del grupo",
   "c": "mercantil",
   "rama": "Grupo Elektra",
   "p": "Mexico",
   "e": "vigente",
   "conf": "alta",
   "ev": "Elektra informe anual 2025 p.78 y p.154-155 (subsidiarias importantes)"
  },
  {
   "n": "Operadoras en Servicios Comerciales SA de CV",
   "act": "Ensambladora de motocicletas Italika («Ensamblika», desde 2015)",
   "c": "productivo",
   "rama": "Grupo Elektra",
   "p": "Mexico",
   "e": "vigente",
   "conf": "alta",
   "ev": "Elektra informe anual 2025 p.78 y p.154-155 (subsidiarias importantes)"
  },
  {
   "n": "Punto Casa de Bolsa SA de CV",
   "act": "Casa de bolsa",
   "c": "dinerario",
   "rama": "Grupo Elektra",
   "p": "Mexico",
   "e": "vigente",
   "conf": "alta",
   "ev": "Elektra informe anual 2025 p.78 y p.154-155 (subsidiarias importantes)"
  },
  {
   "n": "Purpose Financial Inc",
   "act": "Préstamos no bancarios de corto plazo en EUA (antes Advance America)",
   "c": "dinerario",
   "rama": "Grupo Elektra",
   "p": "United States of America",
   "e": "vigente",
   "conf": "alta",
   "ev": "Elektra informe anual 2025 p.78 y p.154-155 (subsidiarias importantes); Elektra informe anual 2016 p.46"
  },
  {
   "n": "Salinas Y Rocha Sa",
   "act": "Comercializadora (tiendas Salinas y Rocha)",
   "c": "mercantil",
   "rama": "Grupo Elektra",
   "p": "Mexico",
   "e": "vigente",
   "conf": "alta",
   "ev": "Elektra informe anual 2025 p.78 y p.154-155 (subsidiarias importantes)"
  },
  {
   "n": "Seguros Azteca Danos SA de CV",
   "act": "Aseguradora de daños",
   "c": "dinerario",
   "rama": "Grupo Elektra",
   "p": "Mexico",
   "e": "vigente",
   "conf": "alta",
   "ev": "Elektra informe anual 2025 p.78 y p.154-155 (subsidiarias importantes)"
  },
  {
   "n": "Seguros Azteca SA de CV",
   "act": "Aseguradora de vida",
   "c": "dinerario",
   "rama": "Grupo Elektra",
   "p": "Mexico",
   "e": "vigente",
   "conf": "alta",
   "ev": "Elektra informe anual 2025 p.78 y p.154-155 (subsidiarias importantes)"
  },
  {
   "n": "Servicios Laborales y Ejecutivos SA de CV",
   "act": "Empresa de personal de Banco Azteca",
   "c": "interno",
   "rama": "Grupo Elektra",
   "p": "Mexico",
   "e": "vigente",
   "conf": "baja",
   "ev": "nombre"
  },
  {
   "n": "Administradora Grupo Tva SA de CV",
   "act": "Administración",
   "c": "interno",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "fusionada 2022",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2022 p.45 (fusión por absorción en TV Azteca, efectiva 1-ene-2022)"
  },
  {
   "n": "Alpamayo Entertainment",
   "act": "Entretenimiento",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "asociada",
   "conf": "baja",
   "ev": "nombre"
  },
  {
   "n": "Alta Empresa Holdings BV",
   "act": "Subsidiaria holandesa al 100%: comercializa y vende la programación de TV Azteca en EUA (contrato de 2001)",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Netherlands",
   "e": "?",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2007"
  },
  {
   "n": "Alta Empresa International BV",
   "act": "Sociedad intermedia en Países Bajos",
   "c": "tenencia",
   "rama": "TV Azteca",
   "p": "Netherlands",
   "e": "?",
   "conf": "baja",
   "ev": "nombre"
  },
  {
   "n": "Alta Empresa SA de CV",
   "act": "Sociedad intermedia (Alta Empresa II se fusionó en 2022)",
   "c": "tenencia",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "?",
   "conf": "baja",
   "ev": "nombre; TV Azteca informe anual 2022 p.45 (fusión por absorción en TV Azteca, efectiva 1-ene-2022)"
  },
  {
   "n": "Arena Monterrey",
   "act": "Super Espectáculos SA de CV (Arena Monterrey), asociada al 20%: arena de espectáculos",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "asociada",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2013 (infoanua, estados 2012)"
  },
  {
   "n": "Asesoria Especializada en Aviacion SA de CV",
   "act": "Aviación del grupo",
   "c": "interno",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "?",
   "conf": "baja",
   "ev": "nombre"
  },
  {
   "n": "Atletico Morelia",
   "act": "Equipo de fútbol, hoy Mazatlán F.C.",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "renombrada",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2022 p.284-285 (tabla de subsidiarias)"
  },
  {
   "n": "Azteca Comunicaciones Colombia",
   "act": "Construcción y explotación de red de fibra óptica",
   "c": "productivo",
   "rama": "TV Azteca",
   "p": "Colombia",
   "e": "control perdido 2016",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2016 p.273-274 (tabla de subsidiarias)"
  },
  {
   "n": "Azteca Comunicaciones Peru SAC",
   "act": "Construcción y operación de la Red Dorsal de fibra óptica del Estado peruano (80%)",
   "c": "productivo",
   "rama": "TV Azteca",
   "p": "Peru",
   "e": "vendida/terminada?",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2016 p.273-274 (tabla de subsidiarias); TV Azteca informe anual 2022 p.284-285 (tabla de subsidiarias), nota 5"
  },
  {
   "n": "Azteca International Corp",
   "act": "Antes Azteca América (TV en EUA); hoy compraventa de derechos de exhibición",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "United States of America",
   "e": "vigente",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2016 p.273-274 (tabla de subsidiarias); TV Azteca informe anual 2022 p.284-285 (tabla de subsidiarias)"
  },
  {
   "n": "Azteca Media Promotoring SA de CV",
   "act": "Promoción de medios",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "?",
   "conf": "baja",
   "ev": "nombre"
  },
  {
   "n": "Azteca Novelas II SAPI de CV",
   "act": "Arrendamiento de bienes (escisión 2021); opera estaciones con TV Azteca III",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "vigente",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2022 p.284-285 (tabla de subsidiarias); TV Azteca informe anual 2022 p.36"
  },
  {
   "n": "Azteca Novelas SA de CV",
   "act": "Producción de programas; escindida en Azteca Novelas II (2021)",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "fusionada 2022",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2022 p.284-285 (tabla de subsidiarias); TV Azteca informe anual 2022 p.45 (fusión por absorción en TV Azteca, efectiva 1-ene-2022)"
  },
  {
   "n": "Azteca Records SA de CV",
   "act": "Disquera; desde 2003 promoción de eventos",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "?",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2007"
  },
  {
   "n": "Azteca Stations LLC",
   "act": "Estaciones de TV en EUA",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "United States of America",
   "e": "?",
   "conf": "media",
   "ev": "TRBC Broadcasting"
  },
  {
   "n": "Azteca Telecasting LP",
   "act": "TV en EUA (Azteca Telecasting S. de R.L. se fusionó en 2022)",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "United States of America",
   "e": "?",
   "conf": "baja",
   "ev": "nombre; TV Azteca informe anual 2022 p.45 (fusión por absorción en TV Azteca, efectiva 1-ene-2022)"
  },
  {
   "n": "Azteca Telecomunicaciones Colombia",
   "act": "Prestación de servicios de telecomunicaciones",
   "c": "productivo",
   "rama": "TV Azteca",
   "p": "Colombia",
   "e": "control perdido 2016",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2016 p.273-274 (tabla de subsidiarias)"
  },
  {
   "n": "Azteca Web SA de CV",
   "act": "Portal de internet (escisión de Todito.com, 2005)",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "fusionada 2022",
   "conf": "alta",
   "ev": "Elektra informe anual 2005; TV Azteca informe anual 2022 p.45 (fusión por absorción en TV Azteca, efectiva 1-ene-2022)"
  },
  {
   "n": "Club de Futbol Rojinegros (Atlas)",
   "act": "Equipo de fútbol Atlas",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "vendida 2019 (queda 33% en sociedad de Grupo Orlegi)",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2016 p.273-274 (tabla de subsidiarias); TV Azteca informe anual 2022"
  },
  {
   "n": "Comerciacom SA de CV",
   "act": "Transmisión y producción de programas, Canal 7",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "fusionada 2022",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2022 p.284-285 (tabla de subsidiarias); TV Azteca informe anual 2022 p.45 (fusión por absorción en TV Azteca, efectiva 1-ene-2022)"
  },
  {
   "n": "Comercializadora de Publicidad Azteca SA de CV",
   "act": "Venta de publicidad",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "fusionada 2022",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2022 p.45 (fusión por absorción en TV Azteca, efectiva 1-ene-2022)"
  },
  {
   "n": "Comercializadora de TV de Honduras SA de CV",
   "act": "TV en Honduras",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Honduras",
   "e": "vigente",
   "conf": "media",
   "ev": "TV Azteca informe anual 2022 p.78"
  },
  {
   "n": "Comercializadora en Medios de Comunicacion de Tv Azteca SA de CV",
   "act": "Venta de tiempo de publicidad",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "fusionada 2022",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2022 p.284-285 (tabla de subsidiarias); TV Azteca informe anual 2022 p.45 (fusión por absorción en TV Azteca, efectiva 1-ene-2022)"
  },
  {
   "n": "Comercializadora y Desarrollo Azteca SA de CV",
   "act": "Sin descripción",
   "c": "sin clasificar",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "?",
   "conf": "baja",
   "ev": "ninguna"
  },
  {
   "n": "Corporacion de Asesoria Tecnica y de Produccion SA de CV",
   "act": "Prestación de servicios",
   "c": "interno",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "?",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2016 p.273-274 (tabla de subsidiarias)"
  },
  {
   "n": "Dracco LLC",
   "act": "Sin descripción",
   "c": "sin clasificar",
   "rama": "TV Azteca",
   "p": "United States of America",
   "e": "?",
   "conf": "baja",
   "ev": "ninguna"
  },
  {
   "n": "Estudios Azteca SA de CV",
   "act": "Venta de tiempo de publicidad",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "fusionada 2022",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2022 p.284-285 (tabla de subsidiarias); TV Azteca informe anual 2022 p.45 (fusión por absorción en TV Azteca, efectiva 1-ene-2022)"
  },
  {
   "n": "Globo Re",
   "act": "Asociada residente en el extranjero; actividad no descrita",
   "c": "sin clasificar",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "asociada",
   "conf": "media",
   "ev": "TV Azteca informe anual 2013 (infoanua, estados 2012); TV Azteca informe anual 2016"
  },
  {
   "n": "Grupo TV Azteca SA de CV",
   "act": "Sociedad del grupo TV Azteca",
   "c": "tenencia",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "fusionada 2022",
   "conf": "media",
   "ev": "TV Azteca informe anual 2022 p.45 (fusión por absorción en TV Azteca, efectiva 1-ene-2022)"
  },
  {
   "n": "Incotel",
   "act": "Incotel en Costa Rica: sin descripción",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Costa Rica",
   "e": "?",
   "conf": "baja",
   "ev": "nombre (Incotel Guatemala es TV)"
  },
  {
   "n": "Incotel SA",
   "act": "Estaciones de TV y venta de publicidad en Guatemala",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Guatemala",
   "e": "vigente",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2022 p.284-285 (tabla de subsidiarias)"
  },
  {
   "n": "Inkstar Enterprises LLP",
   "act": "Sin descripción",
   "c": "sin clasificar",
   "rama": "TV Azteca",
   "p": "United Kingdom",
   "e": "?",
   "conf": "baja",
   "ev": "ninguna"
  },
  {
   "n": "Inversora Mexicana de Produccion SA de CV",
   "act": "Prestación de servicios",
   "c": "interno",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "fusionada 2022",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2022 p.284-285 (tabla de subsidiarias); TV Azteca informe anual 2022 p.45 (fusión por absorción en TV Azteca, efectiva 1-ene-2022)"
  },
  {
   "n": "KAZA Azteca America Inc",
   "act": "Estación de TV en EUA",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "United States of America",
   "e": "?",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2016 p.273-274 (tabla de subsidiarias)"
  },
  {
   "n": "Lasimex SA de CV",
   "act": "Prestación de servicios, Perú; listada como subsidiaria",
   "c": "interno",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "?",
   "conf": "media",
   "ev": "TV Azteca informe anual 2007; TV Azteca informe anual 2013 (infoanua, estados 2012); TV Azteca informe anual 2016"
  },
  {
   "n": "Multimedia Espectaculos y Atracciones SA de CV",
   "act": "Promoción de conciertos (Azteca Música)",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "vigente",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2022, Azteca Música"
  },
  {
   "n": "Operadora Mexicana de Television SA de CV",
   "act": "Transmisión de programas, canal adn40",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "vigente",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2022 p.284-285 (tabla de subsidiarias)"
  },
  {
   "n": "Phoenix Books Inc",
   "act": "Editorial en EUA",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "United States of America",
   "e": "?",
   "conf": "baja",
   "ev": "nombre"
  },
  {
   "n": "Producciones Azteca Digital SA de CV",
   "act": "Una de las seis subsidiarias mexicanas principales",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "vigente",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2022 p.78"
  },
  {
   "n": "Producciones Dopamina SA de CV",
   "act": "Producción de contenido audiovisual",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "vigente",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2022 p.284-285 (tabla de subsidiarias)"
  },
  {
   "n": "Producciones Especializadas SA de CV",
   "act": "Prestación de servicios",
   "c": "interno",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "?",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2016 p.273-274 (tabla de subsidiarias)"
  },
  {
   "n": "Productora de Television Regional de TV Azteca SA de CV",
   "act": "Producción regional de TV",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "?",
   "conf": "baja",
   "ev": "nombre"
  },
  {
   "n": "Profesionales y Administrativos en Servicios",
   "act": "Servicios inmobiliarios",
   "c": "interno",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "fusionada 2022",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2022 p.45 (fusión por absorción en TV Azteca, efectiva 1-ene-2022)"
  },
  {
   "n": "Promotora Especializada de Publicidad Regional de",
   "act": "Publicidad regional",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "?",
   "conf": "baja",
   "ev": "nombre"
  },
  {
   "n": "Promotora de Futbol de Morelia",
   "act": "Fútbol (Monarcas Morelia), 100% de TV Azteca",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "?",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2007"
  },
  {
   "n": "Promotora de Torneos y Espectaculos Publicos SA de CV",
   "act": "Organización de eventos deportivos (torneo de golf)",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "vigente",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2022 p.284-285 (tabla de subsidiarias)"
  },
  {
   "n": "Publicidad Especializada en Medios de Comunicacion",
   "act": "Una de las seis subsidiarias mexicanas principales (publicidad)",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "vigente",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2022 p.78"
  },
  {
   "n": "Red Azteca Internacional SA de CV",
   "act": "Transmisión de programas, Canal 7",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "fusionada 2022",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2022 p.284-285 (tabla de subsidiarias); TV Azteca informe anual 2022 p.45 (fusión por absorción en TV Azteca, efectiva 1-ene-2022)"
  },
  {
   "n": "Redes Opticas Peru",
   "act": "Construcción y explotación de red de fibra óptica",
   "c": "productivo",
   "rama": "TV Azteca",
   "p": "Peru",
   "e": "?",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2016 p.273-274 (tabla de subsidiarias)"
  },
  {
   "n": "SCI de Mexico SA de CV",
   "act": "Asesoría y consultoría",
   "c": "interno",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "vigente",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2022 p.284-285 (tabla de subsidiarias)"
  },
  {
   "n": "Sander RE Developments CV",
   "act": "Inmobiliaria",
   "c": "sin clasificar",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "?",
   "conf": "baja",
   "ev": "nombre"
  },
  {
   "n": "Servicios Administrativos Para TV SA de CV",
   "act": "Administración",
   "c": "interno",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "?",
   "conf": "baja",
   "ev": "nombre"
  },
  {
   "n": "Servicios Aereos Noticiosos SA de CV",
   "act": "Servicios de taxi aéreo",
   "c": "interno",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "vigente",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2022 p.284-285 (tabla de subsidiarias)"
  },
  {
   "n": "Servicios Especializados Taz SA de CV",
   "act": "Prestación de servicios",
   "c": "interno",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "vigente",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2022 p.284-285 (tabla de subsidiarias)"
  },
  {
   "n": "Servicios Foraneos de Administracion SA de CV",
   "act": "Prestación de servicios",
   "c": "interno",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "?",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2016 p.273-274 (tabla de subsidiarias)"
  },
  {
   "n": "Servicios Locales de Produccion SA de CV",
   "act": "Prestación de servicios",
   "c": "interno",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "?",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2016 p.273-274 (tabla de subsidiarias)"
  },
  {
   "n": "Servicios de Asesoria de Medios de Comunicacion De",
   "act": "Asesoría",
   "c": "interno",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "?",
   "conf": "baja",
   "ev": "nombre"
  },
  {
   "n": "Servicios de Produccion TV SA de CV",
   "act": "Servicios de producción",
   "c": "interno",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "?",
   "conf": "baja",
   "ev": "nombre"
  },
  {
   "n": "Servicios de Publicidad Regional de TV Azteca SA",
   "act": "Publicidad regional",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "?",
   "conf": "baja",
   "ev": "nombre"
  },
  {
   "n": "Servicios y Desarrollos en Sistemas Azteca SA de CV",
   "act": "Sistemas",
   "c": "interno",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "?",
   "conf": "baja",
   "ev": "nombre"
  },
  {
   "n": "Servicios y Mantenimiento del Futuro en Television SA de CV",
   "act": "Listada entre las subsidiarias consolidadas; mantenimiento (por el nombre)",
   "c": "interno",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "?",
   "conf": "media",
   "ev": "TV Azteca informe anual 2013 (infoanua, estados 2012)"
  },
  {
   "n": "Sistemas Profesionales Avanzados SA de CV",
   "act": "Sin descripción",
   "c": "interno",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "?",
   "conf": "baja",
   "ev": "nombre"
  },
  {
   "n": "Solidcargo SA de CV",
   "act": "Listada entre las subsidiarias consolidadas; actividad no descrita",
   "c": "sin clasificar",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "?",
   "conf": "media",
   "ev": "TV Azteca informe anual 2007"
  },
  {
   "n": "Stations Group LLC",
   "act": "Licencias de TV en EUA (Azteca América); fusionada con UVM en 2014",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "United States of America",
   "e": "fusionada 2014",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2016 p.273-274 (tabla de subsidiarias)"
  },
  {
   "n": "TV Azteca Chile SA",
   "act": "TV en Chile",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Chile",
   "e": "?",
   "conf": "baja",
   "ev": "nombre"
  },
  {
   "n": "TV Azteca Comercializadora SA de CV",
   "act": "Transmisión y producción de programas y servicios",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "fusionada 2022",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2016 p.273-274 (tabla de subsidiarias); TV Azteca informe anual 2022 p.45 (fusión por absorción en TV Azteca, efectiva 1-ene-2022)"
  },
  {
   "n": "TV Azteca Global SL",
   "act": "En 2016: estaciones de TV y publicidad desde España",
   "c": "tenencia",
   "rama": "TV Azteca",
   "p": "Spain",
   "e": "?",
   "conf": "media",
   "ev": "TV Azteca informe anual 2016 p.273-274 (tabla de subsidiarias); TRBC Investment Holding"
  },
  {
   "n": "TV Azteca Honduras SA de CV",
   "act": "Estaciones de TV y venta de publicidad",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Honduras",
   "e": "vigente",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2022 p.284-285 (tabla de subsidiarias)"
  },
  {
   "n": "TV Azteca SAB de CV",
   "act": "Televisión abierta",
   "c": "cabeza",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "vigente",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2022 p.284-285 (tabla de subsidiarias)"
  },
  {
   "n": "TVA Global",
   "act": "Sin descripción",
   "c": "tenencia",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "?",
   "conf": "baja",
   "ev": "nombre"
  },
  {
   "n": "Television Azteca II SA de CV",
   "act": "Arrendamiento de bienes muebles e inmuebles (escisión 2021)",
   "c": "interno",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "vigente",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2022 p.284-285 (tabla de subsidiarias)"
  },
  {
   "n": "Television Azteca III SA de CV",
   "act": "Explotación de estaciones y canales de TV; dueña de las concesiones",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "vigente",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2022 p.284-285 (tabla de subsidiarias)"
  },
  {
   "n": "Television Azteca SA de CV",
   "act": "Promoción y desarrollo de empresas; escindida en Televisión Azteca II y III (2021)",
   "c": "tenencia",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "fusionada 2022",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2022 p.284-285 (tabla de subsidiarias); TV Azteca informe anual 2022 p.45 (fusión por absorción en TV Azteca, efectiva 1-ene-2022)"
  },
  {
   "n": "Televisora del Valle de Mexico SA de CV",
   "act": "Estaciones de TV (85% en 2022)",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "vigente",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2022 p.284-285 (tabla de subsidiarias)"
  },
  {
   "n": "Tva Guatemala",
   "act": "Transmisión de TV y venta de publicidad",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Guatemala",
   "e": "vigente",
   "conf": "alta",
   "ev": "TV Azteca informe anual 2022 p.284-285 (tabla de subsidiarias)"
  },
  {
   "n": "Tva Publishing SA de CV",
   "act": "Editorial",
   "c": "cultural",
   "rama": "TV Azteca",
   "p": "Mexico",
   "e": "?",
   "conf": "baja",
   "ev": "nombre"
  },
  {
   "n": "Gesalm Asesores SA de CV",
   "act": "Servicios de personal (2019); sin actividades en 2025",
   "c": "interno",
   "rama": "Totalplay",
   "p": "Mexico",
   "e": "sin actividades",
   "conf": "alta",
   "ev": "Totalplay estados dictaminados 2019 p.11 (nota 1c); Totalplay reporte anual 2025 p.150 (nota 1c, Grupo TP)"
  },
  {
   "n": "Gesalm Consultores SA de CV",
   "act": "Servicios de personal",
   "c": "interno",
   "rama": "Totalplay",
   "p": "Mexico",
   "e": "no listada en 2025",
   "conf": "alta",
   "ev": "Totalplay estados dictaminados 2019 p.11 (nota 1c)"
  },
  {
   "n": "Gesalm Servicios SA de CV",
   "act": "Servicios de personal",
   "c": "interno",
   "rama": "Totalplay",
   "p": "Mexico",
   "e": "no listada en 2025",
   "conf": "alta",
   "ev": "Totalplay estados dictaminados 2019 p.11 (nota 1c)"
  },
  {
   "n": "Iusatel USA Inc",
   "act": "Larga distancia en EUA",
   "c": "productivo",
   "rama": "Totalplay",
   "p": "United States",
   "e": "vigente",
   "conf": "alta",
   "ev": "Totalplay reporte anual 2025 p.150 (nota 1c, Grupo TP)"
  },
  {
   "n": "Servicios y Soluciones TP SA de CV",
   "act": "Antes Hogar Seguro; sin actividades",
   "c": "sin clasificar",
   "rama": "Totalplay",
   "p": "Mexico",
   "e": "sin actividades",
   "conf": "alta",
   "ev": "Totalplay reporte anual 2025 p.150 (nota 1c, Grupo TP)"
  },
  {
   "n": "TP Go SA de CV",
   "act": "Servicios financieros (constituida 2022)",
   "c": "dinerario",
   "rama": "Totalplay",
   "p": "Mexico",
   "e": "vigente",
   "conf": "alta",
   "ev": "Totalplay reporte anual 2025 p.150 (nota 1c, Grupo TP)"
  },
  {
   "n": "Tendai SA de CV",
   "act": "Sin actividades",
   "c": "sin clasificar",
   "rama": "Totalplay",
   "p": "Mexico",
   "e": "sin actividades",
   "conf": "alta",
   "ev": "Totalplay reporte anual 2025 p.150 (nota 1c, Grupo TP)"
  },
  {
   "n": "Total Box SA de CV",
   "act": "Renta de decodificadores y equipo terminal a los clientes; garante de los bonos",
   "c": "productivo",
   "rama": "Totalplay",
   "p": "Mexico",
   "e": "vigente",
   "conf": "alta",
   "ev": "Totalplay reporte anual 2025 p.150 (nota 1c, Grupo TP)"
  },
  {
   "n": "Total Play Telecomunicaciones SAPI de CV",
   "act": "Internet, TV de paga y telefonía residencial y empresarial (5.4 m de suscriptores, 2025)",
   "c": "cabeza",
   "rama": "Totalplay",
   "p": "Mexico",
   "e": "vigente",
   "conf": "alta",
   "ev": "Totalplay reporte anual 2025"
  },
  {
   "n": "Total Telecom Play SA de CV",
   "act": "Sin actividades",
   "c": "sin clasificar",
   "rama": "Totalplay",
   "p": "Mexico",
   "e": "sin actividades",
   "conf": "alta",
   "ev": "Totalplay reporte anual 2025 p.150 (nota 1c, Grupo TP)"
  }
 ],
 "graficas": {
  "auto_renta": {
   "tipo": "lineas",
   "titulo": "Excedente bruto y salarios, miles de millones de pesos",
   "x": [
    2016,
    2017,
    2018,
    2019,
    2020,
    2021,
    2022,
    2023,
    2024,
    2025
   ],
   "archivo": "sistema/resumen_anual.csv",
   "y": {
    "min": 0
   },
   "series": [
    {
     "nombre": "excedente bruto",
     "valores": [
      50.6,
      57.7,
      63.7,
      68.0,
      60.8,
      76.8,
      85.2,
      89.7,
      104.2,
      115.7
     ],
     "acento": true
    },
    {
     "nombre": "salarios",
     "valores": [
      20.0,
      21.5,
      26.6,
      29.8,
      34.8,
      34.4,
      35.1,
      34.2,
      34.4,
      34.0
     ]
    }
   ]
  },
  "auto_destinos": {
   "tipo": "lineas",
   "titulo": "Acreedores y Estado, % del excedente de operación",
   "x": [
    2016,
    2017,
    2018,
    2019,
    2020,
    2021,
    2022,
    2023,
    2024,
    2025
   ],
   "archivo": "sistema/resumen_anual.csv",
   "y": {
    "min": 0,
    "sufijo": "%"
   },
   "series": [
    {
     "nombre": "Estado",
     "valores": [
      22.1,
      42.2,
      42.7,
      38.6,
      -10.5,
      37.8,
      0.3,
      46.2,
      -18.9,
      140.5
     ],
     "acento": true
    },
    {
     "nombre": "acreedores",
     "valores": [
      25.1,
      10.3,
      16.4,
      26.4,
      176.2,
      41.7,
      57.4,
      59.8,
      73.7,
      45.7
     ]
    }
   ]
  },
  "auto_familia": {
   "tipo": "barras",
   "titulo": "Pagos a empresas privadas de la familia, miles de millones de pesos",
   "x": [
    2016,
    2017,
    2018,
    2019,
    2020,
    2021,
    2022,
    2023,
    2024,
    2025
   ],
   "archivo": "sistema/resumen_anual.csv",
   "decimales": 1,
   "series": [
    {
     "nombre": "Pagos a empresas privadas de la familia",
     "valores": [
      null,
      1.9,
      2.2,
      3.1,
      2.6,
      1.7,
      0.3,
      0.6,
      0.8,
      1.2
     ]
    }
   ]
  },
  "auto_emisoras": {
   "tipo": "lineas",
   "titulo": "Excedente de operación por emisora, miles de millones de pesos",
   "x": [
    2016,
    2017,
    2018,
    2019,
    2020,
    2021,
    2022,
    2023,
    2024,
    2025
   ],
   "archivo": "sistema/resumen_anual.csv",
   "series": [
    {
     "nombre": "Elektra",
     "valores": [
      12.1,
      14.2,
      15.0,
      12.3,
      2.1,
      13.7,
      8.0,
      9.3,
      17.5,
      17.4
     ],
     "acento": true
    },
    {
     "nombre": "TVAzteca",
     "valores": [
      2.9,
      2.6,
      1.6,
      1.5,
      0.5,
      3.0,
      2.1,
      null,
      null,
      null
     ],
     "acento": false
    },
    {
     "nombre": "Totalplay",
     "valores": [
      null,
      null,
      -0.2,
      1.1,
      0.9,
      3.1,
      3.1,
      2.3,
      3.8,
      2.1
     ],
     "acento": false
    }
   ]
  }
 }
};
