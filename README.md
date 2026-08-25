# Legal Group Abogados

> **¿Volvés al proyecto o lo abrís en otra máquina?** Empezá por
> [CONTINUAR.md](./CONTINUAR.md): estado, qué falta, qué NO viene en el repo y
> las trampas que ya nos comimos.

Sitio institucional del estudio jurídico Legal Group Abogados (CABA).

Cada área de práctica es una **landing autónoma**: tiene su H1, su title, su meta
description, su set de keywords y su mensaje de WhatsApp prellenado, para que
pueda ser destino de una campaña de Google Ads sin canibalizar a las otras.

---

## Levantar el proyecto

```bash
npm install
cp .env.example .env.local     # completar si hace falta
npm run dev                    # http://localhost:3000
```

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm start` | Sirve el build |
| `npm run typecheck` | TypeScript sin emitir |
| `npm run lint` | ESLint |
| `npm run check` | **Chequeos automáticos del HTML servido** (ver abajo) |
| `npm run contraste` | **Contraste de las secciones oscuras con foto** (ver abajo) |
| `npm run og` | Regenera las imágenes Open Graph |

Además, `node tools/contraste.mjs` mide el contraste del hero del home cuadro por
cuadro del video. Las dos herramientas de contraste necesitan
`npm i --no-save puppeteer-core sharp`.

### `npm run check`

Levanta el build en el puerto **3210** (el 3000 suele estar ocupado por otro
proyecto), pide cada página y verifica lo que se rompe sin verse: un solo H1 por
página, jerarquía de encabezados, canonical, `og:image`, `noindex` donde
corresponde, JSON-LD que parsee, `alt` en todas las imágenes, que ningún
`{{FALTA}}` llegue a una página publicada, que el contenido esté en el HTML del
servidor y no dependa del JS, y que cada área tenga metadata y mensaje de
WhatsApp propios.

Son 191 chequeos. Si alguno falla, sale con código 1.

### `npm run contraste`

Necesita el server ya levantado en el 3210 (`npm run build && npx next start -p
3210`). Recorre las nueve páginas en dos anchos, busca todas las secciones
oscuras que tengan una fotografía de fondo, esconde el texto, saca captura y
mide el **pixel más claro debajo de cada renglón**: el peor caso, no el
promedio. Son 256 bloques y el peor caso actual es 4,79:1 contra un mínimo de 3.

**Es obligatorio correrlo si se toca un velo, una imagen de fondo o un color de
texto sobre oscuro.** Cambiar cualquiera de esas tres cosas mueve el contraste
de treinta bloques a la vez y a ojo no se ve cuál se cayó.

Tres cosas que hace y que no son obvias, cada una porque dio un resultado falso:
recorre todo el desplazamiento del parallax (medir un solo estado daba 3,05:1 y
3,92:1 en corridas distintas), mide el rectángulo del texto con `Range` y no la
caja del elemento (un `<p>` corto ocupa todo el ancho del contenedor y se comía
la parte iluminada de la foto donde no hay ni una letra), y esconde los
elementos `position: fixed` antes de capturar (en una captura de página completa
el navegador los estampa sobre el documento, y el botón dorado del header
aparecía como fondo en medio del hero).

---

## Editar el contenido

**Todo el copy vive en `src/data/`.** Los componentes no tienen texto
hardcodeado: para cambiar una palabra no hace falta abrir un `.tsx`.

```
src/data/
├── estudio.ts       Datos del estudio: dirección, contacto, horarios, fueros,
│                    cómo trabajan, honorarios y la FAQ transversal del home.
├── equipo.ts        Los cuatro profesionales: nombre, rol, matrícula, bio, foto.
├── sitio.ts         Navegación, copy del home, aviso legal, contacto, /estudio.
├── types.ts         Los tipos. Leer esto primero para entender la forma de un área.
└── areas/
    ├── penal.ts
    ├── familia.ts
    ├── civil.ts
    ├── previsional.ts
    └── index.ts     Registro de áreas.
