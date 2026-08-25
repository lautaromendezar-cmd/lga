/**
 * Mide el contraste del texto del hero contra el fondo real, cuadro por cuadro
 * del video.
 *
 * Por qué existe: con una imagen fija alcanza con mirarla, pero un video cambia
 * de luz solo y el contraste se cae sin que nadie se entere. Y medir UN cuadro
 * no sirve: en este proyecto un cuadro daba 4,62:1 (pasaba) y otro del mismo
 * loop daba 4,45:1 (no pasaba). Hay que recorrer el loop entero.
 *
 * Cómo mide: oculta el bloque de texto, saca una captura del fondo limpio y
 * busca el pixel MÁS CLARO dentro del rectángulo que ocupa cada texto. Es el
 * peor caso real, no un promedio. Si se midiera con el texto visible, el
 * antialiasing de las propias letras se cuela como si fuera fondo y da un
 * resultado sin sentido.
 *
 * Requiere puppeteer-core y sharp, que NO son dependencias del proyecto (esto
 * es una herramienta de verificación, no del sitio). Se instalan sin tocar el
 * package.json:
 *
 *     npm i --no-save puppeteer-core sharp
 *
 * Uso:
 *     npm run build && npx next start -p 3210
 *     node tools/contraste.mjs                          # contra localhost:3210
 *     node tools/contraste.mjs https://lga-beta.vercel.app
 *
 * Si Chrome no está en la ruta habitual, definir CHROME_PATH.
 */

import fs from 'node:fs';
import os from 'node:os';

const { default: puppeteer } = await import('puppeteer-core');
const { default: sharp } = await import('sharp');

const BASE = process.argv[2] ?? 'http://localhost:3210';
const RUTA = process.env.CONTRASTE_RUTA ?? '/';

const CANDIDATOS_CHROME = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  `${os.homedir()}/AppData/Local/Google/Chrome/Application/chrome.exe`,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
];
const chrome =
  (process.env.CHROME_PATH && fs.existsSync(process.env.CHROME_PATH) && process.env.CHROME_PATH) ||
  CANDIDATOS_CHROME.find((p) => fs.existsSync(p));
if (!chrome) throw new Error('No se encontró Chrome. Definí CHROME_PATH.');

/* --- WCAG 2.1 --- */
const lineal = (c) => {
  c /= 255;
  return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
};
const luminancia = (r, g, b) => 0.2126 * lineal(r) + 0.7152 * lineal(g) + 0.0722 * lineal(b);
const contraste = (a, b) => (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);

/**
 * Qué se mide y contra qué mínimo.
 * El H1 es texto grande, así que le alcanza 3:1. El resto es cuerpo: 4,5:1.
 * Los colores tienen que coincidir con los del componente Hero.
 */
const OBJETIVOS = [
  { nombre: 'H1', selector: 'h1', color: [255, 255, 255], minimo: 3 },
  { nombre: 'bajada', selector: '[data-hero-sub]', color: [196, 196, 201], minimo: 4.5 },
  { nombre: 'eyebrow', selector: '[data-hero-dato]', color: null, minimo: 4.5 },
];

const MOMENTOS = [0, 0.12, 0.25, 0.37, 0.5, 0.62, 0.75, 0.87];

const navegador = await puppeteer.launch({
  executablePath: chrome,
  headless: 'new',
  args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'],
});
const pagina = await navegador.newPage();
await pagina.setViewport({ width: 1440, height: 900 });
// Chrome headless puede reportar prefers-reduced-motion: reduce por defecto
// (pasa en esta máquina). HeroVideo respeta esa preferencia y no monta el
// video, así que el medidor decía "no hay video" y medía sólo el póster.
// Se emula la preferencia neutra: acá queremos el video andando.
await pagina.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'no-preference' }]);
// Sin preloader: interesa el hero, no la animación de entrada.
await pagina.evaluateOnNewDocument(() => {
  try {
    sessionStorage.setItem('lga-preloader-visto', '1');
  } catch {}
});
await pagina.goto(BASE + RUTA, { waitUntil: 'networkidle0' });
await new Promise((r) => setTimeout(r, 3500));

// Se leen las cajas y el color real de cada texto ANTES de esconderlo.
const cajas = await pagina.evaluate((objetivos) => {
  const salida = {};
  for (const o of objetivos) {
    const el = document.querySelector(o.selector);
    if (!el) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    salida[o.nombre] = {
      caja: [r.x, r.y, r.width, r.height].map(Math.round),
      color: getComputedStyle(el).color,
    };
  }
  document.querySelector('.lga-container.relative').style.visibility = 'hidden';
  document.querySelector('video')?.pause();
  return salida;
}, OBJETIVOS);

const hayVideo = await pagina.evaluate(() => !!document.querySelector('video'));
if (!hayVideo) {
  console.log('No hay video en esta página: se mide un solo estado.\n');
}

const peorDeTodos = {};

for (const frac of hayVideo ? MOMENTOS : [0]) {
  if (hayVideo) {
    await pagina.evaluate((f) => {
      const v = document.querySelector('video');
      if (v) v.currentTime = v.duration * f;
    }, frac);
    await new Promise((r) => setTimeout(r, 700));
  }

  const captura = sharp(await pagina.screenshot());
  const fila = [];

  for (const objetivo of OBJETIVOS) {
    const dato = cajas[objetivo.nombre];
    if (!dato) continue;
    const [x, y, w, h] = dato.caja;
    const { data, info } = await captura
      .clone()
      .extract({ left: Math.max(0, x), top: Math.max(0, y), width: w, height: h })
      .raw()
      .toBuffer({ resolveWithObject: true });

    let peorFondo = 0;
    for (let i = 0; i < data.length; i += info.channels) {
      const L = luminancia(data[i], data[i + 1], data[i + 2]);
      if (L > peorFondo) peorFondo = L;
    }

    // El color se toma del CSS computado: así no hay que actualizar este script
    // cada vez que cambia un color en el componente.
    const rgb =
      objetivo.color ??
      (dato.color.match(/\d+/g) ?? [255, 255, 255]).slice(0, 3).map(Number);
    const c = contraste(luminancia(...rgb), peorFondo);

    fila.push(`${objetivo.nombre} ${c.toFixed(2)}${c >= objetivo.minimo ? '' : ' ✗'}`);
    if (!peorDeTodos[objetivo.nombre] || c < peorDeTodos[objetivo.nombre].c) {
      peorDeTodos[objetivo.nombre] = { c, minimo: objetivo.minimo, rgb };
    }
  }
  console.log(`t=${String(Math.round(frac * 100)).padStart(3)}%   ${fila.join('   ')}`);
}

console.log('\n--- peor caso ---');
let fallo = false;
for (const [nombre, d] of Object.entries(peorDeTodos)) {
  const pasa = d.c >= d.minimo;
  if (!pasa) fallo = true;
  console.log(
    `${nombre.padEnd(10)} rgb(${d.rgb.join(',')})  ${d.c.toFixed(2)}:1  ` +
      `(mínimo ${d.minimo})  ${pasa ? 'PASA' : '*** NO PASA ***'}`
  );
}

await navegador.close();
process.exit(fallo ? 1 : 0);
