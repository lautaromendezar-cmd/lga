import type { Area } from '../types';

/**
 * Ángulo: el contraste entre un problema viejo y una solución rápida.
 * El cliente llega cuando hace meses que no le pagan los alimentos o no lo dejan
 * ver al hijo. Los ganchos son la consulta sin cargo en alimentos y el plan de pago.
 *
 * El hero (h1 + entrada) es copy textual de la clienta (24/9/2026): título en
 * femenino porque así lo mandó, y tres párrafos en vez de uno. Las keywords
 * (alimentos, régimen de comunicación, divorcio) salieron del H1 pero siguen
 * en title, description, keywords y casos.
 */
export const familia: Area = {
  slug: 'familia',
  nombre: 'Familia',
  publicada: true,

  title: 'Abogados de familia en CABA y Provincia | Alimentos, régimen de comunicación y divorcio',
  description:
    'Régimen de alimentos, régimen de comunicación, cuidado personal de los hijos, restitución de menores y divorcio. La consulta por alimentos no se cobra y el resto se financia en 5 o 6 cuotas. La mayoría se resuelve en mediación.',
  keywords: [
    'abogado de familia caba',
    'abogado de alimentos',
    'juicio de alimentos cuota',
    'régimen de comunicación audiencia',
    'abogado divorcio buenos aires',
    'no me dejan ver a mi hijo',
    'no me pasan la cuota alimentaria',
    'abogado cuidado personal',
    'violencia intrafamiliar abogado',
    'rectificación de partidas',
  ],

  h1: 'Abogadas especializadas en familia',
  entrada: [
    'Cada conflicto familiar tiene una historia detrás y, por eso, no existen soluciones iguales para todos.',
    'Cuando los alimentos dejan de pagarse, cuando se interrumpe el vínculo con un hijo, cuando una separación se vuelve un conflicto, contar con asesoramiento jurídico marca la diferencia.',
    'Estudiamos cada caso en particular y trazamos una estrategia pensada para tu situación.',
  ],
  /* Panel de familia del home, texto de la clienta (24/9/2026): su lista de
     cinco casos y el gancho de la consulta sin cargo. Sacó "plan de pago en
     el resto" y no se repuso. En su documento iba "Consulta SIN CARGO" en
     negrita; acá va en caja normal. Como este texto ya enumera casos, el
     panel muestra como chips sólo los que no están nombrados acá. */
  resumen:
    'Régimen de alimentos, régimen de comunicación, cuidado personal de los hijos, restitución de menores y divorcio. Consulta sin cargo para régimen de alimentos.',
  urgencia: null,
  imagen: '/images/generated/familia-carpeta.webp',
  imagenAlt: '',

  // Los cinco primeros, con sus términos y en su orden, son los que la
  // clienta enumeró para el panel del home (24/9/2026); "Restitución de
  // menores" no existía. El resto viene del cuestionario.
  casos: [
    'Régimen de alimentos',
    'Régimen de comunicación',
    'Cuidado personal de los hijos',
    'Restitución de menores',
    'Divorcio',
    'Adopciones',
    'Tutela',
    'Violencia intrafamiliar',
    'Rectificación de partidas',
  ],
  casosNota:
    'Dentro de familia tomamos todo. No hay temas que dejemos afuera por lo que implican.',

  /* Bloque reescrito por la clienta (24/9/2026), textual. En su documento
     "esperar NO siempre es una solución" llevaba el NO en mayúsculas como
     énfasis; acá va en caja normal, como todo el cuerpo del sitio. */
  comoLlega: {
    titulo: 'Cómo llegan nuestros clientes',
    parrafos: [
      'La mayoría de nuestros clientes llega después de haber convivido durante meses o incluso años con una situación de conflicto que sigue sin resolverse.',
      'Una cuota alimentaria que no se paga. Un régimen de comunicación que no se cumple. Un divorcio que necesita una respuesta. Una sucesión que lleva años sin avanzar.',
      'En Derecho de Familia, esperar no siempre es una solución.',
      'Si hace tiempo que tu problema sigue igual, es momento de tomar acción. Evaluemos juntos cuál es el camino jurídico adecuado para avanzar en tu caso.',
    ],
  },

  /* Los cinco pasos son de la clienta (24/9/2026), textuales; el tercero es
     el que ya estaba. Sus títulos venían en mayúsculas y van en caja de
     oración como los de penal y civil. Corregido lo evidente: "NEGOCIACIAMOS",
     "cuales" y "asi". OJO: el encabezado del bloque es fijo en
     src/app/[area]/page.tsx ("Las primeras 48 horas… es lo que se hace el
     primer día") y los pasos 4 y 5 no son del primer día. Ella no pidió
     cambiar el encabezado; quedó reportado a Lautaro. */
  primeras48: [
    {
      titulo: 'Analizamos tu caso',
      detalle: 'Revisamos documentación, comunicaciones y demás elementos relevantes.',
    },
    {
      titulo: 'Definimos estrategia',
      detalle: 'Determinamos cuáles son las medidas necesarias para proteger tus intereses.',
    },
    {
      titulo: 'Te pedimos la documentación',
      detalle:
        'Te decimos exactamente qué papeles necesitamos y para qué sirve cada uno. Nada de listas genéricas: sólo lo que hace falta para tu caso.',
    },
    {
      titulo: 'Iniciamos actuaciones',
      detalle:
        'Preparamos y presentamos la demanda, medida cautelar, convenio o escrito que corresponda.',
    },
    {
      titulo: 'Negociamos',
      detalle:
        'Buscamos soluciones consensuadas mediante negociación y mediación, evitando así un conflicto innecesario.',
    },
  ],

  /* Bloque reescrito por la clienta (24/9/2026), textual. Era "La rapidez
     con la que se mueve el expediente" con la actualización semanal como
     cierre; ahora el cierre es más general ("recibirás información sobre tu
     expediente"). La actualización semanal sigue en el home y en /estudio. */
  diferencial: {
    titulo: 'El tiempo también importa',
    parrafos: [
      'En Derecho de Familia, que un expediente avance también es parte de una buena estrategia. Muchos conflictos no se resuelven únicamente por lo que establece la ley, sino por la capacidad de impulsar cada etapa y evitar demoras innecesarias.',
      'Una solución acordada y homologada puede permitir resolver el conflicto mucho antes, especialmente en cuestiones como alimentos o régimen de comunicación.',
      'Durante todo el proceso recibirás información sobre tu expediente.',
    ],
  },

  caso: null,

  faq: [
    /* Las cuatro primeras respuestas son de la clienta (24/9/2026); la
       quinta la mandó idéntica a la que estaba. En su documento cada
       respuesta venía en dos párrafos; acá van en uno porque la respuesta
       es un string que también sale en el JSON-LD de FAQPage. "NO" y "SON
       SIN CARGO" iban en mayúsculas como énfasis: caja normal. */
    {
      pregunta: '¿Hay plan de pago?',
      respuesta:
        'Sí. En Derecho de Familia ofrecemos la posibilidad de abonar los honorarios en 5 o 6 cuotas. El esquema se define en la primera consulta, teniendo en cuenta tu caso concreto y no un promedio.',
    },
    {
      pregunta: '¿La primera consulta se cobra?',
      respuesta:
        'En alimentos, no. Es la única excepción del estudio: las consultas por alimentos son sin cargo. En el resto de los asuntos de familia, la primera consulta es paga y está orientada a analizar en profundidad tu situación y definir los próximos pasos.',
    },
    {
      pregunta: '¿Cuánto va a tardar en fijarse la audiencia?',
      respuesta:
        'El tiempo depende del juzgado y de su agenda, por eso no te vamos a prometer una fecha que no podemos controlar. Lo que sí depende de nosotros es actuar rápido: reunimos la documentación necesaria y presentamos el pedido sin demoras para que el trámite comience cuanto antes.',
    },
    {
      pregunta: '¿Los honorarios los paga el otro progenitor?',
      respuesta:
        'Depende de cada caso. Para poder explicártelo, primero analizamos qué se reclama, cuál es la situación actual, qué antecedentes existen, cómo podría resolverse el expediente y cómo se distribuirían las costas. No damos una respuesta genérica: en la primera consulta analizamos tu situación concreta y te explicamos las alternativas y el esquema de honorarios correspondiente.',
    },
    {
      pregunta: '¿Todo termina en juicio?',
      respuesta:
        'En familia, por lo general no: la mayoría de los casos se resuelven en mediación. Un acuerdo homologado tiene la misma fuerza que una sentencia y llega mucho antes.',
    },
  ],

  whatsappMensaje:
    'Hola, quería hacer una consulta por un tema de familia. Les cuento mi situación:',
  /* CTA de la clienta (24/9/2026), textual salvo tildes ("cuándo", "estás")
     y caja: "Alimentos" y "NO" venían en mayúsculas. La línea chica del
     horario y la guardia que ella escribió al lado sale de estudio.horario. */
  cta: {
    titulo: 'Contanos desde cuándo estás atravesando tu problema',
    texto: 'Escribinos por WhatsApp. Si es un caso de alimentos, la primera consulta no tiene costo.',
    boton: 'Consultar por WhatsApp',
  },
};
