# Imágenes generadas

Estas seis texturas **no son fotos del estudio**: son imágenes generadas con IA
(Higgsfield, modelo Nano Banana Pro) para usar como fondo, y están acá para que
se puedan regenerar o reemplazar por fotografía real cuando el estudio la tenga.

## Reglas que se respetaron al generarlas

- **Ninguna tiene personas.** Las únicas caras del sitio son las fotos reales del
  equipo. Un "abogado" generado por IA en la web de un estudio jurídico es
  engañoso y además se nota.
- **Ninguna muestra el edificio, la oficina ni la fachada del estudio.** No se
  puede presentar como propio un lugar que no existe.
- Nada de balanzas, martillos de juez, columnas griegas, bibliotecas de tomos ni
  escudos: es justamente el cliché que el sitio evita.
- Sin marcas, logos de terceros ni personajes con IP.
- Todas son horizontales 16:9, oscuras y de bajo detalle en la zona central, para
  que el texto blanco encima mantenga el contraste.

## Procesado

Original PNG 2752×1536 → redimensionado a 1920 px de ancho → WebP calidad 76.
`area-familia` y `contacto-textura` además llevan un ajuste de luz (ver abajo):
salieron demasiado claras de un lado y el texto blanco no aguantaba.

---

## hero-textura-hormigon.webp — 178 KB

Fondo del hero del home y de las páginas internas.

> Extreme close-up architectural photograph of a dark charcoal polished concrete
> slab wall. Hard raked lateral light entering from the far left, falling off into
> deep near-black shadow across the entire centre and right of the frame. Fine
> aggregate, micro-pitting and a faint horizontal form-tie seam visible only near
> the left edge where the light grazes. The central two thirds of the image are
> almost featureless, very dark and low in detail. One single restrained thin warm
> brass hairline catching light along the very bottom edge. Monochrome palette:
> near-black, graphite, cool grey. Matte, no gloss, no reflections. Editorial
> architectural photography, medium format, natural grain. No text, no letters, no
> people, no furniture, no objects, no windows, no buildings.

## area-penal.webp — 76 KB

Cabecera de `/penal`. Acero ennegrecido, luz dura y fría: tensión sin ilustrar el delito.

> Abstract close-up photograph of a dark blackened steel plate with a fine brushed
> grain running diagonally. A single narrow shaft of hard cold light crosses the
> upper left corner and dies out before the centre, leaving the middle and lower
> right of the frame in deep near-black shadow with almost no detail. Faint
> scratches and heat mottling in the lit corner only. Severe, tense, high contrast.
> Palette strictly near-black, gunmetal, cool grey, with one barely-there warm
> bronze glint at the extreme left edge. Editorial photography, natural grain, matte
> surface. No text, no letters, no people, no tools, no weapons, no scales, no
> gavels, no objects.

## area-familia.webp — 44 KB

Cabecera de `/familia`. Revoque a la llana, luz ancha y suave: es el área que
tiene que sentirse más calma.

**Ajuste posterior:** `brightness 0.55`, `saturation 0.8`. La mitad derecha salió
en hueso claro y el texto blanco encima no llegaba a AA ni con overlay.

> Abstract close-up photograph of a hand-troweled dark plaster wall with a soft warm
> bone-coloured lime wash fading into deep shadow. Broad soft lateral light from the
> right, very gentle falloff, the left half of the frame sinking into near-black.
> Visible trowel strokes and a slow tonal gradient, calm and quiet rather than
> dramatic. Palette: warm dark greys, deep shadow, a whisper of bone and a single
> muted warm ochre tone near the lit edge. Matte chalky surface, medium format
> editorial photography, fine natural grain. No text, no letters, no people, no
> hands, no furniture, no objects, no plants.

## area-civil.webp — 135 KB

Cabecera de `/civil`. Pizarra en capas: la idea de expediente apilado, sin dibujar
una sola carpeta.

> Abstract close-up photograph of stacked layers of dark grey slate stone seen
> edge-on, thin horizontal strata compressed against each other. Hard directional
> light skims from the lower left picking out only the top edges of a few layers;
> the rest of the frame recedes into deep near-black with very little detail in the
> centre. Palette strictly charcoal, slate grey, near-black, with one thin warm
> amber line where the light catches a single fractured edge. Matte, dry, no gloss.
> Editorial architectural photography, natural grain. No text, no letters, no
> people, no objects, no books, no columns.

## bloque-cta.webp — 44 KB

