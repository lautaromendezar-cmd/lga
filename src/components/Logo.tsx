/**
 * Isologo LGA reconstruido en SVG.
 *
 * La geometría sale de medir el archivo original (`_material/logo-original.jpg`):
 * un hexágono negro de puntas arriba y abajo, partido al medio por una banda
 * dorada de lados verticales y cantos inclinados que sobresale por arriba y por
 * abajo. Las letras van en la serif de display del sitio, así que el logo hereda
 * la tipografía en lugar de traer la suya.
 *
 * Es SVG y no el PNG porque el preloader anima cada pieza por separado, y porque
 * a cualquier tamaño tiene que quedar nítido.
 */

export const LGA_NEGRO = '#1C1B19';
export const LGA_DORADO = '#C8973F';

/** Geometría compartida entre el logo y el preloader. */
export const LGA_PATHS = {
  hexIzq: 'M24 58 L98 19.5 L98 236.5 L24 198 Z',
  hexDer: 'M150 23.6 L216 58 L216 198 L150 232.4 Z',
  oro: 'M98 -6 L150 12 L150 254 L98 272 Z',
  rombo: 'M120 326 L128 334 L120 342 L112 334 Z',
} as const;

const NEGRO = LGA_NEGRO;
const DORADO = LGA_DORADO;

interface Props {
  /** Prefijo de los id, para poder montar dos logos en la página sin colisionar. */
  idPrefix?: string;
  className?: string;
  /** El logo decorativo del header no necesita nombre accesible: lo da el link. */
  titulo?: string | null;
}

/** Sólo la marca: hexágono + banda dorada + LGA. Relación 240 × 260. */
export function MarcaLGA({ idPrefix = 'lga', className, titulo = null }: Props) {
  return (
    <svg
      viewBox="-4 -12 248 284"
      className={className}
      role={titulo ? 'img' : 'presentation'}
      aria-label={titulo ?? undefined}
      aria-hidden={titulo ? undefined : true}
      focusable="false"
    >
      {/* Mitad izquierda del hexágono */}
      <path
        id={`${idPrefix}-hex-izq`}
        d="M24 58 L98 19.5 L98 236.5 L24 198 Z"
        fill={NEGRO}
      />
      {/* Mitad derecha del hexágono */}
      <path
        id={`${idPrefix}-hex-der`}
        d="M150 23.6 L216 58 L216 198 L150 232.4 Z"
        fill={NEGRO}
      />
      {/* Banda dorada de la G, más alta que el hexágono */}
      <path id={`${idPrefix}-oro`} d="M98 -6 L150 12 L150 254 L98 272 Z" fill={DORADO} />

      <g
        fill="#FFFFFF"
        fontFamily="var(--font-display), 'Cormorant Garamond', Georgia, serif"
        fontSize="122"
        fontWeight="600"
        textAnchor="middle"
        style={{ letterSpacing: '0.01em' }}
      >
        <text id={`${idPrefix}-l`} x="61" y="170">
          L
        </text>
        <text id={`${idPrefix}-g`} x="124" y="170">
          G
        </text>
        <text id={`${idPrefix}-a`} x="187" y="170">
          A
        </text>
      </g>
    </svg>
  );
}

interface LockupProps extends Props {
  /** Color del texto "LEGAL GROUP / ABOGADOS". */
  colorTexto?: string;
}

/** Marca + firma completa, en vertical. Es la que usa el preloader. */
export function LockupLGA({
  idPrefix = 'lga',
  className,
  titulo = 'Legal Group Abogados',
  colorTexto = '#FFFFFF',
}: LockupProps) {
  return (
    <svg viewBox="-4 -12 248 400" className={className} role="img" aria-label={titulo ?? undefined}>
      <path id={`${idPrefix}-hex-izq`} d="M24 58 L98 19.5 L98 236.5 L24 198 Z" fill={NEGRO} />
      <path id={`${idPrefix}-hex-der`} d="M150 23.6 L216 58 L216 198 L150 232.4 Z" fill={NEGRO} />
      <path id={`${idPrefix}-oro`} d="M98 -6 L150 12 L150 254 L98 272 Z" fill={DORADO} />

      <g
        fill="#FFFFFF"
        fontFamily="var(--font-display), 'Cormorant Garamond', Georgia, serif"
        fontSize="122"
        fontWeight="600"
        textAnchor="middle"
      >
        <text id={`${idPrefix}-l`} x="61" y="170">
          L
        </text>
        <text id={`${idPrefix}-g`} x="124" y="170">
          G
        </text>
        <text id={`${idPrefix}-a`} x="187" y="170">
          A
        </text>
      </g>

      {/* Firma */}
      <text
        id={`${idPrefix}-legal`}
        x="120"
        y="316"
        fill={colorTexto}
        fontFamily="var(--font-display), 'Cormorant Garamond', Georgia, serif"
        fontSize="42"
        textAnchor="middle"
        style={{ letterSpacing: '0.14em' }}
      >
        LEGAL GROUP
      </text>

      {/* Regla dorada con el rombo al medio */}
      <g id={`${idPrefix}-regla`} stroke={DORADO} strokeWidth="1.6">
        <line x1="22" y1="334" x2="106" y2="334" />
        <line x1="134" y1="334" x2="218" y2="334" />
      </g>
      <path id={`${idPrefix}-rombo`} d="M120 326 L128 334 L120 342 L112 334 Z" fill={DORADO} />

      <text
        id={`${idPrefix}-abogados`}
        x="120"
        y="376"
        fill={colorTexto}
        fontFamily="var(--font-display), 'Cormorant Garamond', Georgia, serif"
        fontSize="30"
        textAnchor="middle"
        style={{ letterSpacing: '0.3em' }}
      >
        ABOGADOS
      </text>
    </svg>
  );
}

/**
 * Versión horizontal para el header: marca chica + firma en dos líneas de
 * versalitas espaciadas. Se resuelve con HTML, no con SVG, porque acá el texto
 * tiene que ser texto (lo lee el lector de pantalla y lo indexa Google).
 */
export function LogoHeader({ oscuro = false }: { oscuro?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <MarcaLGA className="h-9 w-auto shrink-0" idPrefix="lga-header" />
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-[0.95rem] tracking-[0.2em] ${oscuro ? 'text-white' : 'text-ink'}`}
        >
          LEGAL GROUP
        </span>
        <span
          className={`mt-[0.28rem] font-sans text-[0.5rem] font-medium tracking-[0.42em] ${
            oscuro ? 'text-gold' : 'text-gold-ink'
          }`}
        >
          ABOGADOS
        </span>
      </span>
    </span>
  );
}
