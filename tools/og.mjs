/**
 * Generador de imágenes Open Graph.
 *
 * Renderiza una plantilla HTML con Chrome headless y guarda un PNG de 1200×630
 * por página en `public/images/og/`.
 *
 * Por qué así y no con `next/og` (ImageResponse):
 *  - Satori, el motor de next/og, no lee woff2. Habría que meter ~2 MB de TTF
 *    en una función serverless sólo para dibujar seis imágenes que no cambian.
 *  - Acá salen archivos estáticos, con las MISMAS fuentes self-hosted del sitio,
 *    cero costo en runtime y control total del diseño.
 *
 * Se corre a mano cuando cambia un título o el logo:
 *     node tools/og.mjs
 *
 * No corre en el build: las imágenes se versionan en el repo.
 */

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const RAIZ = path.resolve(import.meta.dirname, '..');
const SALIDA = path.join(RAIZ, 'public', 'images', 'og');

const CANDIDATOS_CHROME = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  `${os.homedir()}/AppData/Local/Google/Chrome/Application/chrome.exe`,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
];

function buscarChrome() {
  const desdeEnv = process.env.CHROME_PATH;
  if (desdeEnv && fs.existsSync(desdeEnv)) return desdeEnv;
  const encontrado = CANDIDATOS_CHROME.find((p) => fs.existsSync(p));
  if (!encontrado) {
    throw new Error(
      'No se encontró Chrome. Definí CHROME_PATH con la ruta al ejecutable y volvé a correr.'
    );
  }
  return encontrado;
}

/** Rutas absolutas como file:// para que Chrome lea fuentes y textura del disco. */
const url = (rel) => pathToFileURL(path.join(RAIZ, rel)).href;

/**
 * Las piezas. `titulo` es lo que se lee grande: no es el <title> de la página
 * (que lleva keywords y marca) sino la idea en pocas palabras, que es lo que
 * funciona a tamaño de miniatura en WhatsApp.
 */
const PIEZAS = [
  {
    archivo: 'og-home',
    kicker: 'Estudio jurídico · CABA y Provincia',
    titulo: 'Cuatro abogados<br>trabajan tu causa.',
    pie: 'Penal · Familia · Civil',
  },
  {
    archivo: 'og-penal',
    kicker: '01 — Penal',
    titulo: 'Defensa penal,<br>con guardia<br>fuera de horario.',
    pie: 'Vista de causa de urgencia · Defensa y querella',
  },
  {
    archivo: 'og-familia',
    kicker: '02 — Familia',
    titulo: 'Alimentos, régimen<br>de comunicación<br>y divorcio.',
    pie: 'Consulta sin cargo en alimentos · Plan de pago',
  },
  {
    archivo: 'og-civil',
    kicker: '03 — Civil',
    titulo: 'No todo reclamo<br>termina en juicio.',
    pie: 'Sucesiones · Accidentes · Reclamos a aseguradoras',
  },
  {
    archivo: 'og-estudio',
    kicker: 'El estudio',
    titulo: 'Un estudio nuevo.<br>Cuatro abogados<br>que no lo son.',
    pie: 'Seguimiento semanal de cada causa',
  },
  {
    archivo: 'og-contacto',
    kicker: 'Contacto',
    titulo: 'Av. Alicia Moreau<br>de Justo 846, CABA.',
    pie: 'Lunes a viernes de 10 a 18 h · WhatsApp 11 3019-4545',
  },
];

/** Mismo isologo que el sitio: los paths salen de src/components/Logo.tsx. */
const MARCA = `
<svg viewBox="-4 -12 248 284" width="132" height="151" aria-hidden="true">
  <path d="M24 58 L98 19.5 L98 236.5 L24 198 Z" fill="#1C1B19"/>
  <path d="M150 23.6 L216 58 L216 198 L150 232.4 Z" fill="#1C1B19"/>
  <path d="M98 -6 L150 12 L150 254 L98 272 Z" fill="#C8973F"/>
  <g fill="#FFFFFF" font-family="Cormorant" font-size="122" font-weight="600" text-anchor="middle">
    <text x="61" y="170">L</text><text x="124" y="170">G</text><text x="187" y="170">A</text>
  </g>
</svg>`;

