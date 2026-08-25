# Imágenes generadas

Seis fotografías de fondo generadas con IA (Higgsfield, Nano Banana 2), para
las secciones oscuras. **No son fotos del estudio** y están acá documentadas
para que se puedan regenerar o reemplazar por fotografía real cuando el estudio
la tenga.

## Por qué se reemplazó la tanda anterior (24/8/2026)

Las seis imágenes que había antes eran primerísimos planos de material —mármol
negro, acero ennegrecido, hormigón, pizarra— y estaban pedidas explícitamente
"oscuras y de bajo detalle en la zona central", para que el texto blanco encima
no tuviera problemas. Funcionó demasiado bien: **no se veían**. Medidas, tenían
luminancia media de 0,011 a 0,060; `bloque-cta` era un rectángulo negro con dos
vetas. Encima iban a opacidad 55-70 y con una capa pareja de ink al 55-75%.
El resultado era negro plano y la imagen sólo aportaba peso.

Lautaro lo dijo así: *"ahora hay imagen abstracta o de textura, pero no me
gusta, termina siendo negro"*.

La tanda nueva cambia las dos mitades del problema:

1. **Las imágenes tienen asunto.** Naturaleza muerta del oficio, sin personas:
   expedientes, carpetas, una lapicera sobre un pliego, un escritorio. Se eligió
   sobre dos alternativas (Buenos Aires real / arquitectura sin lugar).
2. **El velo es direccional, no parejo.** La imagen va a opacidad plena y se
   tapa sólo donde apoya el texto. Ver `.lga-velo`, `.lga-velo-lateral` y
   `.lga-velo-denso` en `globals.css`, que llevan los números y el porqué.

Se verifica con `node tools/contraste-secciones.mjs`: 256 bloques de texto sobre
imagen, en nueve páginas y dos anchos, recorriendo todo el desplazamiento del
parallax. Peor caso actual **4,79:1** contra un mínimo de 3.

## Reglas que se respetaron al generarlas

- **Ninguna tiene personas ni manos.** Las únicas caras del sitio son las fotos
  reales del equipo. Un "abogado" generado por IA en la web de un estudio
  jurídico es engañoso y además se nota.
- **Ninguna muestra el edificio, la oficina ni la fachada del estudio.** No se
  puede presentar como propio un lugar que no existe.
- **Nada de texto legible.** Se pidió profundidad de campo corta a propósito: un
  documento generado por IA escribe garabatos, y en la web de un estudio
  jurídico un papel con letras inventadas es peor que no tener foto.
- Nada de balanzas, martillos de juez, columnas griegas ni bibliotecas de tomos:
  es justamente el cliché que el sitio evita.
- Sin marcas, logos de terceros ni personajes con IP.
- Todas son horizontales 16:9, con el sujeto a la derecha y la caída a sombra
  abajo a la izquierda, que es donde apoya el texto.

## Procesado

Original PNG 2752×1536 → 1920 px de ancho → WebP calidad 76.

El brillo se ajusta por imagen, y **con criterio inverso al de la tanda vieja**:
no se busca oscurecer sino dejar la mínima corrección para que haya dónde apoyar
el texto. El piso es que ningún tercio de la imagen quede por debajo de ~0,12 de
luminancia media, que ya es el doble de lo que tenían las texturas anteriores en
su mejor momento.

| Archivo | Brillo | Luminancia media por tercio |
| --- | --- | --- |
| `penal-expediente.webp` | 0,85 | 0,019 / 0,084 / 0,092 |
| `familia-carpeta.webp` | 0,75 | 0,008 / 0,168 / 0,240 |
| `civil-expedientes.webp` | 0,85 | 0,005 / 0,156 / 0,059 |
| `estudio-escritorio.webp` | 0,90 | 0,007 / 0,031 / 0,261 |
| `contacto-agenda.webp` | 0,62 | 0,041 / 0,127 / 0,115 |
| `cta-pliego.webp` | — | 0,006 / 0,229 / 0,416 |

`contacto-agenda` es la que más bajó porque salió sin ninguna zona oscura: hasta
su tercio izquierdo daba 0,125 y el texto no tenía dónde apoyar.

---

## penal-expediente.webp — 81 KB

Cabecera de `/penal`, panel grande de la grilla de áreas del home, y fondo del
404. Un expediente atado con hilo: volumen y tensión sin ilustrar el delito.

> Editorial still-life photograph of a thick legal case file: a heavy bundle of
> stacked documents bound with pale cotton legal tape, resting on a dark graphite
> desk surface. The bundle sits in the right half of the frame, its hundreds of
> paper edges catching a hard cold raked light coming from the upper right, so the
> layered strata of sheets glow with real tonal range and texture. The lower left
> third of the frame is empty dark desk falling into deep shadow with no subject
> matter. Tense, severe, high contrast, but the subject is clearly legible as a
> photograph, not a black surface. Palette: near-black, graphite, cool grey, aged
> bone paper, one restrained warm bronze glint on a metal clip. Shallow depth of
> field, medium format editorial photography, natural film grain, matte, no gloss.
> No people, no hands, no faces, no legible text, no readable words or letters, all
> writing rendered soft and out of focus, no scales of justice, no gavels, no judge
> hammer, no greek columns, no bookshelf of law tomes, no logos, no brands, no
> clutter.

## familia-carpeta.webp — 34 KB

Cabecera de `/familia` y su panel en el home. Carpeta abierta con lapicera y luz
cálida ancha: es el área que tiene que sentirse más calma.

