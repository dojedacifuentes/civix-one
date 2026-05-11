(() => {
  const requiredCodexFields = [
    "concepto",
    "articulo",
    "definición_20_palabras",
    "explicación_80_20",
    "desarrollo_doctrinal",
    "ejemplo_simple",
    "ejemplo_difícil",
    "error_frecuente",
    "pregunta_oral",
    "respuesta_20_segundos",
    "respuesta_1_minuto",
    "conexión_con_otros_conceptos",
    "sanción_o_efecto",
    "nivel_de_memorización"
  ];

  const routePhases = [
    "Diagnóstico inicial",
    "Estudio guiado",
    "Práctica",
    "Caso",
    "Oral",
    "Repaso final"
  ];

  const modules = [
    {
      id: "sistema-civil",
      title: "Sistema civil y fundamentos",
      module: "Módulo 1",
      minutes: 55,
      priority: "Base estructural",
      thesis: "El Derecho Civil ordena la persona, la familia y el patrimonio mediante normas que oscilan entre autonomía privada y orden público.",
      topics: [
        "Derecho Civil como sistema",
        "personalidad",
        "familia",
        "patrimonio",
        "normas de orden público",
        "normas supletorias",
        "autonomía de la voluntad",
        "buena fe",
        "enriquecimiento sin causa",
        "responsabilidad civil",
        "fuentes de las obligaciones",
        "estructura del Código Civil"
      ],
      anchorArticles: ["art. 12", "art. 706", "art. 707", "art. 1437", "art. 1545", "art. 1546"],
      examMove: "Antes de definir instituciones, ubícalas: persona, familia, patrimonio, obligaciones y contratos. El examinador detecta rápido al alumno sin mapa.",
      memoryHook: "Sistema primero; acto después. La autonomía de la voluntad camina con escolta: ley, terceros y buenas costumbres."
    },
    {
      id: "teoria-acto",
      title: "Teoría General del Acto Jurídico",
      module: "Módulo 2",
      minutes: 60,
      priority: "Núcleo dogmático",
      thesis: "El acto jurídico es una manifestación de voluntad dirigida a crear, modificar o extinguir derechos u obligaciones.",
      topics: [
        "hecho material",
        "hecho jurídico",
        "hecho jurídico del hombre",
        "acto jurídico",
        "negocio jurídico",
        "manifestación de voluntad",
        "intención de producir efectos jurídicos",
        "crear, modificar o extinguir derechos y obligaciones"
      ],
      anchorArticles: ["art. 1437", "art. 1438", "art. 1445"],
      examMove: "Distingue hecho, hecho jurídico y acto jurídico sin apuro: el acto exige voluntad e intención jurídica.",
      memoryHook: "No basta moverse en el mundo: hay que declarar voluntad ante el Derecho."
    },
    {
      id: "clasificaciones",
      title: "Clasificaciones del acto jurídico",
      module: "Módulo 3",
      minutes: 70,
      priority: "Comparación fina",
      thesis: "Las clasificaciones no son ornamento: anticipan formación, prueba, revocación, efectos y sanciones.",
      topics: [
        "unilateral / bilateral",
        "recepticio / no recepticio",
        "colectivo / complejo",
        "patrimonial / familia",
        "entre vivos / mortis causa",
        "puro y simple / sujeto a modalidad",
        "principal / accesorio",
        "gratuito / oneroso",
        "consensual / real / solemne"
      ],
      anchorArticles: ["art. 1438", "art. 1439", "art. 1440", "art. 1441", "art. 1442"],
      examMove: "Cada clasificación debe responder: qué criterio usa, qué ejemplos tiene y qué efecto práctico produce.",
      memoryHook: "Clasificar es predecir el destino del expediente."
    },
    {
      id: "elementos",
      title: "Elementos del acto jurídico",
      module: "Módulo 4",
      minutes: 65,
      priority: "Memoria legal",
      thesis: "El art. 1444 separa esencia, naturaleza y accidentales; esa distinción decide si el acto nace, degenera o se completa por ley.",
      topics: [
        "art. 1444",
        "elementos de la esencia",
        "elementos de la naturaleza",
        "elementos accidentales",
        "esencia general",
        "esencia particular",
        "degeneración del acto",
        "cláusulas accidentales"
      ],
      anchorArticles: ["art. 1444", "art. 1489"],
      examMove: "Explica esencia general y particular. La ausencia de una puede impedir el acto; la otra puede hacerlo degenerar.",
      memoryHook: "Esencia: nace o colapsa. Naturaleza: la ley lo rellena. Accidental: las partes lo injertan."
    },
    {
      id: "existencia-validez",
      title: "Requisitos de existencia y validez",
      module: "Módulo 5",
      minutes: 85,
      priority: "Alta frecuencia",
      thesis: "Existencia, validez y eficacia son tres estaciones distintas; confundirlas produce diagnósticos jurídicos defectuosos.",
      topics: [
        "existencia: voluntad, objeto, causa, solemnidades",
        "validez: capacidad, voluntad exenta de vicios, objeto lícito, causa lícita",
        "art. 1445",
        "diferencia entre inexistencia, nulidad absoluta y nulidad relativa",
        "sanción aplicable según el requisito omitido"
      ],
      anchorArticles: ["art. 1445", "art. 1447", "art. 1681", "art. 1682", "art. 1701"],
      examMove: "Pregunta primero qué falta: si el acto no nace, no diagnostiques como si solo estuviera enfermo.",
      memoryHook: "Existencia es pulso. Validez es salud. Eficacia es circulación."
    },
    {
      id: "voluntad-consentimiento",
      title: "Voluntad y consentimiento",
      module: "Módulo 6",
      minutes: 80,
      priority: "Base de todo acto",
      thesis: "La voluntad debe ser seria, sincera y manifestada; el consentimiento es acuerdo de voluntades, no simple deseo paralelo.",
      topics: [
        "voluntad seria",
        "voluntad sincera",
        "voluntad manifestada",
        "voluntad expresa",
        "voluntad tácita",
        "voluntad presunta",
        "silencio como regla general no vinculante",
        "excepciones al silencio",
        "voluntad real vs voluntad declarada",
        "simulación"
      ],
      anchorArticles: ["art. 1445", "art. 1707", "art. 2124", "art. 2125"],
      examMove: "No llames consentimiento a toda voluntad: en actos bilaterales se forma por oferta y aceptación.",
      memoryHook: "El silencio no firma; salvo que la ley, las partes o el contexto le pongan tinta."
    },
    {
      id: "representacion",
      title: "Representación",
      module: "Módulo 7",
      minutes: 65,
      priority: "Institución bisagra",
      thesis: "Por representación, una persona actúa a nombre de otra y los efectos radican en el patrimonio del representado.",
      topics: [
        "art. 1448",
        "representación legal",
        "representación convencional",
        "mandato",
        "poder",
        "contemplatio domini",
        "exceso de poder",
        "ratificación",
        "inoponibilidad al representado"
      ],
      anchorArticles: ["art. 43", "art. 1448", "art. 2116", "art. 2160"],
      examMove: "Separa mandato y poder: contrato por un lado, facultad representativa por otro.",
      memoryHook: "Sin contemplatio domini, el acto queda pegado al que habló."
    },
    {
      id: "vicios",
      title: "Vicios del consentimiento",
      module: "Módulo 8",
      minutes: 90,
      priority: "Zona de examen oral",
      thesis: "Error, fuerza y dolo alteran libertad o conocimiento; como regla, su sanción es nulidad relativa.",
      topics: [
        "error",
        "fuerza",
        "dolo",
        "lesión cuando corresponda",
        "requisitos",
        "efectos",
        "artículos relevantes",
        "sanción: nulidad relativa como regla"
      ],
      anchorArticles: ["arts. 1451 a 1459", "art. 44", "art. 1682", "art. 1684"],
      examMove: "Indica qué vicio opera, qué requisito falla, quién puede alegarlo y por qué no toda equivocación anula.",
      memoryHook: "El consentimiento existe, pero viene contaminado."
    },
    {
      id: "objeto",
      title: "Objeto",
      module: "Módulo 9",
      minutes: 80,
      priority: "Sanciones severas",
      thesis: "El objeto puede mirarse como cosa o hecho; debe ser determinado, posible y lícito.",
      topics: [
        "objeto del acto",
        "objeto de la obligación",
        "objeto como cosa",
        "objeto como hecho",
        "determinación",
        "posibilidad física",
        "posibilidad moral",
        "objeto lícito",
        "objeto ilícito",
        "arts. 1461 a 1466",
        "sanción por falta de objeto u objeto ilícito"
      ],
      anchorArticles: ["arts. 1460 a 1469", "art. 1461", "art. 1464", "art. 1682"],
      examMove: "Distingue objeto inexistente, imposible, indeterminado e ilícito. No todos caen por la misma puerta.",
      memoryHook: "Si el objeto desafía la realidad o al ordenamiento, el acto pierde piso."
    },
    {
      id: "causa",
      title: "Causa",
      module: "Módulo 10",
      minutes: 70,
      priority: "Doctrina delicada",
      thesis: "La causa debe ser real y lícita; su análisis distingue causa final y motivo cuando este ingresa al acto.",
      topics: [
        "art. 1467",
        "causa real",
        "causa lícita",
        "causa final",
        "causa ocasional o motivo",
        "causa ilícita",
        "ausencia de causa",
        "sanción: inexistencia o nulidad absoluta, según enfoque doctrinal"
      ],
      anchorArticles: ["art. 1467", "art. 1682"],
      examMove: "Reconoce el debate: la falta de causa se explica por inexistencia o nulidad absoluta según la posición asumida.",
      memoryHook: "La causa es el porqué jurídico; el motivo solo importa cuando el contrato lo deja entrar."
    },
    {
      id: "formalidades",
      title: "Formalidades",
      module: "Módulo 11",
      minutes: 75,
      priority: "Mapa de sanciones",
      thesis: "No toda forma es solemnidad: cada formalidad tiene finalidad y sanción propia.",
      topics: [
        "solemnidades",
        "formalidades habilitantes",
        "formalidades de publicidad",
        "formalidades de prueba",
        "formalidades convencionales",
        "solemnidad omitida: inexistencia o nulidad absoluta",
        "habilitante omitida: nulidad relativa",
        "publicidad omitida: inoponibilidad",
        "prueba omitida: privación de medio probatorio",
        "convencional omitida: no afecta validez"
      ],
      anchorArticles: ["art. 1701", "art. 1707", "art. 1682"],
      examMove: "Primero finalidad; después sanción. La forma no siempre sostiene la existencia del acto.",
      memoryHook: "La solemnidad abre la puerta. La publicidad avisa a terceros. La prueba deja huella."
    },
    {
      id: "modalidades",
      title: "Modalidades",
      module: "Módulo 12",
      minutes: 60,
      priority: "Efectos temporales",
      thesis: "Condición, plazo y modo alteran nacimiento, exigibilidad, extinción o carga del derecho.",
      topics: [
        "condición",
        "plazo",
        "modo",
        "condición suspensiva",
        "condición resolutoria",
        "plazo suspensivo",
        "plazo extintivo",
        "modo como carga",
        "efectos sobre nacimiento, exigibilidad o extinción"
      ],
      anchorArticles: ["art. 1478", "art. 1489"],
      examMove: "Condición mira incertidumbre; plazo mira certeza futura. El modo grava una liberalidad.",
      memoryHook: "La modalidad no cambia el ADN del acto; programa cuándo y cómo respira."
    },
    {
      id: "ineficacia-nulidad",
      title: "Ineficacia y nulidad",
      module: "Módulo 13",
      minutes: 100,
      priority: "Síntesis final",
      thesis: "La ineficacia agrupa formas diversas: inexistencia, nulidad, inoponibilidad, resolución, resciliación, revocación y caducidad.",
      topics: [
        "ineficacia en sentido amplio",
        "inexistencia",
        "nulidad absoluta",
        "nulidad relativa",
        "inoponibilidad",
        "resolución",
        "resciliación",
        "rescisión",
        "revocación",
        "caducidad",
        "saneamiento",
        "prescripción",
        "titulares de la acción",
        "efectos entre partes y terceros",
        "restituciones",
        "art. 1681 y siguientes"
      ],
      anchorArticles: ["art. 1681", "art. 1682", "art. 1683", "art. 1684", "art. 1687"],
      examMove: "No uses nulidad como palabra mágica. Identifica vicio, titular, saneamiento, plazo y restituciones.",
      memoryHook: "La nulidad borra hacia atrás; la inoponibilidad mira de reojo a terceros."
    }
  ].map((module) => ({ ...module, phases: routePhases }));

  const articleDetails = [
    {
      concepto: "Renuncia de derechos",
      articulo: "art. 12",
      regulation: "Permite renunciar derechos conferidos por leyes cuando solo miran al interés individual y la renuncia no está prohibida.",
      examUse: "Sirve para explicar límites de la autonomía de la voluntad.",
      example: "Un acreedor renuncia al cobro de un crédito propio, sin afectar a terceros.",
      hardExample: "Una renuncia contractual intenta privar a terceros de defensas legales que no pertenecen al renunciante.",
      mistake: "Creer que todo derecho es renunciable por estar dentro del patrimonio.",
      sanction: "Si vulnera ley prohibitiva, orden público o derechos de terceros, la renuncia no produce el efecto pretendido."
    },
    {
      concepto: "Representantes legales",
      articulo: "art. 43",
      regulation: "Identifica a quienes actúan jurídicamente por personas que la ley protege o no pueden actuar por sí mismas.",
      examUse: "Conecta capacidad, representación legal y patrimonio del representado.",
      example: "Un padre o madre representa legalmente al hijo menor en actos patrimoniales.",
      hardExample: "Un guardador actúa fuera de sus facultades y el acto pretende obligar al incapaz.",
      mistake: "Confundir representante legal con mandatario convencional.",
      sanction: "El defecto puede llevar a inoponibilidad, nulidad relativa u otras consecuencias según el acto."
    },
    {
      concepto: "Dolo y culpa",
      articulo: "art. 44",
      regulation: "Define categorías de dolo y culpa; ayuda a medir imputación, diligencia y responsabilidad.",
      examUse: "Base para distinguir dolo civil como vicio y dolo como factor de responsabilidad.",
      example: "Una parte oculta deliberadamente un defecto relevante para inducir a contratar.",
      hardExample: "La conducta es negligente, pero no alcanza intención positiva de inferir daño.",
      mistake: "Usar dolo como sinónimo de cualquier mala práctica contractual.",
      sanction: "Puede fundar rescisión, indemnización o responsabilidad, según su función en el caso."
    },
    {
      concepto: "Caución",
      articulo: "art. 46",
      regulation: "Presenta la caución como obligación accesoria destinada a asegurar el cumplimiento de otra obligación.",
      examUse: "Útil para contratos accesorios y garantías.",
      example: "Una fianza asegura el pago de una deuda principal.",
      hardExample: "Se discute si la garantía subsiste cuando cae la obligación principal.",
      mistake: "Tratar la caución como obligación autónoma desligada del crédito caucionado.",
      sanction: "Su suerte sigue normalmente a la obligación principal por accesoriedad."
    },
    {
      concepto: "Buena fe posesoria",
      articulo: "art. 706",
      regulation: "Asocia buena fe posesoria con la convicción de adquirir conforme a derecho, libre de fraude o vicio relevante.",
      examUse: "Puente entre derechos reales y buena fe subjetiva.",
      example: "Alguien compra una cosa creyendo razonablemente que el vendedor podía transferirla.",
      hardExample: "El título parece regular, pero existían señales públicas que hacían sospechosa la adquisición.",
      mistake: "Confundir buena fe posesoria con buena fe contractual objetiva.",
      sanction: "Incide en posesión regular, prescripción y restituciones."
    },
    {
      concepto: "Presunción de buena fe",
      articulo: "art. 707",
      regulation: "Establece la presunción de buena fe; quien afirma mala fe debe probarla.",
      examUse: "Clave probatoria cuando se discute conducta subjetiva.",
      example: "El poseedor no debe probar inicialmente que creyó adquirir legítimamente.",
      hardExample: "La contraparte intenta destruir la presunción mediante antecedentes de conocimiento del vicio.",
      mistake: "Exigir al poseedor probar buena fe desde el primer segundo.",
      sanction: "Desplaza la carga de acreditar mala fe al interesado."
    },
    {
      concepto: "Fuentes de las obligaciones",
      articulo: "art. 1437",
      regulation: "Enumera las fuentes clásicas de obligaciones: contrato, cuasicontrato, delito, cuasidelito y ley.",
      examUse: "Entrada obligada para ubicar cualquier obligación civil.",
      example: "Una compraventa genera obligaciones por contrato.",
      hardExample: "Un pago indebido genera restitución sin contrato, por lógica cuasicontractual.",
      mistake: "Inventar fuentes autónomas sin explicar su recepción legal.",
      sanction: "Permite determinar régimen aplicable, prueba y efectos."
    },
    {
      concepto: "Contrato o convención",
      articulo: "art. 1438",
      regulation: "Define contrato o convención como acto por el cual una parte se obliga para con otra a dar, hacer o no hacer.",
      examUse: "Sirve para separar contrato, convención y acto jurídico bilateral.",
      example: "Una compraventa obliga a entregar la cosa y pagar el precio.",
      hardExample: "Una convención extingue obligaciones sin crear una prestación nueva.",
      mistake: "Tratar contrato y convención como idénticos sin advertir el debate doctrinal.",
      sanction: "Determina si hay obligaciones exigibles entre partes."
    },
    {
      concepto: "Contrato unilateral y bilateral",
      articulo: "art. 1439",
      regulation: "Distingue contratos según si una o ambas partes resultan obligadas.",
      examUse: "Clave para condición resolutoria tácita y excepción de contrato no cumplido.",
      example: "La donación simple es unilateral; la compraventa es bilateral.",
      hardExample: "Un contrato gratuito puede generar obligaciones para ambas partes si así se estructura.",
      mistake: "Confundir contrato unilateral con acto jurídico unilateral.",
      sanction: "Activa o excluye remedios propios de contratos bilaterales."
    },
    {
      concepto: "Contrato gratuito y oneroso",
      articulo: "art. 1440",
      regulation: "Distingue contratos según utilidad para una o ambas partes.",
      examUse: "Conecta liberalidades, responsabilidad y análisis económico del contrato.",
      example: "La donación beneficia principalmente al donatario; la compraventa reporta utilidad recíproca.",
      hardExample: "Un mandato gratuito puede imponer deberes relevantes sin convertirlo en oneroso.",
      mistake: "Creer que gratuito significa sin obligación alguna.",
      sanction: "Puede alterar estándar de responsabilidad y reglas especiales."
    },
    {
      concepto: "Conmutativo y aleatorio",
      articulo: "art. 1441",
      regulation: "Distingue contratos onerosos según equivalencia conocida o contingencia incierta.",
      examUse: "Útil para lesión, riesgo y equilibrio contractual.",
      example: "La compraventa ordinaria es conmutativa; la renta vitalicia tiene estructura aleatoria.",
      hardExample: "Una venta de cosa futura puede mezclar precio cierto y riesgo asumido.",
      mistake: "Creer que todo contrato riesgoso es aleatorio.",
      sanction: "Incide en valoración de equivalencia y remedios."
    },
    {
      concepto: "Principal y accesorio",
      articulo: "art. 1442",
      regulation: "Distingue contratos que subsisten por sí solos de los que aseguran o dependen de otro.",
      examUse: "Base para cauciones y garantías.",
      example: "La compraventa es principal; la fianza es accesoria.",
      hardExample: "Una cláusula de garantía intenta sobrevivir pese a la extinción del crédito principal.",
      mistake: "Olvidar que lo accesorio normalmente sigue la suerte de lo principal.",
      sanction: "La extinción o invalidez del principal puede arrastrar al accesorio."
    },
    {
      concepto: "Elementos del acto jurídico",
      articulo: "art. 1444",
      regulation: "Distingue elementos de la esencia, de la naturaleza y accidentales.",
      examUse: "Artículo de memoria absoluta para estructurar actos jurídicos.",
      example: "El precio es esencial particular en la compraventa.",
      hardExample: "Las partes llaman arrendamiento a un acto sin renta; puede degenerar en otra figura.",
      mistake: "Confundir elemento natural con cláusula accidental.",
      sanction: "Sin esencia no hay efecto o el acto degenera; lo natural se entiende incorporado salvo exclusión."
    },
    {
      concepto: "Requisitos del acto o declaración de voluntad",
      articulo: "art. 1445",
      regulation: "Exige capacidad, consentimiento no viciado, objeto lícito y causa lícita para obligarse válidamente.",
      examUse: "Columna vertebral para existencia, validez y diagnóstico de sanciones.",
      example: "Un mayor capaz compra una cosa lícita por causa real.",
      hardExample: "Existe voluntad y objeto, pero la causa declarada encubre un fin ilícito.",
      mistake: "Leer el artículo como si resolviera por sí solo toda la teoría de existencia.",
      sanction: "La omisión conduce a nulidad absoluta, relativa o debate de inexistencia según requisito."
    },
    {
      concepto: "Incapaces",
      articulo: "art. 1447",
      regulation: "Distingue incapaces absolutos, relativos e incapacidades particulares.",
      examUse: "Permite diagnosticar capacidad y sanción del acto.",
      example: "Un menor adulto requiere reglas de habilitación para ciertos actos patrimoniales.",
      hardExample: "Una incapacidad particular prohíbe a cierto sujeto celebrar un acto específico.",
      mistake: "Aplicar la misma sanción a toda incapacidad.",
      sanction: "La incapacidad absoluta suele conducir a nulidad absoluta; la relativa, a nulidad relativa."
    },
    {
      concepto: "Representación",
      articulo: "art. 1448",
      regulation: "Los actos ejecutados a nombre de otro, con facultad legal o voluntaria, producen efectos para el representado.",
      examUse: "Artículo central para mandato, poder, ratificación e inoponibilidad.",
      example: "Un apoderado compra a nombre de su representado dentro de sus facultades.",
      hardExample: "El representante contrata sin revelar que actúa por otro y luego pretende trasladar efectos.",
      mistake: "Olvidar la contemplatio domini.",
      sanction: "Sin poder suficiente, el acto puede ser inoponible al representado salvo ratificación."
    },
    {
      concepto: "Vicios del consentimiento",
      articulo: "arts. 1451 a 1459",
      regulation: "Regulan error, fuerza y dolo como alteraciones de la voluntad jurídicamente relevante.",
      examUse: "Siempre identifica vicio, requisito, prueba, titular y sanción.",
      example: "Una parte contrata por amenaza grave e injusta.",
      hardExample: "Un error esencial impide saber si hay consentimiento o solo voluntad viciada.",
      mistake: "Anular por cualquier error irrelevante.",
      sanction: "Regla general: nulidad relativa; hay debates en error esencial."
    },
    {
      concepto: "Objeto y causa",
      articulo: "arts. 1460 a 1469",
      regulation: "Agrupan reglas sobre objeto del acto, objeto ilícito, causa real y causa lícita.",
      examUse: "Zona de sanción intensa: objeto ilícito y causa ilícita suelen llevar a nulidad absoluta.",
      example: "Prometer una prestación física y jurídicamente posible.",
      hardExample: "El objeto parece lícito, pero la causa real es recompensar un hecho inmoral.",
      mistake: "Confundir objeto ilícito con causa ilícita.",
      sanction: "Falta de objeto abre debate de inexistencia; ilicitud conduce a nulidad absoluta."
    },
    {
      concepto: "Obligaciones naturales",
      articulo: "art. 1470",
      regulation: "Reconoce obligaciones que no dan acción para exigir cumplimiento, pero autorizan retener lo pagado.",
      examUse: "Sirve para separar deber moral, obligación civil y efecto jurídico mínimo.",
      example: "Se paga voluntariamente una deuda que ya no podía cobrarse judicialmente.",
      hardExample: "Se discute si el pago fue libre o si hubo presión indebida para retenerlo.",
      mistake: "Creer que obligación natural equivale a inexistencia jurídica.",
      sanction: "No hay acción para cobrar, pero el pago voluntario puede quedar firme."
    },
    {
      concepto: "Condición potestativa",
      articulo: "art. 1478",
      regulation: "Regula límites de condiciones que dependen de la voluntad de una parte.",
      examUse: "Pregunta clásica para distinguir modalidad válida de condición puramente potestativa problemática.",
      example: "El efecto queda sujeto a un hecho futuro con intervención de una parte.",
      hardExample: "Una obligación depende exclusivamente del mero querer del deudor.",
      mistake: "Invalidar toda condición que contenga algún elemento voluntario.",
      sanction: "Puede afectar validez o eficacia de la obligación según su estructura."
    },
    {
      concepto: "Condición resolutoria tácita",
      articulo: "art. 1489",
      regulation: "Va envuelta en contratos bilaterales para el caso de incumplimiento de una parte.",
      examUse: "Conecta elemento de la naturaleza, resolución e indemnización.",
      example: "El comprador no paga; el vendedor puede pedir resolución o cumplimiento según proceda.",
      hardExample: "Ambas partes incumplen y se activa además excepción de contrato no cumplido.",
      mistake: "Creer que debe pactarse expresamente para existir.",
      sanction: "Permite pedir cumplimiento o resolución, con indemnización cuando corresponda."
    },
    {
      concepto: "Fuerza obligatoria del contrato",
      articulo: "art. 1545",
      regulation: "Afirma que el contrato legalmente celebrado obliga a las partes como ley privada.",
      examUse: "Artículo de memoria para autonomía de la voluntad y efecto vinculante.",
      example: "Una parte no puede desentenderse del contrato porque dejó de convenirle.",
      hardExample: "Una causa legal posterior habilita terminación o revisión del vínculo.",
      mistake: "Usarlo para negar toda intervención de buena fe, ley o causa legal.",
      sanction: "El incumplimiento habilita remedios contractuales."
    },
    {
      concepto: "Buena fe contractual",
      articulo: "art. 1546",
      regulation: "Exige ejecutar contratos de buena fe y extiende obligaciones a lo que emana de naturaleza, ley o costumbre.",
      examUse: "Base de buena fe objetiva: lealtad, cooperación y coherencia contractual.",
      example: "Una parte debe entregar información necesaria para cumplir correctamente.",
      hardExample: "El contrato guarda silencio, pero la naturaleza de la obligación impone deberes laterales.",
      mistake: "Reducir buena fe a buena intención subjetiva.",
      sanction: "Puede ampliar deberes, limitar derechos e incidir en responsabilidad."
    },
    {
      concepto: "Excepción de contrato no cumplido",
      articulo: "art. 1552",
      regulation: "Permite resistir cumplimiento cuando la contraparte no ha cumplido lo que debía en un contrato bilateral.",
      examUse: "Conecta incumplimiento recíproco, mora y contratos bilaterales.",
      example: "No entrego si la contraparte no paga cuando debía hacerlo simultáneamente.",
      hardExample: "El incumplimiento propio es menor y se invoca para bloquear toda prestación.",
      mistake: "Aplicarla a contratos unilaterales.",
      sanction: "Suspende o neutraliza pretensiones mientras subsista incumplimiento correlativo."
    },
    {
      concepto: "Promesa",
      articulo: "art. 1554",
      regulation: "Establece requisitos para que la promesa de celebrar contrato produzca obligación exigible.",
      examUse: "Clásico de examen: promesa, solemnidad escrita, contrato prometido y plazo o condición.",
      example: "Promesa escrita de compraventa con plazo y especificación del contrato definitivo.",
      hardExample: "Falta determinar elementos esenciales del contrato prometido.",
      mistake: "Confundir promesa con compraventa definitiva.",
      sanction: "Sin requisitos, la promesa no genera la obligación pretendida."
    },
    {
      concepto: "Concepto de nulidad",
      articulo: "art. 1681",
      regulation: "Vincula nulidad con falta de requisitos prescritos para el valor del acto o contrato.",
      examUse: "Punto de partida para nulidad absoluta y relativa.",
      example: "Un acto celebrado con vicio legal puede ser declarado nulo judicialmente.",
      hardExample: "La falta parece de existencia, pero se discute si el Código la reconduce a nulidad.",
      mistake: "Creer que la nulidad opera siempre de pleno derecho.",
      sanction: "Ineficacia retroactiva una vez declarada, con restituciones según reglas."
    },
    {
      concepto: "Nulidad absoluta y relativa",
      articulo: "art. 1682",
      regulation: "Distingue nulidad absoluta y relativa según naturaleza del requisito omitido o vicio.",
      examUse: "Artículo quirúrgico: sanción, titularidad y saneamiento dependen de esta distinción.",
      example: "Objeto ilícito conduce a nulidad absoluta; vicio del consentimiento, por regla, a relativa.",
      hardExample: "Error esencial: debate entre inexistencia, nulidad absoluta y nulidad relativa.",
      mistake: "Mandar todo vicio grave a nulidad absoluta sin fundamento.",
      sanction: "Determina acción, titulares, saneamiento y plazo."
    },
    {
      concepto: "Titulares y saneamiento de nulidad absoluta",
      articulo: "art. 1683",
      regulation: "Regula quién puede alegar nulidad absoluta y su régimen de saneamiento.",
      examUse: "Indispensable para responder quién demanda y cuándo.",
      example: "Un interesado pide nulidad por objeto ilícito.",
      hardExample: "Quien celebró el acto conocía o debía conocer el vicio y pretende alegarlo.",
      mistake: "Permitir ratificación ordinaria de nulidad absoluta.",
      sanction: "La nulidad absoluta no se sanea por ratificación; prescribe en los términos legales."
    },
    {
      concepto: "Nulidad relativa",
      articulo: "art. 1684",
      regulation: "Reconoce legitimación de quienes fueron protegidos por la regla, sus herederos o cesionarios.",
      examUse: "Conecta incapacidad relativa, vicios del consentimiento y rescisión.",
      example: "La víctima de dolo demanda rescisión del contrato.",
      hardExample: "Un tercero interesado intenta alegar una nulidad establecida solo en beneficio de otro.",
      mistake: "Tratar nulidad relativa como defensa pública del ordenamiento.",
      sanction: "Puede sanearse por ratificación o prescripción."
    },
    {
      concepto: "Efectos de la nulidad",
      articulo: "art. 1687",
      regulation: "Ordena efectos restitutorios de la nulidad declarada, volviendo a las partes al estado anterior cuando procede.",
      examUse: "Obligatorio al cerrar un caso de nulidad.",
      example: "Declarada la nulidad, se restituyen precio y cosa si es posible.",
      hardExample: "Hay terceros, deterioros o frutos que modifican la restitución simple.",
      mistake: "Diagnosticar nulidad y olvidar efectos entre partes y terceros.",
      sanction: "Retroactividad y restituciones según reglas legales."
    },
    {
      concepto: "Carga de la prueba",
      articulo: "art. 1698",
      regulation: "Distribuye la carga de probar obligaciones o su extinción.",
      examUse: "Cierra argumentos: no basta tener razón, hay que saber quién prueba.",
      example: "El acreedor prueba la obligación; el deudor prueba el pago.",
      hardExample: "Una parte alega simulación o mala fe contra la apariencia documental.",
      mistake: "Confundir carga de alegar con carga de probar.",
      sanction: "Quien no prueba el supuesto que le incumbe pierde ese punto del litigio."
    },
    {
      concepto: "Instrumento público defectuoso",
      articulo: "art. 1701",
      regulation: "Si falta instrumento público exigido como solemnidad, el acto se mira como no ejecutado o celebrado para ese efecto.",
      examUse: "Clave para solemnidades y prueba de actos solemnes.",
      example: "Se intenta probar por testigos una solemnidad que la ley exige por escritura pública.",
      hardExample: "Existe documento, pero carece de una exigencia que lo hace defectuoso como instrumento público.",
      mistake: "Tratar la solemnidad omitida como mera dificultad probatoria.",
      sanction: "Inexistencia o nulidad absoluta según postura; en todo caso, colapso del efecto solemne."
    },
    {
      concepto: "Contraescrituras",
      articulo: "art. 1707",
      regulation: "Ordena efectos de contraescrituras, especialmente frente a terceros y publicidad de modificaciones.",
      examUse: "Esencial para simulación, voluntad real y declarada.",
      example: "Las partes pactan en privado un precio distinto al declarado públicamente.",
      hardExample: "Un tercero confió en la escritura pública y luego aparece una contraescritura no publicitada.",
      mistake: "Hacer oponible a terceros todo pacto oculto.",
      sanction: "Puede haber inoponibilidad frente a terceros protegidos."
    },
    {
      concepto: "Mandato",
      articulo: "art. 2116",
      regulation: "Define mandato como encargo de gestionar negocios ajenos por cuenta y riesgo del mandante.",
      examUse: "Separa contrato de mandato, poder de representación y gestión efectiva.",
      example: "Una persona encarga a otra vender un bien por su cuenta.",
      hardExample: "Hay mandato interno, pero no poder suficiente frente al tercero.",
      mistake: "Creer que todo mandato implica representación frente a terceros.",
      sanction: "Genera obligaciones entre mandante y mandatario; la representación requiere facultad suficiente."
    },
    {
      concepto: "Simple recomendación",
      articulo: "art. 2121",
      regulation: "Distingue mandato de consejo o recomendación sin encargo jurídico obligatorio.",
      examUse: "Evita ver mandato donde solo hay sugerencia.",
      example: "Alguien recomienda invertir, sin asumir gestión de negocio ajeno.",
      hardExample: "La recomendación viene acompañada de instrucciones y aceptación de gestionar.",
      mistake: "Convertir toda asesoría en mandato.",
      sanction: "Sin mandato, no nacen deberes propios de mandatario."
    },
    {
      concepto: "Aceptación tácita del mandato",
      articulo: "art. 2124",
      regulation: "Admite aceptación tácita cuando el mandatario ejecuta actos que suponen aceptar el encargo.",
      examUse: "Conecta voluntad tácita y mandato.",
      example: "El encargado comienza a negociar en los términos del encargo.",
      hardExample: "Realiza actos ambiguos que podrían ser cortesía, gestión oficiosa o mandato.",
      mistake: "Exigir siempre aceptación expresa.",
      sanction: "Puede perfeccionar el mandato y activar obligaciones del mandatario."
    },
    {
      concepto: "Silencio en mandato",
      articulo: "art. 2125",
      regulation: "Contempla supuestos donde el silencio puede tener relevancia en mandato, especialmente por profesión u oficio.",
      examUse: "Excepción elegante a la regla de que el silencio no obliga.",
      example: "Quien por su oficio se encarga de negocios ajenos recibe encargo y guarda silencio en circunstancias relevantes.",
      hardExample: "Se discute si la relación previa justifica atribuir valor jurídico al silencio.",
      mistake: "Decir que el silencio nunca produce consecuencias.",
      sanction: "Puede operar como aceptación o generar responsabilidad según el contexto normativo."
    },
    {
      concepto: "Exceso en mandato",
      articulo: "art. 2160",
      regulation: "Regula consecuencias del mandatario que se excede en los límites del mandato.",
      examUse: "Conecta representación, poder, inoponibilidad y ratificación.",
      example: "El mandatario compra por precio superior al límite autorizado.",
      hardExample: "El tercero conocía el límite, pero igual intenta obligar al mandante.",
      mistake: "Obligar automáticamente al mandante por todo acto del mandatario.",
      sanction: "El exceso puede ser inoponible al mandante, salvo ratificación u otra regla aplicable."
    }
  ];

  function makeArticleEntry(item) {
    return {
      tipo: "artículo",
      concepto: item.concepto,
      articulo: item.articulo,
      "definición_20_palabras": `${item.concepto}: ${item.regulation}`,
      "explicación_80_20": item.regulation,
      desarrollo_doctrinal: `${item.examUse} En examen conviene vincular la norma con existencia, validez o eficacia, y luego cerrar con sanción o efecto.`,
      ejemplo_simple: item.example,
      ejemplo_difícil: item.hardExample,
      error_frecuente: item.mistake,
      pregunta_oral: `Explique ${item.concepto.toLowerCase()} y señale la utilidad del ${item.articulo}.`,
      respuesta_20_segundos: `${item.articulo}: ${item.regulation}`,
      respuesta_1_minuto: `${item.articulo} se usa para ${item.examUse.toLowerCase()} Ejemplo: ${item.example} El error típico es ${item.mistake.toLowerCase()}`,
      conexión_con_otros_conceptos: "Autonomía privada, requisitos del acto, prueba, sanciones civiles y efectos frente a partes o terceros.",
      sanción_o_efecto: item.sanction,
      nivel_de_memorización: "Memoria normativa prioritaria",
      utilidad_examen: item.examUse
    };
  }

  const conceptEntries = [
    {
      tipo: "concepto",
      concepto: "Acto jurídico",
      articulo: "Doctrina construida desde normas del Libro IV y reglas generales del Código Civil",
      "definición_20_palabras": "Manifestación de voluntad destinada a producir efectos jurídicos: crear, modificar o extinguir derechos y obligaciones.",
      "explicación_80_20": "El acto jurídico exige voluntad manifestada e intención jurídica. No basta un hecho humano: el Derecho debe reconocerle efectos si respeta sus límites.",
      desarrollo_doctrinal: "El apunte de Integración destaca que el Código Civil chileno no formula una teoría sistemática del acto jurídico; la doctrina articula normas generales para estudiar existencia, validez y eficacia.",
      ejemplo_simple: "Dos partes celebran compraventa: voluntad común, objeto, causa y efectos obligacionales.",
      ejemplo_difícil: "Un testamento cumple solemnidades, pero el testador carece de voluntad seria por privación de razón.",
      error_frecuente: "Confundir acto jurídico con cualquier conducta humana que produce consecuencias indirectas.",
      pregunta_oral: "Defina acto jurídico y distíngalo de hecho jurídico.",
      respuesta_20_segundos: "Es la manifestación de voluntad hecha con intención de producir efectos jurídicos reconocidos por el ordenamiento.",
      respuesta_1_minuto: "El acto jurídico se diferencia del hecho jurídico porque incorpora voluntad dirigida a efectos de derecho. La doctrina chilena lo ordena en existencia, validez y eficacia: primero debe nacer, luego no estar viciado y finalmente producir los efectos queridos o atribuidos por la ley.",
      conexión_con_otros_conceptos: "Voluntad, consentimiento, objeto, causa, solemnidades, nulidad e ineficacia.",
      sanción_o_efecto: "Si falta un requisito de existencia, se discute inexistencia o nulidad absoluta; si falta validez, procede nulidad según el vicio.",
      nivel_de_memorización: "Definición troncal"
    },
    {
      tipo: "concepto",
      concepto: "Existencia, validez y eficacia",
      articulo: "art. 1445, art. 1681 y doctrina",
      "definición_20_palabras": "Existencia es nacimiento del acto; validez es ausencia de vicios estructurales; eficacia es producción de efectos.",
      "explicación_80_20": "La tríada evita diagnósticos imprecisos: no es igual que falte voluntad a que exista dolo, ni que el acto sea válido pero inoponible.",
      desarrollo_doctrinal: "La estructura aparece en el apunte como eje de la Teoría General: nacimiento a la vida jurídica, ausencia de vicio estructural y producción de efectos.",
      ejemplo_simple: "Compraventa solemne sin escritura pública: problema de solemnidad, no de mero incumplimiento.",
      ejemplo_difícil: "Contrato válido entre partes, pero no publicitado frente a terceros: eficacia externa comprometida.",
      error_frecuente: "Usar nulidad para todo defecto, incluso cuando el problema es inoponibilidad o prueba.",
      pregunta_oral: "Distinga existencia, validez y eficacia con un ejemplo.",
      respuesta_20_segundos: "Existencia: el acto nace; validez: nace sano; eficacia: produce efectos frente a quienes corresponda.",
      respuesta_1_minuto: "Primero pregunto si hay voluntad, objeto, causa y solemnidad exigida. Luego examino capacidad, vicios, objeto lícito y causa lícita. Finalmente reviso si el acto produce efectos, por ejemplo frente a terceros. Esa secuencia estabiliza el análisis.",
      conexión_con_otros_conceptos: "Solemnidades, nulidad absoluta, nulidad relativa, inoponibilidad y restituciones.",
      sanción_o_efecto: "Inexistencia o nulidad absoluta para existencia omitida; nulidad absoluta o relativa para validez; inoponibilidad u otra ineficacia para eficacia.",
      nivel_de_memorización: "Mapa mental obligatorio"
    },
    {
      tipo: "concepto",
      concepto: "Voluntad",
      articulo: "art. 1445 y reglas sobre manifestación",
      "definición_20_palabras": "Querer jurídico serio, sincero y manifestado, capaz de activar efectos reconocidos por el Derecho.",
      "explicación_80_20": "La voluntad interna no basta: debe exteriorizarse. Puede ser expresa, tácita, presunta o, excepcionalmente, derivarse del silencio.",
      desarrollo_doctrinal: "El apunte recalca que voluntad tácita requiere conducta inequívoca; el silencio, por regla general, no equivale a manifestación.",
      ejemplo_simple: "Firmar una escritura manifiesta voluntad expresa.",
      ejemplo_difícil: "Un heredero ejecuta actos que solo podría realizar como aceptante, configurando voluntad tácita.",
      error_frecuente: "Confundir silencio con voluntad tácita; la tácita exige conducta concluyente.",
      pregunta_oral: "¿Cuándo el silencio puede tener valor jurídico?",
      respuesta_20_segundos: "Como regla no obliga; excepcionalmente vale por ley, acuerdo, relación previa o circunstancias calificadas.",
      respuesta_1_minuto: "La voluntad debe exteriorizarse. La expresa usa signos directos; la tácita se deduce de hechos inequívocos; la presunta surge de una atribución legal o judicial. El silencio no manifiesta nada salvo excepción: ley, partes, oficio, relación previa o buena fe pueden convertirlo en relevante.",
      conexión_con_otros_conceptos: "Consentimiento, simulación, mandato, art. 2124, art. 2125 y art. 1707.",
      sanción_o_efecto: "Sin voluntad manifestada no hay acto; con voluntad viciada puede haber nulidad relativa.",
      nivel_de_memorización: "Alta prioridad"
    },
    {
      tipo: "concepto",
      concepto: "Consentimiento",
      articulo: "arts. 1451 a 1459; Código de Comercio como referencia formativa",
      "definición_20_palabras": "Acuerdo de voluntades necesario para formar actos bilaterales, especialmente contratos.",
      "explicación_80_20": "No es una voluntad aislada: requiere convergencia entre oferta y aceptación. Puede existir, pero estar viciado por error, fuerza o dolo.",
      desarrollo_doctrinal: "El Código Civil regula vicios, pero no sistematiza formación del consentimiento; la doctrina recurre a reglas mercantiles por analogía.",
      ejemplo_simple: "Una oferta de vender y una aceptación pura y simple forman consentimiento.",
      ejemplo_difícil: "La aceptación llega alterada por condiciones nuevas; puede operar como nueva oferta.",
      error_frecuente: "Llamar consentimiento a la voluntad unilateral del testador.",
      pregunta_oral: "Diferencie voluntad y consentimiento.",
      respuesta_20_segundos: "Voluntad es querer jurídico manifestado; consentimiento es acuerdo de voluntades en actos bilaterales.",
      respuesta_1_minuto: "Todo consentimiento supone voluntad, pero no toda voluntad supone consentimiento. El testamento requiere voluntad unilateral; el contrato exige acuerdo. Luego se revisa si el consentimiento fue libre y consciente, porque error, fuerza o dolo lo vician.",
      conexión_con_otros_conceptos: "Oferta, aceptación, vicios, nulidad relativa y contratos bilaterales.",
      sanción_o_efecto: "Falta de consentimiento compromete existencia; vicio del consentimiento lleva normalmente a nulidad relativa.",
      nivel_de_memorización: "Comparación fina"
    },
    {
      tipo: "concepto",
      concepto: "Simulación",
      articulo: "art. 1707 como regla clave frente a terceros",
      "definición_20_palabras": "Divergencia deliberada entre voluntad declarada y voluntad real para crear apariencia jurídica.",
      "explicación_80_20": "La simulación exige acuerdo simulatorio. Puede ser absoluta, si no se quiere acto alguno, o relativa, si se encubre otro acto.",
      desarrollo_doctrinal: "La tensión voluntad real/declarada obliga a proteger terceros que confiaron en la apariencia, especialmente por contraescrituras no oponibles.",
      ejemplo_simple: "Se declara compraventa, pero las partes no quieren transferir nada.",
      ejemplo_difícil: "Se declara venta por un precio y en contraescritura aparece una donación encubierta con efectos sucesorios.",
      error_frecuente: "Confundir simulación con reserva mental unilateral.",
      pregunta_oral: "Explique simulación absoluta y relativa.",
      respuesta_20_segundos: "En la absoluta no se quiere acto; en la relativa se declara uno para ocultar otro.",
      respuesta_1_minuto: "La simulación descansa en un acuerdo entre partes para producir apariencia. La voluntad declarada puede proteger a terceros, mientras la voluntad real opera entre partes si se prueba y no vulnera la ley. El art. 1707 es clave para contraescrituras.",
      conexión_con_otros_conceptos: "Voluntad declarada, contraescrituras, prueba, nulidad, inoponibilidad.",
      sanción_o_efecto: "Puede producir inoponibilidad a terceros y nulidad si el acto encubierto vulnera requisitos legales.",
      nivel_de_memorización: "Alta dificultad"
    },
    {
      tipo: "concepto",
      concepto: "Representación",
      articulo: "art. 1448",
      "definición_20_palabras": "Institución por la cual una persona actúa a nombre de otra y los efectos radican en el representado.",
      "explicación_80_20": "Exige facultad y actuación a nombre ajeno. Puede nacer de la ley o de voluntad; no equivale siempre a mandato.",
      desarrollo_doctrinal: "El apunte recalca que el Código no regula sistemáticamente representación; el art. 1448 permite construirla dogmáticamente.",
      ejemplo_simple: "Apoderado firma contrato dentro del poder conferido.",
      "ejemplo_difícil": "Mandatario con encargo interno, pero sin poder suficiente ante tercero, celebra contrato excediendo límites.",
      error_frecuente: "Creer que mandato y representación son sinónimos exactos.",
      pregunta_oral: "¿Qué ocurre si el representante excede su poder?",
      respuesta_20_segundos: "El acto no obliga al representado en lo excedido, salvo ratificación u otra regla; puede haber inoponibilidad.",
      respuesta_1_minuto: "La representación requiere facultad y contemplatio domini. Si falta poder o se excede, el tercero no puede trasladar automáticamente efectos al representado. El representado puede ratificar; si no, se analiza inoponibilidad y eventual responsabilidad del agente.",
      conexión_con_otros_conceptos: "Mandato, poder, ratificación, art. 2160, inoponibilidad.",
      sanción_o_efecto: "Radicación de efectos en el representado si hay poder; inoponibilidad si se actúa fuera de facultades.",
      nivel_de_memorización: "Artículo exacto"
    },
    {
      tipo: "concepto",
      concepto: "Objeto ilícito",
      articulo: "arts. 1461 a 1466 y art. 1682",
      "definición_20_palabras": "Objeto contrario a la ley, moral, buenas costumbres o casos específicos previstos por el Código.",
      "explicación_80_20": "El objeto debe ser real o posible, determinado y lícito. Si recae en hipótesis de ilicitud, la sanción es severa.",
      desarrollo_doctrinal: "El Código no ofrece una definición general de objeto ilícito, sino casos: derecho público chileno, pactos sucesorios, enajenaciones prohibidas, condonación de dolo futuro, juegos prohibidos y actos vedados por ley.",
      ejemplo_simple: "Se pacta condonar anticipadamente el dolo futuro de una parte.",
      "ejemplo_difícil": "Se promete enajenar una cosa embargada sin autorización judicial o del acreedor cuando la ley la exige.",
      error_frecuente: "Confundir imposibilidad física con objeto ilícito.",
      pregunta_oral: "Enumere casos de objeto ilícito y su sanción.",
      respuesta_20_segundos: "Objeto ilícito aparece en los arts. 1462 a 1466 y conduce a nulidad absoluta.",
      respuesta_1_minuto: "Primero identifico si el objeto es cosa o hecho. Luego reviso realidad, determinación, posibilidad y licitud. Si cae en una hipótesis de objeto ilícito, como contravenir derecho público chileno o ciertos actos prohibidos, la sanción típica es nulidad absoluta por art. 1682.",
      conexión_con_otros_conceptos: "Objeto, causa ilícita, nulidad absoluta, art. 1464.",
      sanción_o_efecto: "Nulidad absoluta por objeto ilícito.",
      nivel_de_memorización: "Alta prioridad"
    },
    {
      tipo: "concepto",
      concepto: "Causa ilícita",
      articulo: "art. 1467 y art. 1682",
      "definición_20_palabras": "Causa prohibida por la ley, contraria a buenas costumbres u orden público.",
      "explicación_80_20": "La causa debe ser real y lícita. La causa final explica función jurídica; el motivo solo importa cuando se incorpora al acto.",
      desarrollo_doctrinal: "La causa es una zona doctrinal sensible: ausencia de causa puede leerse como inexistencia o nulidad absoluta, según la tesis.",
      ejemplo_simple: "Prometer dinero como recompensa por cometer un delito.",
      "ejemplo_difícil": "Un contrato aparentemente neutro se celebra para encubrir una finalidad inmoral compartida por ambas partes.",
      error_frecuente: "Confundir causa con motivo psicológico irrelevante.",
      pregunta_oral: "Diferencie causa final y causa ocasional.",
      respuesta_20_segundos: "La causa final es función jurídica típica; el motivo es impulso subjetivo y solo importa si entra al acto.",
      respuesta_1_minuto: "La causa real y lícita se exige para la obligación. La causa final mira la función objetiva del acto; la ocasional o motivo puede importar si fue determinante y conocido o incorporado. La causa ilícita arrastra nulidad absoluta; la falta de causa abre debate doctrinal.",
      conexión_con_otros_conceptos: "Objeto ilícito, art. 1467, nulidad absoluta, inexistencia.",
      sanción_o_efecto: "Causa ilícita: nulidad absoluta; ausencia de causa: inexistencia o nulidad absoluta según enfoque.",
      nivel_de_memorización: "Doctrina de precisión"
    },
    {
      tipo: "concepto",
      concepto: "Formalidades",
      articulo: "art. 1701, art. 1707 y reglas especiales",
      "definición_20_palabras": "Requisitos externos exigidos por ley o partes para existencia, habilitación, publicidad, prueba o disciplina convencional.",
      "explicación_80_20": "Cada formalidad tiene finalidad y sanción: solemnidad, habilitación, publicidad, prueba y convencional no se tratan igual.",
      desarrollo_doctrinal: "El resumen Mejías subraya la matriz de sanciones: solemnidad omitida, nulidad o inexistencia; habilitante, nulidad relativa; publicidad, inoponibilidad; prueba, privación probatoria; convencional, sin afectar validez.",
      ejemplo_simple: "La escritura pública opera como solemnidad en actos que la ley exige solemnemente.",
      "ejemplo_difícil": "Un acto válido entre partes no se inscribe o publica y un tercero queda protegido por inoponibilidad.",
      error_frecuente: "Llamar solemnidad a toda forma escrita.",
      pregunta_oral: "Clasifique formalidades y sanciones.",
      respuesta_20_segundos: "Solemnidad: existencia o nulidad absoluta; habilitante: nulidad relativa; publicidad: inoponibilidad; prueba: privación probatoria; convencional: no invalida.",
      respuesta_1_minuto: "La clave es la finalidad. La solemnidad manifiesta voluntad en actos solemnes; la habilitante protege incapaces o patrimonios; la publicidad protege terceros; la prueba conserva evidencia; la convencional ordena conducta de partes. La sanción sigue esa finalidad.",
      conexión_con_otros_conceptos: "Solemnidad, capacidad, inoponibilidad, prueba e instrumento público.",
      sanción_o_efecto: "Depende de la clase: inexistencia/nulidad absoluta, nulidad relativa, inoponibilidad, privación probatoria o efecto convencional.",
      nivel_de_memorización: "Matriz obligatoria"
    },
    {
      tipo: "concepto",
      concepto: "Nulidad absoluta",
      articulo: "arts. 1681 a 1683",
      "definición_20_palabras": "Sanción civil por vicios graves vinculados al interés general o requisitos esenciales de valor.",
      "explicación_80_20": "Protege orden público civil. Puede alegarla quien tenga interés, con límites; no se sanea por ratificación.",
      desarrollo_doctrinal: "El art. 1682 ubica causales típicas: objeto ilícito, causa ilícita, incapacidad absoluta y otros defectos que la ley sanciona así.",
      ejemplo_simple: "Contrato con objeto ilícito.",
      "ejemplo_difícil": "Persona que conocía el vicio intenta aprovecharse de su propia torpeza procesal.",
      error_frecuente: "Creer que toda nulidad grave es automáticamente absoluta.",
      pregunta_oral: "Explique titulares y saneamiento de la nulidad absoluta.",
      respuesta_20_segundos: "La alegan interesados legitimados; puede declararse de oficio en ciertos casos; no se sanea por ratificación.",
      respuesta_1_minuto: "La nulidad absoluta mira el interés general. Sus causales deben fundarse normativamente. La legitimación está en el art. 1683 y tiene restricciones. No se ratifica; su saneamiento depende del transcurso del plazo legal. Declarada, opera retroactivamente con restituciones.",
      conexión_con_otros_conceptos: "Objeto ilícito, causa ilícita, incapacidad absoluta, art. 1687.",
      sanción_o_efecto: "Ineficacia retroactiva declarada judicialmente y restituciones.",
      nivel_de_memorización: "Examen seguro"
    },
    {
      tipo: "concepto",
      concepto: "Nulidad relativa",
      articulo: "arts. 1682 y 1684",
      "definición_20_palabras": "Sanción protectora de intereses particulares por vicios como incapacidad relativa o consentimiento viciado.",
      "explicación_80_20": "Solo pueden alegarla quienes la ley quiso proteger, sus herederos o cesionarios. Puede sanearse por ratificación o prescripción.",
      desarrollo_doctrinal: "El art. 1682 cierra con regla residual: otros vicios producen nulidad relativa y dan derecho a rescisión.",
      ejemplo_simple: "Contrato celebrado bajo dolo principal de la contraparte.",
      "ejemplo_difícil": "El beneficiario ratifica expresa o tácitamente después de cesar el vicio.",
      error_frecuente: "Permitir que cualquier tercero invoque nulidad relativa.",
      pregunta_oral: "¿Por qué los vicios del consentimiento producen normalmente nulidad relativa?",
      respuesta_20_segundos: "Porque protegen al contratante afectado, no directamente al orden público general.",
      respuesta_1_minuto: "La nulidad relativa responde a un defecto de protección individual: incapacidad relativa, error, fuerza, dolo o formalidad habilitante omitida. La acción pertenece al beneficiado, sus herederos o cesionarios, y se sanea por ratificación o prescripción.",
      conexión_con_otros_conceptos: "Vicios del consentimiento, incapacidad relativa, formalidades habilitantes.",
      sanción_o_efecto: "Rescisión del acto, saneable por ratificación o prescripción.",
      nivel_de_memorización: "Alta prioridad"
    },
    {
      tipo: "concepto",
      concepto: "Inoponibilidad",
      articulo: "Reglas de publicidad, representación y protección de terceros",
      "definición_20_palabras": "Ineficacia relativa: el acto existe y puede ser válido, pero no perjudica a ciertos terceros o representados.",
      "explicación_80_20": "La inoponibilidad no mata el acto; impide hacerlo valer contra quien el Derecho protege.",
      desarrollo_doctrinal: "El apunte la ubica dentro de ineficacias externas: causas ajenas al acto mismo pueden impedir efectos frente a terceros.",
      ejemplo_simple: "Contraescritura no oponible a tercero que confió en escritura pública.",
      "ejemplo_difícil": "Mandatario excede poder y el tercero intenta obligar al mandante sin ratificación.",
      error_frecuente: "Confundir inoponibilidad con nulidad.",
      pregunta_oral: "Diferencie nulidad e inoponibilidad.",
      respuesta_20_segundos: "La nulidad afecta validez; la inoponibilidad limita efectos frente a ciertos sujetos.",
      respuesta_1_minuto: "Un acto nulo tiene un vicio estructural y requiere declaración para retrotraer efectos. Un acto inoponible puede existir y ser válido, pero no perjudica al tercero o representado protegido. La pregunta no es si nació, sino contra quién puede hacerse valer.",
      conexión_con_otros_conceptos: "Formalidades de publicidad, art. 1707, representación, exceso de mandato.",
      sanción_o_efecto: "Privación de efectos frente al sujeto protegido.",
      nivel_de_memorización: "Diferencia fina"
    }
  ];

  const codexEntries = [...conceptEntries, ...articleDetails.map(makeArticleEntry)].map((entry) => {
    requiredCodexFields.forEach((field) => {
      if (!entry[field]) {
        entry[field] = "Pendiente de completar con apunte del curso.";
      }
    });
    return entry;
  });

  const diagnosticCases = [
    {
      id: "caso-solemnidad-escritura",
      title: "El inmueble sin escritura",
      facts: "En una compraventa de inmueble, las partes acuerdan precio y cosa por mensajes privados. Pagan una parte del precio y luego piden cumplimiento forzado como si el contrato solemne ya respirara.",
      question: "Diagnóstico jurídico principal",
      correct: {
        requisito: "Solemnidad exigida para perfeccionamiento",
        institucion: "Formalidad solemne",
        articulo: "art. 1701 como regla de instrumento público defectuoso; reglas especiales del acto solemne",
        sancion: "Inexistencia o nulidad absoluta, según tesis; el acto no produce el efecto solemne pretendido",
        efecto: "No basta probar el acuerdo por mensajes si la solemnidad era modo de manifestar voluntad"
      },
      options: [
        "Vicio del consentimiento; art. 1451; nulidad relativa",
        "Solemnidad omitida; art. 1701; inexistencia o nulidad absoluta",
        "Formalidad de publicidad omitida; inoponibilidad a terceros",
        "Elemento accidental omitido; el contrato queda puro y simple"
      ],
      answerIndex: 1,
      feedback: "Solemnidad omitida. El expediente no está enfermo: no alcanzó a cruzar el umbral formal."
    },
    {
      id: "caso-dolo-principal",
      title: "El vendedor de sombras",
      facts: "Una parte oculta deliberadamente que la máquina vendida está inutilizable. La otra contrató precisamente porque creyó que funcionaba para su giro.",
      question: "Seleccione institución y sanción",
      correct: {
        requisito: "Voluntad exenta de vicios",
        institucion: "Dolo principal o determinante",
        articulo: "art. 1458 dentro de arts. 1451 a 1459",
        sancion: "Nulidad relativa como regla, con posible indemnización",
        efecto: "La víctima puede pedir rescisión si prueba requisitos"
      },
      options: [
        "Dolo principal; art. 1458; nulidad relativa",
        "Objeto ilícito; art. 1466; nulidad absoluta",
        "Error de derecho; art. 1452; no vicia consentimiento",
        "Simulación absoluta; art. 1707; inoponibilidad"
      ],
      answerIndex: 0,
      feedback: "Diagnóstico correcto. El consentimiento fue capturado por una maniobra; la nulidad relativa empieza a parpadear."
    },
    {
      id: "caso-exceso-mandato",
      title: "El apoderado con hambre de abismo",
      facts: "El mandante autoriza comprar hasta 3.000 UF. El mandatario compra a 4.200 UF a nombre del mandante. El vendedor conocía el límite del poder.",
      question: "Efecto frente al representado",
      correct: {
        requisito: "Facultad representativa suficiente",
        institucion: "Exceso de poder o mandato",
        articulo: "art. 1448 y art. 2160",
        sancion: "Inoponibilidad al representado en lo excedido, salvo ratificación",
        efecto: "El mandante no queda obligado automáticamente por el exceso"
      },
      options: [
        "Nulidad absoluta por objeto ilícito",
        "Inoponibilidad al representado salvo ratificación",
        "Nulidad relativa por lesión",
        "Contrato bilateral válido y plenamente exigible al mandante"
      ],
      answerIndex: 1,
      feedback: "El poder no era una carta blanca. Sin ratificación, el exceso queda fuera del patrimonio del representado."
    },
    {
      id: "caso-causa-ilicita",
      title: "La recompensa por el delito",
      facts: "Una persona promete pagar una suma si otra destruye pruebas de un juicio civil. El documento está firmado, fechado y cuidadosamente redactado.",
      question: "Requisito comprometido",
      correct: {
        requisito: "Causa lícita",
        institucion: "Causa ilícita",
        articulo: "art. 1467 y art. 1682",
        sancion: "Nulidad absoluta",
        efecto: "La forma externa no salva una finalidad jurídicamente corrosiva"
      },
      options: [
        "Causa ilícita; art. 1467; nulidad absoluta",
        "Falta de prueba; art. 1698; rechazo de demanda",
        "Mandato tácito; art. 2124; obligación exigible",
        "Condición potestativa; art. 1478; modalidad válida"
      ],
      answerIndex: 0,
      feedback: "Causa ilícita confirmada. El documento brilla, pero el motivo jurídico huele a incendio."
    },
    {
      id: "caso-silencio-mandato",
      title: "El abogado que calló demasiado",
      facts: "Un profesional que habitualmente gestiona negocios ajenos recibe un encargo dentro de su giro. No responde, pero conserva antecedentes y deja pasar el plazo crítico.",
      question: "¿Por qué el silencio puede importar?",
      correct: {
        requisito: "Manifestación excepcional de voluntad",
        institucion: "Silencio relevante en mandato",
        articulo: "art. 2125",
        sancion: "Puede producir efectos de aceptación o responsabilidad según circunstancias",
        efecto: "El silencio deja de ser vacío cuando el ordenamiento y el contexto lo cargan de sentido"
      },
      options: [
        "El silencio nunca tiene valor jurídico",
        "El silencio puede ser relevante por art. 2125 en mandato",
        "Hay objeto ilícito por art. 1464",
        "Hay condición resolutoria tácita por art. 1489"
      ],
      answerIndex: 1,
      feedback: "Excepción detectada. El silencio, bajo ciertas luces profesionales, también firma con tinta invisible."
    },
    {
      id: "caso-menor-adulto",
      title: "El contrato del menor adulto",
      facts: "Un menor adulto celebra por sí solo un acto patrimonial relevante que requería autorización. La contraparte pide mantenerlo porque hubo precio justo.",
      question: "Sanción más probable",
      correct: {
        requisito: "Capacidad de ejercicio o formalidad habilitante",
        institucion: "Incapacidad relativa / formalidad habilitante omitida",
        articulo: "art. 1447 y art. 1684",
        sancion: "Nulidad relativa",
        efecto: "La protección mira al incapaz relativo; puede sanearse según reglas"
      },
      options: [
        "Nulidad relativa por protección del incapaz",
        "Nulidad absoluta por causa ilícita",
        "Inoponibilidad por falta de publicidad",
        "Caducidad automática del contrato"
      ],
      answerIndex: 0,
      feedback: "La ley no castigó el precio: protegió a la persona. Nulidad relativa en zona roja."
    },
    {
      id: "caso-contraescritura",
      title: "La escritura y su doble nocturno",
      facts: "Las partes declaran una compraventa por cierto precio en escritura pública, pero firman una contraescritura privada con precio distinto. Un tercero confía en la escritura pública.",
      question: "Concepto decisivo",
      correct: {
        requisito: "Eficacia frente a terceros",
        institucion: "Contraescritura e inoponibilidad",
        articulo: "art. 1707",
        sancion: "Inoponibilidad al tercero protegido",
        efecto: "La voluntad oculta no siempre puede caminar contra quien confió en la apariencia"
      },
      options: [
        "Contraescritura; art. 1707; inoponibilidad al tercero",
        "Error de derecho; art. 1452; nulidad relativa",
        "Obligación natural; art. 1470; retención de pago",
        "Caución; art. 46; accesoriedad"
      ],
      answerIndex: 0,
      feedback: "La contraescritura no atraviesa todos los muros. Frente al tercero, la apariencia puede blindarse."
    },
    {
      id: "caso-condicion-resolutoria",
      title: "Pago pendiente en la lluvia eléctrica",
      facts: "En una compraventa bilateral, el comprador no paga el precio. El vendedor quiere pedir resolución y daños, aunque nada se pactó expresamente sobre resolución.",
      question: "Artículo que activa el remedio",
      correct: {
        requisito: "Incumplimiento en contrato bilateral",
        institucion: "Condición resolutoria tácita",
        articulo: "art. 1489",
        sancion: "Resolución o cumplimiento, con indemnización si corresponde",
        efecto: "La condición va envuelta por la naturaleza del contrato bilateral"
      },
      options: [
        "art. 1489: condición resolutoria tácita",
        "art. 1444: elemento accidental pactado",
        "art. 1467: causa ilícita",
        "art. 1701: instrumento público defectuoso"
      ],
      answerIndex: 0,
      feedback: "El contrato bilateral traía un módulo oculto: art. 1489 cargado y operativo."
    }
  ];

  const differenceDrills = [
    {
      id: "voluntad-consentimiento",
      pair: "voluntad / consentimiento",
      left: "Voluntad",
      right: "Consentimiento",
      contrast: [
        "La voluntad puede operar en actos unilaterales o bilaterales.",
        "El consentimiento es acuerdo de voluntades y pertenece a actos bilaterales.",
        "Todo consentimiento requiere voluntad; no toda voluntad forma consentimiento."
      ],
      examTrap: "Llamar consentimiento al querer del testador.",
      memoryPhrase: "Voluntad es voz; consentimiento es coro."
    },
    {
      id: "inexistencia-nulidad-absoluta",
      pair: "inexistencia / nulidad absoluta",
      left: "Inexistencia",
      right: "Nulidad absoluta",
      contrast: [
        "La inexistencia afirma que falta un presupuesto para que el acto nazca.",
        "La nulidad absoluta supone acto jurídicamente relevante, pero con vicio grave.",
        "En Chile la inexistencia es doctrinalmente discutida; muchas soluciones se reconducen a nulidad absoluta."
      ],
      examTrap: "Hablar de inexistencia sin advertir que el Código no la regula sistemáticamente.",
      memoryPhrase: "Inexistencia: no hay cadáver. Nulidad absoluta: hay cadáver jurídico identificado."
    },
    {
      id: "nulidad-absoluta-relativa",
      pair: "nulidad absoluta / nulidad relativa",
      left: "Nulidad absoluta",
      right: "Nulidad relativa",
      contrast: [
        "La absoluta protege interés general y no se ratifica.",
        "La relativa protege a sujetos determinados y puede sanearse por ratificación o prescripción.",
        "Los titulares y plazos cambian: art. 1683 versus art. 1684."
      ],
      examTrap: "Decidir la nulidad por intuición moral y no por causal legal.",
      memoryPhrase: "Absoluta protege el sistema; relativa protege a la víctima jurídica."
    },
    {
      id: "objeto-causa-ilicita",
      pair: "objeto ilícito / causa ilícita",
      left: "Objeto ilícito",
      right: "Causa ilícita",
      contrast: [
        "Objeto pregunta por la prestación, cosa o hecho comprometido.",
        "Causa pregunta por la razón jurídica o finalidad relevante de la obligación.",
        "Ambas suelen llevar a nulidad absoluta, pero no diagnostican lo mismo."
      ],
      examTrap: "Llamar objeto ilícito a todo contrato con finalidad inmoral.",
      memoryPhrase: "Objeto: qué se debe. Causa: por qué jurídico se debe."
    },
    {
      id: "solemnidad-habilitante",
      pair: "solemnidad / formalidad habilitante",
      left: "Solemnidad",
      right: "Formalidad habilitante",
      contrast: [
        "La solemnidad es forma exigida para perfeccionar o manifestar el acto.",
        "La habilitante permite actuar eficazmente a ciertos sujetos protegidos.",
        "Omitir solemnidad lleva a inexistencia o nulidad absoluta; omitir habilitante, a nulidad relativa."
      ],
      examTrap: "Tratar toda autorización legal como solemnidad.",
      memoryPhrase: "Solemnidad abre el acto; habilitante abre la mano protegida."
    },
    {
      id: "mandato-poder",
      pair: "mandato / poder",
      left: "Mandato",
      right: "Poder",
      contrast: [
        "Mandato es contrato de gestión de negocio ajeno.",
        "Poder es facultad para representar frente a terceros.",
        "Puede haber mandato sin representación y representación con fuente distinta del mandato."
      ],
      examTrap: "Hacer responsable al mandante frente a tercero sin revisar poder y contemplatio domini.",
      memoryPhrase: "Mandato ordena por dentro; poder opera hacia afuera."
    },
    {
      id: "tacita-presunta",
      pair: "voluntad tácita / voluntad presunta",
      left: "Voluntad tácita",
      right: "Voluntad presunta",
      contrast: [
        "La tácita se deduce de hechos concluyentes del sujeto.",
        "La presunta es atribuida por ley o juez desde antecedentes.",
        "La tácita no equivale a silencio desnudo."
      ],
      examTrap: "Ver voluntad tácita en cualquier omisión.",
      memoryPhrase: "Tácita: conducta habla. Presunta: el Derecho traduce."
    },
    {
      id: "contrato-convencion",
      pair: "contrato / convención",
      left: "Contrato",
      right: "Convención",
      contrast: [
        "Contrato suele crear obligaciones.",
        "Convención puede crear, modificar o extinguir derechos y obligaciones.",
        "El art. 1438 usa ambos términos, pero la doctrina conserva la distinción."
      ],
      examTrap: "Ignorar que toda convención no necesariamente crea obligación nueva.",
      memoryPhrase: "Contrato crea deuda; convención mueve el tablero."
    },
    {
      id: "esencial-natural-accidental",
      pair: "elemento esencial / natural / accidental",
      left: "Esencial",
      right: "Natural y accidental",
      contrast: [
        "Esencial: sin él no hay acto o degenera.",
        "Natural: la ley lo incorpora sin cláusula especial.",
        "Accidental: las partes lo agregan mediante estipulación."
      ],
      examTrap: "Creer que condición resolutoria tácita es accidental porque habla de condición.",
      memoryPhrase: "Esencia nace; naturaleza rellena; accidental personaliza."
    },
    {
      id: "ineficacia-inoponibilidad",
      pair: "ineficacia / inoponibilidad",
      left: "Ineficacia",
      right: "Inoponibilidad",
      contrast: [
        "Ineficacia es género amplio: el acto no produce efectos total o parcialmente.",
        "Inoponibilidad es especie relativa frente a ciertos terceros o representados.",
        "Un acto puede ser válido e inoponible."
      ],
      examTrap: "Pedir nulidad cuando basta negar efectos frente a tercero.",
      memoryPhrase: "Ineficacia apaga efectos; inoponibilidad baja la cortina ante alguien."
    }
  ];

  const oralPrompts = [
    {
      id: "oral-acto-juridico",
      question: "Defina acto jurídico y explique por qué el Código Civil chileno no contiene una teoría general sistemática.",
      concept: "Acto jurídico",
      norm: "Normas generales del Libro IV, especialmente arts. 1444 y 1445",
      classification: "Hecho jurídico humano voluntario con intención de producir efectos jurídicos",
      effect: "Crea, modifica o extingue derechos y obligaciones si cumple existencia, validez y eficacia",
      case: "Compraventa y testamento comparten voluntad, objeto y causa, aunque tengan reglas particulares",
      commonError: "Responder solo con contrato y olvidar actos unilaterales",
      model20: "Acto jurídico es manifestación de voluntad destinada a producir efectos jurídicos. La teoría general es doctrinal, construida desde normas dispersas del Código.",
      model60: "El Código Civil no define acto jurídico ni lo sistematiza. La doctrina articula reglas principalmente del Libro IV para explicar requisitos comunes a actos privados: voluntad, objeto, causa, solemnidades, capacidad, licitud y eficacia. Así se estudia nacimiento, validez y producción de efectos."
    },
    {
      id: "oral-1444",
      question: "Explique el art. 1444 y dé un ejemplo de degeneración del acto.",
      concept: "Elementos del acto jurídico",
      norm: "art. 1444",
      classification: "Esencia, naturaleza y accidentales",
      effect: "La falta de esencia impide efectos o transforma el acto; lo natural se entiende incorporado; lo accidental requiere cláusula",
      case: "Llamar compraventa a un acto sin precio puede impedir la compraventa o hacerla derivar a otra figura",
      commonError: "Confundir elemento natural con accidental",
      model20: "El art. 1444 distingue esencia, naturaleza y accidentales. La esencia permite que el acto exista como tal.",
      model60: "Los elementos esenciales son indispensables: sin ellos el acto no produce efecto o degenera. Los naturales pertenecen al acto sin estipulación, salvo exclusión. Los accidentales se agregan por cláusulas especiales, como condición, plazo o modo. La clave es ligar cada categoría con su sanción."
    },
    {
      id: "oral-vicios",
      question: "Explique la regla general de sanción de los vicios del consentimiento.",
      concept: "Vicios del consentimiento",
      norm: "arts. 1451 a 1459 y art. 1682",
      classification: "Error, fuerza y dolo; lesión solo cuando la ley la reconoce",
      effect: "Regla general: nulidad relativa",
      case: "Dolo principal obra de parte induce a contratar",
      commonError: "Tratar todo error como anulante",
      model20: "Error, fuerza y dolo vician consentimiento. Como regla, producen nulidad relativa porque protegen al afectado.",
      model60: "Primero identifico el vicio. Error exige relevancia jurídica; fuerza debe ser grave, injusta y determinante; dolo debe ser principal y, en actos bilaterales, obra de parte. La sanción ordinaria es nulidad relativa, con matices doctrinales en error esencial."
    },
    {
      id: "oral-formalidades",
      question: "Clasifique formalidades y asocie sanción a cada una.",
      concept: "Formalidades",
      norm: "art. 1701, art. 1707 y reglas especiales",
      classification: "Solemnidades, habilitantes, publicidad, prueba y convencionales",
      effect: "Cada finalidad determina sanción",
      case: "Falta de autorización para incapaz relativo versus falta de inscripción frente a terceros",
      commonError: "Decir que toda forma omitida produce nulidad absoluta",
      model20: "Solemnidad: inexistencia o nulidad absoluta; habilitante: nulidad relativa; publicidad: inoponibilidad; prueba: privación probatoria; convencional: no invalida.",
      model60: "Las formalidades se entienden por su función. La solemnidad perfecciona el acto; la habilitante protege al sujeto; la publicidad protege terceros; la prueba conserva un medio probatorio; la convencional es creada por partes. La sanción no es única: sigue la función protegida."
    },
    {
      id: "oral-nulidades",
      question: "Diferencie nulidad absoluta y nulidad relativa, incluyendo titulares y saneamiento.",
      concept: "Nulidad",
      norm: "arts. 1681 a 1684 y 1687",
      classification: "Absoluta y relativa",
      effect: "Ineficacia retroactiva declarada judicialmente, con restituciones",
      case: "Objeto ilícito frente a dolo principal",
      commonError: "Olvidar que la nulidad relativa se sanea",
      model20: "La absoluta protege interés general y no se ratifica; la relativa protege a sujetos determinados y puede sanearse.",
      model60: "La nulidad absoluta procede por vicios graves como objeto o causa ilícita, y su legitimación se rige por art. 1683. La relativa procede por vicios protectores, como incapacidad relativa o vicios del consentimiento, y corresponde a beneficiados, herederos o cesionarios. Declarada, produce efectos retroactivos."
    }
  ];

  const examFramework = [
    "Concepto",
    "Norma",
    "Clasificación",
    "Efecto",
    "Caso",
    "Error típico"
  ];

  const studyPrinciples = [
    "Recuperación activa: responder antes de mirar la explicación.",
    "Intercalado: mezclar artículos, casos y diferencias finas en la misma sesión.",
    "Dificultad deseable: registrar seguridad baja para que el sistema reprograme el concepto.",
    "Codificación dual: artículo más caso breve, no artículo aislado.",
    "Cierre oral: todo concepto debe poder decirse en 20 segundos y en 1 minuto."
  ];

  const modes = [
    {
      id: "articulo-exacto",
      label: "Artículo exacto",
      icon: "hash",
      description: "Ves un concepto y eliges el artículo correcto. Memoria normativa sin anestesia."
    },
    {
      id: "articulo-inverso",
      label: "Artículo inverso",
      icon: "rotate-ccw",
      description: "Ves el artículo y reconoces qué regula. Antídoto contra la memoria frágil."
    },
    {
      id: "diagnostico",
      label: "Diagnóstico jurídico",
      icon: "scan-search",
      description: "Caso, requisito, institución, artículo, sanción y efecto. El expediente no perdona vaguedades."
    },
    {
      id: "diferencias",
      label: "Diferencias finas",
      icon: "split",
      description: "Comparas instituciones parecidas hasta que dejen de confundirse bajo neón."
    }
  ];

  window.LEX_CIVIL_DATA = {
    appName: "Lex Civilis: Núcleo del Acto",
    subtitle: "Derecho Civil I chileno - Teoría General del Acto Jurídico",
    sources: [
      "APUNTE INTEGRACIÓN DERECHO CIVIL: Teoría General del Acto Jurídico",
      "RESUMEN CIVIL 1 (MEJÍAS): sistema civil, principios y memoria normativa"
    ],
    requiredCodexFields,
    modules,
    articleMemory: articleDetails.map(makeArticleEntry),
    codexEntries,
    diagnosticCases,
    differenceDrills,
    oralPrompts,
    examFramework,
    studyPrinciples,
    modes,
    routePhases
  };
})();
