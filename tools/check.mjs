/**
 * Chequeos automáticos del HTML servido.
 *
 * Verifica lo que se rompe sin verse: estructura de encabezados, canonicals,
 * JSON-LD, noindex donde corresponde, alt de imágenes, y sobre todo que el
 * contenido esté en el HTML del servidor — si el H1 de una landing sólo aparece
 * cuando corre el JS, para Google esa landing no existe.
 *
 * No mira píxeles: eso se mira en el navegador.
 *
 * Uso:
 *     npm run build && npm start          (en otra terminal)
 *     node tools/check.mjs
 *
 * O directo, que levanta y baja el server solo:
 *     node tools/check.mjs --auto
 */

import { spawn, execFileSync } from 'node:child_process';
import process from 'node:process';

// Puerto propio a propósito: el 3000 suele estar ocupado por el preview de
// otro proyecto, y no es cuestión de bajarle el server a nadie.
const PUERTO = process.env.CHECK_PORT ?? '3210';
const BASE = process.env.CHECK_URL ?? `http://localhost:${PUERTO}`;
const AUTO = process.argv.includes('--auto');

const PAGINAS = [
  { ruta: '/', nombre: 'Home', indexable: true },
  { ruta: '/penal', nombre: 'Penal', indexable: true },
  { ruta: '/familia', nombre: 'Familia', indexable: true },
  { ruta: '/civil', nombre: 'Civil', indexable: true },
  { ruta: '/previsional', nombre: 'Previsional', indexable: false },
  { ruta: '/estudio', nombre: 'Estudio', indexable: true },
  { ruta: '/contacto', nombre: 'Contacto', indexable: true },
  { ruta: '/aviso-legal', nombre: 'Aviso legal', indexable: false },
];

let ok = 0;
const fallos = [];

function comprobar(contexto, descripcion, condicion, detalle = '') {
  if (condicion) {
    ok++;
  } else {
    fallos.push(`${contexto} · ${descripcion}${detalle ? ` — ${detalle}` : ''}`);
  }
}

const contar = (html, re) => (html.match(re) ?? []).length;

async function traer(ruta) {
  const res = await fetch(BASE + ruta);
  return { estado: res.status, html: await res.text() };
}

// ------------------------------------------------------------------