const plantilla = (pieza) => `<!doctype html>
<html lang="es-AR"><head><meta charset="utf-8">
<style>
  @font-face { font-family: 'Cormorant'; src: url('${url('public/fonts/cormorant-garamond-var.woff2')}') format('woff2'); font-weight: 300 700; }
  @font-face { font-family: 'Inter'; src: url('${url('public/fonts/inter-var.woff2')}') format('woff2'); font-weight: 100 900; }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; overflow: hidden; background: #101012; }
  .lienzo { position: relative; width: 1200px; height: 630px; display: flex; flex-direction: column; justify-content: space-between; padding: 64px 72px; }
  .textura { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0.5; }
  .velo { position: absolute; inset: 0; background: linear-gradient(105deg, #101012 32%, rgba(16,16,18,0.72) 100%); }
  .trama { position: absolute; inset: 0; background-image: radial-gradient(rgba(255,255,255,0.05) 1px, transparent 1px); background-size: 4px 4px; }
  .fila { position: relative; display: flex; align-items: flex-start; justify-content: space-between; gap: 40px; }
  .kicker { font-family: Inter, sans-serif; font-size: 15px; font-weight: 500; letter-spacing: 0.22em; text-transform: uppercase; color: #C8973F; display: flex; align-items: center; gap: 16px; }
  .kicker::before { content: ''; width: 44px; height: 1px; background: #C8973F; }
  h1 { position: relative; font-family: Cormorant, Georgia, serif; font-weight: 400; font-size: 76px; line-height: 1.02; letter-spacing: -0.02em; color: #fff; max-width: 15ch; }
  .pie { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 32px; border-top: 1px solid #2A2A2D; padding-top: 26px; }
  .pie span { font-family: Inter, sans-serif; font-size: 17px; color: #b6b6bb; }
  .marca { font-family: Cormorant, Georgia, serif; font-size: 22px; letter-spacing: 0.2em; color: #fff; white-space: nowrap; }
  .marca em { display: block; font-family: Inter, sans-serif; font-style: normal; font-size: 10px; font-weight: 500; letter-spacing: 0.42em; color: #C8973F; margin-top: 6px; }
</style></head>
<body>
  <div class="lienzo">
    <img class="textura" src="${url('public/images/generated/bloque-cta.webp')}" alt="">
    <div class="velo"></div>
    <div class="trama"></div>

    <div class="fila">
      <p class="kicker">${pieza.kicker}</p>
      ${MARCA}
    </div>

    <h1>${pieza.titulo}</h1>

    <div class="pie">
      <span>${pieza.pie}</span>
      <p class="marca">LEGAL GROUP<em>ABOGADOS</em></p>
    </div>
  </div>
</body></html>`;

// ---------------------------------------------------------------

const chrome = buscarChrome();
fs.mkdirSync(SALIDA, { recursive: true });
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lga-og-'));

for (const pieza of PIEZAS) {
  const html = path.join(tmp, `${pieza.archivo}.html`);
  fs.writeFileSync(html, plantilla(pieza), 'utf8');

  const destino = path.join(SALIDA, `${pieza.archivo}.png`);
  execFileSync(
    chrome,
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--allow-file-access-from-files',
      '--force-device-scale-factor=1',
      '--default-background-color=00000000',
      '--virtual-time-budget=3000',
      '--window-size=1200,630',
      `--screenshot=${destino}`,
      pathToFileURL(html).href,
    ],
    { stdio: 'ignore' }
  );

  const kb = (fs.statSync(destino).size / 1024).toFixed(0);
  console.log(`${pieza.archivo}.png`.padEnd(22), `${kb} KB`);
}

fs.rmSync(tmp, { recursive: true, force: true });
console.log(`\n${PIEZAS.length} imágenes en public/images/og/`);
