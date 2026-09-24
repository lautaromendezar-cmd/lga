import { areasPublicadas } from './areas';

// La URL canónica NO vive acá: este archivo lo importa el Header (cliente) por
// `nav`, así que termina entero en el bundle del navegador. Está en
// `src/lib/site-url.ts`, que sólo importan Server Components.

export const nav = [
  { href: '/', label: 'Inicio' },
  ...areasPublicadas.map((a) => ({ href: `/${a.slug}`, label: a.nombre })),
  { href: '/estudio', label: 'El estudio' },
  { href: '/contacto', label: 'Contacto' },
];

/** Copy del home. Todo lo de acá es verificable contra el cuestionario. */
export const home = {
  title: 'Legal Group Abogados | Estudio jurídico en CABA y Provincia de Buenos Aires',
  description:
    'Estudio jurídico en Puerto Madero, CABA. Penal, familia y civil en CABA, Provincia de Buenos Aires y fuero federal. Cuatro abogados trabajan cada causa, seguimiento semanal y guardia fuera de horario en penal.',
  keywords: [
    'estudio jurídico caba',
    'abogados puerto madero',
    'legal group abogados',
    'estudio jurídico provincia de buenos aires',
    'abogados fuero federal',
    'consulta con abogado por videollamada',
  ],

  hero: {
    /* El eyebrow aporta la ubicación real del estudio (Av. Alicia Moreau de
       Justo 846 es Puerto Madero). Ojo: desde el 24/9 la bajada también
       arranca con "Estudio jurídico", pedido textual de la clienta. */
    eyebrow: 'Estudio jurídico en Puerto Madero',
    /* Título y bajada son copy de la clienta (devolución del 24/9/2026),
       tal cual lo mandó. Reemplazan a "Cuatro abogados trabajan tu causa. No
       uno." y a la bajada que enumeraba fueros, seguimiento y guardia: ese
       diferencial sigue en la meta description, en la barra de credibilidad
       y en la sección de áreas. */
    titulo: 'Defendemos tus derechos. Construimos la estrategia.',
    entrada:
      'Estudio jurídico con especialización en Derecho Penal, Derecho de Familia y Derecho Civil.',
    // El hero del home dejo de tener CTA de WhatsApp: el header ya lleva uno
    // fijo y era el mismo boton dos veces en la misma pantalla. Queda una
    // sola llamada. En las paginas de area sigue estando, ahi es la campana.
    ctaSecundario: 'Ver las áreas',
    mensajeWhatsapp: 'Hola, quería hacer una consulta con el estudio.',
  },

  /** Barra de credibilidad, debajo del hero. Sólo datos duros. */
  credibilidad: [
    // Pedido de la clienta (24/9): que diga que son matrículas, no fueros.
    { valor: 'Matrículas CABA · Prov. Bs. As. · Federal', etiqueta: 'Habilitación profesional' },
    { valor: 'Presencial y videollamada', etiqueta: 'Modalidad de atención' },
    { valor: 'Lunes a viernes, 10 a 17 h', etiqueta: 'Horario de atención' },
    { valor: 'Guardia penal 24 hs', etiqueta: 'Disponibilidad', destacada: true },
  ],

  /* Título y bajada de la clienta (24/9/2026), textuales. Era "Áreas de
     práctica" con una bajada que decía que los cuatro abogados intervienen
     en cada causa; ese diferencial ya no está en el home salvo en la meta
     description. "Litigio" en minúscula: caja de oración como el resto. */
  areasSeccion: {
    titulo: 'Áreas de litigio',
    entrada: 'Experiencia especializada para cada desafío jurídico.',
  },

  // Aca vivia `trabajoSeccion`. Se fue con la seccion "Como trabajamos" del
  // home: estaba identica en /estudio y la FAQ del propio home ya la contesta.

  equipoSeccion: {
    titulo: 'El equipo',
    entrada:
      'Legal Group Abogados es la fusión de dos estudios jurídicos. Somos cuatro y trabajamos las causas en conjunto.',
    cta: 'Conocer el estudio',
  },

  faqSeccion: {
    titulo: 'Preguntas frecuentes',
    entrada: 'Las dudas que frenan a alguien antes de escribir.',
  },

  ctaFinal: {
    titulo: 'Contanos qué te está pasando',
    texto:
      'Escribinos por WhatsApp. Te decimos si es un caso que podemos tomar, en qué fuero tramita y cómo sería el esquema de honorarios, antes de que asumas ningún compromiso.',
    boton: 'Escribir por WhatsApp',
  },
};

