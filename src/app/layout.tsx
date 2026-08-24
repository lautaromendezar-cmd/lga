import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { cormorant, inter } from '@/lib/fonts';
import { GTM_ID } from '@/lib/tracking';
import { home } from '@/data/sitio';
import { SITE_URL } from '@/lib/site-url';
import { estudio } from '@/data/estudio';
import { legalServiceJsonLd } from '@/lib/jsonld';
import { JsonLd } from '@/components/JsonLd';
import { Preloader } from '@/components/Preloader';
import { SmoothScroll } from '@/components/SmoothScroll';
import { ScrollReveals } from '@/components/ScrollReveals';
import { Cursor } from '@/components/Cursor';
import { Header } from '@/components/Header';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: home.title,
    template: '%s | Legal Group Abogados',
  },
  description: home.description,
  applicationName: estudio.nombre,
  authors: [{ name: estudio.nombre }],
  creator: estudio.nombre,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    siteName: estudio.nombre,
    url: SITE_URL,
    title: home.title,
    description: home.description,
    images: [{ url: '/images/og/og-home.png', width: 1200, height: 630, alt: estudio.nombre }],
  },
  twitter: {
    card: 'summary_large_image',
    title: home.title,
    description: home.description,
    images: ['/images/og/og-home.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
  },
  formatDetection: { telephone: true, address: false, email: false },
};

export const viewport: Viewport = {
  themeColor: '#101012',
  width: 'device-width',
  initialScale: 1,
};

/**
 * Script que corre antes de que se pinte el cuerpo.
 *
 * Decide dos cosas y las escribe como clases en <html>:
 *  - `js-anim`: habilita el estado inicial oculto de los reveals. Si este
 *    script no corre (JS apagado, crawler, error), nada queda invisible.
 *  - `preloader-on`: enciende el overlay del preloader. Misma lógica al revés:
 *    el overlay arranca en display:none y sólo se muestra si acá se decide.
 *
 * `sessionStorage` se lee acá y no en el render de React, que es lo que
 * evita el mismatch de hidratación.
 *
 * Y lo más importante: el respaldo también vive acá. Si el bundle de React no
 * llega a montar (error de red, browser viejo, extensión que lo rompe), a los
 * 3,5 s este mismo script apaga las dos clases y devuelve la página a su estado
 * visible. El respaldo NO puede estar dentro del JS que puede no correr.
 */
const SCRIPT_ARRANQUE = `(function(){
  var d = document.documentElement;
  try {
    var menos = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!menos) { d.classList.add('js-anim'); }
    var visto = false;
    try { visto = sessionStorage.getItem('lga-preloader-visto') === '1'; } catch (e) {}
    if (!menos && !visto) { d.classList.add('preloader-on'); }
    setTimeout(function () {
      if (d.dataset.appLista !== 'si') {
        d.classList.remove('js-anim');
        d.classList.remove('preloader-on');
      }
    }, 3500);
  } catch (e) {
    d.classList.remove('js-anim');
    d.classList.remove('preloader-on');
  }
})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${cormorant.variable} ${inter.variable}`}>
      <body>
        {/* Primer nodo del body: corre antes de que se parsee el contenido. */}
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_ARRANQUE }} />

        <a href="#contenido" className="lga-skip">
          Ir al contenido
        </a>

        <Preloader />
        <SmoothScroll />
        <ScrollReveals />
        <Cursor />
        <Header />

        <main id="contenido">{children}</main>

        <JsonLd data={legalServiceJsonLd()} />

        {/* Google Tag Manager. Sin NEXT_PUBLIC_GTM_ID no se inyecta nada. */}
        {GTM_ID && (
          <>
            <Script id="gtm" strategy="afterInteractive">
              {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`}
            </Script>
            <noscript>
              <iframe
                src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
                height="0"
                width="0"
                style={{ display: 'none', visibility: 'hidden' }}
                title="Google Tag Manager"
              />
            </noscript>
          </>
        )}
      </body>
    </html>
  );
}