> Editorial still-life photograph of an open manila folder lying on a warm dark
> walnut desk, a single sheet of soft cream paper inside it and a slim black
> fountain pen resting across the page. The folder and pen occupy the right half of
> the frame, lit by broad soft warm morning light arriving from the right with a
> very gentle falloff. Calm, quiet, domestic warmth rather than drama. The left
> third of the frame is bare dark wood sinking into shadow with no subject matter.
> The subject is clearly legible as a photograph with real mid-tones, never a black
> surface. Palette: warm dark browns, deep shadow, bone paper, a whisper of muted
> ochre where the light lands. Shallow depth of field, medium format editorial
> photography, fine natural grain, matte. No people, no hands, no faces, no legible
> text, no readable words or letters, all writing rendered soft and out of focus,
> no scales of justice, no gavels, no greek columns, no bookshelf of law tomes, no
> plants, no coffee cups, no logos, no brands.

## civil-expedientes.webp — 156 KB

Cabecera de `/civil` y su panel en el home. Pila de expedientes vista casi de
canto: la idea de causa apilada, con las capas de papel a la vista.

> Editorial still-life photograph of a tall stack of bound paper dossiers seen
> almost edge on at a low camera angle, thin horizontal strata of documents
> compressed against each other like sedimentary layers, a few faded cardboard
> covers separating the blocks. The stack rises on the right side of the frame,
> hard directional light skimming from the right picking out the top edges of the
> sheets with real tonal range. The lower left of the frame recedes into deep near
> black desk with no subject matter. Orderly, dry, administrative. Palette:
> charcoal, slate grey, near black, aged bone and manila card, one thin warm amber
> line where the light catches a single folded edge. Shallow depth of field, medium
> format editorial photography, natural grain, matte, no gloss. No people, no
> hands, no faces, no legible text, no readable words or letters, no scales of
> justice, no gavels, no greek columns, no bookshelf of law tomes, no logos, no
> brands.

## estudio-escritorio.webp — 67 KB

Cabecera de `/estudio` y de `/aviso-legal`. Escritorio de nogal con carpeta de
cuero, lapicera y anteojos bajo la luz de una lámpara.

> Editorial still-life photograph of a wide dark walnut desk seen at a shallow
> grazing angle: a closed dark leather document folder, a slim black fountain pen
> laid beside it, and a pair of thin metal reading glasses folded on the corner.
> The objects are grouped in the right half of the frame under a low warm pool of
> lamp light falling from the upper right, so the leather grain and the wood figure
> read clearly with genuine mid-tones. The left half is bare desk dissolving into
> deep shadow, empty, no subject matter. Composed, restrained, professional.
> Palette: warm dark brown, graphite, near black, one restrained brass accent on
> the pen clip. Shallow depth of field, medium format editorial photography,
> natural film grain, matte, no reflections. No people, no hands, no faces, no
> legible text, no readable words or letters, no scales of justice, no gavels, no
> greek columns, no bookshelf of law tomes, no computers, no screens, no phones, no
> logos, no brands.

## contacto-agenda.webp — 46 KB

Cabecera de `/contacto`. Libreta abierta con lapicera: invita a escribir, que es
lo que pide la página.

> Editorial still-life photograph of an open leather bound notebook on a dark desk,
> its cream pages curving softly, a slim black fountain pen resting diagonally
> across the right hand page and a folded pair of paper sheets beside it. The
> notebook occupies the right two thirds of the frame under soft diffuse warm desk
> lamp light arriving from the upper right, the paper reading clearly with real
> luminosity and texture. The lower left corner is bare dark surface falling into
> deep shadow with no subject matter. Inviting, quiet, ready to take notes.
> Palette: near black, graphite, warm cream paper, dark oxblood leather, one
> restrained brass glint. Shallow depth of field, medium format editorial
> photography, fine natural grain, matte. No people, no hands, no faces, no legible
> text, no readable words or letters, all writing rendered soft and out of focus,
> no scales of justice, no gavels, no greek columns, no bookshelf of law tomes, no
> phones, no screens, no logos, no brands.

## cta-pliego.webp — 64 KB

Fondo del bloque de CTA, que aparece al pie de casi todas las páginas, y de las
seis imágenes Open Graph. Un pliego en blanco con la lapicera al lado: el momento
anterior a firmar. Es la más despojada a propósito, porque siempre lleva un
titular grande encima y se repite en todo el sitio.

> Editorial still-life photograph of a single sheet of cream paper lying on a dark
> graphite desk with a slim black fountain pen resting across its lower edge, the
> cap set down beside it. The sheet sits in the right third of the frame, lit by a
> soft warm directional light from the upper right that gives the paper genuine
> luminosity and reveals the fibre of its surface. The entire left half of the
> frame is bare dark desk in deep shadow, empty and uncluttered, with no subject
> matter. Spare, decisive, the moment before signing. Palette: near black, deep
> charcoal, warm cream paper, one restrained brass accent on the pen. Shallow depth
> of field, medium format editorial photography, fine natural grain, honed matte
> finish, absolutely no gloss. No people, no hands, no faces, no legible text, no
> readable words or letters, no signature, no scales of justice, no gavels, no
> greek columns, no bookshelf of law tomes, no logos, no brands.

---

## El hero del home NO está acá

El video de fondo del home (`/public/video/puerto-madero.mp4`) y su póster
(`/public/images/hero-puerto-madero.webp`) **no son material generado**: los
pasó el estudio. Por eso no figuran en este manifiesto, que es sólo de imágenes
hechas con IA. Están documentados en el README, en "El video del hero".

Ese hero tampoco cambió con esta tanda: se ve la ciudad y nunca fue el problema.
Sigue con su capa pareja al 75%, calibrada cuadro por cuadro del loop con
`tools/contraste.mjs`.
