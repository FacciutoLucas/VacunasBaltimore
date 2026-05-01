export const es = {
  lang: "es",
  otherLang: "en",
  otherLangLabel: "English",
  currentLangLabel: "Español",

  heroTitle: "Vacunas gratis e historial de vacunas en Baltimore",
  heroSubtitle: "Para familias, adultos y niños. No necesita seguro médico.",

  doorVaccines: "Necesito vacunas",
  doorRecords: "Necesito mi historial de vacunas",

  // Clinic finder
  finderTitle: "Encuentre clínicas cerca de usted",
  finderSubtitle: "Díganos dónde vive y le mostraremos las opciones más cercanas.",
  finderStart: "Buscar clínicas",
  finderRestart: "Empezar de nuevo",
  finderQ1: "¿Dónde vive?",
  finderQ1a: "Ciudad de Baltimore",
  finderQ1b: "Condado de Baltimore",
  finderQ1c: "No estoy seguro",
  finderResultCity: "Estas son las clínicas de vacunas en la Ciudad de Baltimore:",
  finderResultCounty: "El Departamento de Salud del Condado de Baltimore tiene 8 ubicaciones que ofrecen vacunas:",
  finderResultAll: "Estas son todas las clínicas de vacunas en el área de Baltimore:",
  finderCallNow: "Llamar para cita",
  finderGetDirections: "Cómo llegar",
  finderShowLocations: "Ver todas las ubicaciones",

  // Vaccines section
  vaccinesTitle: "Vacunas gratis o de bajo costo",
  vaccinesIntro: "Hay clínicas en la Ciudad de Baltimore y en el Condado de Baltimore donde puede recibir vacunas gratis o de bajo costo. Todas las ubicaciones atienden a todos sin importar su estatus migratorio.",
  regionCity: "Ciudad de Baltimore",
  regionCounty: "Condado de Baltimore",

  // City clinics
  clinics: {
    city: [
      {
        id: "tike",
        name: "Departamento de Salud de Baltimore — Clínica TIKE",
        shortName: "Clínica TIKE",
        for: "Niños y adultos sin seguro médico, o niños con Medicaid o MCHP. Abierto a todos sin importar su estatus migratorio.",
        address: "1200 E. Fayette St., 1er piso, Baltimore, MD 21202",
        addressQuery: "1200+E.+Fayette+St.,+1st+Floor,+Baltimore,+MD+21202",
        phone: "410-396-4454",
        phoneTel: "+14103964454",
        hours: "Lunes a jueves, 8:30 AM – 4:30 PM (con cita). Viernes: adultos sin cita.",
        cost: "Las vacunas son gratis. Puede haber un cargo pequeño según sus ingresos. A nadie se le niega el servicio por falta de pago.",
        spanish: "Sí, hay personal bilingüe.",
        appointmentType: "appointment",
        walkInNote: "Sin cita los viernes (solo adultos)",
        transit: "Autobuses: #20, #5 hasta E. Fayette y Central Ave. CityLink Gold hasta Shot Tower.",
      },
      {
        id: "ebmc",
        name: "East Baltimore Medical Center",
        shortName: "East Baltimore Medical Center",
        for: "Debe ser paciente del centro. Abierto a la comunidad — haga una cita para convertirse en paciente.",
        address: "1000 E. Eager St, Baltimore, MD 21202",
        addressQuery: "1000+E.+Eager+St,+Baltimore,+MD+21202",
        phone: "(410) 732-8800",
        phoneTel: "+14107328800",
        hours: "Lunes a viernes, 8:00 AM – 5:00 PM. Cerrado sábado y domingo.",
        cost: "El pago se basa en sus ingresos.",
        spanish: null,
        appointmentType: "appointment-only",
        transit: null,
      },
    ],
    county: {
      org: "Departamento de Salud del Condado de Baltimore",
      description: "El Condado de Baltimore tiene 8 centros de salud que ofrecen vacunas. Todas las ubicaciones son amigables con inmigrantes — a nadie se le pregunta sobre su estatus migratorio.",
      immigrantFriendly: true,
      cost: "Los cargos se basan en sus ingresos. A nadie se le niega el servicio por falta de pago.",
      appointmentInfo: "Llame a la ubicación más cercana para hacer una cita.",
      locations: [
        { id: "highlands", name: "Baltimore Highlands–Lansdowne", address: "3902 Annapolis Road, Baltimore, MD 21227", addressQuery: "3902+Annapolis+Road,+Baltimore,+MD+21227", phone: "410-887-1003", phoneTel: "+14108871003", note: null },
        { id: "dundalk", name: "Dundalk Health Center", address: "7700 Dunmanway, Baltimore, MD 21222", addressQuery: "7700+Dunmanway,+Baltimore,+MD+21222", phone: "410-887-7182", phoneTel: "+14108877182", note: null },
        { id: "eastern", name: "Eastern Family Resource Center", address: "9150 Franklin Square Drive, Baltimore, MD 21237", addressQuery: "9150+Franklin+Square+Drive,+Baltimore,+MD+21237", phone: "410-887-6452", phoneTel: "+14108876452", note: null },
        { id: "towson", name: "Towson Health Center", address: "1046 Taylor Avenue, Baltimore, MD 21286", addressQuery: "1046+Taylor+Avenue,+Baltimore,+MD+21286", phone: "410-887-6000", phoneTel: "+14108876000", note: null, warning: "Solo clínicas de WIC y VIH en esta ubicación." },
        { id: "essex", name: "Essex Health Center", address: "201 Back River Neck Road, Baltimore, MD 21221", addressQuery: "201+Back+River+Neck+Road,+Baltimore,+MD+21221", phone: "410-887-0246", phoneTel: "+14108870246", note: null },
        { id: "hannah-more", name: "Hannah More Health Center", address: "12035 Reisterstown Road, Reisterstown, MD 21136", addressQuery: "12035+Reisterstown+Road,+Reisterstown,+MD+21136", phone: "410-887-1152", phoneTel: "+14108871152", note: null },
        { id: "liberty", name: "Liberty Family Resource Center", address: "3525 Resource Drive, Randallstown, MD 21133", addressQuery: "3525+Resource+Drive,+Randallstown,+MD+21133", phone: "410-887-0600", phoneTel: "+14108870600", note: null },
        { id: "woodlawn", name: "Woodlawn Health Center at O.W.E Center", address: "6901 Security Boulevard, Suite 100, Baltimore, MD 21244", addressQuery: "6901+Security+Boulevard,+Suite+100,+Baltimore,+MD+21244", phone: "410-887-1332", phoneTel: "+14108871332", note: "La entrada está en la parte trasera del centro comercial, frente al cine. Estacione en el Lote 18." },
      ],
    },
  },

  // Related resources (non-vaccine)
  relatedTitle: "¿Necesita atención médica primaria?",
  relatedResources: [
    {
      id: "esperanza",
      name: "Centro Esperanza — Servicios de Salud",
      description: "Clínica de atención primaria para inmigrantes sin seguro médico que no pueden obtener Medicaid ni ACA por su estatus migratorio.",
      notVaccines: "No ofrece vacunas — solo atención primaria.",
      address: "430 S. Broadway, Baltimore, MD 21231",
      addressQuery: "430+S.+Broadway,+Baltimore,+MD+21231",
      phone: "667-600-2942",
      phoneTel: "+16676002942",
      spanish: "Sí — idioma principal de atención.",
    },
  ],

  labelFor: "Para quién:",
  labelAddress: "Dirección:",
  labelPhone: "Teléfono:",
  labelHours: "Horario:",
  labelCost: "Costo:",
  labelSpanish: "Español:",
  labelTransit: "Transporte:",
  badgeAppointment: "Con cita",
  badgeWalkIn: "Sin cita vie.",
  badgeAppointmentOnly: "Solo con cita",
  badgeImmigrantFriendly: "Amigable con inmigrantes",
  badgeWarning: "Servicios limitados",
  callNow: "Llamar ahora",
  callForHours: "Llame para horarios y disponibilidad",
  showAllLocations: "Ver las 8 ubicaciones",
  hideLocations: "Ocultar ubicaciones",

  schoolTitle: "¿Qué vacunas necesita mi hijo para la escuela?",
  schoolText: "Maryland actualiza cada año la lista de vacunas requeridas para la escuela. Para ver la lista actual por grado, visite la página oficial del Departamento de Salud de Maryland:",
  schoolLink: "Requisitos de vacunas escolares de Maryland",
  schoolTimeline: "Las clases comienzan a finales de agosto. Si su hijo necesita varias dosis, empiece en junio para completar la serie a tiempo.",

  ageTitle: "Vacunas recomendadas por edad",
  ageText: "El CDC publica las vacunas recomendadas para cada grupo de edad — desde el nacimiento hasta la edad adulta. Consulte lo que se recomienda para usted o su hijo:",
  ageLink: "Vacunas por edad — CDC",
  ageLinkUrl: "https://www.cdc.gov/vaccines/es/by-age/vacunas-por-edad.html",
  ageNote: "(Página disponible en español.)",

  bringTitle: "Qué llevar a su cita",
  bringItems: [
    "Identificación con foto (la suya, o la suya y la del niño si aplica)",
    "El historial de vacunas anterior de su hijo, si lo tiene",
    "Tarjeta de seguro médico, si tiene (no es obligatorio)",
    "Una lista de medicamentos o alergias",
  ],
  bringNoId: "¿No tiene identificación con foto? Vaya de todas formas. Ninguna de estas clínicas le negará el servicio por falta de identificación. Lleve lo que tenga — una factura de servicios, una identificación extranjera, cualquier cosa con su nombre.",

  expectTitle: "Qué esperar",
  expectText: "Una visita típica dura unos 30 minutos. El personal lo registra, le hace unas preguntas sobre su salud, le pone las vacunas, y le pide esperar 15 minutos para asegurarse de que se sienta bien. Después, ya puede irse.",
  expectTips: [
    "Traiga un bocadillo y un libro o juguete para los niños — puede haber una breve espera.",
    "Use una camisa de manga corta para facilitar el acceso al brazo.",
    "Si su hijo está nervioso, dígale que la vacuna es rápida y que está bien tener miedo.",
  ],
  expectTipsTitle: "Consejos",

  // FAQ
  faqTitle: "Preguntas frecuentes",
  faqItems: [
    {
      q: "¿Me preguntarán sobre mi estatus migratorio?",
      a: "No. Ninguna de estas clínicas pregunta sobre estatus migratorio. La Clínica TIKE, el East Baltimore Medical Center y todas las ubicaciones del Departamento de Salud del Condado de Baltimore atienden a todos sin importar su estatus. Su información no se comparte con autoridades de inmigración.",
    },
    {
      q: "¿Qué pasa si no puedo pagar?",
      a: "A nadie se le niega el servicio por falta de pago. En la Clínica TIKE, las vacunas son gratis y cualquier cargo se basa en sus ingresos. Las clínicas del Condado de Baltimore también cobran según sus ingresos. El East Baltimore Medical Center también establece cargos según sus ingresos.",
    },
    {
      q: "¿Qué pasa si no tengo identificación?",
      a: "Vaya de todas formas. Estas clínicas no requieren una identificación oficial con foto. Lleve cualquier identificación que tenga — pasaporte extranjero, matrícula consular, factura de servicios, o cualquier cosa con su nombre. El personal trabajará con usted.",
    },
    {
      q: "¿Necesito hablar inglés?",
      a: "No. La Clínica TIKE tiene personal bilingüe disponible. Muchas ubicaciones del Condado de Baltimore también pueden atenderle en español. Llame con anticipación para confirmar los servicios en su idioma en la ubicación que prefiera.",
    },
    {
      q: "¿Puedo vacunar a toda mi familia en una sola visita?",
      a: "Sí. Estas clínicas pueden vacunar a niños y adultos en la misma cita. Solo avise cuando llame para hacer la cita.",
    },
    {
      q: "¿Cómo sé qué vacunas necesito?",
      a: "El personal de la clínica revisará sus registros y le dirá exactamente qué necesita. No tiene que averiguarlo por su cuenta.",
    },
    {
      q: "¿Cuál es la diferencia entre las clínicas de la Ciudad y el Condado de Baltimore?",
      a: "Las clínicas de la Ciudad de Baltimore (TIKE y East Baltimore Medical Center) están dentro de los límites de la ciudad. El Departamento de Salud del Condado de Baltimore tiene 8 clínicas en el área circundante. Todas ofrecen vacunas y atienden a todos sin importar su estatus migratorio. Elija la que le quede más cerca.",
    },
  ],

  recordsTitle: "Obtenga su historial de vacunas",
  recordsIntro: "Si usted o su hijo recibieron vacunas en Maryland, puede descargar un historial oficial para la escuela, el campamento, la guardería, el trabajo o para viajar — gratis, en línea, en español o inglés.",
  recordsCta: "Obtener mi historial en MyIRMobile",
  recordsNote: "Debe tener 18 años o más para registrarse. Los padres pueden añadir a sus hijos después de registrarse.",
  recordsFallback: "¿MyIRMobile no funciona? Llame directamente a la línea de historiales del Departamento de Salud de Baltimore:",
  recordsPhone: "410-545-3048",
  recordsPhoneTel: "+14105453048",

  footer: "VacunasBaltimore es un recurso comunitario independiente. No estamos afiliados con el Departamento de Salud de Baltimore, el East Baltimore Medical Center, el Departamento de Salud del Condado de Baltimore, el Centro Esperanza ni el Departamento de Salud de Maryland. Todos los teléfonos y enlaces van directamente a esas organizaciones.",
  lastVerified: "Información verificada por última vez: abril 2026",
};
