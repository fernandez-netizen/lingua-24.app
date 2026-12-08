// Motor de 6 Estaciones Independientes con Niveles Infinitos y Rangos Académicos (Costo $0)

export function obtenerRangoPorNivel(nivel) {
  if (nivel <= 5) return { nombre: 'Fundamentos', badge: 'bg-sky-100 text-sky-800 border-sky-200' };
  if (nivel <= 15) return { nombre: 'Desarrollo Académico', badge: 'bg-indigo-100 text-indigo-800 border-indigo-200' };
  if (nivel <= 30) return { nombre: 'Dominio Profesional', badge: 'bg-amber-100 text-amber-800 border-amber-200' };
  return { nombre: 'Maestría Continua', badge: 'bg-emerald-100 text-emerald-800 border-emerald-200' };
}

export const INFO_ESTACIONES = [
  {
    id: 'chat',
    titulo: 'Simulador de Chat Nativo',
    subtitulo: 'Conversa con personas del campus, traduce si lo necesitas y corrige errores en rojo.',
    etiqueta: 'Conversación Real',
    color: 'from-blue-600 to-indigo-700'
  },
  {
    id: 'cloze',
    titulo: 'Completar en Contexto',
    subtitulo: 'Rellena espacios en avisos, correos y artículos académicos cada vez más complejos.',
    etiqueta: 'Gramática Aplicada',
    color: 'from-emerald-600 to-teal-700'
  },
  {
    id: 'emparejamiento',
    titulo: 'Conexión de Vocabulario',
    subtitulo: 'Une términos clave de la vida universitaria y profesional en inglés y español.',
    etiqueta: 'Agilidad Léxica',
    color: 'from-amber-500 to-orange-600'
  },
  {
    id: 'construccion',
    titulo: 'Construcción y Traducción',
    subtitulo: 'Ordena estructuras gramaticales y traduce frases desde nivel básico hasta entrevistas.',
    etiqueta: 'Sintaxis Progresiva',
    color: 'from-slate-700 to-slate-900'
  },
  {
    id: 'errores',
    titulo: 'Cazador de Errores',
    subtitulo: 'Detecta y corrige los fallos gramaticales típicos de estudiantes hispanohablantes.',
    etiqueta: 'Revisión Académica',
    color: 'from-rose-600 to-pink-700'
  },
  {
    id: 'contabilidad',
    titulo: 'Inglés Contable y Financiero',
    subtitulo: 'Domina balances, estados financieros, auditoría y reportes contables en inglés.',
    etiqueta: 'Especialidad Contable',
    color: 'from-cyan-700 to-blue-900'
  }
];

// ============================================================================
// BANCOS PROGRESIVOS POR ESTACIÓN
// ============================================================================

