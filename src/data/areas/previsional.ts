import type { Area } from '../types';

/**
 * El cliente NO completó esta sección del cuestionario.
 *
 * La página existe y compila, pero está `publicada: false`, lo que significa:
 * fuera del menú, fuera del sitemap y `robots: noindex`. Para activarla alcanza
 * con reemplazar los `{{FALTA}}` de este archivo y poner `publicada: true`.
 * No se agregó ni un dato que el cliente no haya dado.
 */
export const previsional: Area = {
  slug: 'previsional',
  nombre: 'Previsional',
  indice: '04',
  publicada: false,

  title: 'Derecho previsional | Legal Group Abogados',
  description:
    'Área previsional de Legal Group Abogados. Página en preparación: el contenido está pendiente de confirmación del estudio.',
  keywords: [],

  h1: 'Derecho previsional',
  entrada:
    'Esta página todavía no tiene contenido confirmado por el estudio. Si tu consulta es previsional, escribinos igual por WhatsApp y te decimos si la podemos tomar.',
  resumen:
    'Área en preparación: el contenido todavía no está confirmado por el estudio.',
  urgencia: null,
  imagen: null,
  imagenAlt: '',

  casos: [
    '{{FALTA: confirmar servicios de previsional}}',
    'El cuestionario ofrecía jubilaciones, reajuste de haberes, moratorias, pensiones y trámites ANSES. El cliente no marcó ninguna, así que no se publican.',
  ],
  casosNota:
    '{{FALTA: confirmar qué casos se toman y cuáles no dentro de previsional}}',

  comoLlega: null,

  primeras48: [
    {
      titulo: '{{FALTA: primeros pasos en un caso previsional}}',
      detalle:
        'El cliente no respondió qué se hace en las primeras 48 horas de un caso previsional.',
    },
  ],

  diferencial: {
    titulo: '{{FALTA: diferencial del estudio en previsional}}',
    parrafos: [
      'El cliente no respondió qué los diferencia de otro estudio en esta área.',
    ],
  },

  caso: null,
  faq: [],

  whatsappMensaje:
    'Hola, quería hacer una consulta por un tema previsional.',
  cta: {
    titulo: 'Consultanos igual',
    texto:
      'Aunque esta página esté en preparación, podés escribirnos y te decimos si podemos tomar tu caso.',
    boton: 'Consultar por WhatsApp',
  },
};
