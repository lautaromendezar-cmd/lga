import type { Area } from '../types';

/**
 * Ángulo: bajar la barrera de entrada. Las dos dudas del cliente son plata
 * ("¿cobran la consulta?", "¿cobran al final?") y el miedo al juicio.
 * De ahí que el bloque "no todo termina en juicio" sea una sección propia.
 */
export const civil: Area = {
  slug: 'civil',
  nombre: 'Civil',
  publicada: true,

  title: 'Abogados en derecho civil | Sucesiones, daños y perjuicios y accidentes de tránsito',
  description:
    'Sucesiones, usucapión, accidentes de tránsito, reclamos a aseguradoras, ART, defensa del consumidor y registro de marcas. No todo reclamo civil termina en juicio: te explicamos cuál es tu caso antes de empezar.',
  keywords: [
    'abogado civil caba',
    'abogado sucesiones buenos aires',
    'abogado accidente de tránsito',
    'reclamo a la aseguradora',
    'abogado daños y perjuicios',
    'juicio por usucapión',
    'abogado defensa del consumidor',
    'abogado art accidente laboral',
    'registro de marcas',
  ],

  h1: 'Derecho civil: sucesiones, daños y perjuicios y reclamos',
  entrada:
    'La mayoría de la gente que consulta por un tema civil da por hecho dos cosas: que va a terminar en un juicio largo y que hay que poner plata por adelantado. En muchos casos, ninguna de las dos es cierta.',
  /* Panel de civil del home, texto de la clienta (24/9/2026): su lista de
     tres casos y el remate "MEDIAMOS.NEGOCIAMOS.RESOLVEMOS", que iba en
     mayúsculas y subrayado y acá va en caja normal. "Reclamo ART" en singular
     es de ella. Como el texto nombra casos, los chips muestran los que no
     nombra (ver AreasDestacadas). */
  resumen:
    'Sucesiones, accidentes de tránsito y reclamo ART. Mediamos. Negociamos. Resolvemos.',
  urgencia: null,
  imagen: '/images/generated/civil-expedientes.webp',
  imagenAlt: '',

  casos: [
    'Sucesiones',
    'Daños y perjuicios',
    'Accidentes de tránsito',
    'Reclamos a aseguradoras',
    'ART',
    'Usucapión',
    'Defensa del consumidor',
    'Registro de marcas',
  ],
  casosNota: 'Dentro de civil tomamos todo.',
  /** Pedido de la clienta (24/9/2026): "REEMPLAZAR Y PONER: CASOS QUE TRABAJAMOS EN DERECHO CIVIL". */
  casosTitulo: 'Casos que trabajamos en Derecho Civil',

  comoLlega: null,

  /* Los tres pasos son de la clienta (24/9/2026), textuales. "TU causa" y
     "Juicio Civil" venían con mayúsculas de énfasis: caja normal. */
  primeras48: [
    {
      titulo: 'Analizamos tu causa',
      detalle:
        'Estudiamos tu situación, evaluamos el expediente y detectamos las mejores herramientas jurídicas para tu representación.',
    },
    {
      titulo: 'Definimos estrategia de trabajo y honorarios',
      detalle:
        'Analizamos tu caso, definimos la estrategia jurídica y establecemos los honorarios de forma clara desde el inicio.',
    },
    {
      titulo: 'Solicitamos mediación',
      detalle:
        'Es esencial en los reclamos civiles. Abre la instancia donde muchas veces se resuelven los conflictos sin llegar a un juicio civil.',
    },
  ],

  diferencial: {
    titulo: 'Las formas de pago',
    parrafos: [
      'En civil el freno casi nunca es el caso: es que la persona no sabe con qué plata va a afrontar el reclamo, sobre todo cuando el problema ya le costó dinero.',
      'Por eso el esquema es flexible. Se paga en cuotas y, en ciertos casos, trabajamos con pacto de cuota litis. Cuál corresponde en tu caso te lo decimos en la primera consulta, con un número concreto.',
    ],
  },

  caso: null,

  faq: [
    {
      pregunta: '¿Cobran la consulta?',
      respuesta:
        'Sí, la primera consulta es paga. La única excepción del estudio son los casos de alimentos, que corresponden al área de familia. En civil la consulta se cobra, y te decimos cuánto antes de que vengas.',
    },
    {
      pregunta: '¿Cobran los honorarios recién al final, con la sentencia?',
      respuesta:
        'Depende del caso. En ciertos casos trabajamos con pacto de cuota litis, que es exactamente eso: los honorarios se cobran sobre el resultado. En otros el esquema es en cuotas. Cuál corresponde en el tuyo lo definimos en la primera consulta.',
    },
    {
      pregunta: '¿Mi caso va a terminar en un juicio?',
      respuesta:
        'No necesariamente, y es el error más común con el que llega la gente. Muchos reclamos civiles se resuelven en la instancia de mediación, sin sentencia. Por eso el primer paso que damos es solicitar mediador particular. Si tu caso además es de los que se resuelven ahí, te lo decimos desde el principio en lugar de venderte un juicio.',
    },
    {
      pregunta: '¿Cuánto tarda una sucesión?',
      respuesta:
        'Depende de cuántos herederos haya, de si hay acuerdo entre ellos y de qué bienes componen el acervo. Lo que sí podemos decirte es que la mayoría de las sucesiones que llegan trabadas no lo están por un problema legal, sino porque nadie las empujó durante años. Todas las semanas vas a recibir una actualización del estado del expediente.',
    },
  ],

  whatsappMensaje:
    'Hola, quería hacer una consulta por un tema civil. Les cuento de qué se trata:',
  cta: {
    titulo: 'Contanos qué te pasó',
    texto:
      'Escribinos por WhatsApp y explicanos la situación. Te decimos si es un caso que se puede resolver en mediación y cómo sería el esquema de honorarios.',
    boton: 'Consultar por WhatsApp',
  },
};
