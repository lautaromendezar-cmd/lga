# Continuar desde otra máquina

Estado al **24 de septiembre de 2026, cierre del día**. **El proyecto queda a la espera de nuevos cambios de la clienta:** la primera devolución está aplicada entera y publicada (17 commits, detalle abajo). Lo que sigue abierto es de ella: WhatsApp, matrículas y confirmar el horario de 17 h. Este archivo es el punto de
entrada: leelo antes que el README.

> **Al retomar, lo primero:** `git pull`. Todo lo de abajo está commiteado y
> pusheado a `main`, y el árbol de trabajo quedó limpio — no hay nada a medio
> hacer en ninguna máquina. Después `npm install`, y si vas a verificar algo,
> `npm i --no-save puppeteer-core sharp`, que no son dependencias del proyecto.
> `_material/` y `.env.local` no viajan: ver la sección 1.

- **Repo:** https://github.com/lautaromendezar-cmd/lga — rama `main`, **público**
- **Online:** https://lga-beta.vercel.app (Vercel, proyecto `lga`, push a `main` redespliega)
- **Local:** `Desktop/Claude/lga-group` en la PC original; `Desktop/Claude/lga` en la otra
- **Cliente:** Legal Group Abogados (LGA), estudio jurídico en Puerto Madero, CABA

**Lo último que pasó (24/8, sesión completa):** rediseño visual en 7 commits
(`70ef04a` → `f1da16a`), guiado por las skills `design-taste-frontend` y
`redesign-existing-projects` más cinco rondas de devolución de Lautaro. El
detalle está abajo en "Diseño", tanda por tanda. Resumen brutal: Satoshi en
vez de Inter, gris en vez de crema, sin pin horizontal, sin marquee, sin
cursor custom, sin numeración de secciones, sin rombos decorativos, sin trama
sobre claro, preloader a ~1,4 s, home y páginas internas con los mismos
patrones (grilla asimétrica de áreas, splits con encabezado sticky, FAQ en
dos columnas). Cada tanda pasó los 191 chequeos y está deployada.

**Lo último que pasó (25/8, seis commits, `2aed5f0` → `851210e`):** una sesión
entera de devoluciones de Lautaro sobre lo del día anterior. En orden:

| Commit | Qué |
| --- | --- |
| `2aed5f0` | **Las secciones oscuras dejan de ser negras.** Las seis texturas abstractas se reemplazaron por fotografía con asunto y la capa pareja pasó a velo direccional. Trajo `npm run contraste`, que mide 256 bloques de texto sobre imagen |
| `d7f50b7` | Se elimina el bloque "Otras áreas" de las páginas de área, y **el header deja de volverse transparente al llegar al fondo** (era `end: 'max'` en el ScrollTrigger) |
| `46a4237` | **El pie del hero va en dos columnas** —bajada a la izquierda, acciones a la derecha— sobre una referencia que pasó Lautaro (el hero de Oris Maritime) |
| `9ccbba0` | **El menú se agrupa a la derecha**, se va la trama del hero, el velo del video baja de 75% a 64% y el home queda con un solo CTA |
| `88be517` | **El home se acorta un 23%**: sale "Cómo trabajamos" (estaba duplicada en /estudio y en la propia FAQ) y el equipo pasa a una tira de nombres |
| `851210e` | La FAQ pierde las barras de los extremos y el footer queda negro plano, sin trama |

El detalle de cada uno está abajo en "Diseño", y las trampas que salieron en el
camino —tres de ellas sobre cómo NO medir contraste— en la sección 5.

**El diseño está completo y consistente**; lo que falta es contenido del cliente
(PENDIENTES.md) e infraestructura (GTM, dominio, Search Console).

**Lo que siguió (misma fecha, sesión en la PC de escritorio):** se retomó acá
con `git pull`. En orden: (1) se quitó el bloque "Escribinos por tu tema" de
/contacto; (2) se leyó el cuestionario de Florencia (el PDF quedó en
`_material/` de esta PC, estaba suelto en la raíz del repo público) y se
verificó que todo el contenido del sitio le es fiel; (3) repaso estético con
`design-taste-frontend`: la nota del caso entró al bloque gris (prop `pie` de
BloqueCaso) y el eyebrow del hero pasó a "Estudio jurídico en Puerto Madero";
(4) **el hero del home cambió el video real por una escena generada**: imagen
del skyline al atardecer elegida por Lautaro (`home-atardecer.webp`, en el
MANIFEST) y su animación image-to-video (`home-atardecer.mp4`, receta en el
README). Con la composición nueva el velo del hero con video pasó de capa
pareja 64% a **direccional**, medido el loop entero: peor cuadro H1 11,98:1.
El video real sigue en el repo por si se vuelve. Después: (5) la tira del
equipo del home ganó las fotos reales (la de Barraza llegó el 26/8: venía
como escena amplia con la cara chica y descentrada, y quedó re-recortada con
la cara al centro — de paso salieron el aro de luz amarillo y el monitor que
se colaban en el encuadre; el original está en
`_material/dra-barraza-original.jfif` de la PC de escritorio); (6) el bloque del caso real pasó a oscuro con foto (`caso-legajo`,
carátula en blanco a propósito) y epígrafe en blanco+dorado (`epigrafeAcento`);
(7) nació `.lga-tira-oro` (filete de los tres dorados) y corre por credibilidad,
equipo, FAQ, /contacto y /estudio; (8) el header dejó de apagarse en medio de
la página (end del ScrollTrigger a infinito, transiciones unificadas a 300ms);
(9) la display pasó de Satoshi a **General Sans** (ver Tipografía).

**Lo que siguió (26/8, PC de escritorio, cuatro commits `de7f17d` → `112d9bb`):**
la clienta pidió que se vean los edificios del hero. Primero se aflojó el velo
compartido (`de7f17d`) y quedó imperceptible: el que ata es el H1 de /penal
(3,29:1 sobre mínimo 3), no el home. Por eso el home ganó su **propio velo**,
mucho más liviano (`.lga-velo-suave`, prop `veloSuave` del Hero, `468d3d6`):
franja alta casi limpia y lateral a la mitad. El freno de esa clase es el
eyebrow (11px, exige 4,5:1; daba 3,13:1 con la franja media más floja) — si se
quiere aún menos velo, la palanca es el eyebrow, no la capa. Medido el loop
entero: H1 6,73:1, bajada 7,84:1, eyebrow 4,95:1. Además **llegó la foto de la
Dra. Barraza** (`9ff2564` y `112d9bb`): reemplaza al monograma en la tira del
home y en /estudio, re-recortada desde el original con la cara al centro
(afuera el aro de luz y el monitor que se colaban). Salió el pendiente 6 de
PENDIENTES.md (quedan 14, renumerados).

**Una cosa quedó ofrecida y sin respuesta**, por si se retoma:
- El **caso real de penal** sigue en el home y está duplicado en `/penal`. Son
  otras 0,8 pantallas de desktop si se decide sacarlo.

