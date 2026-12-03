import type { Metadata } from 'next';
import Image from 'next/image';
import { estudioPagina } from '@/data/sitio';
import { estudio } from '@/data/estudio';
import { equipo } from '@/data/equipo';
import { personaJsonLd, breadcrumbJsonLd } from '@/lib/jsonld';
import { JsonLd } from '@/components/JsonLd';
import { Hero, BloqueCta, ComoTrabajamos } from '@/components/secciones';
import { EncabezadoSeccion, Pendiente, esPendiente } from '@/components/ui';
import { CtaSticky } from '@/components/CtaSticky';
import { Footer } from '@/components/Footer';

const MENSAJE = 'Hola, quería hacer una consulta con el estudio.';

export const metadata: Metadata = {
  title: estudioPagina.title,
  description: estudioPagina.description,
  alternates: { canonical: '/estudio' },
  openGraph: {
    title: estudioPagina.title,
    description: estudioPagina.description,
    url: '/estudio',
    images: [{ url: '/images/og/og-estudio.png', width: 1200, height: 630, alt: estudio.nombre }],
  },
};

export default function PaginaEstudio() {
  return (
    <>
      <Hero
        eyebrow="El estudio"
        h1={estudioPagina.h1}
        entrada={estudioPagina.entrada}
        imagen="/images/generated/estudio-escritorio.webp"
        prioridad
        compacto
      />

      {/* Origen */}
      <section aria-labelledby="origen-titulo" className="lga-container py-24 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[0.42fr_0.58fr] lg:gap-20">
          <EncabezadoSeccion id="origen-titulo" titulo={estudio.origen.titulo} />
          <div data-anim="up" className="lga-prose">
            {estudio.origen.parrafos.map((p) => (
              <p key={p.slice(0, 40)}>{p}</p>
            ))}
            <p>
              {estudio.perfilCliente} {estudio.modalidad} {estudio.cobertura.otrasProvincias}
            </p>
          </div>
        </div>
      </section>

      {/* Equipo, en fichas completas */}
      <section aria-labelledby="equipo-titulo" className="border-b border-line bg-bone">
        <div className="lga-container py-24 lg:py-32">
          <EncabezadoSeccion
            id="equipo-titulo"
            titulo="Los cuatro"
            entrada={`Los cuatro intervenimos en cada causa. No es una frase de folleto: es la forma en la que se arma la teoría del caso. ${estudio.cobertura.matriculas}.`}
            className="mb-16"
          />

          <div className="grid gap-px border border-line bg-[--color-line] md:grid-cols-2">
            {equipo.map((p) => (
              <article
                key={p.slug}
                id={p.slug}
                data-anim="up"
                className="scroll-mt-28 bg-bone p-8 lg:p-11"
              >
                <div className="relative mb-8 aspect-[4/3] overflow-hidden bg-white">
                  {p.foto ? (
                    <Image
                      src={p.foto}
                      alt={p.fotoAlt}
                      fill
                      sizes="(max-width: 768px) 90vw, 42vw"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 border border-line">
                      <span aria-hidden="true" className="lga-display text-6xl text-gold-ink/35">
                        {p.nombre
                          .replace(/^Dra?\.\s*/, '')
                          .split(' ')
                          .map((w) => w[0])
                          .join('')}
                      </span>
                      <span className="text-xs text-slate">
                        <Pendiente>{'{{FALTA: foto}}'}</Pendiente>
                      </span>
                    </div>
                  )}
                </div>

                <h3 className="text-[length:var(--text-h3)]">{p.nombre}</h3>
                <p className="mt-2 text-sm uppercase tracking-[0.14em] text-gold-ink">{p.rol}</p>

                {p.matricula !== null && (
                  <p className="mt-3 text-sm text-slate">
                    {esPendiente(p.matricula) ? (
                      <>
                        Matrícula: <Pendiente>{p.matricula}</Pendiente>
                      </>
                    ) : (
                      <>
                        {p.matricula} · {p.colegio}
                      </>
                    )}
                  </p>
                )}

                {p.especialidades.length > 0 && (
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {p.especialidades.map((e) => (
                      <li
                        key={e}
                        className="border border-line px-3 py-1.5 text-[0.75rem] text-slate"
                      >
                        {e}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-6 space-y-4 text-[0.95rem] leading-relaxed text-slate">
                  {/* La key va por índice: si el texto es un {{FALTA}}, usarlo
                      como key lo mete en el payload RSC del HTML. */}
                  {p.bio.map((linea, i) =>
                    esPendiente(linea) ? (
                      <p key={i}>
                        <Pendiente>{linea}</Pendiente>
                      </p>
                    ) : (
                      <p key={i}>{linea}</p>
                    )
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Cómo trabajamos: mismo patrón que en el home, encabezado sticky
          a la izquierda y pasos + honorarios a la derecha. */}
      <section aria-labelledby="trabajo-titulo" className="lga-container py-24 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.38fr)_minmax(0,0.62fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <EncabezadoSeccion
              id="trabajo-titulo"
              titulo="Cómo trabajamos"
              entrada="Lo que pasa desde que escribís hasta que la causa está en marcha."
            />
          </div>

          <div>
            <ComoTrabajamos />

            <div data-anim="up" className="mt-10">
              <div className="border border-line bg-bone p-7 lg:p-9">
                <p className="lga-eyebrow">Honorarios</p>
                <div className="mt-5 grid gap-4">
                  {estudio.honorarios.map((linea) => (
                    <p
                      key={linea.slice(0, 30)}
                      className="text-[0.95rem] leading-relaxed text-slate"
                    >
                      {linea}
                    </p>
                  ))}
                </div>
              </div>
              {/* El detalle de la tira dorada, pegado al recuadro (ver globals.css). */}
              <div aria-hidden="true" className="lga-tira-oro" />
            </div>
          </div>
        </div>
      </section>

      <BloqueCta
        titulo="Contanos qué te está pasando"
        texto="La primera consulta es paga salvo en alimentos, y te decimos cuánto antes de que vengas. Escribinos por WhatsApp y lo coordinamos."
        boton="Escribir por WhatsApp"
        mensaje={MENSAJE}
        area="estudio"
      />

      <Footer area="estudio" />
      <CtaSticky mensaje={MENSAJE} area="estudio" />

      <JsonLd data={breadcrumbJsonLd([{ nombre: 'El estudio', href: '/estudio' }])} />
      {equipo.map((p) => (
        <JsonLd key={p.slug} data={personaJsonLd(p)} />
      ))}
    </>
  );
}
