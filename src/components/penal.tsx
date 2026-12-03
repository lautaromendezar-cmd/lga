import type { Especialista, GrupoDelitos, Juicios } from '@/data/types';
import { WhatsappLink } from '@/components/ContactoLinks';
import { EncabezadoSeccion } from '@/components/ui';

/**
 * Bloques propios de /penal, nacidos de la devolución del 3/12/2026: la
 * clienta pasó como referencia la sección de especialidades de un estudio
 * 100% penal. De ahí salen tres piezas, en este orden en la página:
 *
 * 1. Penalista o abogado general: comparación tema por tema. En desktop es
 *    una tabla con la columna del penalista resaltada (banda blanca sobre
 *    gris, sin hairlines verticales); en mobile cada tema se apila.
 * 2. Delito por delito: cada fila es un link a WhatsApp con el delito ya
 *    escrito en el mensaje. Índice de grupos sticky en desktop; en mobile, los
 *    grupos van como chips con scroll horizontal.
 * 3. Cómo se resuelve una causa: tipos de juicio sobre oscuro y, enumerados
 *    sin desarrollar (pedido textual de ella), recursos e instancias.
 *
 * Todo es Server Component; el único cliente es WhatsappLink, que arrastra
 * los UTM al mensaje igual que el resto de los CTA del sitio.
 */

function anclaGrupo(grupo: string) {
  return (
    'delitos-' +
    grupo
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
  );
}

/* ------------------------------------------------------------------ */
/* 1. Penalista o abogado general                                      */
/* ------------------------------------------------------------------ */

