/**
 * Mide el contraste de TODO el texto que apoya sobre una sección oscura con
 * fotografía de fondo, en las nueve páginas y en dos anchos.
 *
 * Por qué existe, además de `contraste.mjs`: ese script mide un solo hero (el
 * del home) y su gracia es recorrer los cuadros del video. Cuando las secciones
 * negras pasaron de textura casi negra + capa pareja a fotografía + velo
 * direccional, el riesgo se movió de lugar: ya no es un cuadro puntual de un
 * video, son treinta bloques de texto repartidos en nueve páginas, cada uno
 * sobre una zona distinta de una foto que ahora SÍ tiene rango. A ojo no se
 * verifica; con un promedio tampoco.
 *
 * Cómo mide, igual que el otro: esconde el texto, saca una captura de página
 * completa y busca el pixel MÁS CLARO dentro del rectángulo de cada bloque. Es
 * el peor caso real. Medir con el texto a la vista mete el antialiasing de las
 * propias letras dentro de la muestra y da un número sin sentido.
 *
 * Qué mira y qué no:
 *   - Sólo secciones `.on-ink` que tengan una imagen de fondo. El footer y el
 *     menú mobile son negro plano: no los tocó este cambio y no aportan nada.
 *   - Sólo texto que apoya directamente sobre la imagen. Si el bloque o alguno
 *     de sus padres tiene fondo propio (los botones dorados), el velo no lo
 *     afecta y su contraste ya está resuelto en otro lado.
 *
 * Umbrales WCAG 2.1 AA: 3:1 para texto grande (>=24px, o >=18,66px en bold),
 * 4,5:1 para el resto. El caso exigente NO es el título blanco sino la bajada
 * en #c4c4c9: necesita que el fondo debajo no pase de 0,084 de luminancia.
 *
 * Requiere puppeteer-core y sharp, que no son dependencias del proyecto:
 *
 *     npm i --no-save puppeteer-core sharp
 *
 * Uso:
 *     npm run build && npx next start -p 3210
 *     node tools/contraste-secciones.mjs
 *     node tools/contraste-secciones.mjs https://lga-beta.vercel.app
 *
 * Si Chrome no está en la ruta habitual, definir CHROME_PATH.
 */

import fs from 'node:fs';
import os from 'node:os';

const { default: puppeteer } = await import('puppeteer-core');
const { default: sharp } = await import('sharp');

const BASE = process.argv[2] ?? 'http://localhost:3210';

const RUTAS = [
  '/',
  '/penal',
  '/familia',
  '/civil',
  '/previsional',
  '/estudio',
  '/contacto',
  '/aviso-legal',
  '/esta-ruta-no-existe', // cae en el 404
];

const ANCHOS = [
  { nombre: 'mobile', width: 390, height: 844 },
  { nombre: 'desktop', width: 1440, height: 900 },
];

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
 * Recoge, dentro de la página ya cargada, los rectángulos de todo el texto que
 * apoya sobre una sección oscura con imagen. Corre en el navegador.
 */