```

### Agregar un área nueva

1. Copiar `src/data/areas/civil.ts` y adaptarlo.
2. Sumarlo al array `areas` de `src/data/areas/index.ts`.

Listo: la ruta `/loquesea`, el menú, el footer, el sitemap y el JSON-LD salen
solos. No hay que duplicar ninguna página.

### Publicar el área previsional

`/previsional` existe como ruta pero está apagada: fuera del menú, fuera del
sitemap, bloqueada en `robots.txt` y con `noindex`. El cliente no completó esa
sección del cuestionario.

Para encenderla: reemplazar los `{{FALTA}}` de `src/data/areas/previsional.ts` y
poner `publicada: true`. Nada más.

### Los `{{FALTA}}`

Cuando un dato no lo pasó el cliente, el valor es la cadena
`{{FALTA: descripción}}`. En desarrollo se ven resaltados en dorado; en
producción se renderizan como un guion discreto, así no le aparecen al visitante.

El listado completo está en [`PENDIENTES.md`](./PENDIENTES.md).

---

## Variables de entorno

Configurar en Vercel → Settings → Environment Variables (y en `.env.local` para
desarrollo). Ninguna es obligatoria: sin ellas el sitio compila y funciona.

| Variable | Para qué | Si falta |
| --- | --- | --- |
| `NEXT_PUBLIC_GTM_ID` | ID del contenedor de Google Tag Manager (`GTM-XXXXXXX`) | No se inyecta GTM y `trackEvent()` no hace nada |
| `NEXT_PUBLIC_SITE_URL` | URL canónica, sin barra final | Usa el dominio de producción del proyecto en Vercel; si tampoco está, `https://www.legalgroupabogados.com.ar` |

**No hay ningún ID hardcodeado en el código.** Si el estudio cambia de cuenta de
Ads o de contenedor, se cambia la variable y se redespliega.

> **En Vercel: o le ponés un valor real a `NEXT_PUBLIC_SITE_URL`, o no crees la
> variable.** Crearla vacía equivale a `""`, y eso ya volteó un deploy:
> `new URL('')` tira `ERR_INVALID_URL` y el build muere en `/_not-found`.
>
> El resolvedor está en [`src/lib/site-url.ts`](./src/lib/site-url.ts) y ahora
> aguanta cualquier valor sin tirar. El orden es: la variable, si trae algo
> parseable → el dominio de producción del proyecto en Vercel → el dominio
> previsto. Ese orden importa: mientras el dominio del estudio no exista, un
> canonical al `.vercel.app` es mejor que uno a un dominio que no resuelve.

---

## Medición

Todos los clicks de contacto pasan por un único helper, `trackEvent()` en
[`src/lib/tracking.ts`](./src/lib/tracking.ts), que empuja al `dataLayer` de GTM.
Los componentes no llaman a `gtag` ni conocen ningún ID.

Cada link de contacto lleva `data-track="whatsapp|tel|mail|instagram"` y dispara
el evento `contacto_click` con:

| Parámetro | Ejemplo | Para qué sirve |
| --- | --- | --- |
| `canal_contacto` | `whatsapp` | Qué canal usó |
| `area_origen` | `penal` | **De qué landing salió** — es lo que permite optimizar la campaña por área |
| `ubicacion_cta` | `hero`, `cta-final`, `sticky-mobile`, `header`, `footer` | Qué CTA convirtió |

### Configurar la conversión en GTM

1. Crear un disparador de **evento personalizado** con nombre `contacto_click`.
2. Crear variables de capa de datos para `canal_contacto`, `area_origen` y
   `ubicacion_cta`.
3. Etiqueta de conversión de Google Ads con ese disparador.

> **Ojo con la acción de conversión.** No usar "Clic saliente" como conversión
> principal: cuenta cualquier link externo, incluido el crédito del pie, e infla
> los números. Usar el evento `contacto_click` filtrado por `canal_contacto`.

### Atribución de campaña en WhatsApp

`wa.me` no acepta parámetros propios más allá de `text`, así que los UTM de la
URL de aterrizaje se agregan **dentro del mensaje**, como una línea corta al pie:

```
Hola, necesito un abogado penalista. …

—
Ref. web: google / cpc / penal-caba
```

De esa forma el estudio ve de qué campaña vino cada consulta sin depender de
ninguna herramienta. Se toman `utm_*`, `gclid`, `gbraid`, `wbraid`, `fbclid` y
`msclkid`.

---

## Imágenes

### Fotos del equipo — `public/images/equipo/`

Son las reales que mandó el estudio. Falta la de la Dra. Barraza: mientras tanto
se muestra un bloque con sus iniciales.

### Fotografías de fondo — `public/images/generated/`

Generadas con IA (Higgsfield, Nano Banana 2). Son naturaleza muerta del oficio:
expedientes, carpetas, una lapicera sobre un pliego, un escritorio. **Ninguna
tiene personas y ninguna muestra el edificio ni la oficina del estudio**, porque
no se puede presentar como propio un lugar que no existe ni poner una cara
inventada en la web de un estudio jurídico. Y **ninguna tiene texto legible**: un
documento escrito por IA son garabatos, y un papel con letras inventadas en la
web de un abogado es peor que no tener foto.

Antes de agosto de 2026 acá había seis texturas abstractas —mármol negro, acero,
hormigón— pedidas explícitamente oscuras y de bajo detalle. Se veían tan poco
(luminancia media 0,011 a 0,060) que las secciones leían como negro plano. El
MANIFEST cuenta el cambio entero.