const BANCO_CHAT = [
  {
    interlocutor: 'Alex · Guía Estudiantil',
    rol: 'Compañero de intercambio',
    mensajeEntrante: 'Hi! Welcome to the campus. Where are you going now?',
    traduccionEntrante: '¡Hola! Bienvenido al campus. ¿A dónde vas ahora?',
    pistaRespuesta: 'Responde: "I am going to the library"',
    respuestaModelo: 'I am going to the library',
    aceptadas: ['i am going to the library', 'im going to the library'],
    respuestaCierre: 'Great! The library is right across from the main cafeteria.',
    tipProfesor: 'Usa "going to the..." para indicar el destino al que te diriges.'
  },
  {
    interlocutor: 'Sarah · Secretaría Académica',
    rol: 'Coordinadora de Registro',
    mensajeEntrante: 'Good morning. How can I help you with your registration?',
    traduccionEntrante: 'Buenos días. ¿Cómo puedo ayudarte con tu matrícula?',
    pistaRespuesta: 'Responde: "I need my student ID"',
    respuestaModelo: 'I need my student ID',
    aceptadas: ['i need my student id', 'i need my student card'],
    respuestaCierre: 'Sure! Please fill out this form and look at the camera.',
    tipProfesor: '"Student ID" es el término estándar para el carné universitario.'
  },
  {
    interlocutor: 'Dr. Miller · Profesor de Ciencias',
    rol: 'Docente Titular',
    mensajeEntrante: 'Hello! Did you finish the laboratory report for today?',
    traduccionEntrante: '¡Hola! ¿Terminaste el informe de laboratorio para hoy?',
    pistaRespuesta: 'Responde: "Yes I uploaded the report yesterday"',
    respuestaModelo: 'Yes I uploaded the report yesterday',
    aceptadas: [
      'yes i uploaded the report yesterday',
      'yes, i uploaded the report yesterday',
      'i uploaded the report yesterday'
    ],
    respuestaCierre: 'Excellent, I will review it and post your grade this week.',
    tipProfesor: '"Upload" se usa para subir archivos a una plataforma virtual.'
  },
  {
    interlocutor: 'Dra. Gómez · Asesora de Tesis',
    rol: 'Comité de Investigación',
    mensajeEntrante: 'I read your draft. Why did you choose this methodology?',
    traduccionEntrante: 'Leí tu borrador. ¿Por qué elegiste esta metodología?',
    pistaRespuesta: 'Responde: "Because the data requires quantitative analysis"',
    respuestaModelo: 'Because the data requires quantitative analysis',
    aceptadas: [
      'because the data requires quantitative analysis',
      'the data requires quantitative analysis'
    ],
    respuestaCierre: 'That makes sense. Please include that justification in chapter two.',
    tipProfesor: '"Quantitative analysis" es el análisis basado en datos numéricos.'
  },
  {
    interlocutor: 'David · Reclutador Tech',
    rol: 'Recursos Humanos',
    mensajeEntrante: 'Welcome to the interview! What are your main professional strengths?',
    traduccionEntrante: '¡Bienvenido a la entrevista! ¿Cuáles son tus principales fortalezas profesionales?',
    pistaRespuesta: 'Responde: "I have experience leading multidisciplinary teams"',
    respuestaModelo: 'I have experience leading multidisciplinary teams',
    aceptadas: [
      'i have experience leading multidisciplinary teams',
      'i have experience leading teams'
    ],
    respuestaCierre: 'Impressive! Leadership and teamwork are essential in our company.',
    tipProfesor: 'Después de "have experience", el verbo va en gerundio (-ing).'
  }
];

const BANCO_CLOZE = [
  {
    audioTexto: 'I need my student ID.',
    partes: ['I need my ', ' ID.'],
    opciones: ['student', 'teacher', 'building'],
    respuestasCorrectas: ['student'],
    traduccion: 'Necesito mi carné de estudiante.',
    tipProfesor: '"Student ID" identifica tu credencial universitaria.'
  },
  {
    audioTexto: 'I need to enroll in the science course.',
    partes: ['I need to enroll ', ' the science course.'],
    opciones: ['in', 'on', 'at'],
    respuestasCorrectas: ['in'],
    traduccion: 'Necesito inscribirme en el curso de ciencias.',
    tipProfesor: 'La preposición correcta después de "enroll" siempre es "in".'
  },
  {
    audioTexto: 'Please submit your assignment before the deadline.',
    partes: ['Please ', ' your assignment before the ', '.'],
    opciones: ['submit', 'deadline', 'forget', 'holiday'],
    respuestasCorrectas: ['submit', 'deadline'],
    traduccion: 'Por favor entrega tu tarea antes de la fecha límite.',
    tipProfesor: '"Submit" es el verbo formal para entregar trabajos académicos.'
  },
  {
    audioTexto: 'However, the results show a clear trend. Therefore, further analysis is required.',
    partes: ['', ', the results show a clear trend. ', ', further analysis is required.'],
    opciones: ['However', 'Therefore', 'Because', 'Hello'],
    respuestasCorrectas: ['However', 'Therefore'],
    traduccion: 'Sin embargo, los resultados muestran una tendencia clara. Por lo tanto, se requiere un análisis más profundo.',
    tipProfesor: '"However" marca contraste y "Therefore" introduce una conclusión.'
  },
  {
    audioTexto: 'I have attached my resume for the internship position.',
    partes: ['I have ', ' my resume for the ', ' position.'],
    opciones: ['attached', 'internship', 'deleted', 'vacation'],
    respuestasCorrectas: ['attached', 'internship'],
    traduccion: 'He adjuntado mi currículum para el puesto de pasante.',
    tipProfesor: '"Internship" significa pasantía o prácticas preprofesionales.'
  }
];

