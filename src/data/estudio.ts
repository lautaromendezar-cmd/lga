import type { Faq } from './types';

/**
 * Datos del estudio. Todo sale del cuestionario que completó el cliente
 * (`_material/Contenido web - Estudio Juridico Florencia Lujan.pdf`).
 * Lo que no está ahí es `{{FALTA}}` y está listado en PENDIENTES.md.
 */
export const estudio = {
  nombre: 'Legal Group Abogados',
  nombreCorto: 'LGA',
  /** Cómo se presenta el estudio en una línea. */
  claim: 'Estudio jurídico en CABA y Provincia de Buenos Aires',

  direccion: {
    calle: 'Av. Alicia Moreau de Justo 846',
    /** Llegó el 24/9/2026 con la devolución de la clienta. Va en el footer, en /contacto y en el JSON-LD. */
    piso: 'Piso 3º, Depto 18',
    localidad: 'Ciudad Autónoma de Buenos Aires',
    provincia: 'CABA',
    pais: 'AR',
    codigoPostal: '{{FALTA: código postal}}',
    /** Sin ficha de Google Business todavía: no hay embed de mapa ni coordenadas verificadas. */
    mapa: null as string | null,
  },

  contacto: {
    /** Número tal como lo pasó el cliente: 113-019-4545 */
    whatsapp: '11 3019-4545',
    whatsappE164: '5491130194545',
    telefonoLink: '+5491130194545',
    /** Llegó el 24/9/2026 con la devolución de la clienta: era el bloqueante 3 de PENDIENTES.md. */
    mail: 'legalgroup.asociados1@gmail.com',
    instagram: '@legalgroup.abo',
    instagramUrl: 'https://instagram.com/legalgroup.abo',
  },

  /* Horario: 10 a 18 h, confirmado por la clienta el 3/12/2026. El 24/9 lo
     había cambiado a 17 h en un documento; fue un error. Este objeto alimenta
     el header, el footer, los CTA, /contacto, el 404 y el JSON-LD; las copias
     en prosa (barra del home, /contacto, FAQ de /estudio, OG de contacto en
     tools/og.mjs) se cambian a mano. */
  horario: {
    texto: 'Lunes a viernes de 10 a 18 h',
    /** Formato schema.org */
    schema: 'Mo-Fr 10:00-18:00',
    guardia: 'Guardia penal 24/7',
  },

  cobertura: {
    titulo: 'CABA y Provincia de Buenos Aires',
    fueros: ['Fuero de CABA', 'Fuero de Provincia de Buenos Aires', 'Fuero federal'],
    /** Dicho por la clienta el 3/12/2026, en lugar de publicar los números. */
    matriculas: 'Matrícula provincial, nacional y federal',
    otrasProvincias:
      'Tomamos casos de otras provincias sólo cuando son federales. En causas ordinarias litigamos donde tenemos matrícula.',
  },

  /* Texto de la clienta (24/9/2026), escrito para el footer; es el mismo
     dato en /contacto, /estudio y el pie del hero de las áreas. Venía como
     "Atención PRESENCIAL o por de VIDEOLLAMADA": caja normal y sin el "de". */
  modalidad: 'Atención presencial o por videollamada.',
  perfilCliente: 'Trabajamos con particulares.',

  /** Los tres pasos verificables del "cómo trabajamos". Se referencian desde cada área. */
  comoTrabajamos: [
    {
      titulo: 'La primera consulta',
      detalle:
        'Es paga en todos los casos, salvo en alimentos. Ahí te decimos qué se puede hacer, en qué fuero, y cómo sería el esquema de honorarios. Sin vueltas.',
    },
    {
      titulo: 'Las primeras 48 horas',
      detalle:
        'No esperamos. Según el área, pedimos vista de causa, juntamos la documentación o solicitamos fecha de mediación. El expediente se empieza a mover el mismo día.',
    },
    {
      titulo: 'Seguimiento semanal',
      detalle:
        'Todas las semanas recibís una actualización del estado de tu causa. No tenés que llamar para preguntar cómo va: te lo contamos nosotros.',
    },
  ],

  honorarios: [
    'La primera consulta es paga en todos los casos. La excepción son los alimentos: ahí no se cobra.',
    'El esquema de honorarios depende del fuero. En familia, por ejemplo, se financia en 5 o 6 cuotas.',
    'En ciertos casos trabajamos con pacto de cuota litis.',
  ],

  origen: {
    titulo: 'Dos estudios, un equipo',
    parrafos: [
      'Legal Group Abogados nació de la fusión de dos estudios jurídicos. Somos un estudio nuevo y no vamos a decirte lo contrario.',
      'Lo que no es nuevo es la experiencia de cada uno de los cuatro profesionales que lo integran, ni la forma de trabajar que trajimos: los cuatro abogados intervenimos en cada causa.',
    ],
  },
} as const;

/** FAQ transversal del home: las dudas que frenan a alguien antes de escribir. */
export const faqGeneral: Faq[] = [
  {
    pregunta: '¿La primera consulta se cobra?',
    respuesta:
      'Sí, la primera consulta es paga en todos los casos. La única excepción son los casos de alimentos: esos se consultan sin cargo.',
  },
  {
    pregunta: '¿Cómo se pagan los honorarios?',
    respuesta:
      'El esquema depende del fuero. En familia, por ejemplo, damos a pagar en 5 o 6 cuotas. En ciertos casos trabajamos con pacto de cuota litis. En la primera consulta te explicamos cómo sería en el tuyo, antes de que decidas nada.',
  },
  {
    pregunta: '¿Cada cuánto me van a decir cómo va mi causa?',
    respuesta:
      'Todas las semanas te mandamos una actualización del estado del expediente. No dependés de llamar para enterarte: la novedad te llega igual, y si no hubo movimiento también te lo decimos.',
  },
  {
    pregunta: '¿Se puede consultar por videollamada?',
    respuesta:
      'Sí. Atendemos presencial en el estudio de Av. Alicia Moreau de Justo 846, en CABA, y también por videollamada.',
  },
  {
    pregunta: '¿En qué zonas trabajan?',
    respuesta:
      'Litigamos en el fuero de CABA, en el de Provincia de Buenos Aires y en el fuero federal. De otras provincias tomamos casos sólo cuando son federales; en causas ordinarias, únicamente donde tenemos matrícula.',
  },
  {
    pregunta: '¿Atienden fuera del horario de oficina?',
    respuesta:
      'El horario de atención es de lunes a viernes de 10 a 18 h. En penal hay guardia fuera de horario, porque una detención no espera al lunes.',
  },
  {
    pregunta: '¿Trabajan con empresas?',
    respuesta: 'Trabajamos con particulares.',
  },
];
