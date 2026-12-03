/**
 * Tipos del contenido del sitio.
 *
 * Todo el copy vive en `src/data/`. Los componentes no tienen texto hardcodeado:
 * si el cliente quiere cambiar una palabra, se cambia acá y no se toca ni un .tsx.
 *
 * Convención: cuando un dato todavía no lo dio el cliente, el valor es la cadena
 * `{{FALTA: ...}}` o `null`. Los componentes que reciben `null` no renderizan la
 * sección. Los `{{FALTA}}` que quedan visibles están listados en PENDIENTES.md.
 */

export type Falta = `{{FALTA: ${string}}}`;

export interface Profesional {
  /** Slug estable, usado como key y como ancla en /estudio */
  slug: string;
  /** Cómo se lo nombra en la web, con título */
  nombre: string;
  /** Rol dentro del estudio */
  rol: string;
  /** Matrícula, tomo y folio. `null`: el estudio decidió (3/12/2026) no
      publicarlas; sólo se dice que tiene matrícula provincial, nacional y
      federal (`estudio.cobertura.matriculas`). */
  matricula: string | Falta | null;
  /** Colegio de abogados donde está matriculado/a. `null` por lo mismo. */
  colegio: string | Falta | null;
  /** Etiquetas cortas de especialidad. Vacío si no hay dato. */
  especialidades: string[];
  /** Párrafos de biografía. Vacío si no hay dato. */
  bio: string[];
  /** Ruta de la foto en /public. `null` si el cliente no la mandó. */
  foto: string | null;
  /** Texto alternativo de la foto: nombre + rol, por accesibilidad y SEO. */
  fotoAlt: string;
}

export interface Faq {
  pregunta: string;
  respuesta: string;
}

export interface Paso {
  titulo: string;
  detalle: string;
}

export interface CasoReal {
  epigrafe: string;
  /** Cierre del epígrafe que se pinta en dorado. Va después de `epigrafe`. */
  epigrafeAcento?: string;
  /** Relato en párrafos, sin nombres ni datos identificables. */
  parrafos: string[];
}

export interface Especialista {
  titulo: string;
  entrada: string;
  filas: { tema: string; general: string; penalista: string }[];
  cierre: string;
}

export interface GrupoDelitos {
  /** Nombre del grupo. Se usa también para el ancla del índice. */
  grupo: string;
  items: { nombre: string; detalle: string }[];
}

export interface Juicios {
  titulo: string;
  entrada: string;
  tipos: Paso[];
  instanciasTitulo: string;
  instancias: string[];
}

export interface Area {
  /** Segmento de URL: /penal, /familia, ... */
  slug: string;
  /** Nombre corto, para el menú y los listados */
  nombre: string;
  /** Si es `false`, no aparece en el menú, ni en el sitemap, y va noindex. */
  publicada: boolean;

  // --- SEO ---
  title: string;
  description: string;
  /** Keywords propias del área. Ninguna se repite entre áreas. */
  keywords: string[];

  // --- Hero ---
  /** Único H1 de la página. Lleva la keyword principal. */
  h1: string;
  /** Bajada del hero. Un párrafo, o varios cuando el copy del cliente viene
      en párrafos (familia, desde el 24/9/2026): cada uno sale como su propio
      `<p>` y entra al reveal igual. */
  entrada: string | readonly string[];
  /** Una línea para el listado de áreas del home. */
  resumen: string;
  /** Título del bloque de casos. Si falta, "Qué casos tomamos en <área>". */
  casosTitulo?: string;
  /** Franja de urgencia sobre el hero (sólo penal, por la guardia). `null` si no aplica. */
  urgencia: { titulo: string; detalle: string } | null;
  /** Imagen de cabecera generada. `null` mientras no exista. */
  imagen: string | null;
  imagenAlt: string;

  // --- Cuerpo ---
  /** "Qué casos tomamos": listado textual del cliente. */
  casos: string[];
  /** Aclaración sobre lo que no toman. */
  casosNota: string;
  /** "Cómo llega la mayoría de nuestros clientes". `null` si el cliente no lo contestó. */
  comoLlega: { titulo: string; parrafos: string[] } | null;
  /** "Las primeras 48 horas": pasos concretos del área. */
  primeras48: Paso[];
  /** El diferencial que dio el cliente para esta área, desarrollado. */
  diferencial: { titulo: string; parrafos: string[] };
  /** Caso real. `null` mientras el cliente no lo pase: el bloque no se renderiza. */
  caso: CasoReal | null;
  faq: Faq[];

  // --- Bloques propios de penal (devolución del 3/12/2026) ---
  /** "Penalista o abogado general": comparación tema por tema. */
  especialista?: Especialista;
  /** Delito por delito, agrupado. Si existe, reemplaza al listado de `casos`
      en la página del área: cada delito abre WhatsApp con el tema puesto. */
  delitos?: GrupoDelitos[];
  /** Tipos de juicio y, enumerados sin desarrollar, recursos e instancias. */
  juicios?: Juicios;

  // --- Conversión ---
  /** Mensaje que aparece prellenado al abrir WhatsApp desde esta página. */
  whatsappMensaje: string;
  cta: { titulo: string; texto: string; boton: string };
}
