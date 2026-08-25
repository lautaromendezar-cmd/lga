import Link from 'next/link';
import Image from 'next/image';
import { areasPublicadas } from '@/data/areas';
import { estudio } from '@/data/estudio';
import { BotonWhatsapp } from '@/components/ui';
import { Footer } from '@/components/Footer';

export const metadata = {
  title: 'Página no encontrada',
  robots: { index: false, follow: false },
};

export default function NoEncontrada() {
  return (
    <>
      <section className="on-ink relative flex min-h-[80svh] flex-col justify-center overflow-hidden bg-ink pt-32">
        {/* El 404 también era negro plano. Lleva el expediente atado: es la
            imagen con más carácter y acá no compite con ninguna otra, porque
            el bloque de CTA no aparece en esta página. */}
        <Image
          src="/images/generated/penal-expediente.webp"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-left lg:object-center"
          aria-hidden="true"
        />
        <div aria-hidden="true" className="lga-velo-lateral absolute inset-0" />
        <div aria-hidden="true" className="lga-trama absolute inset-0 opacity-60" />

        <div className="lga-container relative py-20">
          <p className="lga-index mb-8 flex items-center gap-4">
            <span aria-hidden="true" className="inline-block h-px w-10 bg-gold" />
            Error 404
          </p>

          <h1 className="max-w-[16ch] text-[length:var(--text-h1)] text-white">
            Esta página no existe.
          </h1>

          <p className="mt-8 max-w-xl text-[length:var(--text-lead)] leading-relaxed text-[#c4c4c9]">
            Puede que el enlace esté mal escrito o que la hayamos movido. Si viniste buscando algo
            puntual, escribinos y te decimos dónde está.
          </p>

          <nav aria-label="Áreas de práctica" className="mt-12">
            <p className="lga-eyebrow mb-5">Ir a un área</p>
            <ul className="flex flex-wrap gap-x-10 gap-y-3">
              {areasPublicadas.map((a) => (
                <li key={a.slug}>
                  <Link
                    href={`/${a.slug}`}
                    className="group inline-flex items-baseline gap-3 lga-display text-[clamp(1.75rem,3.4vw,2.75rem)] text-white transition-colors hover:text-gold"
                  >
                    {a.nombre}
                    <span
                      aria-hidden="true"
                      className="text-base text-gold transition-transform duration-300 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-12 flex flex-wrap items-center gap-6">
            <BotonWhatsapp
              mensaje="Hola, entré a la web y no encontré lo que buscaba. Quería hacer una consulta."
              area="404"
              ubicacion="404"
              variante="oro"
            >
              Consultar por WhatsApp
            </BotonWhatsapp>
            <Link
              href="/"
              className="border-b border-line-dark pb-1 text-sm text-[#a5a5aa] transition-colors hover:border-gold hover:text-white"
            >
              Volver al inicio
            </Link>
          </div>

          <p className="mt-12 text-sm text-[#8a8a90]">
            {estudio.direccion.calle}, {estudio.direccion.localidad} · {estudio.horario.texto}
          </p>
        </div>
      </section>

      <Footer area="404" />
    </>
  );
}