Los prompts exactos, el brillo aplicado a cada una y las mediciones están en
[`public/images/generated/MANIFEST.md`](./public/images/generated/MANIFEST.md),
para poder regenerarlas o reemplazarlas por fotografía real más adelante.

> **La imagen no se apaga para que entre el texto.** Va a opacidad plena y el
> velo la tapa sólo donde apoya el texto, con gradientes direccionales. Los
> números están en `.lga-velo`, `.lga-velo-lateral` y `.lga-velo-denso` de
> `globals.css`, cada uno con el porqué. Bajar la opacidad de la imagen o poner
> una capa pareja es exactamente lo que había antes y es lo que la volvía negra.

### Open Graph — `public/images/og/`

Se generan con `npm run og`: una plantilla HTML renderizada con Chrome headless a
1200×630, usando las mismas fuentes self-hosted del sitio.

No se usa `next/og` porque su motor (Satori) no lee `woff2` y habría que meter
~2 MB de TTF en una función serverless para dibujar seis imágenes que no cambian.
Así son archivos estáticos, con cero costo en runtime.

Se corre a mano cuando cambia un título o el logo. Si Chrome no está en la ruta
habitual, definir `CHROME_PATH`.

---

## Decisiones que conviene conocer antes de tocar

### El contenido nunca se oculta desde el CSS base

Los reveals arrancan en `opacity: 0` sólo cuando la clase `js-anim` está en
`<html>`, y esa clase la pone un script inline en el `<head>` que confirma que
hay JS y que el visitante no pidió menos movimiento.

Ese mismo script tiene un **respaldo a los 3,5 s**: si la app de React nunca
montó (error de red, extensión que la rompe), apaga las clases y devuelve la
página a su estado visible. El respaldo vive ahí y no dentro del bundle, porque
un respaldo dentro del JS que puede no correr no es un respaldo.

Misma lógica para el preloader: el overlay arranca en `display: none` y sólo lo
enciende ese script. Si no corre, no hay overlay. Nunca al revés.

### El video del hero (retirado el 25/8/2026)

El hero del home ya no lleva video: lleva una **imagen generada** del skyline de
Puerto Madero al atardecer (`/public/images/generated/home-atardecer.webp`,
documentada en el MANIFEST). El video real, con su capa pareja al 64%
obligatoria, quedaba apagado y no impactaba; la imagen fija usa el velo
direccional del resto de los heros y se ve a opacidad plena. El cambio también
resolvió el pendiente de mobile: del video panorámico se veía sólo el 21%
central.

Todo lo que sigue queda documentado por si se vuelve al video, que **sigue en el
repo**.

`/public/video/puerto-madero.mp4` lo pasó el estudio (el original está fuera del
repo, en `_material/hero-nuevo.mp4`). No es material generado: muestra Puerto
Madero real, que es donde tienen la oficina.

Procesado con `ffmpeg`, a partir de un original de 1284×716, 5 s, 4,1 MB:

1. **Recorte de 120 px de cielo por arriba** (`crop=1284:596:0:120`). Sin eso, el
   horizonte cae justo donde arranca el texto del hero y el skyline queda tapado
   por el velo. Recortando, la ciudad sube y el texto se apoya sobre el agua.
2. **Loop ping-pong**: se concatena el clip y después el mismo invertido. La
   toma tiene un movimiento lento de cámara, así que un loop normal pega un
   salto al volver al principio; en ping-pong es invisible.
3. Sin audio, H.264 `crf 30`, `faststart`. Queda en **10 s y 378 KB**.

El póster es el primer cuadro del video ya recortado. Si el video no carga se ve
la misma escena quieta, sin salto.

El hero con video **no lleva parallax**: el sobrante del 20% que usa el parallax
obliga a escalar la imagen y recorta los costados, que es justo donde está el
puente. Y un video ya se mueve solo.

Encima del video va **una capa pareja** (`bg-ink/75`), no un degradado. Con
degradado la mitad de abajo se iba a negro puro y se comía justo lo que vale del
video: el puente, los galpones y los reflejos en el agua. Una capa uniforme baja
todo por igual y la ciudad se ve de punta a punta.

El eyebrow del hero con video va **en blanco y no en dorado** (`.lga-index-blanco`).
El dorado es chico y hay reflejos casi blancos del propio video justo en esa
banda: para taparlos con capa pareja haría falta subirla al 84%, o sea casi
negro. Cambiar el color de un texto es más barato que apagar la imagen entera.

> **Si se cambia el video, hay que volver a medir el contraste.** Con una imagen
> fija alcanza con mirarla; un video cambia de luz solo y el contraste se cae sin
> que nadie se entere. Se mide sobre el peor cuadro de TODO el loop, no sobre uno
> cualquiera: con el video anterior el eyebrow daba 4,62:1 en el medio del loop y
> 4,45:1 en los extremos, o sea que medir un cuadro daba un falso OK.
>
> Peor caso actual del loop: H1 7,80:1 · bajada 5,15:1 · eyebrow 8,18:1.

