import type { Area } from '../types';

/**
 * Área fuerte del estudio. Ángulo: urgencia y detención.
 * Quien busca esto lo busca de madrugada, con un familiar detenido.
 * Por eso la guardia fuera de horario va arriba de todo y el CTA está sobre el pliegue.
 */
export const penal: Area = {
  slug: 'penal',
  nombre: 'Penal',
  publicada: true,

  title: 'Abogado penalista en CABA y Provincia de Buenos Aires | Legal Group Abogados',
  description:
    'Defensa y querella en causas penales. Guardia fuera de horario para detenciones: pedimos vista de causa de urgencia. Cuatro abogados trabajan la teoría de cada caso. Consultá por WhatsApp.',
  keywords: [
    'abogado penalista caba',
    'abogado penalista provincia de buenos aires',
    'abogado para detenido',
    'defensa penal urgente',
    'abogado penal de guardia',
    'vista de causa urgente',
    'abogado querella penal',
    'abogado narcomenudeo',
    'abogado delitos informáticos',
    'abogado penal económico',
  ],

  h1: 'Abogados penalistas en CABA y Provincia de Buenos Aires',
  entrada:
    'Si detuvieron a alguien de tu familia, lo primero es acceder al expediente. Pedimos vista de causa de manera urgente y te explicamos, con lo que dice la causa y no con lo que suponemos, en qué situación está.',
  /* Texto de la clienta (24/9/2026) para el panel de penal del home, que
     es el único lugar donde se muestra el resumen. En su documento la
     segunda oración iba en cursiva; acá va en el mismo párrafo. Imputado,
     víctima y denunciante en minúscula: son sustantivos comunes. */
  resumen:
    'Defensa del imputado y representación activa de la víctima/denunciante en el proceso penal. Vista de causa urgente en el marco de una detención.',
  urgencia: {
    titulo: 'Guardia fuera de horario',
    detalle:
      'Una detención no espera al lunes a las 10. En penal atendemos fuera del horario de oficina.',
  },
  imagen: '/images/generated/penal-expediente.webp',
  imagenAlt: '',

  casos: [
    'Delitos sexuales y abuso sexual',
    'Amenazas',
    'Homicidio',
    'Narcotráfico',
    'Narcomenudeo',
    'Robo',
    'Delitos de género',
    'Extradiciones',
    'Delitos informáticos',
    'Penal económico',
    'Desalojo',
  ],
  casosTitulo: 'Delito por delito',
  casosNota:
    'Dentro de penal tomamos todo: si es materia penal, lo vemos. Tocá el tuyo y nos escribís por WhatsApp con el tema ya puesto.',

  /* --- Devolución del 3/12/2026 (audios de la clienta) ---
     Pidió tomar como referencia la sección de especialidades de un estudio
     100% penal: la diferencia entre penalista y abogado general, delito por
     delito con salida a WhatsApp, y los tipos de juicio. Recursos e
     instancias, enumerados sin desarrollar. Jurisdicción, no. El texto es
     propio: de la referencia se tomó la estructura, no la redacción. Los
     trece delitos nuevos los confirmó ella ("todos, son los que trabajamos").
     El desalojo queda en penal por pedido suyo, junto a la usurpación. */
  especialista: {
    titulo: 'Penalista o abogado general: por qué importa',
    entrada:
      'Un abogado que hace de todo puede tomar una causa penal. La diferencia se nota en las primeras horas, cuando hay que decidir rápido y no hay margen para aprender el procedimiento sobre la marcha.',
    filas: [
      {
        tema: 'Las primeras horas',
        general: 'Averigua qué juzgado interviene y cómo se pide el expediente.',
        penalista: 'Pide la vista de causa de urgencia y sabe qué buscar apenas la tiene.',
      },
      {
        tema: 'La detención',
        general: 'Espera a que la causa avance para pedir la libertad.',
        penalista:
          'Evalúa desde el primer día si corresponde pedir la excarcelación o una morigeración.',
      },
      {
        tema: 'La prueba',
        general: 'Lee la imputación tal como la escribió la fiscalía.',
        penalista:
          'Revisa cómo se obtuvo cada prueba: un allanamiento o una requisa mal hechos se pueden caer.',
      },
      {
        tema: 'El juicio',
        general: 'Un juicio oral o por jurados es una excepción en su agenda.',
        penalista: 'Litiga en audiencias: testigos, peritos, contraexamen y alegatos.',
      },
      {
        tema: 'La salida',
        general: 'Conoce las salidas alternativas en los papeles.',
        penalista:
          'Sabe cuándo conviene un juicio abreviado o una probation, y cuándo conviene ir a juicio.',
      },
    ],
    cierre:
      'En el estudio, penal es el área fuerte: los cuatro abogados trabajamos la teoría de cada causa.',
  },

  delitos: [
    {
      grupo: 'Contra las personas',
      items: [
        { nombre: 'Homicidio', detalle: 'Simple y agravado, desde la indagatoria hasta el juicio.' },
        {
          nombre: 'Homicidio culposo y accidentes de tránsito',
          detalle: 'Siniestros viales, pericia accidentológica y el límite entre culpa y dolo eventual.',
        },
        { nombre: 'Lesiones', detalle: 'Leves, graves y gravísimas, dolosas o culposas.' },
        {
          nombre: 'Legítima defensa',
          detalle: 'Cuando hubo que defenderse a uno mismo, a la familia o la casa.',
        },
        {
          nombre: 'Mala praxis médica',
          detalle: 'Defensa penal de médicos y profesionales de la salud.',
        },
        { nombre: 'Amenazas', detalle: 'En persona, por WhatsApp o por redes sociales.' },
      ],
    },
    {
      grupo: 'Género y delitos sexuales',
      items: [
        {
          nombre: 'Delitos sexuales y abuso sexual',
          detalle: 'Cámara Gesell, pericias psicológicas y valoración del testimonio.',
        },
        {
          nombre: 'Violencia de género',
          detalle: 'Defensa y querella, medidas de restricción y causas conexas.',
        },
        {
          nombre: 'Falsas denuncias',
          detalle: 'Cuando la denuncia no se sostiene: prueba de descargo y contradicciones.',
        },
      ],
    },
    {
      grupo: 'Drogas y armas',
      items: [
        { nombre: 'Narcotráfico', detalle: 'Ley 23.737, fuero federal o provincial, allanamientos y escuchas.' },
        { nombre: 'Narcomenudeo', detalle: 'Venta a pequeña escala en el fuero provincial o de la Ciudad.' },
        {
          nombre: 'Tenencia de drogas',
          detalle: 'Para consumo personal, simple o con fines de comercialización.',
        },
        {
          nombre: 'Tenencia y portación de armas',
          detalle: 'De uso civil o de guerra, con o sin autorización.',
        },
      ],
    },
    {
      grupo: 'Propiedad y patrimonio',
      items: [
        { nombre: 'Robo', detalle: 'Simple, con armas o en banda.' },
        { nombre: 'Estafas', detalle: 'Defraudaciones, y el límite entre un conflicto civil y un delito.' },
        { nombre: 'Estafas virtuales', detalle: 'Phishing, transferencias y compras falsas por internet.' },
        { nombre: 'Delitos informáticos', detalle: 'Acceso indebido, daño informático y prueba digital.' },
        { nombre: 'Usurpación y desalojo', detalle: 'Ocupación indebida de inmuebles y desalojo.' },
      ],
    },
    {
      grupo: 'Penal económico',
      items: [
        { nombre: 'Penal económico', detalle: 'Causas de empresas, directivos y profesionales.' },
        { nombre: 'Lavado de activos', detalle: 'Origen de los fondos y delito precedente.' },
        { nombre: 'Evasión fiscal', detalle: 'Evasión simple y agravada, y otros delitos tributarios.' },
      ],
    },
    {
      grupo: 'Internacional',
      items: [
        { nombre: 'Extradiciones', detalle: 'Pedidos de extradición y alertas internacionales.' },
      ],
    },
  ],

  juicios: {
    titulo: 'Cómo se resuelve una causa',
    entrada:
      'No toda causa termina en juicio, y no todo juicio es igual. Con el expediente leído te decimos qué camino conviene en la tuya.',
    tipos: [
      {
        titulo: 'Juicio por jurados',
        detalle:
          'Doce ciudadanos deciden si hay culpabilidad. Rige en Provincia de Buenos Aires y en la Ciudad para los delitos más graves, y obliga a contar la causa para alguien que no es abogado.',
      },
      {
        titulo: 'Juicio oral',
        detalle:
          'La causa se discute en audiencia frente al tribunal: testigos, peritos, contraexamen y alegatos.',
      },
      {
        titulo: 'Juicio abreviado',
        detalle:
          'Un acuerdo con la fiscalía sobre la pena, sin llegar a juicio. En algunos casos conviene y en otros no: hay que medirlo.',
      },
      {
        titulo: 'Probation',
        detalle:
          'La suspensión del juicio a prueba: reglas de conducta durante un plazo y, si se cumplen, la causa se extingue.',
      },
    ],
    instanciasTitulo: 'Y en cualquier etapa del proceso',
    instancias: [
      'Excarcelación y eximición de prisión',
      'Nulidades',
      'Apelación',
      'Casación',
      'Recurso extraordinario',
      'Ejecución penal',
      'Querella',
    ],
  },

  comoLlega: {
    titulo: 'Cómo llega la mayoría de nuestros clientes',
    parrafos: [
      'Por lo general nos contactan cuando la persona ya está imputada. No antes. El teléfono suena cuando la causa ya existe y alguien está adentro.',
      'El grueso de las consultas son personas detenidas o sus familiares. También atendemos a la víctima que quiere denunciar: trabajamos tanto la defensa como la querella.',
    ],
  },

  primeras48: [
    {
      titulo: 'Pedimos vista de causa',
      detalle:
        'De manera urgente. Es el paso que permite acceder al expediente y ver qué se le imputa concretamente, con qué prueba y en qué etapa está el proceso.',
    },
    {
      titulo: 'Leemos la causa completa',
      detalle:
        'Recién con el expediente a la vista se puede decir algo serio. Antes de eso, cualquier promesa sobre plazos o resultados es humo.',
    },
    {
      titulo: 'Armamos la teoría del caso entre los cuatro',
      detalle:
        'Los cuatro abogados del estudio nos sentamos sobre la misma causa y definimos la estrategia antes de presentar nada.',
    },
  ],

  diferencial: {
    titulo: 'Cuatro abogados en cada causa',
    parrafos: [
      'No sos el expediente de un abogado que además tiene otros treinta. Somos un equipo de cuatro y los cuatro trabajamos la teoría del caso en conjunto, en cada causa.',
      'Eso significa cuatro lecturas distintas del mismo expediente antes de definir una estrategia, y que siempre hay alguien del estudio que conoce tu causa cuando llamás.',
    ],
  },

  caso: {
    epigrafe: 'Un caso, contado',
    epigrafeAcento: 'sin nombres ni datos identificables',
    parrafos: [
      'Un chico detenido en su casa a partir de un allanamiento mal hecho, por un robo que no había cometido. La madre viajó desde La Plata hasta el estudio que en ese entonces teníamos en Avellaneda.',
      'Estuvo un año detenido. Se resolvió en el juzgado de ejecución el otorgamiento de la libertad condicional.',
      'Lo contamos porque es lo que pasa de verdad: los tiempos son los del expediente, no los que uno quisiera. Lo que sí depende de nosotros es que la causa se trabaje desde el primer día.',
    ],
  },

  faq: [
    {
      pregunta: '¿Cuánto cuesta la defensa?',
      respuesta:
        'Es la primera pregunta en casi todas las consultas y no tiene una respuesta única: los honorarios dependen del fuero, del delito que se imputa y de la etapa en la que está la causa. Lo que sí podemos decirte de antemano es que la primera consulta es paga, que te damos el número antes de que asumas ningún compromiso, y que en ciertos casos trabajamos con pacto de cuota litis.',
    },
    {
      pregunta: '¿Cuánto se demora la libertad?',
      respuesta:
        'Depende del delito que se impute, de la etapa del proceso y del juzgado que intervenga. Cualquier abogado que te dé un plazo por teléfono, sin haber leído el expediente, te está diciendo lo que querés escuchar. Nosotros pedimos vista de causa de urgencia y, con la causa a la vista, te explicamos qué se puede pedir y cuándo.',
    },
    {
      pregunta: '¿Cómo se trabaja en penal?',
      respuesta:
        'Los cuatro abogados del estudio trabajamos la teoría del caso en conjunto en cada causa. Empezamos por la vista de causa para acceder al expediente, definimos la estrategia entre los cuatro y a partir de ahí recibís una actualización semanal del estado del caso.',
    },
    {
      pregunta: '¿Cómo puedo pagar?',
      respuesta:
        'El esquema de honorarios depende del fuero. En ciertos casos trabajamos con pacto de cuota litis. Es una conversación que tenemos en la primera consulta, con números concretos y no con generalidades.',
    },
    {
      pregunta: '¿Atienden si la detención es de noche o un fin de semana?',
      respuesta:
        'Sí. En penal tenemos guardia fuera del horario de atención, justamente porque las detenciones no ocurren en horario de oficina.',
    },
    {
      pregunta: '¿Trabajan como defensa o como querella?',
      respuesta:
        'Como las dos. Atendemos a la persona detenida, a la familia que llama, y también a la víctima que quiere denunciar y necesita constituirse como querellante.',
    },
  ],

  whatsappMensaje:
    'Hola, necesito un abogado penalista. Les escribo por una causa penal y quería hacer una consulta.',
  cta: {
    titulo: 'Contanos qué pasó',
    texto:
      'Escribinos por WhatsApp con lo que sepas hasta ahora: dónde está la persona, qué le imputan y desde cuándo. Con eso ya podemos empezar a pedir la vista de causa.',
    boton: 'Consultar por WhatsApp',
  },
};