**Lo que siguió (24/9/2026, PC original, diecisiete commits):** llegó la primera
devolución de la clienta sobre el home. Viene por documento y Lautaro las va
pasando **de a una**, así que esperá más. Cuatro cambios de copy, todos en
`src/data/sitio.ts`:

- **H1:** «Defendemos tus derechos. Construimos la estrategia.» (era «Cuatro
  abogados trabajan tu causa. No uno.»). Tal cual lo mandó, en caja normal en
  vez de sus mayúsculas, que eran énfasis del documento.
- **Bajada:** «Estudio jurídico con especialización en Derecho Penal, Derecho
  de Familia y Derecho Civil.» Sólo se bajó la E de «Especialización», que iba
  en mayúscula a mitad de frase. **Repite «Estudio jurídico» con el eyebrow**
  de arriba; quedó así porque es textual de ella. Si molesta, la palanca es el
  eyebrow, no la bajada.
- **Barra de credibilidad:** «Matrículas CABA · Prov. Bs. As. · Federal» (era
  «CABA · Provincia · Federal»; ella escribió «MATRICULAS CABA- PROV. BS.AS. –
  MAT.FEDERAL», el segundo «Mat.» sobraba con «Matrículas» al frente) y
  «Guardia penal 24 hs» (era «Guardia en penal»). Las etiquetas sr-only
  pasaron a «Habilitación profesional» y «Disponibilidad». Sigue en una línea
  hasta 1024 y envuelve en mobile, como antes.
- **La OG del home acompaña al H1** (`og-home.png`). La pieza ganó un
  `estilo` propio en `tools/og.mjs` (52px / 24ch) porque a los 66px / 16ch
  de las demás iba en cuatro renglones con «derechos.» solo. Las otras cinco
  salieron byte a byte iguales.

El diferencial de los cuatro abogados salió del H1 pero sigue en la meta
description, en la sección de áreas y en la tira del equipo (el comentario de
`EquipoTira.tsx` que lo justificaba está actualizado).

Verificado **sobre el build nuevo** (ver la trampa de abajo): 191 chequeos,
contraste del hero cuadro por cuadro (H1 8,66:1, bajada 8,06:1, eyebrow
5,89:1; mejor que antes porque la bajada más corta apoya en zona más oscura)
y capturas en 1920 / 1366 / 1024 / 390: el H1 va en dos renglones en desktop y
tres en mobile, y el CTA queda sobre el pliegue en los cuatro anchos.

**Segunda tanda del mismo día (un commit más):**

- **Sección de áreas del home:** «Áreas de litigio» (era «Áreas de práctica»)
  con bajada «Experiencia especializada para cada desafío jurídico.» (era la
  de los cuatro abogados en cada causa). «Litigio» en minúscula, caja de
  oración como el resto. Los dos `aria-label` (footer y 404) y el `name` del
  JSON-LD acompañan para que el vocabulario sea uno solo. **El eyebrow de
  las landings pasó a «Área de litigio» en un tercer commit**: la clienta no
  lo marcó, pero Lautaro pidió que acompañe («supongo que no se dio
  cuenta»). Medido: el de /penal en mobile sigue en 4,40:1, igual que antes,
  porque el pixel que ata está debajo de «Área», que no cambió.
- **Panel de penal del home** (`resumen` en `penal.ts`, único lugar donde
  se muestra): «Defensa del imputado y representación activa de la
  víctima/denunciante en el proceso penal. Vista de causa urgente en el marco
  de una detención.» En su documento la segunda oración iba en cursiva; acá
  va en el mismo párrafo. Imputado, víctima y denunciante en minúscula.

Verificado sobre build nuevo: 191 chequeos, `npm run contraste` (278
bloques; el panel de penal da 7,39:1 en mobile y 10,10:1 en desktop) y
capturas de la sección en 1366 y 390.

**Pendiente que apareció midiendo, y NO es de hoy:** `npm run contraste`
marca dos bloques de `/penal` por debajo del mínimo, y **contra producción
dan exactamente lo mismo**, así que vienen de antes: el eyebrow «Área de
práctica» en mobile (11px, 4,40:1 sobre mínimo 4,5) y el H1 en desktop, que
oscila entre 2,97:1 y 3,07:1 según la corrida (el 26/8 daba 3,29). Es el hero
de /penal con `.lga-velo`: la palanca es el velo de las áreas o el eyebrow.
Conviene decidirlo cuando la clienta mande los cambios de esa página, porque
si cambia el copy del hero se mueve todo y hay que medir de nuevo.

**Cuarto commit del día: el hero de /familia.** Copy textual de la clienta:

- **H1:** «Abogadas especializadas en familia» (era «Abogados de familia:
  alimentos, régimen de comunicación y divorcio»). En femenino porque así lo
  mandó; «familia» en minúscula, como iba «de familia». **Las keywords
  salieron del H1** y siguen en title, description, keywords y casos: si Ads
  se resiente en esa landing, es por acá.
- **Entrada en tres párrafos:** «Cada conflicto familiar tiene una historia
  detrás…», «Cuando los alimentos dejan de pagarse…» y «Estudiamos cada caso
  en particular…». Sólo se agregaron una coma («…se vuelve un conflicto,
  contar con…») y el punto final que faltaba.
- Para eso `Area.entrada` (y la prop del Hero) ahora es `string |
  readonly string[]`: cada párrafo sale como su propio `<p data-hero-sub>`
  con `mt-5` entre ellos. El reveal los toma a todos porque usa `q()`, y el
  CSS de `js-anim` también. Las demás páginas siguen pasando un string.
- La OG de familia no se tocó: dice «Alimentos, régimen de comunicación y
  divorcio», que sigue siendo la idea de la página aunque ya no sea el H1.

Verificado sobre build nuevo: typecheck, lint, 191 chequeos, `npm run
contraste` (272 bloques; en /familia el peor es el H1 de desktop a 5,85:1 y
los párrafos van de 6,71:1 para arriba) y capturas en 1920 / 1366 / 390: el
CTA de WhatsApp queda sobre el pliegue en los tres (675 de 768 en 1366).

**Quinto commit del día: el panel de familia del home, y /familia
acompaña.** La clienta mandó la captura del panel del home con «Reemplazar
lo que dice y agregar». Lautaro pidió que la página individual acompañe en
lo que habla de lo mismo.

- **Panel (`resumen` de familia.ts):** «Régimen de alimentos, régimen de
  comunicación, cuidado personal de los hijos, restitución de menores y
  divorcio. Consulta sin cargo para régimen de alimentos.» Ella escribió
  «Régimen Alimentos» (sin «de»; en la línea siguiente sí lo puso), cada
  ítem con mayúscula y coma antes de «Divorcio»; se normalizó a enumeración
  con «y». **«Consulta SIN CARGO» iba en negrita y mayúsculas**: acá va en
  caja normal dentro del mismo párrafo gris. Si se quiere que el gancho
  resalte, es una clase en el panel, no copy. **Salió «plan de pago en el
  resto»** y no se repuso: lo dice la FAQ de /familia.
