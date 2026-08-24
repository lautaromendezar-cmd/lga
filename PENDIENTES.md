# Pendientes

Lo que falta para que el sitio salga a producción, ordenado por prioridad.

Todo lo marcado en el código como `{{FALTA: ...}}` está acá. En desarrollo esos
marcadores se ven resaltados en dorado; en producción se muestran como un guion
discreto, así que **no se le rompe nada al visitante**, pero tampoco se inventa
un dato.

Nada de esta lista se completó por nuestra cuenta: no hay matrículas estimadas,
ni testimonios, ni casos de éxito redactados a partir de suposiciones.

---

## Bloqueantes — sin esto no conviene publicar

### 1. Verificar el número de WhatsApp

El cuestionario dice `113-019-4545`. En el sitio quedó como
`+54 9 11 3019-4545` → `https://wa.me/5491130194545`.

**Hay que confirmarlo con el estudio antes de publicar.** Si el prefijo está mal,
los quince links de contacto del sitio caen en la nada y la campaña de Ads paga
clicks que no llegan a ningún lado. Es el punto más caro de la lista y el más
barato de chequear: se manda un mensaje al link y listo.

**Dónde se cambia:** `src/data/estudio.ts` → `contacto.whatsapp` y
`contacto.whatsappE164`.

### 2. Matrículas y colegio de los cuatro profesionales

La captura `datos-abogados-lujan` que se pasó como fuente **no trae matrículas**:
trae las bios y las especialidades del sitio anterior. Ningún profesional tiene
tomo, folio ni colegio cargado.

La publicidad de servicios jurídicos está regulada y la matrícula es un dato que
corresponde publicar, así que esto no es cosmético.

- Dr. Aldo Luján — `{{FALTA: matrícula, tomo y folio}}` + `{{FALTA: colegio}}`
- Dra. Florencia Luján — `{{FALTA: matrícula, tomo y folio}}` + `{{FALTA: colegio}}`
- Dra. Natalia Moreno — `{{FALTA: matrícula, tomo y folio}}` + `{{FALTA: colegio}}`
- Dra. Daniela Barraza — `{{FALTA: matrícula, tomo y folio}}` + `{{FALTA: colegio}}`

**Dónde se cambia:** `src/data/equipo.ts` → `matricula` y `colegio` de cada uno.

### 3. Mail de contacto

El cuestionario dejó el campo en blanco.

Mientras no esté, el mail no se muestra como link (no se publica un `mailto:`
roto) y el evento de medición `mail` nunca se dispara.

**Dónde se cambia:** `src/data/estudio.ts` → `contacto.mail`.

---

## Importantes — el sitio funciona, pero le falta

### 4. Contenido del área previsional

**El cliente no completó esta sección del cuestionario.** Ni un solo campo.

El cuestionario ofrecía jubilaciones, reajuste de haberes, moratorias, pensiones
y trámites de ANSES como opciones sugeridas, pero no marcó ninguna, así que no se
publicaron.

La página existe en `/previsional` con la plantilla completa, pero está apagada:
fuera del menú, fuera del sitemap, bloqueada en `robots.txt` y con `noindex`.

Hace falta:

- Qué casos toman concretamente y cuáles no.
- Cómo llega la persona que consulta por previsional.
- Las dos o tres dudas que se repiten, con las palabras del cliente.
- Qué se hace en las primeras 48 horas.
- Qué los diferencia de otro estudio en esta área.
- Cuánto suele tardar un trámite típico.

**Para encenderla:** completar `src/data/areas/previsional.ts` y poner
`publicada: true`. El menú, el sitemap y el JSON-LD se actualizan solos.

### 5. Reseña profesional de Moreno y Barraza

De la Dra. Natalia Moreno y de la Dra. Daniela Barraza sólo tenemos el nombre.
No hay bio ni especialidad, así que sus fichas en `/estudio` están a medias
mientras las de los Luján están completas, y se nota.

Con dos o tres líneas de cada una alcanza: formación, de qué área se ocupa dentro
del estudio, y algún dato que las distinga.

**Dónde se cambia:** `src/data/equipo.ts` → `bio` y `especialidades`.