export function PenalistaOGeneral({ datos }: { datos: Especialista }) {
  return (
    <section aria-labelledby="especialista-titulo" className="border-b border-line bg-bone">
      <div className="lga-container py-24 lg:py-32">
        <EncabezadoSeccion id="especialista-titulo" titulo={datos.titulo} entrada={datos.entrada} />

        <div className="mt-14 lg:mt-20">
          {/* Cabecera de columnas: sólo en desktop. En mobile cada celda
              trae su propia etiqueta. */}
          <div
            aria-hidden="true"
            className="hidden lg:grid lg:grid-cols-[minmax(0,0.24fr)_minmax(0,0.36fr)_minmax(0,0.4fr)]"
          >
            <span />
            <span className="lga-eyebrow pb-5">Un abogado general</span>
            <span className="relative bg-white px-8 pb-5 pt-7">
              <span aria-hidden="true" className="lga-tira-oro absolute inset-x-0 top-0" />
              <span className="lga-eyebrow !text-gold-ink">Un penalista</span>
            </span>
          </div>

          <dl className="border-t border-line lg:border-t-0">
            {datos.filas.map((fila) => (
              <div
                key={fila.tema}
                data-anim="up"
                className="grid gap-x-0 border-b border-line py-7 lg:grid-cols-[minmax(0,0.24fr)_minmax(0,0.36fr)_minmax(0,0.4fr)] lg:border-b-0 lg:py-0"
              >
                <dt className="lga-display text-[1.3rem] text-ink lg:border-t lg:border-line lg:py-8 lg:pr-8 lg:text-[1.45rem]">
                  {fila.tema}
                </dt>
                <dd className="mt-5 lg:mt-0 lg:border-t lg:border-line lg:py-8 lg:pr-10">
                  <span className="lga-eyebrow mb-1.5 block lg:hidden">Un abogado general</span>
                  <span className="leading-relaxed text-slate">{fila.general}</span>
                </dd>
                <dd className="mt-4 border-l-2 border-gold pl-4 lg:mt-0 lg:border-l-0 lg:border-t lg:border-t-line lg:bg-white lg:px-8 lg:py-8">
                  <span className="lga-eyebrow mb-1.5 block !text-gold-ink lg:hidden">
                    Un penalista
                  </span>
                  <span className="font-medium leading-relaxed text-ink">{fila.penalista}</span>
                </dd>
              </div>
            ))}
          </dl>

          {/* Cierre de la banda blanca en desktop */}
          <div
            aria-hidden="true"
            className="hidden lg:grid lg:grid-cols-[minmax(0,0.24fr)_minmax(0,0.36fr)_minmax(0,0.4fr)]"
          >
            <span className="border-t border-line" />
            <span className="border-t border-line" />
            <span className="h-6 border-t border-line bg-white" />
          </div>
        </div>

        <p
          data-anim="up"
          className="lga-display mt-14 max-w-3xl text-[length:var(--text-h3)] text-ink lg:mt-16"
        >
          {datos.cierre}
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Delito por delito                                                */
/* ------------------------------------------------------------------ */

export function DelitoPorDelito({
  grupos,
  titulo,
  entrada,
}: {
  grupos: GrupoDelitos[];
  titulo: string;
  entrada: string;
}) {
  return (
    <section id="casos" aria-labelledby="casos-titulo" className="border-b border-line">
      <div className="lga-container py-24 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.34fr)_minmax(0,0.66fr)] lg:gap-20">
          <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
            <EncabezadoSeccion id="casos-titulo" titulo={titulo} entrada={entrada} />

            <nav aria-label="Grupos de delitos" className="mt-10">
              <ul className="lga-chips -mx-[clamp(1.25rem,5vw,5rem)] flex gap-2 overflow-x-auto px-[clamp(1.25rem,5vw,5rem)] pb-2 lg:mx-0 lg:block lg:overflow-visible lg:border-t lg:border-line lg:px-0 lg:pb-0">
                {grupos.map((g) => (
                  <li key={g.grupo} className="shrink-0">
                    <a
                      href={`#${anclaGrupo(g.grupo)}`}
                      className="lga-indice flex items-center gap-3 whitespace-nowrap rounded-full border border-line px-4 py-2.5 text-sm text-ink lg:justify-between lg:rounded-none lg:border-0 lg:border-b lg:px-0 lg:py-3.5 lg:text-[0.95rem]"
                    >
                      <span>{g.grupo}</span>
                      <span className="tabular-nums text-slate">{g.items.length}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="min-w-0 space-y-16 lg:space-y-20">
            {grupos.map((g) => (
              <div key={g.grupo} id={anclaGrupo(g.grupo)} className="scroll-mt-28">
                <h3 data-anim="up" className="lga-eyebrow !text-gold-ink">
                  {g.grupo}
                </h3>
                <ul className="mt-5 border-t border-ink">
                  {g.items.map((d) => (
                    <li key={d.nombre} data-anim="up">
                      <WhatsappLink
                        mensaje={`Hola, quiero hacer una consulta penal por ${d.nombre.toLowerCase()}.`}
                        area="penal"
                        ubicacion="delito"
                        className="lga-delito group"
                      >
                        <span aria-hidden="true" className="lga-delito-fondo" />
                        <span className="lga-delito-texto min-w-0">
                          <span className="lga-display block text-[1.25rem] text-ink sm:text-[1.45rem]">
                            {d.nombre}
                          </span>
                          <span className="mt-2 block text-[0.95rem] leading-snug text-slate">
                            {d.detalle}
                          </span>
                        </span>
                        <span className="flex shrink-0 items-center gap-4">
                          <span className="lga-delito-consultar hidden text-sm font-medium text-ink lg:inline">
                            Consultar
                          </span>
                          <span className="lga-delito-flecha" aria-hidden="true">
                            <svg viewBox="0 0 16 16" width="15" height="15" fill="none">
                              <path
                                d="M4.5 11.5l7-7M5.5 4.5h6v6"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="square"
                              />
                            </svg>
                          </span>
                        </span>
                        <span className="sr-only"> — consultar por WhatsApp</span>
                      </WhatsappLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Cómo se resuelve una causa                                       */
/* ------------------------------------------------------------------ */

export function ComoSeResuelve({ datos }: { datos: Juicios }) {
  return (
    <section aria-labelledby="juicios-titulo" className="on-ink relative overflow-hidden bg-ink">
      <div aria-hidden="true" className="lga-tira-oro" />
      <div className="lga-container py-24 lg:py-32">
        <header className="max-w-3xl">
          <h2
            id="juicios-titulo"
            data-anim="up"
            className="text-[length:var(--text-h2)] text-white"
          >
            {datos.titulo}
          </h2>
          <p data-anim="up" className="lga-prose mt-6">
            {datos.entrada}
          </p>
        </header>

        <ul className="mt-14 grid gap-x-16 sm:grid-cols-2 lg:mt-20">
          {datos.tipos.map((t) => (
            <li key={t.titulo} data-anim="up" className="lga-juicio py-9 lg:py-11">
              <h3 className="text-[length:var(--text-h3)] text-white">{t.titulo}</h3>
              <p className="mt-4 max-w-xl leading-relaxed text-[#b6b6bb]">{t.detalle}</p>
            </li>
          ))}
        </ul>

        <div className="mt-10 border-t border-line-dark pt-10 lg:mt-14">
          <h3 data-anim="up" className="lga-eyebrow !text-gold">
            {datos.instanciasTitulo}
          </h3>
          <ul
            data-anim="up"
            className="mt-6 flex flex-wrap gap-x-10 gap-y-4 lga-display text-[1.15rem] text-white sm:text-[1.3rem]"
          >
            {datos.instancias.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
