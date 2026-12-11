/* Generado por herramientas/construir_datos.py. No editar a mano. */
window.EXCEDENTE = {
 "actualizado": "2026-12-07",
 "medidas": [
  {
   "id": "salarios_pct_bruto",
   "medida": "Salarios",
   "detalle": "÷ excedente bruto"
  },
  {
   "id": "acreedores_pct_exc_oper",
   "medida": "Acreedores",
   "detalle": "÷ excedente de operación"
  },
  {
   "id": "estado_pct_exc_oper",
   "medida": "Estado",
   "detalle": "÷ excedente de operación"
  },
  {
   "id": "pagos_familia_pct_exc_oper",
   "medida": "Pagos a empresas privadas de la familia",
   "detalle": "÷ excedente de operación"
  },
  {
   "id": "inversion_pct_exc_oper",
   "medida": "Inversión",
   "detalle": "activo fijo y compras ÷ exc. de operación"
  },
  {
   "id": "reparto_pct_un",
   "medida": "Dividendos y recompras",
   "detalle": "÷ utilidad neta"
  },
  {
   "id": "brazo_pct_exc_oper",
   "medida": "Bancos, seguros y pensiones",
   "detalle": "÷ excedente de operación"
  }
 ],
 "periodo": "2018–2025",
 "grupos": [
  {
   "id": "gmexico",
   "nombre": "Grupo México",
   "sigla": "GM",
   "familia": "Larrea",
   "color": "#b0532b",
   "orden": 1,
   "estado": "publicado",
   "forma": "Renta del cobre",
   "forma_larga": "Va a dividendos y a una caja que cobra intereses",
   "tesis": "Vive de una renta: la del cobre. Casi no debe, reinvierte poco y reparte mucho.",
   "cifra": {
    "valor": "2.34",
    "unidad": "US$ de margen por libra",
    "texto": "Southern Copper, 2025. Era 0.85 en 2015, con la producción estable.",
    "tipo": "dato"
   },
   "circuito": {
    "centro": [
     "renta del",
     "cobre"
    ],
    "nodos": [
     [
      "Cobre de México",
      "y Perú"
     ],
     [
      "Renta: precio",
      "menos costo"
     ],
     [
      "Caja del",
      "grupo"
     ],
     [
      "Intereses",
      "cobrados"
     ]
    ],
    "notas": [
     "78% se vende fuera de México",
     "US$2.34 por libra en 2025",
     "US$9,260 millones (2025)",
     "US$440 millones al año"
    ],
    "salida": "dividendos: 60% a la familia",
    "palabra": "renta"
   },
   "nota": null,
   "canal": {
    "titulo": "Dividendos",
    "texto": "166,710 millones de pesos al perímetro familiar en 2015–2025: 30.5% de la utilidad de la controladora. Los pagos laterales, 0.08% del excedente de operación."
   },
   "explicacion": [
    "Grupo México saca cobre de sus minas en México y Perú y lo vende en el mercado mundial, sobre todo fuera del país. Lo que gana depende de la diferencia entre el precio internacional del cobre y lo que le cuesta sacarlo de la tierra: es una [[renta|renta]].",
    "Esa diferencia casi se triplicó: de 85 centavos de dólar por libra de cobre en 2015 a 2.34 dólares en 2025. No fue porque trabajara más (desde 2019 saca casi la misma cantidad de cobre), sino porque el cobre se encareció y sus yacimientos son muy buenos.",
    "No tiene banco ni lo necesita. Guarda parte de lo que gana en efectivo, 9,260 millones de dólares en 2025, y ese dinero guardado le paga a su vez 440 millones de dólares al año en intereses. Otra parte se reparte entre los dueños como [[dividendos|dividendos]]: 60% de las acciones son de la familia Larrea."
   ],
   "medidas": {
    "salarios_pct_bruto": 14.6,
    "acreedores_pct_exc_oper": 6.4,
    "estado_pct_exc_oper": 31.7,
    "pagos_familia_pct_exc_oper": 0.1,
    "inversion_pct_exc_oper": 26.6,
    "reparto_pct_un": 57.8,
    "brazo_pct_exc_oper": 0.0
   },
   "aclaraciones": {},
   "periodos": {},
   "negocio_principal": {
    "negocio": "la minería, sobre todo cobre",
    "pct": 84.29,
    "nota": "por división, utilidad bruta menos gastos de administración; los «otros gastos» no se publican por división"
   },
   "tiene_datos": true
  },
  {
   "id": "bal",
   "nombre": "Grupo BAL",
   "sigla": "BAL",
   "familia": "Baillères",
   "color": "#1e3f7a",
   "orden": 2,
   "estado": "publicado",
   "forma": "Minería, seguros y pensiones",
   "forma_larga": "El ahorro obligatorio se convierte en deuda pública",
   "tesis": "La minería produce el excedente; GNP y Profuturo lo estabilizan con dinero ajeno que le prestan al Estado.",
   "cifra": {
    "valor": "358",
    "unidad": "mil millones de pesos en reservas",
    "texto": "GNP y Profuturo Pensiones, 2025; eran 124 en 2015. Entre 78% y 97% está en deuda del gobierno.",
    "tipo": "dato"
   },
   "circuito": {
    "centro": [
     "deuda",
     "pública"
    ],
    "nodos": [
     [
      "Ahorro obligatorio",
      "y primas"
     ],
     [
      "Reservas de",
      "GNP y Profuturo"
     ],
     [
      "Deuda del",
      "gobierno federal"
     ],
     [
      "Interés que paga",
      "el presupuesto"
     ]
    ],
    "notas": [
     "afore: 1.6 billones administrados",
     "358,014 mdp en 2025",
     "78–97% de las reservas",
     "~20 mil mdp en 2025, estimación"
    ],
    "salida": "dividendos + cuota a SCB",
    "palabra": "ahorro forzoso"
   },
   "nota": null,
   "canal": {
    "titulo": "Dividendos y cuota a SCB",
    "texto": "52,077 millones en 2017–2025: 35,732 de dividendos al fideicomiso y 16,345 a Servicios Corporativos BAL. Sin recompras."
   },
   "explicacion": [
    "Por ley, quien tiene un empleo formal ahorra para su retiro en una afore, y muchas personas y empresas pagan seguros. Grupo BAL administra ese dinero con Profuturo y GNP.",
    "Las [[reservas|reservas]] que guarda para pagar pensiones y seguros pasaron de 124 mil millones de pesos en 2015 a 358 mil millones en 2025. Entre 78 y 97 de cada 100 pesos de esas reservas se los presta al gobierno federal, comprando sus bonos, y el gobierno le paga intereses: unos 20 mil millones de pesos en 2025, según nuestra estimación.",
    "Así, una parte de la ganancia del grupo sale del ahorro obligatorio de los trabajadores y del presupuesto público. La mayor parte la producen las minas de Peñoles, pero esa sube y baja con el precio de los metales; el ahorro y los seguros dan una parte más estable."
   ],
   "medidas": {
    "salarios_pct_bruto": 16.2,
    "acreedores_pct_exc_oper": 13.9,
    "estado_pct_exc_oper": 23.7,
    "pagos_familia_pct_exc_oper": 6.8,
    "inversion_pct_exc_oper": 69.6,
    "reparto_pct_un": 43.5,
    "brazo_pct_exc_oper": 29.8
   },
   "aclaraciones": {
    "salarios_pct_bruto": {
     "corto": "cota inferior",
     "largo": "cota inferior: los salarios de Profuturo son parciales"
    }
   },
   "periodos": {},
   "negocio_principal": {
    "negocio": "Peñoles, con Fresnillo",
    "pct": 56.75,
    "nota": ""
   },
   "tiene_datos": true
  },
  {
   "id": "salinas",
   "nombre": "Grupo Salinas",
   "sigla": "GS",
   "familia": "Salinas Pliego",
   "color": "#c0143c",
   "orden": 3,
   "estado": "publicado",
   "forma": "Intereses de los hogares",
   "forma_larga": "Crédito caro a los hogares que depositan en el mismo banco",
   "tesis": "Un sistema para cobrar intereses a los hogares de bajos ingresos. La tienda es el canal; el banco, el centro; las remesas, la materia prima.",
   "cifra": {
    "valor": "54%",
    "unidad": "tasa promedio del crédito personal",
    "texto": "Banco Azteca (sistema: 40.5%). Da 83% de los créditos personales del país.",
    "tipo": "dato"
   },
   "circuito": {
    "centro": [
     "crédito a",
     "hogares"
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
   "nota": null,
   "canal": {
    "titulo": "Recompras → salida de bolsa",
    "texto": "Elektra recompró 19,750 millones y pagó 8,803 de dividendos en 2016–2025. La parte de la familia subió un poco: de cerca de 74% en 2017 a 74.9% en 2023, el último dato."
   },
   "explicacion": [
    "Muchas familias de ingresos bajos cobran en una tienda Elektra las remesas que les mandan sus parientes desde Estados Unidos. Una parte de ese dinero se queda depositada en Banco Azteca, que está dentro de la misma tienda.",
    "El banco les presta ese dinero a los mismos hogares, en préstamos chicos y caros: 54% de interés promedio al año, cuando el promedio de los bancos es 40.5%. Azteca da cuatro de cada cinco préstamos personales que se otorgan en el país.",
    "Por eso, de cada 100 pesos de [[excedente-bruto|excedente bruto]] de Elektra (lo que le queda después de pagar la mercancía y los demás insumos), entre 55 y 64 vienen de los intereses que cobra a esos hogares. Vender refrigeradores, motos y celulares aporta solo 13 a 15."
   ],
   "medidas": {
    "salarios_pct_bruto": 34.3,
    "acreedores_pct_exc_oper": 48.0,
    "estado_pct_exc_oper": 20.3,
    "pagos_familia_pct_exc_oper": 13.2,
    "inversion_pct_exc_oper": 148.7,
    "reparto_pct_un": null,
    "brazo_pct_exc_oper": 41.0
   },
   "aclaraciones": {
    "salarios_pct_bruto": {
     "corto": "solo Elektra",
     "largo": "no se tiene para el conglomerado (Totalplay: no separa el excedente bruto (no entra a la cascada)); por emisora: Elektra 34%"
    },
    "estado_pct_exc_oper": {
     "corto": "sin el impuesto extraordinario de Elektra 2025; con él, 41%",
     "largo": "sin 23,260.7 millones de Elektra 2025 (impuesto del 4T-2025 que Elektra atribuye a la provisión por créditos fiscales de ISR de 2008 y 2010–2013, pago extraordinario). Con ellos, 41%."
    },
    "pagos_familia_pct_exc_oper": {
     "corto": "solo Elektra",
     "largo": "no se tiene para el conglomerado (Totalplay: sus pagos a empresas privadas de la familia no se miden); por emisora: Elektra 13%"
    },
    "brazo_pct_exc_oper": {
     "corto": "solo Elektra",
     "largo": "no se tiene para el conglomerado (Totalplay: la base son los segmentos de Elektra; esta emisora no entra en ella); por emisora: Elektra 41%"
    }
   },
   "periodos": {},
   "negocio_principal": {
    "negocio": "Elektra, con Banco Azteca",
    "pct": 85.95,
    "nota": "sin TV Azteca, que no tiene cifras de 2023–2025"
   },
   "tiene_datos": true
  },
  {
   "id": "femsa",
   "nombre": "FEMSA",
   "sigla": "FEMSA",
   "familia": "Fideicomiso de voto (siete grupos familiares)",
   "color": "#2c6e55",
   "orden": 4,
   "estado": "publicado",
   "forma": "Renta de marca y rotación",
   "forma_larga": "Una embotelladora que le paga renta de marca a The Coca-Cola Company, unas tiendas que pagan renta de suelo, y un grupo que reparte al accionista lo que vende",
   "tesis": "Vende, no presta. Su circuito principal es la embotelladora, que le paga a la dueña de la marca más de lo que le queda; las tiendas pagan la renta del suelo, y el grupo reparte al accionista lo que obtiene al vender sus negocios.",
   "cifra": {
    "valor": "332,297",
    "unidad": "millones de pesos a The Coca-Cola Company",
    "texto": "Concentrado pagado por Coca-Cola FEMSA en 2018–2025: 52.3% de su excedente bruto y 130.1% de su excedente de operación.",
    "tipo": "dato"
   },
   "circuito": {
    "centro": [
     "renta de",
     "la marca"
    ],
    "nodos": [
     [
      "Tiendas y",
      "refrescos"
     ],
     [
      "Renta de marca",
      "y de suelo"
     ],
     [
      "Venta de",
      "Heineken"
     ],
     [
      "Caja y",
      "recompras"
     ]
    ],
    "notas": [
     "24,297 OXXO en México (2025)",
     "concentrado: 51,740 millones (2025)",
     "140,820 millones (2023–2025)",
     "92,779 millones repartidos (2024–2025)"
    ],
    "salida": "dividendos: cerca de 35% al fideicomiso",
    "palabra": "rotación"
   },
   "nota": "Terminada el 2026-12-06 como los otros grupos: la cuenta se parte en Coca-Cola FEMSA y el resto, y Coca-Cola FEMSA es el circuito principal (D5). Las decisiones propias del grupo (S1–S9 en 11_femsa/SINGULARIDADES.md) se revisan con el investigador de FEMSA. Base: Atlas FEMSA de Davida (dav243-code) y la entrega de datos de David, verificados contra los 20-F.",
   "canal": {
    "titulo": "Dividendos y recompras",
    "texto": "42,313 millones de pesos al fideicomiso de voto en 2018–2025 (inferencia): 20% de la utilidad de la controladora. Las recompras de 2024–2025 subieron su parte del capital de 38.69% a 40.64%. No se reportan pagos a empresas de las familias."
   },
   "explicacion": [
    "FEMSA vive de vender, no de prestar: refrescos, a través de Coca-Cola FEMSA, y productos de todos los días en más de 24 mil tiendas OXXO en México.",
    "Antes de quedarse con su ganancia, paga dos [[renta|rentas]]. Una a The Coca-Cola Company, por el concentrado y la marca: 332,297 millones de pesos entre 2018 y 2025, más de lo que a la embotelladora le queda como excedente de operación. Otra a los dueños de los locales donde están sus tiendas.",
    "Además compra y vende negocios. Entre 2023 y 2025 vendió su parte de Heineken por 140,820 millones de pesos, y en 2024–2025 repartió 92,779 millones entre sus accionistas en [[dividendos|dividendos]] y [[recompras|recompras]]. Cerca de 35 de cada 100 pesos de dividendos llegan al fideicomiso que controla la empresa."
   ],
   "medidas": {
    "salarios_pct_bruto": 53.6,
    "acreedores_pct_exc_oper": 19.2,
    "estado_pct_exc_oper": 26.4,
    "pagos_familia_pct_exc_oper": null,
    "inversion_pct_exc_oper": 78.3,
    "reparto_pct_un": 69.6,
    "brazo_pct_exc_oper": null
   },
   "aclaraciones": {},
   "periodos": {},
   "negocio_principal": {
    "negocio": "Coca-Cola FEMSA",
    "pct": 55.95,
    "nota": ""
   },
   "tiene_datos": true
  },
  {
   "id": "slim",
   "nombre": "Conglomerado Slim",
   "sigla": "Slim",
   "familia": "Slim",
   "color": "#5b4b8a",
   "orden": 5,
   "estado": "publicado",
   "forma": "Tarifas de América Móvil",
   "forma_larga": "Tarifas de telecomunicaciones de América Móvil → acreedores, Estado y, por dividendos, la familia; Carso, Inbursa, Frisco e IDEAL son piezas del conglomerado",
   "tesis": "Con América Móvil es una telefónica endeudada en divisas. Sin ella, un banco con una industria al lado. Que el banco sea la tesorería del conglomerado es hipótesis.",
   "cifra": {
    "valor": "74.1",
    "unidad": "% del excedente de operación",
    "texto": "lo genera América Móvil, 2018–2025. Sin AMX, el banco genera 48.9% del resto.",
    "tipo": "dato"
   },
   "circuito": {
    "centro": [
     "tarifas de",
     "América Móvil"
    ],
    "nodos": [
     [
      "Red de",
      "América Móvil"
     ],
     [
      "Obra y materiales",
      "de Carso"
     ],
     [
      "Crédito de",
      "Banco Inbursa"
     ],
     [
      "Seguros",
      "de Inbursa"
     ]
    ],
    "notas": [
     "74.1% del excedente de operación",
     "67,153 millones de AMX (2018–2025)",
     "a Carso: 21,941 millones (2024)",
     "26,929 millones en primas de AMX"
    ],
    "salida": "dividendos: 79.6% de AMX",
    "palabra": "autoabastecimiento"
   },
   "nota": "Actualizada el 2026-12-03: IDEAL entra al perímetro principal (control familiar acotado). La forma es provisional.",
   "canal": {
    "titulo": "Dividendos de AMX y recompras",
    "texto": "163,924 millones de pesos a la familia en 2018–2025: 16.5% de la utilidad neta del grupo, 79.6% de AMX. En 2021–2025 AMX recompró 111,911 millones y la parte de la familia subió de 60.4% a 70.5%; en el fideicomiso familiar está comprobado (mismas acciones, de 28.1% a 29.5% entre 2022 y 2025); que explique todo el aumento es hipótesis."
   },
   "explicacion": [
    "La familia Slim no tiene una sola empresa sino varias que cotizan por separado. La más grande es América Móvil, que vende telefonía e internet en 23 países. Las otras son un banco y aseguradora (Inbursa), un conglomerado de tiendas, fábricas y construcción (Carso), una minera (Frisco) y una concesionaria de autopistas (IDEAL).",
    "De cada 100 pesos que sobran después de pagar los costos de operación, 74 los genera la telefónica. Para construir su red se endeuda en dólares, y por eso casi una cuarta parte de ese sobrante se va a los [[acreedores|acreedores]], más en los años en que el peso se cae.",
    "Las empresas se compran y se prestan entre ellas: la telefónica le encarga su obra a Carso y asegura con Inbursa, y el banco le presta a Carso. La familia cobra sobre todo [[dividendos|dividendos]] de la telefónica, y las [[recompras|recompras]] de acciones le suben su parte de América Móvil, porque quedan menos acciones en circulación."
   ],
   "medidas": {
    "salarios_pct_bruto": null,
    "acreedores_pct_exc_oper": 23.8,
    "estado_pct_exc_oper": 23.4,
    "pagos_familia_pct_exc_oper": null,
    "inversion_pct_exc_oper": 84.8,
    "reparto_pct_un": 43.5,
    "brazo_pct_exc_oper": 12.7
   },
   "aclaraciones": {
    "salarios_pct_bruto": {
     "corto": "sin medida del conglomerado",
     "largo": "no se tiene para el conglomerado (AMX: excedente bruto no comparable; Inbursa: no separa los salarios); por emisora: Carso 39%; Frisco 24%; IDEAL 6%"
    }
   },
   "periodos": {},
   "negocio_principal": {
    "negocio": "América Móvil",
    "pct": 74.64,
    "nota": "IDEAL entra desde 2019"
   },
   "tiene_datos": true
  }
 ]
};