async function revisarPagina(pagina) {
  const c = pagina.nombre;
  const { estado, html } = await traer(pagina.ruta);
  comprobar(c, 'responde 200', estado === 200, `estado ${estado}`);
  if (estado !== 200) return html;

  // --- Encabezados ---
  const h1s = contar(html, /<h1\b/g);
  comprobar(c, 'tiene exactamente un H1', h1s === 1, `encontrados ${h1s}`);

  // El H1 tiene que estar en el HTML del servidor, con texto adentro.
  const h1 = /<h1\b[^>]*>([\s\S]*?)<\/h1>/.exec(html);
  const textoH1 = h1 ? h1[1].replace(/<[^>]+>/g, '').trim() : '';
  comprobar(c, 'el H1 trae texto desde el servidor', textoH1.length > 8, `"${textoH1}"`);

  // No puede haber un H3 antes del primer H2: es un salto de jerarquía.
  const primerH2 = html.search(/<h2\b/);
  const primerH3 = html.search(/<h3\b/);
  comprobar(
    c,
    'la jerarquía de encabezados no salta',
    primerH3 === -1 || (primerH2 !== -1 && primerH2 < primerH3)
  );

  // --- Metadata ---
  comprobar(c, 'tiene <title>', /<title>[^<]{15,}<\/title>/.test(html));
  comprobar(
    c,
    'tiene meta description',
    /<meta name="description" content="[^"]{60,}"/.test(html)
  );
  comprobar(c, 'tiene canonical', /<link rel="canonical" href="https?:\/\/[^"]+"/.test(html));
  comprobar(c, 'tiene og:image', /<meta property="og:image"/.test(html));
  comprobar(c, 'declara lang es-AR', /<html lang="es-AR"/.test(html));

  // --- Indexación ---
  const tieneNoindex = /<meta name="robots" content="[^"]*noindex/.test(html);
  comprobar(
    c,
    pagina.indexable ? 'es indexable' : 'lleva noindex',
    pagina.indexable ? !tieneNoindex : tieneNoindex
  );

  // --- JSON-LD ---
  const bloques = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  comprobar(c, 'tiene al menos un bloque JSON-LD', bloques.length > 0);
  for (const [i, b] of bloques.entries()) {
    let parsea = true;
    try {
      JSON.parse(b[1]);
    } catch (e) {
      parsea = false;
    }
    comprobar(c, `el JSON-LD #${i + 1} parsea`, parsea);
  }

  // --- Imágenes ---
  const imgs = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
  const sinAlt = imgs.filter((img) => !/\balt=/.test(img));
  comprobar(c, 'todas las <img> declaran alt', sinAlt.length === 0, `${sinAlt.length} sin alt`);

  // --- Contenido para el crawler ---
  // El sitio no puede depender del JS para mostrar texto. Un umbral bajo
  // alcanza para detectar una página que llegó vacía.
  const texto = html
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<style[\s\S]*?<\/style>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  comprobar(c, 'el HTML trae el contenido sin JS', texto.length > 1200, `${texto.length} chars`);

  // --- Nada de placeholders en las páginas que sí se publican ---
  if (pagina.indexable) {
    comprobar(c, 'no filtra marcadores {{FALTA}}', !html.includes('{{FALTA'));
  }

  // --- Accesibilidad ---
  comprobar(c, 'tiene skip link al contenido', /class="lga-skip"[^>]*>|href="#contenido"/.test(html));
  comprobar(c, 'tiene landmark main', /<main\b/.test(html));
  const botonesSinNombre = [...html.matchAll(/<button\b[^>]*>([\s\S]{0,400}?)<\/button>/g)].filter(
    (m) => !/aria-label=/.test(m[0]) && !/sr-only/.test(m[1]) && !m[1].replace(/<[^>]+>/g, '').trim()
  );
  comprobar(c, 'los botones tienen nombre accesible', botonesSinNombre.length === 0);

  // --- Conversión ---
  const wa = contar(html, /href="https:\/\/wa\.me\/5491130194545\?text=/g);
  comprobar(c, 'tiene links de WhatsApp con mensaje', wa >= 2, `${wa} links`);
  comprobar(c, 'los CTA llevan data-track', /data-track="whatsapp"/.test(html));

  return html;
}

// ------------------------------------------------------------------