const POOL_VOCABULARIO = [
  { en: 'Syllabus', es: 'Programa del curso' },
  { en: 'Schedule', es: 'Horario de clases' },
  { en: 'Deadline', es: 'Fecha límite' },
  { en: 'Scholarship', es: 'Beca universitaria' },
  { en: 'Tuition', es: 'Matrícula / Colegiatura' },
  { en: 'Undergraduate', es: 'Estudiante de pregrado' },
  { en: 'Thesis', es: 'Tesis de grado' },
  { en: 'Lecture', es: 'Clase magistral' },
  { en: 'Peer review', es: 'Revisión por pares' },
  { en: 'Internship', es: 'Pasantía / Prácticas' },
  { en: 'However', es: 'Sin embargo' },
  { en: 'Furthermore', es: 'Además' },
  { en: 'Therefore', es: 'Por lo tanto' },
  { en: 'Assignment', es: 'Tarea / Trabajo académico' },
  { en: 'Research', es: 'Investigación' },
  { en: 'Campus', es: 'Recinto universitario' }
];

const BANCO_CONSTRUCCION = [
  {
    subtipo: 'banco',
    fraseOrigen: '¿Dónde está la biblioteca?',
    audioTexto: 'Where is the library?',
    respuestaCorrecta: ['Where', 'is', 'the', 'library?'],
    opciones: ['Where', 'are', 'is', 'the', 'library?', 'book'],
    tipProfesor: 'Usa "Where is..." para preguntar por la ubicación de un lugar.'
  },
  {
    subtipo: 'banco',
    fraseOrigen: '¿Cuándo empieza la clase?',
    audioTexto: 'When does the class start?',
    respuestaCorrecta: ['When', 'does', 'the', 'class', 'start?'],
    opciones: ['When', 'do', 'does', 'the', 'class', 'start?'],
    tipProfesor: 'Para preguntas en presente con "the class" (singular), usa el auxiliar "does".'
  },
  {
    subtipo: 'escritura',
    fraseOrigen: 'El profesor entregó el programa del curso hoy.',
    audioTexto: 'The professor handed out the syllabus today.',
    aceptadas: [
      'the professor handed out the syllabus today',
      'the professor gave the syllabus today',
      'the teacher handed out the syllabus today'
    ],
    respuestaModelo: 'The professor handed out the syllabus today.',
    tipProfesor: '"Hand out" significa repartir material impreso a los estudiantes.'
  },
  {
    subtipo: 'banco',
    fraseOrigen: 'Tengo experiencia liderando equipos multidisciplinarios.',
    audioTexto: 'I have experience leading multidisciplinary teams.',
    respuestaCorrecta: ['I', 'have', 'experience', 'leading', 'multidisciplinary', 'teams.'],
    opciones: ['I', 'have', 'experience', 'to lead', 'leading', 'multidisciplinary', 'teams.'],
    tipProfesor: 'Después de "experience", el verbo de acción siempre lleva "-ing".'
  },
  {
    subtipo: 'escritura',
    fraseOrigen: 'De acuerdo con los datos, nuestra hipótesis es correcta.',
    audioTexto: 'According to the data, our hypothesis is correct.',
    aceptadas: [
      'according to the data our hypothesis is correct',
      'according to the data, our hypothesis is correct'
    ],
    respuestaModelo: 'According to the data, our hypothesis is correct.',
    tipProfesor: 'Nunca digas "According to me"; usa "According to the data/author".'
  }
];