/** Aviso legal. Requerido por Google Ads para anunciar servicios profesionales. */
export const avisoLegal = {
  title: 'Aviso legal y política de privacidad | Legal Group Abogados',
  description:
    'Aviso legal, condiciones de uso y política de privacidad del sitio de Legal Group Abogados.',
  actualizado: 'agosto de 2026',
  bloques: [
    {
      titulo: 'Titular del sitio',
      parrafos: [
        'Este sitio pertenece a Legal Group Abogados, estudio jurídico con domicilio en Av. Alicia Moreau de Justo 846, Ciudad Autónoma de Buenos Aires, República Argentina.',
        'Los datos de matrícula y colegio profesional de cada integrante del estudio están publicados en la página del estudio. {{FALTA: matrículas de los cuatro profesionales}}',
      ],
    },
    {
      titulo: 'Alcance de la información publicada',
      parrafos: [
        'El contenido de este sitio tiene finalidad informativa. No constituye asesoramiento legal ni genera relación profesional entre quien lo lee y el estudio.',
        'Ninguna consulta enviada por este sitio, por WhatsApp o por teléfono genera por sí sola una relación de abogado y cliente. Esa relación se formaliza únicamente por acuerdo expreso entre las partes.',
        'Los resultados obtenidos en casos anteriores no garantizan ni anticipan resultados en casos futuros. Cada caso depende de sus propias circunstancias, del fuero interviniente y de la prueba disponible.',
      ],
    },
    {
      titulo: 'Publicidad de servicios jurídicos',
      parrafos: [
        'Este sitio se publica en cumplimiento de las normas de ética profesional aplicables a la publicidad de servicios jurídicos en la República Argentina. No contiene promesas de resultado, comparaciones con otros profesionales ni ofrecimientos que puedan inducir a error.',
      ],
    },
    {
      titulo: 'Datos personales',
      parrafos: [
        'Este sitio no tiene formularios ni base de datos propia: no almacenamos información de los visitantes en un servidor del estudio.',
        'El contacto se realiza a través de WhatsApp y de llamada telefónica. Los datos que compartas por esos medios quedan sujetos a las políticas de privacidad de los servicios correspondientes y son tratados por el estudio con la confidencialidad propia del secreto profesional.',
        'Podés solicitar en cualquier momento el acceso, la rectificación o la supresión de los datos que hayas compartido con el estudio, escribiendo por los canales de contacto publicados.',
        'La Agencia de Acceso a la Información Pública, en su carácter de órgano de control de la Ley 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.',
      ],
    },
    {
      titulo: 'Cookies y medición',
      parrafos: [
        'Este sitio puede utilizar cookies y tecnologías de medición de terceros, como Google Analytics y Google Ads, con el fin de entender cómo se navega el sitio y medir el rendimiento de las campañas publicitarias.',
        'Esas herramientas registran datos de navegación de forma agregada. Podés bloquear o eliminar las cookies desde la configuración de tu navegador; el sitio sigue funcionando igual sin ellas.',
      ],
    },
    {
      titulo: 'Propiedad intelectual',
      parrafos: [
        'Los textos, el logotipo, las fotografías y el diseño de este sitio son propiedad de Legal Group Abogados y no pueden reproducirse sin autorización.',
      ],
    },
  ],
};

export const contacto = {
  title: 'Contacto | Legal Group Abogados en Puerto Madero, CABA',
  description:
    'Av. Alicia Moreau de Justo 846, CABA. Lunes a viernes de 10 a 17 h, con guardia fuera de horario en penal. Atención presencial y por videollamada. WhatsApp 11 3019-4545.',
  h1: 'Escribinos por WhatsApp o vení al estudio',
  entrada:
    'El canal que preferimos es WhatsApp: es el más rápido y el que efectivamente miramos. Si querés venir al estudio, avisanos antes así coordinamos el horario.',
  mensajeWhatsapp: 'Hola, quería coordinar una consulta con el estudio.',
};

export const estudioPagina = {
  title: 'El estudio y el equipo | Legal Group Abogados',
  description:
    'Legal Group Abogados es la fusión de dos estudios jurídicos. Cuatro abogados que trabajan cada causa en conjunto, en CABA, Provincia de Buenos Aires y fuero federal.',
  h1: 'Un estudio nuevo, con cuatro abogados que no lo son',
  entrada:
    'Legal Group Abogados nació de la fusión de dos estudios jurídicos. Preferimos decirlo antes de que lo preguntes: el estudio es nuevo, la experiencia de quienes lo integran no.',
};