async function revisarGlobales(htmlPorRuta) {
  const c = 'Global';

  // Sitemap
  const { html: sitemap } = await traer('/sitemap.xml');
  comprobar(c, 'el sitemap incluye el home', sitemap.includes('</loc>'));
  for (const slug of ['penal', 'familia', 'civil']) {
    comprobar(c, `el sitemap incluye /${slug}`, sitemap.includes(`/${slug}<`));
  }
  comprobar(c, 'el sitemap NO incluye /previsional', !sitemap.includes('/previsional<'));
  comprobar(c, 'el sitemap NO incluye /aviso-legal', !sitemap.includes('/aviso-legal<'));

  // Robots
  const { html: robots } = await traer('/robots.txt');
  comprobar(c, 'robots.txt apunta al sitemap', /Sitemap:\s*https?:\/\/\S+/.test(robots));
  comprobar(c, 'robots.txt bloquea /previsional', /Disallow:\s*\/previsional/.test(robots));

  // 404
  const { estado } = await traer('/una-ruta-que-no-existe');
  comprobar(c, 'una ruta inexistente devuelve 404', estado === 404, `estado ${estado}`);

  // Cada área tiene que tener su propio title y su propia description:
  // si dos landings comparten metadata, compiten entre ellas en Ads.
  const titulos = new Map();
  const descripciones = new Map();
  for (const [ruta, html] of htmlPorRuta) {
    const t = /<title>([^<]*)<\/title>/.exec(html)?.[1] ?? '';
    const d = /<meta name="description" content="([^"]*)"/.exec(html)?.[1] ?? '';
    titulos.set(ruta, t);
    descripciones.set(ruta, d);
  }
  comprobar(
    c,
    'ninguna página repite el <title> de otra',
    new Set(titulos.values()).size === titulos.size
  );
  comprobar(
    c,
    'ninguna página repite la meta description de otra',
    new Set(descripciones.values()).size === descripciones.size
  );

  // Cada área tiene que abrir WhatsApp con SU mensaje prellenado.
  // Ojo: el primer wa.me de cualquier página es el del header, que es genérico
  // e idéntico en todas. Lo que hay que verificar es que además esté el propio.
  const generico = new Set();
  for (const slug of ['penal', 'familia', 'civil']) {
    const html = htmlPorRuta.get(`/${slug}`) ?? '';
    const encontrados = [
      ...new Set([...html.matchAll(/wa\.me\/5491130194545\?text=([^"&]+)/g)].map((m) => m[1])),
    ];
    comprobar(
      c,
      `/${slug} tiene mensaje de WhatsApp propio, además del genérico del header`,
      encontrados.length >= 2,
      `${encontrados.length} mensajes distintos`
    );
    encontrados.forEach((m) => generico.add(`${slug}:${m}`));
  }

  // Y los mensajes propios no pueden repetirse entre áreas.
  const propios = ['penal', 'familia', 'civil'].map((slug) => {
    const html = htmlPorRuta.get(`/${slug}`) ?? '';
    const todos = [...html.matchAll(/wa\.me\/5491130194545\?text=([^"&]+)/g)].map((m) => m[1]);
    // El del CTA final, que es el específico del área.
    return todos[todos.length - 1] ?? slug;
  });
  comprobar(c, 'ningún área repite el mensaje de otra', new Set(propios).size === 3);

  // El preloader no puede tapar la página sin JS: el overlay arranca oculto.
  const home = htmlPorRuta.get('/') ?? '';
  comprobar(
    c,
    'el overlay del preloader arranca oculto (clase hidden)',
    /data-preloader[^>]*class="[^"]*\bhidden\b/.test(home) ||
      /class="[^"]*\bhidden\b[^"]*"[^>]*data-preloader/.test(home)
  );
  comprobar(
    c,
    'el script de arranque trae el respaldo de 3,5 s',
    home.includes("d.dataset.appLista !== 'si'")
  );
  comprobar(
    c,
    'el estado oculto de los reveals depende de js-anim, no del CSS base',
    !/\[data-anim\]\s*\{\s*opacity:\s*0/.test(home)
  );
}

// ------------------------------------------------------------------

async function esperarServidor(intentos = 60) {
  for (let i = 0; i < intentos; i++) {
    try {
      const res = await fetch(BASE, { signal: AbortSignal.timeout(1500) });
      if (res.ok) return true;
    } catch {
      /* todavía no levantó */
    }
    await new Promise((r) => setTimeout(r, 1000));
  }
  return false;
}

/**
 * Baja el servidor de verdad.
 *
 * `servidor.kill()` mata al `npx`, no al `next` que cuelga de él: el server
 * queda escuchando y el próximo chequeo lee HTML viejo — o sea, verde sobre un
 * build que ya no existe. En Windows hace falta `taskkill /T` para el árbol.
 */
function bajarServidor(proc) {
  if (process.platform === 'win32') {
    try {
      execFileSync('taskkill', ['/PID', String(proc.pid), '/T', '/F'], { stdio: 'ignore' });
      return;
    } catch {
      /* si ya no existe, sigue de largo */
    }
  }
  proc.kill('SIGTERM');
}

async function main() {
  let servidor = null;
  if (AUTO) {
    servidor = spawn('npx', ['next', 'start', '-p', PUERTO], {
      cwd: process.cwd(),
      shell: true,
      stdio: 'ignore',
    });
    if (!(await esperarServidor())) {
      console.error(`No levantó el servidor en el puerto ${PUERTO}.`);
      bajarServidor(servidor);
      process.exit(1);
    }
  }

  try {
    const htmlPorRuta = new Map();
    for (const pagina of PAGINAS) {
      const html = await revisarPagina(pagina);
      htmlPorRuta.set(pagina.ruta, html);
    }
    await revisarGlobales(htmlPorRuta);
  } finally {
    if (servidor) bajarServidor(servidor);
  }

  console.log(`\n${ok} chequeos OK`);
  if (fallos.length) {
    console.log(`\n${fallos.length} FALLOS:`);
    for (const f of fallos) console.log('  ✗ ' + f);
    process.exit(1);
  }
  console.log('Sin fallos.');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