const BANCO_ERRORES = [
  {
    contexto: 'Correo a Secretaría Académica:',
    oracion: 'I have 20 years old and I study engineering.',
    indiceError: 1,
    palabraCorrecta: 'am',
    oracionCorregida: 'I am 20 years old and I study engineering.',
    tipProfesor: 'En inglés la edad se expresa con el verbo "to be" (I am 20), nunca con "have".'
  },
  {
    contexto: 'Consulta en Oficina de Registro:',
    oracion: 'I want to enroll on the chemistry course.',
    indiceError: 4,
    palabraCorrecta: 'in',
    oracionCorregida: 'I want to enroll in the chemistry course.',
    tipProfesor: 'Siempre se dice "enroll in a course", no "enroll on".'
  },
  {
    contexto: 'Exposición de Investigación:',
    oracion: 'This researches show a very important result.',
    indiceError: 1,
    palabraCorrecta: 'research',
    oracionCorregida: 'This research shows a very important result.',
    tipProfesor: '"Research" es un sustantivo incontable en inglés: nunca lleva plural "-es".'
  },
  {
    contexto: 'Ensayo Argumentativo:',
    oracion: 'According to me, the university needs more laboratories.',
    indiceError: 0,
    palabraCorrecta: 'In my opinion,',
    oracionCorregida: 'In my opinion, the university needs more laboratories.',
    tipProfesor: '"According to" solo se usa para citar fuentes externas, nunca para uno mismo ("me").'
  },
  {
    contexto: 'Carta de Presentación para Prácticas:',
    oracion: 'I have experience to lead student projects.',
    indiceError: 3,
    palabraCorrecta: 'leading',
    oracionCorregida: 'I have experience leading student projects.',
    tipProfesor: 'La estructura correcta es "have experience + verbo-ing" (experience leading).'
  },
  {
    contexto: 'Discusión en Seminario:',
    oracion: 'The informations in that article are completely accurate.',
    indiceError: 1,
    palabraCorrecta: 'information',
    oracionCorregida: 'The information in that article is completely accurate.',
    tipProfesor: 'Al igual que "research", "information" es incontable y no tiene forma plural.'
  },
  {
    contexto: 'Mensaje al Tutor de Tesis:',
    oracion: 'She explained me the new citation format yesterday.',
    indiceError: 2,
    palabraCorrecta: 'to me',
    oracionCorregida: 'She explained the new citation format to me yesterday.',
    tipProfesor: 'El verbo "explain" requiere "to" antes de la persona: "explained to me".'
  }
];

// ============================================================================
// ESTACIÓN 6: INGLÉS CONTABLE Y FINANCIERO (BALANCE, REPORTES Y AUDITORÍA)
// ============================================================================

const CUENTAS_CLASIFICADOR = [
  {
    cuenta: 'Accounts Receivable',
    traduccion: 'Cuentas por cobrar a clientes',
    categoriaCorrecta: 'Asset (Activo)',
    opciones: ['Asset (Activo)', 'Liability (Pasivo)', 'Equity (Patrimonio)'],
    tipProfesor: '"Accounts Receivable" es dinero que los clientes deben a la empresa; por lo tanto, es un Activo.'
  },
  {
    cuenta: 'Accounts Payable',
    traduccion: 'Cuentas por pagar a proveedores',
    categoriaCorrecta: 'Liability (Pasivo)',
    opciones: ['Asset (Activo)', 'Liability (Pasivo)', 'Equity (Patrimonio)'],
    tipProfesor: '"Accounts Payable" representa obligaciones pendientes de pago, clasificadas como Pasivo corriente.'
  },
  {
    cuenta: 'Retained Earnings',
    traduccion: 'Utilidades retenidas',
    categoriaCorrecta: 'Equity (Patrimonio)',
    opciones: ['Asset (Activo)', 'Liability (Pasivo)', 'Equity (Patrimonio)'],
    tipProfesor: '"Retained Earnings" son las ganancias acumuladas que permanecen dentro del Patrimonio de los accionistas.'
  },
  {
    cuenta: 'Cash and Cash Equivalents',
    traduccion: 'Efectivo y equivalentes de efectivo',
    categoriaCorrecta: 'Asset (Activo)',
    opciones: ['Asset (Activo)', 'Liability (Pasivo)', 'Equity (Patrimonio)'],
    tipProfesor: 'El efectivo en caja y bancos es el Activo más líquido del Balance General.'
  },
  {
    cuenta: 'Bank Loan Payable',
    traduccion: 'Préstamo bancario por pagar',
    categoriaCorrecta: 'Liability (Pasivo)',
    opciones: ['Asset (Activo)', 'Liability (Pasivo)', 'Equity (Patrimonio)'],
    tipProfesor: 'Toda deuda financiera con una entidad bancaria constituye un Pasivo.'
  },
  {
    cuenta: 'Common Stock',
    traduccion: 'Capital social / Acciones comunes',
    categoriaCorrecta: 'Equity (Patrimonio)',
    opciones: ['Asset (Activo)', 'Liability (Pasivo)', 'Equity (Patrimonio)'],
    tipProfesor: '"Common Stock" representa el aporte inicial de los socios dentro del Patrimonio.'
  },
  {
    cuenta: 'Inventory & Supplies',
    traduccion: 'Inventario y suministros',
    categoriaCorrecta: 'Asset (Activo)',
    opciones: ['Asset (Activo)', 'Liability (Pasivo)', 'Equity (Patrimonio)'],
    tipProfesor: 'La mercadería disponible para la venta forma parte del Activo corriente.'
  },
  {
    cuenta: 'Accrued Taxes Payable',
    traduccion: 'Impuestos acumulados por pagar',
    categoriaCorrecta: 'Liability (Pasivo)',
    opciones: ['Asset (Activo)', 'Liability (Pasivo)', 'Equity (Patrimonio)'],
    tipProfesor: 'Los impuestos devengados pendientes de liquidación son un Pasivo fiscal.'
  }
];