function recolectar() {
  const opaco = (c) => {
    if (!c || c === 'transparent') return false;
    const m = c.match(/[\d.]+/g);
    if (!m) return false;
    return m.length < 4 || Number(m[3]) > 0.1;
  };

  const secciones = [...document.querySelectorAll('.on-ink')].filter((s) =>
    s.querySelector('img')
  );

  const salida = [];
  for (const seccion of secciones) {
    const rs = seccion.getBoundingClientRect();
    const etiquetaSeccion =
      seccion.tagName.toLowerCase() +
      (seccion.id ? '#' + seccion.id : '') +
      ` (${Math.round(rs.width)}x${Math.round(rs.height)})`;

    for (const el of seccion.querySelectorAll('*')) {
      // Sólo elementos con texto propio, no contenedores.
      const propio = [...el.childNodes]
        .filter((n) => n.nodeType === 3)
        .map((n) => n.textContent.trim())
        .join(' ')
        .trim();
      if (!propio) continue;

      const estilo = getComputedStyle(el);
      if (estilo.visibility === 'hidden' || estilo.display === 'none' || estilo.opacity === '0') {
        continue;
      }
      // Fuera del flujo normal: el CTA sticky y el menú viven fijos y fuera de
      // pantalla, y no apoyan sobre la imagen de la sección.
      if (estilo.position === 'fixed') continue;

      // Si el bloque o alguno de sus padres hasta la sección tiene fondo
      // propio, el velo no lo afecta: no es lo que mide este script.
      let conFondo = false;
      for (let p = el; p && p !== seccion; p = p.parentElement) {
        if (opaco(getComputedStyle(p).backgroundColor)) {
          conFondo = true;
          break;
        }
      }
      if (conFondo) continue;

      /* El rectángulo se saca del texto, NO del elemento.
         Un `<p>` de bloque con tres palabras ocupa igual todo el ancho del
         contenedor, así que su caja se come la mitad iluminada de la foto
         donde no hay una sola letra: medido así, cada eyebrow del sitio daba
         1,03:1 y no era cierto. `Range.getClientRects()` devuelve una caja por
         renglón, ajustada a los glifos. Sigue siendo conservador porque
         incluye el interlineado. */
      const rango = document.createRange();
      const cajas = [];
      for (const nodo of el.childNodes) {
        if (nodo.nodeType !== 3 || !nodo.textContent.trim()) continue;
        rango.selectNodeContents(nodo);
        for (const r of rango.getClientRects()) {
          if (r.width < 4 || r.height < 4) continue;
          cajas.push([
            Math.round(r.x + window.scrollX),
            Math.round(r.y + window.scrollY),
            Math.round(r.width),
            Math.round(r.height),
          ]);
        }
      }
      if (!cajas.length) continue;

      const px = parseFloat(estilo.fontSize);
      const peso = parseInt(estilo.fontWeight, 10) || 400;
      const grande = px >= 24 || (px >= 18.66 && peso >= 700);

      salida.push({
        seccion: etiquetaSeccion,
        etiqueta: el.tagName.toLowerCase() + ' · ' + propio.slice(0, 34).replace(/\s+/g, ' '),
        cajas,
        color: estilo.color,
        px: Math.round(px),
        minimo: grande ? 3 : 4.5,
      });
      el.setAttribute('data-medir', '');
    }
  }
  // Se esconden DESPUÉS de leer todas las cajas: `visibility` no cambia el
  // layout, así que los rectángulos siguen siendo válidos.
  for (const el of document.querySelectorAll('[data-medir]')) {
    el.style.visibility = 'hidden';
  }

  /* Y se esconde todo lo que está fijo. En una captura de página completa el
     navegador pinta los elementos `position: fixed` sobre el documento, no
     sobre la ventana: el header y la barra sticky de mobile terminan estampados
     en medio del hero. Los dos llevan botón dorado, así que aparecían como un
     fondo de luminancia 0,348 —el valor exacto de #c8973f— debajo de textos que
     en realidad apoyan sobre negro. Es lo que hacía fallar el pie de /penal. */
  for (const el of document.body.querySelectorAll('*')) {
    if (getComputedStyle(el).position === 'fixed') el.style.visibility = 'hidden';
  }
  return salida;
}

const navegador = await puppeteer.launch({
  executablePath: chrome,
  headless: 'new',
  args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'],
});

let fallos = 0;
let medidos = 0;
let peorGlobal = { c: Infinity };