### 6. Foto de la Dra. Daniela Barraza

Es la única de los cuatro sin foto. Mientras tanto se muestra un bloque con sus
iniciales, que no rompe la grilla pero se ve como lo que es: un lugar vacío.

Ideal que sea con el mismo criterio que las otras tres (plano medio, fondo de
oficina, orientación vertical).

**Dónde se cambia:** dejar el archivo en `public/images/equipo/` y apuntar `foto`
en `src/data/equipo.ts`.

### 7. Ficha de Google Business

El estudio no tiene. Es lo más importante que falta para búsquedas locales del
tipo "abogado penalista cerca mío" o "estudio jurídico Puerto Madero", y además
es gratis.

El módulo de mapa en `/contacto` ya está preparado y avisa que la ficha no existe
todavía, en lugar de mostrar un embed roto.

Cuando exista:

1. Cargar el link en `src/data/estudio.ts` → `direccion.mapa`.
2. Sumar el embed al bloque de mapa en `src/app/contacto/page.tsx`.
3. Agregar las coordenadas al JSON-LD (`geo`) en `src/lib/jsonld.ts`.

### 8. Casos reales de familia y civil

El cuestionario tiene el caso de penal (el chico detenido por el allanamiento mal
hecho) y está publicado. Los de familia y civil quedaron en blanco.

Los bloques están preparados y simplemente **no se renderizan** mientras el dato
sea `null`. No hay ningún caso inventado en el sitio.

Cuando el estudio pase uno, contarlo sin nombres ni datos identificables, igual
que el de penal.

**Dónde se cambia:** `src/data/areas/familia.ts` y `civil.ts` → `caso`.

### 9. Cómo llega el cliente que consulta por civil

Es la única de las tres áreas publicadas donde esta pregunta quedó sin responder,
y es una lástima: es el bloque que genera identificación inmediata ("esto me está
pasando a mí") y en penal y familia funciona muy bien.

Mientras no esté, la sección no se muestra en `/civil`.

**Dónde se cambia:** `src/data/areas/civil.ts` → `comoLlega`.

---

## Menores

### 10. Código postal del estudio

Falta para completar el `PostalAddress` del JSON-LD. Google lo usa para el
posicionamiento local.

**Dónde se cambia:** `src/data/estudio.ts` → `direccion.codigoPostal`.

### 11. Confirmar la referencia al estudio anterior

Las bios de Aldo y Florencia Luján dicen que son socios fundadores del "Estudio
Jurídico Abogados Luján Penalistas". El texto sale tal cual del material que pasó
el cliente.

Como Legal Group Abogados es la fusión de dos estudios, hay que confirmar si
conviene mantener esa mención (deja claro de dónde viene la experiencia) o si
prefieren que las bios hablen sólo de LGA.

**Dónde se cambia:** `src/data/equipo.ts` → `bio`.

### 12. Otras redes

El cuestionario sólo trae Instagram (`@legalgroup.abo`). Si tienen Facebook o
LinkedIn, van al footer y al `sameAs` del JSON-LD, que ayuda a que Google
consolide la identidad del estudio.

**Dónde se cambia:** `src/data/estudio.ts` → `contacto`, y `sameAs` en
`src/lib/jsonld.ts`.

---

## Configuración, no contenido

### 13. Contenedor de Google Tag Manager

Crear el contenedor y cargar el ID en la variable `NEXT_PUBLIC_GTM_ID` de Vercel.
Sin ella no se inyecta GTM y no se mide nada. **No hay ningún ID hardcodeado.**

En el README está el paso a paso de cómo armar la conversión, incluida la
advertencia de no usar "Clic saliente" como acción principal.

### 14. Dominio y URL canónica

Confirmar si el sitio va en `legalgroupabogados.com.ar` con o sin `www`, elegir
uno y redirigir el otro. Después ajustar `NEXT_PUBLIC_SITE_URL` para que coincida
exactamente: de esa variable salen los canonicals, el sitemap y el JSON-LD.

### 15. Search Console

Verificar la propiedad y cargar `https://<dominio>/sitemap.xml`.