const BANCO_CONTABILIDAD_MIXTO = [
  // Nivel 1: Clasificador de Balance
  {
    tipo: 'clasificador_contable',
    ...CUENTAS_CLASIFICADOR[0]
  },
  // Nivel 2: Reporte Financiero (Cloze técnico)
  {
    tipo: 'cloze',
    audioTexto: 'Total assets must equal total liabilities plus equity.',
    partes: ['Total ', ' must equal total liabilities plus ', '.'],
    opciones: ['assets', 'equity', 'expenses', 'invoices'],
    respuestasCorrectas: ['assets', 'equity'],
    traduccion: 'Los activos totales deben ser iguales a los pasivos totales más el patrimonio.',
    tipProfesor: 'Esta es la ecuación contable fundamental en inglés: Assets = Liabilities + Equity.'
  },
  // Nivel 3: Chat con el Auditor Senior
  {
    tipo: 'chat',
    interlocutor: 'Mark · Auditor Senior CPA',
    rol: 'Firma de Auditoría',
    mensajeEntrante: 'Hi! Did you finish the bank reconciliation for the monthly closing?',
    traduccionEntrante: '¡Hola! ¿Terminaste la conciliación bancaria para el cierre mensual?',
    pistaRespuesta: 'Responde: "Yes I reconciled all bank statements today"',
    respuestaModelo: 'Yes I reconciled all bank statements today',
    aceptadas: [
      'yes i reconciled all bank statements today',
      'yes, i reconciled all bank statements today',
      'i reconciled all bank statements today'
    ],
    respuestaCierre: 'Perfect. Please send me the balance sheet and income statement.',
    tipProfesor: '"Bank reconciliation" es conciliación bancaria y "bank statements" son los estados de cuenta.'
  },
  // Nivel 4: Clasificador de Balance
  {
    tipo: 'clasificador_contable',
    ...CUENTAS_CLASIFICADOR[1]
  },
  // Nivel 5: Estado de Resultados (Cloze técnico)
  {
    tipo: 'cloze',
    audioTexto: 'Operating revenue increased by fifteen percent while administrative expenses decreased.',
    partes: ['Operating ', ' increased by fifteen percent while administrative ', ' decreased.'],
    opciones: ['revenue', 'expenses', 'liabilities', 'audits'],
    respuestasCorrectas: ['revenue', 'expenses'],
    traduccion: 'Los ingresos operativos aumentaron un quince por ciento mientras que los gastos administrativos disminuyeron.',
    tipProfesor: 'En el Estado de Resultados (Income Statement), "Revenue" son ingresos y "Expenses" son gastos.'
  },
  // Nivel 6: Chat con Gerente Financiero (CFO)
  {
    tipo: 'chat',
    interlocutor: 'Elena · Directora Financiera (CFO)',
    rol: 'Gerencia de Finanzas',
    mensajeEntrante: 'We are preparing the tax audit. Are all supplier invoices recorded in the ledger?',
    traduccionEntrante: 'Estamos preparando la auditoría tributaria. ¿Están todas las facturas de proveedores registradas en el libro mayor?',
    pistaRespuesta: 'Responde: "Yes all invoices are recorded in the general ledger"',
    respuestaModelo: 'Yes all invoices are recorded in the general ledger',
    aceptadas: [
      'yes all invoices are recorded in the general ledger',
      'yes, all invoices are recorded in the general ledger',
      'all invoices are recorded in the general ledger'
    ],
    respuestaCierre: 'Great job. Our financial statements are ready for the external auditors.',
    tipProfesor: '"General ledger" significa Libro Mayor e "invoices" significa facturas.'
  }
];