### Tipografía: Inter para la interfaz, Krub para leer

**Inter** en los títulos, la navegación, los botones y las etiquetas.
**Krub** en el cuerpo de texto: párrafos, respuestas de la FAQ, bajadas.

La regla para elegir entre las dos es esa: si es algo que se *lee* de corrido,
va en Krub; si es algo que se *usa* (un botón, un rótulo, un número de sección),
va en Inter.

Como no hay serif que haga el contraste, el contraste lo dan **el peso, la
escala y el tracking**. Por eso los títulos van en 700 con `letter-spacing`
negativo (`-0.035em`): una grotesca a cuerpo grande con el tracking por defecto
queda suelta y se desarma. Y por eso la escala tipográfica es más chica que la
de una serif — Inter en bold ocupa mucho más peso visual al mismo tamaño.

Para texto de display que no es un encabezado (nombres del equipo, cifras,
listados grandes) está la clase `.lga-display`, que aplica el mismo peso y
tracking que `h1-h4` sin tener que repetirlo en quince lugares.

### El logo no depende de la tipografía del sitio

Las tres letras del isologo son **paths SVG**, no texto. Antes eran `<text>` con
la fuente de display, lo que significaba que cambiar la tipografía del sitio
cambiaba el logo del cliente — que es justo lo que no puede pasar.

Los paths salen de Cormorant Garamond SemiBold vectorizada con `fontkit`, que es
la serif de alto contraste más parecida a las letras del archivo original. Están
en `LGA_LETRAS`, dentro de [`src/components/Logo.tsx`](./src/components/Logo.tsx),
que es la única fuente de verdad de la geometría: el generador de OG la lee de
ahí en lugar de tener su propia copia.

De paso: no hay que cargar ninguna serif, el trazo es idéntico en cualquier
sistema operativo, y el preloader puede animar las letras sin esperar a que
cargue una fuente.

> Si alguna vez hay que animar un recorte sobre esas letras, el `clip-path` va
> en un `<g>` que las envuelva, **nunca en el `<path>`**. Puesto sobre el path,
> el rectángulo de recorte se interpreta en las coordenadas ya transformadas de
> la letra (unidades de la fuente, escaladas y con la Y invertida) y recorta
> cualquier cosa menos lo que uno quiere.

### El dorado no es un color de texto sobre blanco

Hay tres dorados y no uno, con el contraste calculado (está en el comentario de
`src/app/globals.css`):

| Token | Contraste sobre blanco | Para qué |
| --- | --- | --- |
| `gold` `#C8973F` | 2,5 : 1 | **Sólo acento gráfico** (líneas, bordes, rombos) y texto sobre negro |
| `gold-d` `#A87B2C` | 3,8 : 1 | Hover y texto grande (≥ 24 px) |
| `gold-ink` `#8A6420` | 5,2 : 1 | El único apto para texto chico sobre blanco |

Sobre el negro `ink`, `gold` da 7,2 : 1 y ahí sí se puede usar en cuerpo chico.

### Las páginas son Server Components

Sólo son cliente los componentes que animan o miden. Un CTA a WhatsApp, por
ejemplo, es un Server Component que compone adentro el link cliente: la página
no se vuelve cliente por tener un botón.

Toda animación va dentro de `useGSAP` con `scope`, nunca en un `useEffect` con
`gsap.context()` a mano.

### Los reveals por scroll no requieren componentes cliente

Un `<ScrollReveals />` montado en el layout batchea todos los `[data-anim]` con
`ScrollTrigger.batch()`. Para que un bloque aparezca alcanza con escribirle
`data-anim="up"` en cualquier Server Component.

---

## Deploy en Vercel

1. Importar el repo. Vercel detecta Next.js: **no hace falta configurar nada**.
2. Cargar las variables de entorno de la tabla de arriba.
3. Apuntar el dominio y confirmar que `NEXT_PUBLIC_SITE_URL` coincide con el
   host canónico (con o sin `www`, pero uno solo).

No hay `vercel.json`: el proyecto no necesita redirects ni headers propios.

### Antes de publicar

- [ ] **Verificar el número de WhatsApp con el cliente.** El cuestionario dice
      `113-019-4545`; en el sitio está como `+54 9 11 3019-4545`. Si el prefijo
      está mal, todos los CTA del sitio caen en la nada.
- [ ] Completar las matrículas de los cuatro profesionales (ver `PENDIENTES.md`).
- [ ] Crear la ficha de Google Business y sumar el mapa a `/contacto`.
- [ ] Cargar el sitemap en Search Console.
