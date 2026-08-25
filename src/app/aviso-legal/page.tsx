import type { Metadata } from 'next';
import Image from 'next/image';
import { avisoLegal } from '@/data/sitio';
import { estudio } from '@/data/estudio';
import { breadcrumbJsonLd } from '@/lib/jsonld';
import { JsonLd } from '@/components/JsonLd';
import { Pendiente, esPendiente } from '@/components/ui';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: avisoLegal.title,
  description: avisoLegal.description,
  alternates: { canonical: '/aviso-legal' },
  // Es una página legal, no una landing: no aporta nada al índice.
  robots: { index: false, follow: true },
};

/** Parte el párrafo por el marcador `{{FALTA}}` y lo resalta en desarrollo. */
function Parrafo({ texto }: { texto: string }) {
  const partes = texto.split(/(\{\{FALTA[^}]*\}\})/g);
  return (
    <p>
      {partes.map((parte, i) =>
        esPendiente(parte) ? <Pendiente key={i}>{parte}</Pendiente> : <span key={i}>{parte}</span>
      )}
    </p>
  );
}

export default function PaginaAvisoLegal() {
  return (
    <>
      {/* No es un hero de landing —es una página de lectura y por eso la
          cabecera es baja—, pero tampoco tiene por qué ser un rectángulo negro:
          lleva la misma fotografía de escritorio que /estudio, con el velo
          lateral. */}
      <header className="on-ink relative overflow-hidden border-b border-line-dark bg-ink pb-16 pt-40 lg:pb-20 lg:pt-48">
        <Image
          src="/images/generated/estudio-escritorio.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-left lg:object-center"
          aria-hidden="true"
        />
        <div aria-hidden="true" className="lga-velo-lateral absolute inset-0" />
        <div aria-hidden="true" className="lga-trama absolute inset-0 opacity-60" />

        <div className="lga-container-narrow relative">
          <p className="lga-index mb-6 flex items-center gap-4">
            <span aria-hidden="true" className="inline-block h-px w-10 bg-gold" />
            Información legal
          </p>
          <h1 className="text-[length:var(--text-h2)] text-white">
            Aviso legal y política de privacidad
          </h1>
          <p className="mt-6 text-sm text-[#a5a5aa]">
            Última actualización: {avisoLegal.actualizado}
          </p>
        </div>
      </header>

      <div className="lga-container-narrow py-20 lg:py-28">
        {avisoLegal.bloques.map((bloque, i) => (
          <section key={bloque.titulo} className="border-b border-line pb-12 last:border-b-0">
            <div className={i === 0 ? '' : 'pt-12'}>
              <p className="lga-index mb-4">{String(i + 1).padStart(2, '0')}</p>
              <h2 className="text-[length:var(--text-h3)]">{bloque.titulo}</h2>
              <div className="mt-6 space-y-4 leading-relaxed text-slate">
                {bloque.parrafos.map((p) => (
                  <Parrafo key={p.slice(0, 40)} texto={p} />
                ))}
              </div>
            </div>
          </section>
        ))}

        <p className="mt-12 text-sm leading-relaxed text-slate">
          Para cualquier consulta sobre este aviso podés escribirnos por WhatsApp al{' '}
          {estudio.contacto.whatsapp} o pasar por {estudio.direccion.calle},{' '}
          {estudio.direccion.localidad}.
        </p>
      </div>

      <Footer area="aviso-legal" />
      <JsonLd data={breadcrumbJsonLd([{ nombre: 'Aviso legal', href: '/aviso-legal' }])} />
    </>
  );
}