// Plantillas combinatorias generales y contables para niveles infinitos
const PLANTILLAS_DINAMICAS = [
  {
    sujetos: [
      { en: 'The student', es: 'El estudiante', verbo: 'needs' },
      { en: 'The researcher', es: 'El investigador', verbo: 'needs' },
      { en: 'Our team', es: 'Nuestro equipo', verbo: 'needs' },
      { en: 'The coordinator', es: 'El coordinador', verbo: 'needs' }
    ],
    acciones: [
      { en: 'to reserve a study room', es: 'reservar una sala de estudio' },
      { en: 'to submit the final paper', es: 'entregar el artículo final' },
      { en: 'to review the laboratory data', es: 'revisar los datos del laboratorio' },
      { en: 'to schedule a tutoring session', es: 'programar una sesión de tutoría' },
      { en: 'to present the project results', es: 'presentar los resultados del proyecto' }
    ],
    tiempos: [
      { en: 'before Friday.', es: 'antes del viernes.' },
      { en: 'this afternoon.', es: 'esta tarde.' },
      { en: 'for the conference.', es: 'para la conferencia.' },
      { en: 'next semester.', es: 'el próximo semestre.' }
    ],
    tip: 'En presente simple, tercera persona singular ("The student", "Our team") lleva "-s" en "needs".'
  }
];

const PLANTILLAS_CONTABLES_INFINITAS = [
  {
    sujetos: [
      { en: 'The senior accountant', es: 'El contador sénior' },
      { en: 'The external auditor', es: 'El auditor externo' },
      { en: 'The finance team', es: 'El equipo financiero' }
    ],
    acciones: [
      { en: 'reviewed the balance sheet', es: 'revisó el balance general', verboClave: 'reviewed' },
      { en: 'verified the tax deductions', es: 'verificó las deducciones fiscales', verboClave: 'verified' },
      { en: 'calculated the net profit margin', es: 'calculó el margen de utilidad neta', verboClave: 'calculated' },
      { en: 'audited the cash flow statement', es: 'auditó el estado de flujo de efectivo', verboClave: 'audited' }
    ],
    tiempos: [
      { en: 'for the third quarter.', es: 'para el tercer trimestre.' },
      { en: 'before the board meeting.', es: 'antes de la reunión de directorio.' },
      { en: 'at the end of the fiscal year.', es: 'al cierre del año fiscal.' }
    ],
    tip: 'Observa el uso del pasado regular (-ed) en reportes de auditoría y cierres contables.'
  }
];