Fondo de los bloques negros de CTA. Es la más oscura y la de menos detalle a
propósito: siempre lleva texto grande encima.

> Abstract close-up photograph of a slab of very dark near-black marble with
> extremely subtle, sparse mineral veining. Broad soft light from above left
> creating a slow gradient that leaves the centre of the frame deep and almost
> uniform black. Only two or three fine warm gold-bronze veins are visible, thin as
> hairlines, near the outer edges of the frame. Honed matte finish, absolutely no
> gloss or reflection. Palette: near-black, deep charcoal, restrained warm gold in
> the veining only. Editorial still-life photography, medium format, fine natural
> grain. No text, no letters, no people, no objects, no patterns, no symmetry.

## contacto-textura.webp — 161 KB

Fondo de `/contacto`. Hormigón encofrado con tabla. Se pidió explícitamente sin
ventanas ni marcos: no podemos insinuar que es la oficina del estudio.

**Ajuste posterior:** `brightness 0.78`.

> Abstract close-up photograph of a dark board-formed concrete surface, the
> horizontal grain of the timber shuttering still legible in the cement. Soft diffuse
> daylight arriving from the upper right at a shallow angle, dissolving into deep
> shadow towards the lower left; the centre of the frame is dark and low in detail.
> Cool neutral palette of graphite and near-black with a faint warm cast where the
> light lands. Matte, dry, dusty. Editorial architectural photography, natural grain,
> no vignetting. No text, no letters, no people, no windows, no window frames, no
> buildings, no rooms, no furniture, no objects.

---

## hero-puerto-madero.webp — 39 KB · /video/puerto-madero.mp4 — 552 KB

Fondo del hero del home. El estudio tiene la oficina en Puerto Madero, así que
el video muestra **el barrio**, no el edificio del estudio: dársena, galpones de
ladrillo, torres de oficina y el atardecer con las luces prendiéndose.

Se pidió explícitamente **sin puentes ni esculturas reconocibles**. Recrear un
monumento real con IA sale parecido pero mal, y encima no hace falta: lo que
ubica al visitante es la dársena, no el puente.

La imagen `.webp` es **el primer cuadro del video**, y se usa como imagen del
hero y como póster. Así, si el video no carga (conexión lenta, ahorro de datos,
`prefers-reduced-motion`), se ve la misma escena quieta y no hay un salto de una
cosa a otra.

**Procesado del video** (`ffmpeg`):

1. Original: 1280×720, 24 fps, 5 s, 1,5 MB, con audio.
2. **Loop ping-pong**: se concatena el clip invertido y después el normal, así
   queda noche → hora azul → noche. Un timelapse que va de claro a oscuro y
   corta de golpe al principio se nota muchísimo; en ping-pong el loop es
   invisible y además **arranca por el cuadro más oscuro**, que es el que mejor
   aguanta el texto blanco encima.
3. Sin audio (`-an`), H.264 `crf 31`, `faststart`.

Resultado: 10 s, 552 KB.

> **Ojo si se cambia el video.** El texto del hero tiene que seguir cumpliendo
> AA sobre el cuadro **más claro** del loop, no sobre uno cualquiera. Con el
> velo anterior el eyebrow dorado daba 4,45:1 en los extremos del loop y 4,62:1
> en el medio: medir un solo cuadro daba un falso OK. Hoy el peor caso de todo
> el loop es 4,94:1.

> **Prompt del video** (Higgsfield, seedance_2_5, 16:9, 5 s):
>
> Slow time-lapse from a fixed high vantage point over a modern waterfront
> business district at blue hour, based on the redeveloped port docklands of
> Buenos Aires. Wide establishing view: a straight dock canal of dark water
> running through the frame, restored red-brick warehouse buildings with regular
> rows of small windows along one bank, contemporary glass office towers rising
> behind them on the other. Warm amber window lights switch on gradually as the
> sky deepens from steel blue to near-black. Reflections of the lights stretch
> and shimmer on the still water. Clouds drift across the sky in accelerated
> motion; small boats sit moored and motionless. The camera does not move at all
> — locked-off tripod time-lapse. Overall exposure is dark and moody: the centre
> of the frame is deep shadow and water, detail concentrated at the edges.
> Restrained palette of near-black, deep blue-grey and warm amber. Cinematic,
> filmic grain, no lens flares, no text, no logos, no signage, no people, no
> cars in close-up, no landmark bridges or sculptures.