- **Los chips del panel no repiten lo que el resumen enumera**
  (`chipsDelPanel` en `AreasDestacadas`): si no, familia repetía tres.
  Familia muestra ahora Adopciones · Tutela · Violencia intrafamiliar.
  **Ojo con el alcance, que ya costó un commit de más:** la primera versión
  filtraba en cualquier panel cuyo texto nombrara un caso, y civil («Sucesiones,
  accidentes y reclamos…») perdió el chip de Sucesiones sin que nadie lo
  pidiera. Lautaro preguntó por qué y lo acotó: **sólo lo que pidió ella.**
  Hoy la regla actúa únicamente cuando el texto nombra dos o más casos; con
  uno solo, los chips quedan como siempre. Penal y civil no cambian.
- **`casos` de /familia:** los cinco de ella primero, con sus términos y
  en su orden («Régimen de alimentos» en vez de «Alimentos», «Cuidado
  personal de los hijos» en vez de «Cuidado personal», y **«Restitución de
  menores», que no existía**), y después Adopciones, Tutela, Violencia
  intrafamiliar y Rectificación de partidas. La meta description de /familia
  se alineó a la misma lista. La FAQ y el CTA de /familia ya decían que
  alimentos no se cobra: no se tocaron. La OG tampoco.

Verificado sobre build nuevo: typecheck, lint, 191 chequeos, `npm run
contraste` (272 bloques; el texto del panel 5,66:1 en mobile, chips por
encima de 6,8:1) y capturas de la grilla del home y de la lista de casos.

**Séptimo commit del día: «Cómo llegan nuestros clientes» en /familia.**
Es el bloque `comoLlega` de familia.ts, reescrito por la clienta: título
nuevo (era «Cómo llega la mayoría de nuestros clientes») y cuatro párrafos
en vez de tres, textuales. Lo único normalizado: «esperar NO siempre es una
solución» llevaba el NO en mayúsculas como énfasis y va en caja normal, como
todo el cuerpo. Penal y civil conservan su bloque y su título viejo: ella no
los tocó. Va sobre fondo claro, así que no hay contraste que medir; se
verificó con typecheck, lint, 191 chequeos y captura en 1366 y 390.

**Octavo commit del día: los pasos de «Las primeras 48 horas» en
/familia.** `primeras48` pasa de tres pasos a los cinco de la clienta:
Analizamos tu caso · Definimos estrategia · Te pedimos la documentación (el
que ya estaba) · Iniciamos actuaciones · Negociamos. Títulos en caja de
oración (venían en mayúsculas) y tres correcciones evidentes: «NEGOCIACIAMOS»,
«cuales», «asi». Salieron «Pedimos fecha de mediación» y «Te decimos qué
esperar».

**Pendiente de decisión, reportado a Lautaro:** el encabezado del bloque es
fijo para las tres áreas en `src/app/[area]/page.tsx` («Las primeras 48
horas» + «No es un plan a futuro: es lo que se hace el primer día»), y los
pasos 4 y 5 de ella (presentar la demanda, negociar y mediar) no son del
primer día. Ella no lo pidió, así que el encabezado no se tocó. Si se decide
cambiarlo sólo en familia, hace falta un título y una entrada por área
(campo nuevo en `Area`, con el fijo como valor por defecto).

**Noveno commit del día: el diferencial de /familia.** `diferencial` de
familia.ts, reescrito por la clienta, textual: «El tiempo también importa»
(era «La rapidez con la que se mueve el expediente») y tres párrafos nuevos.
El cierre pasó de «todas las semanas te llega una actualización» a «Durante
todo el proceso recibirás información sobre tu expediente», más general; la
actualización semanal sigue dicha en el home (meta description) y en
/estudio. Fondo claro; verificado con typecheck, lint, 191 chequeos y captura
en 1366 y 390.

**Décimo commit del día: la FAQ de /familia.** Cuatro respuestas con el
texto de la clienta: «¿Hay plan de pago?», «¿La primera consulta se cobra?»,
«¿Cuánto va a tardar en fijarse la audiencia?» (la pregunta se acortó como
la mandó: antes decía «…del régimen de comunicación») y «¿Los honorarios los
paga el otro progenitor?». La quinta, «¿Todo termina en juicio?», la mandó
idéntica a la que estaba. En su documento cada respuesta venía en dos
párrafos; van en uno porque `respuesta` es un string que también sale en el
JSON-LD de FAQPage. Normalizado: «NO» y «SON SIN CARGO» (énfasis en
mayúsculas) a caja normal, y la minúscula después de los dos puntos. Verificado con typecheck, lint, 191 chequeos (incluye que el JSON-LD
parsee) y captura del acordeón abierto en 1366.

**Undécimo commit del día: el CTA de /familia, y con él el horario del
sitio.** La clienta reescribió el bloque final de /familia:

- **Título y texto** (`cta` de familia.ts): «Contanos desde cuándo estás
  atravesando tu problema» y «Escribinos por WhatsApp. Si es un caso de
  alimentos, la primera consulta no tiene costo.» Tildes agregadas («cuándo»,
  «estás») y caja normal para «Alimentos» y «NO».
- **La línea chica al lado del botón** la escribió como «Lunes a viernes de
  10 a 17 h · Guardia PENAL 24/7». Esa línea es `estudio.horario`, que usan
  el CTA de TODAS las páginas, el header, el footer, /contacto, el 404 y el
  `openingHours` del JSON-LD. Se cambió en la fuente (`texto`, `schema`,
  `guardia` = «Guardia penal 24/7») y en las cuatro copias en prosa: la barra
  del home, la descripción de /contacto, la FAQ de /estudio y la OG de
  contacto (regenerada; las otras cinco salieron iguales).
- **⚠️ El horario pasó de 18 a 17 h en el sitio entero, y el cuestionario
  decía 18.** Puede ser un cambio real o un error de tipeo de ella: hay que
  confirmarlo. Si vuelve a 18, son `estudio.horario` más esos cuatro lugares
  (buscar «10 a 17»).

Verificado sobre build nuevo: typecheck, lint, 191 chequeos, `npm run
contraste` (el CTA va sobre foto) y captura del bloque en 1366 y 390.

**Duodécimo commit del día: el footer, y llegó el mail.** La clienta marcó
el footer y escribió lo que quiere ver:

- **Dirección con piso:** `direccion.piso` = «Piso 3º, Depto 18», campo
  nuevo en estudio.ts. Sale en el footer y en /contacto (línea gris entre la
  calle y la localidad) y en el `streetAddress` del JSON-LD. El 404 y el
  aviso legal siguen con la calle sola.
- **Modalidad:** «Atención presencial o por videollamada.» (era «Atendemos
  en el estudio y por videollamada.»). Ella escribió «Atención PRESENCIAL o
  por de VIDEOLLAMADA»: caja normal y sin el «de». Es `estudio.modalidad`,
  compartido: footer, /contacto, /estudio y el pie del hero de las áreas.