for (const ancho of ANCHOS) {
  console.log(`\n${'='.repeat(74)}\n  ${ancho.nombre}  ${ancho.width}x${ancho.height}\n${'='.repeat(74)}`);

  const pagina = await navegador.newPage();
  await pagina.setViewport({ width: ancho.width, height: ancho.height });
  await pagina.evaluateOnNewDocument(() => {
    try {
      sessionStorage.setItem('lga-preloader-visto', '1');
    } catch {}
  });

  for (const ruta of RUTAS) {
    await pagina.goto(BASE + ruta, { waitUntil: 'networkidle0' });

    // Sin `js-anim` todo el contenido queda revelado: si no, los bloques que
    // todavía no entraron en pantalla se miden en opacity 0 y no dicen nada.
    await pagina.evaluate(() => {
      document.documentElement.classList.remove('js-anim');
      document.querySelector('video')?.pause();
      window.scrollTo(0, 0);
    });
    await new Promise((r) => setTimeout(r, 900));

    const bloques = await pagina.evaluate(recolectar);
    if (!bloques.length) {
      console.log(`\n${ruta}\n   (sin secciones oscuras con imagen)`);
      continue;
    }

    /* El fondo de los heros hace parallax: sobresale un 10% arriba y otro
       abajo, y GSAP lo va corriendo con el scroll. O sea que debajo de una
       misma palabra puede pasar cualquier franja de ese recorrido, y medir un
       solo estado da un número que cambia de corrida en corrida —pasó: 3,05:1
       y 3,92:1 en el mismo bloque—. Se recorre el desplazamiento entero y se
       toma el peor, que es el mismo criterio con el que `contraste.mjs` recorre
       los cuadros del video. Mover el fondo no mueve el texto, así que los
       rectángulos ya medidos siguen valiendo.

       El rango NO es a ojo: sale de `HeroReveal`, que anima `[data-hero-fondo]`
       de yPercent 0 a 16 con scrub. Si ese número cambia allá, cambia acá. */
    const tieneParallax = await pagina.evaluate(() => !!document.querySelector('[data-hero-fondo]'));
    const desplazamientos = tieneParallax ? [0, 4, 8, 12, 16] : [0];

    const peorPorBloque = bloques.map(() => 0);
    for (const pct of desplazamientos) {
      await pagina.evaluate((p) => {
        for (const el of document.querySelectorAll('[data-hero-fondo]')) {
          el.style.transform = `translateY(${p}%)`;
        }
      }, pct);
      await new Promise((r) => setTimeout(r, 120));

      const captura = sharp(await pagina.screenshot({ fullPage: true }));
      const meta = await captura.metadata();

      for (let i = 0; i < bloques.length; i++) {
        for (const [x, y, w, h] of bloques[i].cajas) {
          const left = Math.max(0, Math.min(x, meta.width - 1));
          const top = Math.max(0, Math.min(y, meta.height - 1));
          const width = Math.max(1, Math.min(w, meta.width - left));
          const height = Math.max(1, Math.min(h, meta.height - top));

          const { data, info } = await captura
            .clone()
            .extract({ left, top, width, height })
            .raw()
            .toBuffer({ resolveWithObject: true });

          for (let j = 0; j < data.length; j += info.channels) {
            const L = luminancia(data[j], data[j + 1], data[j + 2]);
            if (L > peorPorBloque[i]) peorPorBloque[i] = L;
          }
        }
      }
    }

    console.log(`\n${ruta}`);

    let seccionActual = null;
    for (let i = 0; i < bloques.length; i++) {
      const b = bloques[i];
      const peorFondo = peorPorBloque[i];

      const rgb = (b.color.match(/\d+/g) ?? [255, 255, 255]).slice(0, 3).map(Number);
      const c = contraste(luminancia(...rgb), peorFondo);
      const pasa = c >= b.minimo;
      if (!pasa) fallos++;
      medidos++;
      if (c < peorGlobal.c) peorGlobal = { c, ruta, ancho: ancho.nombre, etiqueta: b.etiqueta };

      if (b.seccion !== seccionActual) {
        seccionActual = b.seccion;
        console.log(`   ${b.seccion}`);
      }
      console.log(
        `     ${pasa ? ' ' : '✗'} ${c.toFixed(2).padStart(6)}:1  ` +
          `(min ${b.minimo})  L fondo ${peorFondo.toFixed(3)}  ${b.px}px  ${b.etiqueta}`
      );
    }
  }
  await pagina.close();
}

console.log(`\n${'='.repeat(74)}`);
console.log(`${medidos} bloques de texto medidos sobre imagen, ${fallos} por debajo del mínimo.`);
if (peorGlobal.c < Infinity) {
  console.log(
    `Peor caso: ${peorGlobal.c.toFixed(2)}:1 — ${peorGlobal.ruta} (${peorGlobal.ancho}) ${peorGlobal.etiqueta}`
  );
}

await navegador.close();
process.exit(fallos ? 1 : 0);
