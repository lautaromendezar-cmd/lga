/**
 * Isologo LGA reconstruido en SVG.
 *
 * La geometría sale de medir el archivo original (`_material/logo-original.jpg`):
 * un hexágono negro de puntas arriba y abajo, partido al medio por una banda
 * dorada de lados verticales y cantos inclinados que sobresale por arriba y por
 * abajo.
 *
 * Las tres letras son PATHS, no <text>. Antes eran texto con la fuente de
 * display del sitio, y eso significaba que cambiar la tipografía del sitio
 * cambiaba el logo del cliente. Un logo no puede depender de eso. Los paths
 * salen de Cormorant Garamond SemiBold vectorizada con fontkit, que es la serif
 * de alto contraste que más se acerca a las letras del archivo original.
 *
 * Como son paths, además: no hay que cargar ninguna serif (37 KB menos), el
 * trazo es idéntico en cualquier sistema operativo, y el preloader puede
 * animarlas sin esperar a que cargue una fuente.
 */

export const LGA_NEGRO = '#1C1B19';
export const LGA_DORADO = '#C8973F';

/** Geometría compartida entre el logo, el preloader y el generador de OG. */
export const LGA_PATHS = {
  hexIzq: 'M24 58 L98 19.5 L98 236.5 L24 198 Z',
  hexDer: 'M150 23.6 L216 58 L216 198 L150 232.4 Z',
  oro: 'M98 -6 L150 12 L150 254 L98 272 Z',
  rombo: 'M120 324 L128 332 L120 340 L112 332 Z',
} as const;

/**
 * Las letras, vectorizadas. Cada una trae su propio `transform` porque el path
 * está en unidades de la fuente (Y hacia arriba): el transform la escala, la
 * invierte y la ubica en su posición original dentro del hexágono.
 */
export const LGA_LETRAS = [
  {
    ch: 'L',
    transform: 'translate(28.007 170) scale(0.122 -0.122)',
    d: 'M203 543L203 85Q203 60 208 47Q213 34 227 30Q241 26 268 26L328 26Q399 26 448 66Q497 106 513 172Q514 175 519 174Q524 173 524 170Q521 139 518 95.5Q515 52 515 15Q515 0 500 0L32 0Q30 0 30 6Q30 12 32 12Q64 12 80.5 17Q97 22 102.5 37Q108 52 108 81L108 544Q108 573 102.5 587.5Q97 602 80.5 607.5Q64 613 32 613Q30 613 30 619Q30 625 32 625Q56 625 88 623.5Q120 622 155 622Q192 622 223.5 623.5Q255 625 279 625Q282 625 282 619Q282 613 279 613Q247 613 230.5 607.5Q214 602 208.5 587Q203 572 203 543Z',
  },
  {
    ch: 'G',
    transform: 'translate(79.778 170) scale(0.122 -0.122)',
    d: 'M417 -12Q330 -12 261.5 13.5Q193 39 145.5 83.5Q98 128 73.5 186Q49 244 49 311Q49 384 78 443.5Q107 503 159 546Q211 589 281 612.5Q351 636 434 636Q483 636 530.5 628Q578 620 608 605Q618 601 619.5 598.5Q621 596 622 582L635 451Q635 448 630 447Q625 446 623 449Q615 474 597.5 503Q580 532 553 557.5Q526 583 488.5 600Q451 617 402 617Q333 617 277 582Q221 547 188 483Q155 419 155 330Q155 261 175 202.5Q195 144 232.5 99Q270 54 323 29Q376 4 442 4Q483 4 508 14Q533 24 544 50.5Q555 77 555 126Q555 174 549.5 196.5Q544 219 522 226Q500 233 451 233Q445 233 445 241Q445 249 450 249Q518 245 572.5 244.5Q627 244 687 247Q691 247 691.5 240Q692 233 687 233Q668 234 659 226.5Q650 219 647.5 194Q645 169 645 116Q645 83 647 67Q649 51 650.5 43.5Q652 36 652 28Q652 22 650 20Q648 18 641 16Q588 4 529 -4Q470 -12 417 -12Z',
  },
  {
    ch: 'A',
    transform: 'translate(143.626 170) scale(0.122 -0.122)',
    d: 'M179 245L192 270L472 270L479 245ZM711 12Q715 12 715 6Q715 0 711 0Q681 0 649.5 2Q618 4 589 4Q556 4 531.5 2Q507 0 477 0Q473 0 473 6Q473 12 477 12Q522 12 531 28Q540 44 516 91L307 516L348 583L150 137Q124 76 148.5 44Q173 12 232 12Q237 12 237 6Q237 0 232 0Q202 0 177 2Q152 4 114 4Q76 4 53.5 2Q31 0 -2 0Q-6 0 -6 6Q-6 12 -2 12Q25 12 44.5 23Q64 34 83 63.5Q102 93 125 146L340 631Q342 634 349 634Q356 634 357 631L602 137Q625 89 643 61.5Q661 34 677 23Q693 12 711 12Z',
  },
] as const;

/** Las tres letras en blanco, listas para insertar en cualquier SVG del logo. */
export function LetrasLGA({ envolver }: { envolver?: (i: number) => string | undefined } = {}) {
  return (
    <g fill="#FFFFFF">
      {LGA_LETRAS.map((l, i) => (
        <path key={l.ch} d={l.d} transform={l.transform} clipPath={envolver?.(i)} />
      ))}
    </g>
  );
}

interface Props {
  className?: string;
  /** El logo decorativo del header no necesita nombre accesible: lo da el link. */
  titulo?: string | null;
}

/** Sólo la marca: hexágono + banda dorada + LGA. Relación 240 × 260. */
export function MarcaLGA({ className, titulo = null }: Props) {
  return (
    <svg
      viewBox="-4 -12 248 284"
      className={className}
      role={titulo ? 'img' : 'presentation'}
      aria-label={titulo ?? undefined}
      aria-hidden={titulo ? undefined : true}
      focusable="false"
    >
      <path d={LGA_PATHS.hexIzq} fill={LGA_NEGRO} />
      <path d={LGA_PATHS.hexDer} fill={LGA_NEGRO} />
      <path d={LGA_PATHS.oro} fill={LGA_DORADO} />
      <LetrasLGA />
    </svg>
  );
}

/**
 * Versión horizontal para el header: marca chica + firma en dos líneas de
 * versalitas espaciadas. La firma se resuelve con HTML, no con SVG, porque acá
 * el texto tiene que ser texto (lo lee el lector de pantalla y lo indexa Google).
 */
export function LogoHeader({ oscuro = false }: { oscuro?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <MarcaLGA className="h-9 w-auto shrink-0" />
      <span className="flex flex-col leading-none">
        {/* duration-300: acompaña la transición del fondo del header, para
            que el logotipo no cambie de color antes que el resto. */}
        <span
          className={`font-display text-[0.82rem] font-bold uppercase tracking-[0.22em] transition-colors duration-300 ${
            oscuro ? 'text-white' : 'text-ink'
          }`}
        >
          Legal Group
        </span>
        <span
          className={`mt-[0.3rem] font-display text-[0.5rem] font-semibold uppercase tracking-[0.46em] transition-colors duration-300 ${
            oscuro ? 'text-gold' : 'text-gold-ink'
          }`}
        >
          Abogados
        </span>
      </span>
    </span>
  );
}