- **Logo de WhatsApp:** ella pidió «EL LOGO DE WhatsApp con el color de
  whats» junto al número del footer. Primero se puso ahí, en verde, y
  **Lautaro lo cambió en el commit siguiente: el footer queda como estaba
  (número dorado, sin logo) y en su lugar va el botón flotante de WhatsApp**
  —«así lo ven más directo»—, abajo a la derecha, logo oficial en blanco
  sobre el verde de la marca (#25D366). Vive en `CtaSticky`, que ya recibe
  el mensaje y el área de cada página (`ubicacion="flotante"` en la
  medición). Siempre visible, `z-[90]`, debajo de header, menú y preloader.
  **En todos los anchos** (commit 14): primero iba sólo de `md` para arriba
  por no apilarlo con la barra mobile, y Lautaro lo quiso también en el
  celular («la barra hay que buscarla, y abajo a la derecha por qué no»).
  En mobile mide 52px y, cuando la barra entra en pantalla (a los 400px de
  scroll), sube `offsetHeight + 12` para no quedar detrás; en desktop la
  barra es display:none, el offset es 0 y el globo no se mueve. La barra
  quedó como estaba, con sus dos botones. El logo es `IconoWhatsapp` en
  ContactoLinks.tsx: path de Simple Icons en `currentColor`. Blanco sobre
  ese verde da 1,9:1, inherente a los colores de WhatsApp; Lighthouse no lo
  audita.
- **El mail: `legalgroup.asociados1@gmail.com`.** Era el bloqueante 3.
  Con el valor real, `MailLink` deja de renderizar el texto plano y publica
  el `mailto:` en footer y /contacto, y el evento `mail` de medición
  empieza a existir. **PENDIENTES.md perdió el 3 y quedó renumerado: 13.**

El horario y la guardia de esa captura ya estaban hechos en el commit
anterior. Verificado sobre build nuevo: typecheck, lint, 191 chequeos (ya
sin ese `{{FALTA}}`), capturas del footer y de /contacto en 1366 y 390, y
el `mailto:` y el JSON-LD leídos del HTML servido. El footer es negro
plano, no lleva foto: no hay contraste que medir.

**Bug previo encontrado y arreglado en el mismo commit 14: la barra fija
de mobile NUNCA se mostró, en producción tampoco.** Salió al medir el globo:
`CtaSticky` escondía la barra con la clase `translate-y-[130%]`, que en
Tailwind v4 escribe la propiedad CSS `translate` (no `transform`). GSAP la
absorbe al primer toque como **píxeles en `y`** (96px), no como
`yPercent`, así que el tween a `yPercent: 0` no movía nada porque yPercent
ya era 0: `el._gsap` daba `yPercent 0, y 96.44px`, `top 866` en un
viewport de 844, con `aria-hidden=false` (React la creía visible). Al salir,
`yPercent: 130` la mandaba a 963: doblemente escondida. Arreglo: un
`gsap.set(el, { y: 0, yPercent: 130 })` antes de crear el ScrollTrigger; la
clase queda sólo para el primer paint sin JS. Las capturas anteriores que
mostraban la barra eran capturas de elemento que estampan los `fixed` en
cualquier lado (trampa ya anotada abajo), no prueba de que funcionara. Medido
después del arreglo: barra en pantalla a los 400px de scroll y el globo
subido 86px sobre ella. La regla general va en la sección 5.

**Commit 15, el último del día: civil, y el logo nuevo.** Lautaro avisó
que con esto se cierra la devolución.

- **Panel de civil del home** (`resumen`): «Sucesiones, accidentes de
  tránsito y reclamo ART. Mediamos. Negociamos. Resolvemos.» El remate venía
  en mayúsculas y subrayado; «reclamo ART» en singular es de ella. Como el
  texto nombra tres casos, los chips pasan a Daños y perjuicios · Reclamos a
  aseguradoras · Usucapión (la regla de familia, ahora con palabra entera
  para que «ART» no matchee «parte»; sin regex porque el heredoc pierde
  backslashes: letra = tiene mayúscula y minúscula distintas).
- **Título de la lista de casos de /civil:** «Casos que trabajamos en
  Derecho Civil». Campo nuevo opcional `casosTitulo` en `Area`; sin él,
  sigue «Qué casos tomamos en <área>» (penal y familia).
- **Pasos de «Las primeras 48 horas» de /civil:** Analizamos tu causa ·
  Definimos estrategia de trabajo y honorarios · Solicitamos mediación,
  textuales; «TU» y «Juicio Civil» a caja normal.
- **El logo.** El documento decía «poner logo de Instagram» y Lautaro dejó el
  PNG (1500×1500, transparente) en la raíz del repo; quedó en
  `_material/logo-nuevo-instagram.png`, que no se versiona. Comparado con
  el original: **misma idea, otra geometría** —hexágono más apaisado, banda
  dorada casi el doble de ancha y un trapecio (alta a la izquierda, corta a
  la derecha), dos costuras transparentes de ~12px entre piezas— y **otras
  letras**: más finas, cada una centrada en su panel, y la A sin travesaño
  (una Λ). El texto «LEGAL GROUP · ABOGADOS» viene en negro sólo porque el
  PNG es para fondo claro; en el sitio sigue siendo tipografía (General
  Sans), como antes. Cómo se pasó al sitio: las piezas son polígonos medidos
  en el PNG (vértices por columnas y filas) y **las letras son huecos
  transparentes en el PNG**, no blanco: se enmascararon con un flood fill del
  exterior y se trazaron con potrace (en un directorio aparte, porque
  `npm i --no-save` en el proyecto poda puppeteer y sharp). Escala 192 u =
  524 px, banda apoyada en y = 272 como estaba. Cambió el viewBox de la marca
  (`-4 67 248 211`), el del preloader (`-4 67 248 321`) y los números de
  sus clips (letras y 210 → 148 alto 62; oro y 68 alto 210), y el alto del
  logo en las OG (126×107). Las seis OG se regeneraron. `og.mjs` sigue
  leyendo las letras de Logo.tsx por regex: no cambiar el formato de
  `LGA_LETRAS`. **Pendiente de mirar en vivo:** el preloader con el
  emblema nuevo (una vez por sesión) y el logo del header, que ahora es más
  ancho que alto.

**Commit 16: la firma del logo en su serif.** Al ver el emblema nuevo al
lado de «LEGAL GROUP · ABOGADOS» en General Sans bold, Lautaro marcó que la
fuente del logo «no tiene nada que ver» con la de al lado. La firma del logo
es una Garamond clásica muy espaciada; comparada con Cormorant Garamond en
500, 600 y 700 (render en Chrome junto al recorte del PNG), **la 600 coincide**
en dibujo y peso. Cómo quedó:

- `public/fonts/cormorant-garamond-600-marca.woff2`: Cormorant Garamond
  600 (Fontsource, OFL) **recortada con subset-font a las once letras de la
  firma** (A B D E G L O P R S U): 2 KB. Sólo sirve para esas dos palabras;
  cualquier otro texto en esa fuente cae al fallback.
- `src/lib/fonts.ts`: `cormorantMarca` con next/font, variable
  `--font-cormorant-marca`, `display: 'block'` (2 KB, no hay FOUT que
  valga). En el tema, `--font-marca` → utilidad `font-marca`. **No es
  tipografía del sitio**: Cormorant se descartó para eso por «plantilla»; acá
  es la marca.
- Header (`LogoHeader`): «Legal Group» a 1.02rem / 600 / tracking 0.2em y
  «Abogados» a 0.6rem / tracking 0.42em, más grandes que con General Sans
  porque la altura de mayúsculas de Cormorant es menor. Preloader: la firma
  a 24 y 13px en `--font-marca`. OG: `.marca` con `@font-face` propio
  (21 / 12px), las seis regeneradas.
- Lautaro ofreció invertir la firma en Photoshop para tener el texto en
  blanco: no hizo falta, la firma es texto y toma el color del header.

Verificado sobre build nuevo: typecheck, lint, 191 chequeos, capturas del
header en 1366 y 390 sobre el hero y sobre blanco (familia computada
`cormorantMarca`, 600), cuadro del preloader con la firma y la OG del home.

**Commit 17: la firma es el trazo exacto del logo, Cormorant afuera.**
Canva detectó la fuente del logo como **The Seasons**, propia de Canva y sin
licencia para la web: no se puede alojar. Lautaro exportó la firma como SVG
desde Canva (`_material/logo-firma-canva.svg`; el «SVG 2» es un raster
envuelto y no sirve). Canva convierte el texto en trazos, pero como el texto
tenía un efecto, cada glifo vino como un anillo fino: cada borde de letra
como par de contornos a 0,45 unidades, y los contadores (O, R, P, B, D, A)
con su propio par. Se reconstruyeron las letras sólidas tomando el contorno
mayor de cada par, con `evenodd` para los contadores, y se optimizaron con
svgo a un decimal: 6 KB para 18 glifos. Viven en `LGA_FIRMA` (Logo.tsx) y
se usan en:

- **Header** (`LogoHeader`): SVG inline con los glifos en `currentColor`,
  «LEGAL GROUP» en ink/blanco y «ABOGADOS» en dorado, alineadas a la
  izquierda y con 22 unidades entre líneas (en el logo van centradas con la
  regla en el medio). El nombre accesible del link lo pone un `sr-only`:
  la firma ya no es texto.
- **Preloader:** los mismos glifos, blancos, a escala 0,5311 (la firma mide
  320 unidades, más ancha que el emblema de 192, como en el logo); la regla
  y el rombo bajaron a y 318,5 y el viewBox se ensanchó a `-44 67 328 289`
  (ancho del lockup `min(60vw, 19.8rem)`). El stagger va por `path`.
- **OG:** `og.mjs` lee los dos arrays de Logo.tsx por regex (10 + 8 glifos,
  corta con error si no) y arma el mismo SVG del header.

Cormorant Garamond salió entera (fonts.ts, layout, tema, el woff2 y el
`@font-face` de og.mjs): duró un commit como sustituto. Verificado sobre
build nuevo: typecheck, lint, 191 chequeos, capturas del header en 1366 y
390 sobre el hero y sobre blanco, cuadro del preloader y las seis OG.

**Trampa nueva, y me la comí entera:** `npm run check` (`--auto`) **no
construye**, levanta el `.next` que haya en disco. Corrí los 191 chequeos y el
contraste contra el build del 25/8 sin notarlo, porque los chequeos son
estructurales y pasan igual; lo delató la barra de credibilidad con los
valores viejos. **Siempre `npm run build` antes**, y mirar `.next/BUILD_ID`
si hay dudas. Segunda: `taskkill /PID` desde Git Bash necesita
`MSYS_NO_PATHCONV=1`, si no `/PID` llega como `C:/Program Files/Git/PID`. Y
para contar renglones del H1 no sirve `Range.getClientRects()`: las cajas de
palabras del reveal dan un rect por palabra y el número no significa nada.
Va captura y ojo.

**Cómo se publica mientras la cuenta de GitHub siga marcada** (desde el 7/9;
expediente en `CUENTA-GITHUB-MARCADA.md` del repo del sitio personal): el push
a `main` **no dispara deploys**. Va, desde este directorio, que ya está
linkeado (`.vercel/project.json`):

```
npx vercel deploy --prod --scope lautaro-mendez-s-projects
```

No hay `.vercelignore`, así que rige el `.gitignore` y `_material/` no sube.
Pushear a `main` sigue siendo normal, sólo que no publica.

---

## 1 · Antes que nada: lo que NO está en el repo

`_material/` está en el `.gitignore` **a propósito** — el repo es público y ahí
adentro está el cuestionario del cliente con sus respuestas. Si clonás en otra
máquina, esa carpeta **no viene**. Copiala a mano:

```
_material/
├── Contenido web - Estudio Juridico Florencia Lujan.pdf   ← el cuestionario, fuente de TODO el copy
├── datos-abogados-lujan.png                               ← bios de Aldo y Florencia (NO trae matrículas)
├── logo-original.jpg                                      ← el logo del que salió la paleta y la geometría
├── hero-nuevo.mp4                                         ← el video de Puerto Madero, ORIGINAL sin comprimir
├── logo-nuevo-instagram.png                               ← el logo nuevo (24/9/2026), fuente del isologo actual
├── logo-firma-canva.svg                                   ← la firma exportada de Canva (The Seasons), fuente de LGA_FIRMA
└── logo-firma-canva-2-raster.svg                          ← segunda exportación, raster envuelto: no sirve
```

**El más importante es `hero-nuevo.mp4`.** Lo hiciste vos y es irreemplazable:
en el repo sólo está la versión ya recortada y comprimida (378 KB). Si querés
volver a recortarlo distinto, necesitás el original.

`.env.local` tampoco viaja. Se genera con `cp .env.example .env.local`.

---

## 2 · Arranque en la máquina nueva

```bash
git clone https://github.com/lautaromendezar-cmd/lga.git
cd lga
npm install
cp .env.example .env.local
npm run dev
```

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción |
| `npm run typecheck` / `npm run lint` | TypeScript / ESLint |
| `npm run check` | **191 chequeos sobre el HTML servido** (levanta el build en el puerto 3210) |
| `npm run contraste` | Contraste de las secciones oscuras con foto (necesita el server en 3210) |
| `npm run og` | Regenera las 6 imágenes Open Graph (necesita Chrome) |

Las dos herramientas de contraste (`tools/contraste.mjs` y
`tools/contraste-secciones.mjs`) necesitan dos paquetes que **no** son
dependencias del proyecto:

```bash
npm i --no-save puppeteer-core sharp
```

Si Chrome no está en la ruta habitual, definí `CHROME_PATH`.

---

## 3 · Qué está hecho

### El sitio

Nueve páginas, todas prerenderizadas: home, `/penal`, `/familia`, `/civil`,
`/previsional` (apagada), `/estudio`, `/contacto`, `/aviso-legal` y un 404.

Next 15 (App Router) + Tailwind 4 + TypeScript estricto + GSAP/`@gsap/react` +
Lenis. Sin backend: todo el contacto va a WhatsApp.

**Cada área es una landing autónoma de Google Ads**, con su H1, title, meta
description, keywords y mensaje de WhatsApp propios. Ninguna repite metadata de
otra — si dos landings comparten metadata compiten entre ellas. Hay un chequeo
automático que lo verifica.

**Todo el copy vive en `src/data/`.** Los componentes no tienen texto
hardcodeado. Agregar un área nueva es agregar un archivo ahí y sumarlo al
registro: la ruta, el menú, el footer, el sitemap y el JSON-LD salen solos.

### Diseño

- **Tipografía: General Sans (títulos y UI) + Krub (cuerpo).** Las dos
  self-hosted en `/public/fonts`, sin Google Fonts por CDN. **La firma del
  logo («LEGAL GROUP · ABOGADOS») no es texto:** son los trazos exactos de
  The Seasons exportados de Canva, en `LGA_FIRMA` (24/9/2026, commit 17). General Sans es
  variable: un archivo cubre 200-700. Historia completa: Cormorant Garamond
  leía como plantilla → Inter era la default de media web → Archivo
  semi-expandida no convenció ("no me gusta el estilo y me parece enorme") →
  Satoshi aguantó un día → Lautaro pidió **Aeonik** (25/8), que es paga
  (CoType Foundry, el trial no permite producción), y eligió **General Sans**
  como la alternativa gratuita más parecida, misma fundición y licencia que
  Satoshi (Fontshare, ITF FFL). La regla del par sigue: lo que se *lee* de
  corrido va en Krub, lo que se *usa* (botón, rótulo, navegación) va en
  General Sans. Ojo: es más ancha que Satoshi, el H1 del hero pasó a 20ch por
  esto. Las OG se regeneran con `npm run og` (ya salen con la fuente nueva).

  > Si volvés a tocar la tipografía, actualizá también la tanda 3 de más
  > abajo, que cuenta la historia hasta Satoshi.
- **Paleta del logo real**, con los contrastes calculados. Hay **tres dorados**
  porque `#C8973F` da 2,5:1 sobre blanco y no sirve como color de texto.
- **El isologo son paths SVG**, no texto. Antes dependía de la fuente del sitio,
  o sea que cambiar la tipografía cambiaba el logo del cliente.
- **Preloader** con el isologo, ~1,4 s (era 2,15 s; se acortó porque era el
  techo del Speed Index mobile), una vez por sesión.
- **Pase de diseño con la skill `design-taste-frontend` (24/8/2026):** se sacó
  el cursor custom (hostil a a11y/perf y fuera de tono para el rubro), se
  eliminó la numeración editorial de secciones (01/02/03, los `01 / 03` de las
  tarjetas y el `— Área` de los paneles: el rombo dorado quedó como único
  marcador), "Cómo trabajamos" pasó de tres tarjetas iguales a lista vertical,
  y la entrada del hero bajó de ~30 a ~23 palabras. Cero em-dashes en texto
  visible (salvo el guion de dato pendiente, que es deliberado).
- **Pase de pulido con `redesign-existing-projects` (mismo día):** Inter →
  Archivo semi-expandida (ver Tipografía), H1 del home a escala display (prop
  `grande` del Hero; los H1 de área quedan en h1 porque llevan la keyword y son
  largos), trama de puntos clara (`.lga-trama-clara`) en las secciones bone
  (credibilidad, equipo, caso), feedback táctil `active:translate-y-[1px]` en
  los botones, y el menú mobile perdió su numeración 01/02 (rombo dorado en su
  lugar).
- **Overhaul visual, tanda 1 (mismo día):** el pin horizontal de áreas
  (AreasPin, GSAP) se eliminó por pedido de Lautaro ("horrible, enorme, mucho
  negro y pocas palabras") y lo reemplaza `AreasDestacadas`: grilla asimétrica
  en una vista, penal como panel grande (guardia + caso publicado), Server
  Component sin GSAP. "Cómo trabajamos" en el home pasó a split con encabezado
  sticky y honorarios como panel bone. La barra de credibilidad destaca la
  guardia (flag `destacada` en los datos).
- **Overhaul visual, tanda 5 — páginas internas (mismo día):** las áreas y
  /estudio ahora usan los patrones aprobados del home. "Las primeras 48 horas"
  dejó las tres tarjetas iguales: split con encabezado sticky y pasos en lista
  vertical (igual que "Cómo trabajamos"). El diferencial pasó a columna angosta
  (`lga-container-narrow`), que era el tercer split idéntico de la página. La
  FAQ de área va en dos columnas alineadas y su `border-t` sólo aparece cuando
  no hay bloque de caso antes. En /estudio, "Cómo trabajamos" usa el split
  sticky con honorarios como panel. /contacto quedó como estaba (sus grillas
  con celdas ya funcionan).
- **Overhaul visual, tanda 4 — más correcciones de Lautaro (mismo día):** los
  **rombos decorativos se eliminaron de todo el sitio** ("me parecen muy IA");
  el único rombo que queda es el del isologo, que es del logo real. En los
  paneles de áreas quedó la línea dorada fina; en listas y tarjetas, texto sin
  marcador. La **trama de puntos clara se eliminó** ("esa textura cuadriculada
  me molesta"): las secciones grises van en color plano y `.lga-trama` queda
  sólo sobre negro. La **FAQ del home pasó a dos columnas alineadas** (título
  a la izquierda de las preguntas, no flotando encima).
- **Overhaul visual, tanda 3 — correcciones de Lautaro sobre la 2 (mismo
  día):** Archivo no convenció ("no me gusta el estilo y me parece enorme") →
  **Satoshi variable** (self-hosted, `public/fonts/satoshi-var.woff2`,
  licencia Fontshare) y las escalas grandes se revirtieron (hero y CTA final a
  su tamaño). Las 4 tarjetas de credibilidad ("feas") son ahora una **tira de
  una línea** con rombos y etiquetas sr-only. El **marquee de fueros se
  eliminó del sitio** ("no tiene nada que ver con este tipo de web").
  `bone` dejó de ser crema: es **gris neutro #f4f4f5** (el token conserva el
  nombre), `line` acompañó (#e4e4e7), y el home alterna blanco/gris a
  propósito (áreas y equipo en blanco; cómo trabajamos y caso en gris con
  borde) para que las secciones no se fundan. Las texturas de los paneles de
  áreas se ven más (opacity 60, capa más suelta arriba). La línea suelta antes
  de la FAQ era su border-t: eliminado.
- **Overhaul visual, tanda 2 (mismo día):** el panel de fotos del equipo lleva
  un marco dorado desfasado detrás (sólo desktop) y la lista de nombres cambió
  el numeral por el rombo (dorado en el activo); la FAQ del home corre
  desplazada a la derecha (`lg:ml-[38%]`, el hueco es a propósito); el título
  del CTA final subió a escala h1. Pendiente si se quiere seguir: BloqueCaso y
  el footer quedaron sin tocar a propósito (están bien), y falta mirar las
  páginas internas con los mismos criterios.
- **Video de Puerto Madero** en el hero del home, con capa pareja al 75%.
- **Fotografía en todas las secciones oscuras (24/8/2026, último cambio).** Las
  seis texturas anteriores eran primeros planos de material pedidos "oscuros y
  de bajo detalle", con luminancia media de 0,011 a 0,060: no se veían, y
  encima llevaban opacidad 55-70 más una capa pareja de ink al 55-75%. Lautaro:
  *"termina siendo negro"*. Se reemplazaron por naturaleza muerta del oficio
  (expedientes, carpetas, lapicera sobre pliego, escritorio) y **la capa pareja
  pasó a velo direccional**: la imagen va a opacidad plena y se tapa sólo donde
  apoya el texto. Además pusieron foto dos bloques que eran negro liso, la
  cabecera de `/aviso-legal` y el 404. El footer quedó en negro plano a pedido.
  El detalle, los prompts y las mediciones están en
  `public/images/generated/MANIFEST.md`; los números de los velos, en
  `.lga-velo`, `.lga-velo-lateral` y `.lga-velo-denso` de `globals.css`.
  **Ninguna imagen tiene personas ni muestra el edificio del estudio**, y ninguna
  tiene texto legible: un documento escrito por IA son garabatos.
- **El home se acortó un 23%** (25/8/2026): medía 7,8 pantallas en desktop y
  10,7 en mobile, y quedó en 6,0 y 8,4. Salió "Cómo trabajamos" con su panel de
  honorarios —estaba idéntica en /estudio, mismo componente y mismo copy, y
  encima la FAQ del propio home ya contesta los tres pasos y el precio— y el
  equipo pasó de fotos con hover a una tira de cuatro nombres que enlazan a su
  ficha en /estudio. `EquipoHover` se eliminó; lo reemplaza `EquipoTira`, que
  es Server Component y no arrastra GSAP. Se evaluaron y **no** se tocaron el
  caso real de penal ni la FAQ (la FAQ lleva el JSON-LD que puede salir como
  resultado enriquecido). Ojo con el ritmo de fondos: sin la sección gris de
  "Cómo trabajamos" el equipo tuvo que quedar en blanco con filete, porque en
  gris se fundía con el bloque del caso, que también es gris.
- **El menú superior va agrupado a la derecha** (25/8/2026, misma referencia):
  el logotipo solo a la izquierda y la nav pegada al botón de WhatsApp, en vez
  de la nav centrada con el botón suelto en la punta.
- **El hero del home tiene un solo CTA**, el de áreas, en dorado. El de
  WhatsApp se sacó por redundante: el header ya lleva uno fijo. **En las páginas
  de área no se toca**: ahí el WhatsApp sobre el pliegue es la campaña entera.
- **La trama de puntos se fue del hero.** Sobre el video se veía la cuadrícula
  y no el agua. Sigue en el bloque de CTA, los paneles de áreas, el 404 y el
  footer. Y el velo del video bajó de 75% a **64%** — el mínimo con margen: a
  58% la bajada da 4,49:1 y no pasa. Si se quiere mucho más liviano, la palanca
  es el color de la bajada, no la capa (está explicado en el componente).
- **El pie del hero va en dos columnas** (25/8/2026, sobre una referencia que
  pasó Lautaro, el hero de Oris Maritime): la bajada a la izquierda y las
  acciones lejos, a la derecha, apoyadas en la misma línea de base. Antes iba
  todo apilado en una columna angosta y la mitad derecha quedaba muerta. Se
  parte recién en `xl` porque los dos botones de área miden ~570px y a 1024 le
  quedarían 300 a la bajada. De paso el hero bajó de alto y el CTA volvió a
  quedar sobre el pliegue en 1366x768, donde estaba cortado. **El pie de
  cobertura va FUERA de la fila**: adentro de la columna izquierda empujaba los
  botones debajo de él en mobile.
- El **eyebrow de los heros es blanco**, no dorado. El dorado a 11px exige 4,5:1,
  o sea fondo por debajo de 0,038 de luminancia, y el eyebrow queda arriba del
  bloque de texto, justo donde el velo tiene que aflojar para que se vea la foto.
  Ya era blanco en el home por lo mismo; ahora lo es en todos. La línea dorada al
  lado sigue dorada.

### Verificación

- `npm run check` → **191 chequeos** sobre el HTML servido: un solo H1 por
  página, jerarquía de encabezados, canonicals, `noindex` donde corresponde,
  JSON-LD que parsee, `alt` en todas las imágenes, que ningún `{{FALTA}}` llegue
  a una página publicada, y que el contenido esté en el HTML del servidor sin
  depender del JS.
- `tools/contraste.mjs` → contraste del hero del home **cuadro por cuadro del
  video**.
- `npm run contraste` (`tools/contraste-secciones.mjs`) → **256 bloques de texto
  sobre foto**, en las nueve páginas y en dos anchos, recorriendo todo el
  desplazamiento del parallax. Esconde el texto, saca captura y busca el pixel
  más claro debajo de cada renglón: el peor caso, no el promedio. Peor caso
  actual **4,79:1** contra un mínimo de 3. Es obligatorio correrlo si se toca un
  velo, una imagen de fondo o un color de texto sobre oscuro.
- Lighthouse mobile (mediana de 3): **95 / 100 / 100 / 100**. Desktop: 98.

---

## 4 · Qué falta

### Bloqueante — sin esto no se publica

1. **Verificar el número de WhatsApp.** El cuestionario dice `113-019-4545` y
   quedó como `wa.me/5491130194545`. Si el prefijo está mal, los quince CTA del
   sitio caen en la nada y Ads paga clicks que no llegan.
   → `src/data/estudio.ts`
2. **Las cuatro matrículas y el colegio.** Ojo: la captura
   `datos-abogados-lujan.png` **no las trae**, sólo bios y especialidades.
   → `src/data/equipo.ts`
~~3. Mail de contacto~~ → **llegó el 24/9/2026**: `legalgroup.asociados1@gmail.com`.

El detalle completo, con los trece pendientes ordenados por prioridad, está en
[`PENDIENTES.md`](./PENDIENTES.md).

### Decisiones tuyas, ya analizadas

| Tema | Situación | Palanca |
| --- | --- | --- |
| **Video en mobile** | Quedó panorámico (2,15:1): en vertical se ve el **21% central** y no se reconoce nada | No cargarlo en mobile y usar un recorte vertical propio (lo recomendado), o una segunda versión 9:16 |
| **Eyebrow del hero** | Pasó de dorado a **blanco**: con capa pareja el dorado daba 2,80:1 | Volver al dorado subiendo la capa al 84% — pero eso es casi el negro que pediste sacar |
| **Accesibilidad del logo** | El link del header falla `label-content-name-mismatch` (auditoría **sin peso**, el 100 de Lighthouse está intacto). Molesta a quien navega por voz | Dos líneas |

### Infraestructura

- **`NEXT_PUBLIC_SITE_URL` en Vercel: o le ponés un valor real o borrala.**
  Crearla vacía ya volteó un deploy (ver abajo). Hoy no está seteada y el sitio
  usa el host de Vercel, que es lo correcto mientras no haya dominio.
- Falta el contenedor de **GTM** (`NEXT_PUBLIC_GTM_ID`). Sin él no se mide nada.
- Falta definir el **dominio** y cargar el sitemap en Search Console.
- **Deployment Protection**: revisá que esté desactivada antes de pasarle el link
  al cliente o apuntar Ads. Una landing detrás del login de Vercel no sirve.

---

## 5 · Trampas que ya nos comimos

No las repitas.

**Una variable de entorno vacía voltea el build.** `??` sólo cae al valor por
defecto con `undefined`; si existe vacía devuelve `''` y `new URL('')` mata el
build en `/_not-found` con un error que no nombra ni la variable ni el archivo.
La pista es `input: ''`. Ya está blindado en `src/lib/site-url.ts`.

**En Windows, `proc.kill()` no mata `next start`.** Mata el `npx`, no el `next`
que cuelga de él: queda un server zombi sirviendo el build viejo y el verificador
reporta fallos que ya arreglaste. Va `taskkill /T`. Síntoma: el build dice
"Compiled in 1.8s" (cacheado) y salen los mismos errores de antes.

**No uses el puerto 3000**: suele estar ocupado por el preview de otro proyecto.
`npm run check` usa el 3210.

**`npm run check` puede fallar en frío** con "No levantó el servidor en el
puerto 3210" si el build no está cacheado (la primera vez en una máquina
nueva). Corré `npm run build` primero, o simplemente reintentá.

**El preloader se llevaba el LCP.** Revelar el hero con `opacity: 0 → 1` después
del preloader ata el LCP al preloader: un elemento transparente no cuenta como
pintado. Daba 2608 ms. Se arregló revelando **sólo con `transform`** → 328 ms.
El H1 puede seguir con opacidad porque sus palabras van dentro de cajas con
`overflow: hidden`.

**El contraste sobre video se mide en TODOS los cuadros del loop.** Un cuadro
daba 4,62:1 (pasaba) y otro del mismo loop 4,45:1 (no pasaba). Para eso está
`tools/contraste.mjs`.

**Chrome headless puede reportar `prefers-reduced-motion: reduce` por defecto**
(pasa en la PC de escritorio). `HeroVideo` respeta la preferencia y no monta el
video, así que `contraste.mjs` decía "no hay video" y medía sólo el póster, un
falso OK silencioso. El script ya emula la preferencia neutra con
`emulateMediaFeatures`; cualquier otra herramienta de captura que necesite ver
animaciones o el video tiene que hacer lo mismo.

**`clip-path` sobre un elemento que ya tiene `transform`** se interpreta en las
coordenadas transformadas. Rompió el reveal de las letras del logo al pasarlas a
paths. Va en un `<g>` que envuelva.

**Lighthouse remoto tiene muchísimo ruido:** tres corridas seguidas dieron 95,
85 y 95. Siempre mediana de 3.

**Un `translate-*` de Tailwind v4 sobre un elemento que GSAP anima con
`yPercent` deja el elemento clavado.** Tailwind v4 escribe la propiedad CSS
`translate`, GSAP la absorbe como píxeles en `y` y el tween de `yPercent`
anima otra cosa: la barra mobile estuvo un mes sin mostrarse por esto. Si un
elemento lo anima GSAP, su estado inicial lo fija GSAP (`gsap.set`), y la clase
queda sólo para el primer paint. Para diagnosticarlo: `el._gsap` en la consola
muestra `y` e `yPercent` por separado.

**Una captura de página completa estampa los elementos `position: fixed` sobre
el documento.** El header y la barra sticky de mobile —las dos con botón
dorado— quedaban pintados en medio del hero, y el medidor de contraste los leía
como fondo: daba luminancia 0,348 debajo de textos que en realidad apoyan sobre
negro. 0,348 es exactamente el valor de `#c8973f`, y por ahí se descubrió.
`contraste-secciones.mjs` los esconde antes de capturar.

**Medir el contraste con la caja del elemento no sirve.** Un `<p>` de bloque con
tres palabras ocupa igual todo el ancho del contenedor, así que su caja se come
la mitad iluminada de la foto donde no hay una sola letra: medido así, cada
eyebrow del sitio daba 1,03:1 y era mentira. Va con `Range.getClientRects()`,
que devuelve una caja por renglón ajustada a los glifos.

**El parallax hace que medir un solo estado dé un número al azar.** El fondo de
los heros se mueve de yPercent 0 a 16 con el scroll: debajo de una misma palabra
puede pasar cualquier franja de ese recorrido. Dos corridas seguidas del medidor
dieron 3,05:1 y 3,92:1 para el mismo bloque. Hay que recorrer el desplazamiento
entero, igual que `contraste.mjs` recorre los cuadros del video.

**Un ScrollTrigger con `end: 'max'` se apaga en el último pixel de scroll.**
Está activo mientras `scroll >= start && scroll < end`, así que al llegar al
fondo del todo deja de estarlo. El header volvía a transparente justo ahí y
quedaba encimado con el bloque de CTA. Medido en /penal: a 4953px blanco, a
5153px (el máximo) transparente. Va `end: () => ScrollTrigger.maxScroll(window)
+ 1` con `invalidateOnRefresh`.

**El `min-h` del panel grande de áreas no controla nada.** Con `row-span-2` su
alto sale de los dos paneles chicos más el gap, y los chicos salen de su propio
contenido. Para darle aire a la foto hay que subirle el mínimo a los CHICOS por
encima de su alto natural; tocar el grande no hace absolutamente nada.

**`.env*.local` en el `.gitignore` es muy angosto** — no cubre `.env.local.bak`
ni ningún otro sufijo, y una copia se coló en un commit. Hoy es `.env*` con
`!.env.example`.

---

## 6 · Reglas del proyecto que conviene no romper

- **No se inventa nada.** Lo que el cliente no contestó es `{{FALTA: ...}}`, se
  ve resaltado en desarrollo y sale como un guion discreto en producción. No hay
  ni un testimonio, ni un caso de éxito, ni una matrícula estimada.
- **Nada de promesas de resultado.** La publicidad de abogados está regulada.
- **Las imágenes generadas no llevan personas ni el edificio del estudio.** Las
  únicas caras del sitio son las fotos reales del equipo.
- **El contenido nunca se oculta desde el CSS base.** Lo oculta la clase
  `js-anim`, que pone un script inline en el `<head>`, y ese mismo script tiene
  un respaldo a los 3,5 s si React nunca montó. El respaldo no puede vivir
  adentro del JS que puede no correr.
- **El área previsional está apagada** (`publicada: false`): fuera del menú, del
  sitemap, bloqueada en robots y con `noindex`. El cliente no contestó ni un
  campo. Se enciende cambiando el flag.