export function obtenerEjercicioPorEstacion(idEstacion, nivelActual) {
  const idx = nivelActual - 1;

  if (idEstacion === 'chat') {
    if (idx < BANCO_CHAT.length) return { tipo: 'chat', ...BANCO_CHAT[idx] };
    const p = PLANTILLAS_DINAMICAS[0];
    const s = p.sujetos[Math.floor(Math.random() * p.sujetos.length)];
    const a = p.acciones[Math.floor(Math.random() * p.acciones.length)];
    const t = p.tiempos[Math.floor(Math.random() * p.tiempos.length)];
    const frase = `${s.en} ${s.verbo} ${a.en} ${t.en.replace('.', '')}`;
    return {
      tipo: 'chat',
      interlocutor: 'Prof. Anderson · Coordinador Académico',
      rol: `Nivel ${nivelActual} · Simulación Continua`,
      mensajeEntrante: 'Could you give me a quick status update on your department task?',
      traduccionEntrante: '¿Podrías darme una actualización rápida sobre la tarea de tu departamento?',
      pistaRespuesta: `Responde: "${frase}"`,
      respuestaModelo: frase,
      aceptadas: [frase.toLowerCase()],
      respuestaCierre: 'Thank you for the clear update. Keep up the great work!',
      tipProfesor: p.tip
    };
  }

  if (idEstacion === 'cloze') {
    if (idx < BANCO_CLOZE.length) return { tipo: 'cloze', ...BANCO_CLOZE[idx] };
    const p = PLANTILLAS_DINAMICAS[0];
    const s = p.sujetos[Math.floor(Math.random() * p.sujetos.length)];
    const a = p.acciones[Math.floor(Math.random() * p.acciones.length)];
    const t = p.tiempos[Math.floor(Math.random() * p.tiempos.length)];
    return {
      tipo: 'cloze',
      audioTexto: `${s.en} ${s.verbo} ${a.en} ${t.en}`,
      partes: [`${s.en} `, ` ${a.en} ${t.en}`],
      opciones: ['needs', 'need', 'needing'].sort(() => Math.random() - 0.5),
      respuestasCorrectas: ['needs'],
      traduccion: `${s.es} necesita ${a.es} ${t.es}`,
      tipProfesor: p.tip
    };
  }

  if (idEstacion === 'emparejamiento') {
    const cantidad = nivelActual <= 5 ? 4 : 5;
    const pares = [...POOL_VOCABULARIO]
      .sort(() => Math.random() - 0.5)
      .slice(0, cantidad)
      .map((item, i) => ({ id: `par-${nivelActual}-${i}`, en: item.en, es: item.es }));
    return {
      tipo: 'emparejamiento',
      pares,
      tipProfesor: 'Conectar rápidamente concepto y traducción mejora tu fluidez de lectura académica.'
    };
  }

  if (idEstacion === 'construccion') {
    if (idx < BANCO_CONSTRUCCION.length) return { tipo: 'construccion', ...BANCO_CONSTRUCCION[idx] };
    const p = PLANTILLAS_DINAMICAS[0];
    const s = p.sujetos[Math.floor(Math.random() * p.sujetos.length)];
    const a = p.acciones[Math.floor(Math.random() * p.acciones.length)];
    const t = p.tiempos[Math.floor(Math.random() * p.tiempos.length)];
    const fraseEn = `${s.en} ${s.verbo} ${a.en} ${t.en}`;
    const fraseEs = `${s.es} necesita ${a.es} ${t.es}`;
    const palabras = fraseEn.split(' ');
    return {
      tipo: 'construccion',
      subtipo: nivelActual % 2 === 0 ? 'escritura' : 'banco',
      fraseOrigen: fraseEs,
      audioTexto: fraseEn,
      respuestaCorrecta: palabras,
      opciones: [...palabras, 'yesterday', 'always'].sort(() => Math.random() - 0.5),
      aceptadas: [fraseEn.toLowerCase().replace('.', '')],
      respuestaModelo: fraseEn,
      tipProfesor: p.tip
    };
  }

  if (idEstacion === 'errores') {
    const itemError = BANCO_ERRORES[idx % BANCO_ERRORES.length];
    return { tipo: 'errores', ...itemError };
  }

  // Estación 6: Inglés Contable y Financiero (Progresión infinita)
  if (idx < BANCO_CONTABILIDAD_MIXTO.length) {
    return { ...BANCO_CONTABILIDAD_MIXTO[idx] };
  }

  // Niveles 7+ de Contabilidad: alterna automáticamente entre Clasificador, Cloze Financiero y Chat de Auditoría
  const modoContable = nivelActual % 3;
  if (modoContable === 1) {
    const cuentaAleatoria =
      CUENTAS_CLASIFICADOR[Math.floor(Math.random() * CUENTAS_CLASIFICADOR.length)];
    return {
      tipo: 'clasificador_contable',
      ...cuentaAleatoria
    };
  }

  const pc = PLANTILLAS_CONTABLES_INFINITAS[0];
  const sc = pc.sujetos[Math.floor(Math.random() * pc.sujetos.length)];
  const ac = pc.acciones[Math.floor(Math.random() * pc.acciones.length)];
  const tc = pc.tiempos[Math.floor(Math.random() * pc.tiempos.length)];

  if (modoContable === 2) {
    const restoAccion = ac.en.split(' ').slice(1).join(' ');
    return {
      tipo: 'cloze',
      audioTexto: `${sc.en} ${ac.en} ${tc.en}`,
      partes: [`${sc.en} `, ` ${restoAccion} ${tc.en}`],
      opciones: [ac.verboClave, 'ignored', 'postponed'].sort(() => Math.random() - 0.5),
      respuestasCorrectas: [ac.verboClave],
      traduccion: `${sc.es} ${ac.es} ${tc.es}`,
      tipProfesor: pc.tip
    };
  }

  const fraseContable = `${sc.en} ${ac.en} ${tc.en.replace('.', '')}`;
  return {
    tipo: 'chat',
    interlocutor: 'Carlos · Contralor Financiero',
    rol: `Nivel ${nivelActual} · Auditoría Continua`,
    mensajeEntrante: 'What progress did the accounting department make on the quarterly report?',
    traduccionEntrante: '¿Qué avance logró el departamento de contabilidad en el reporte trimestral?',
    pistaRespuesta: `Responde: "${fraseContable}"`,
    respuestaModelo: fraseContable,
    aceptadas: [fraseContable.toLowerCase()],
    respuestaCierre: 'Understood. I will include those figures in the executive summary.',
    tipProfesor: pc.tip
  };
}