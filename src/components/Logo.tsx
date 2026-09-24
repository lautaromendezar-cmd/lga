/**
 * Isologo LGA reconstruido en SVG.
 *
 * Desde el 24/9/2026 la fuente es el logo nuevo que usa el estudio en
 * Instagram (`_material/logo-nuevo-instagram.png`, 1500×1500 con fondo
 * transparente), que la clienta pidió poner en el sitio. Respecto del
 * anterior cambió la geometría —hexágono más apaisado, banda dorada casi el
 * doble de ancha, dos costuras transparentes entre las piezas— y las letras:
 * más finas, cada una centrada en su panel, y la A sin travesaño.
 *
 * Las formas son polígonos medidos sobre el PNG (vértices por columnas y
 * filas, en px, pasados a estas unidades con la misma escala que las letras).
 * Las tres letras son PATHS, no <text>: en el PNG son huecos transparentes en
 * las piezas, y salieron trazándolas con potrace sobre esa máscara. Por eso
 * el logo no depende de ninguna fuente, el trazo es idéntico en cualquier
 * sistema y el preloader puede animarlas sin esperar una carga.
 *
 * Escala: 192 unidades = 524 px de ancho del hexágono (0,3664), con la banda
 * apoyada en y = 272 como estaba. El `transform` de cada letra es el mismo:
 * lleva las coordenadas del PNG a estas unidades.
 */

export const LGA_NEGRO = '#1C1B19';
export const LGA_DORADO = '#C8973F';

/** Geometría compartida entre el logo, el preloader y el generador de OG. */
export const LGA_PATHS = {
  hexIzq: 'M24 125.802 L80.794 90.992 L80.794 254.779 L24 219.603 Z',
  hexDer: 'M162.137 109.679 L216 141.191 L216 220.336 L162.137 255.511 Z',
  oro: 'M85.191 73.405 L158.107 107.115 L158.107 238.29 L85.191 272 Z',
  rombo: 'M120 324 L128 332 L120 340 L112 332 Z',
} as const;

/**
 * Las letras, trazadas del PNG. El `transform` es el mismo en las tres: lleva
 * las coordenadas del archivo (px, Y hacia abajo) a las unidades del logo.
 * Ocupan y ≈ 153–206. El generador de OG las lee de acá con una regex que
 * espera `transform:` y `d:` en líneas consecutivas: no cambiar el formato.
 */
export const LGA_LETRAS = [
  {
    ch: 'L',
    transform: 'translate(-153.344 -64.366) scale(0.3664)',
    d: 'M 518 605.1 C 517.2 605.7, 516.9 606.3, 517.5 606.6 C 529 611.5, 528.5 608.5, 528.5 669 C 528.5 696.8, 528.1 721.6, 527.7 724.2 C 526.8 729.7, 523.8 733, 518.4 734.6 C 516.3 735.2, 514.4 736.2, 514.2 736.8 C 513.9 737.7, 525 738, 559.9 738 C 585.2 738, 606.1 737.7, 606.4 737.2 C 606.6 736.8, 608 731.1, 609.5 724.6 C 612 713.3, 612.1 709.3, 609.6 713.4 C 606.3 719, 601.9 723.8, 597.8 726.3 C 594 728.7, 591.5 729.3, 582.4 730.2 C 576.4 730.7, 566.7 731, 560.8 730.8 C 546.9 730.4, 546.2 729.8, 544.8 717.4 C 543.4 705.1, 544.3 620.7, 545.9 615.8 C 547.3 611.2, 550.8 608.4, 556.1 607.5 C 558.4 607.1, 559.9 606.3, 559.7 605.7 C 559.2 604.1, 520.1 603.6, 518 605.1',
  },
  {
    ch: 'G',
    transform: 'translate(-153.344 -64.366) scale(0.3664)',
    d: 'M 722 596.1 C 717.9 597.1, 709.8 600.3, 704 603.2 C 687.2 611.4, 677.2 623.1, 671 641.7 C 668.2 650, 667.7 653.3, 667.3 664 C 666.9 673, 667.2 678.5, 668.3 683.7 C 670.1 692, 676.7 707.9, 678.7 708.7 C 679.4 709, 682 707, 684.8 704 C 692.5 695.4, 692.3 695.8, 690.3 689.3 C 687.7 680.8, 687.7 647.9, 690.3 640 C 696.6 621.2, 708.1 608.6, 723.5 603.7 C 731.4 601.2, 744.3 600.6, 752.8 602.4 C 766.8 605.3, 779.2 614.7, 784.6 626.4 C 785.9 629.4, 787.7 632.1, 788.5 632.4 C 789.8 632.9, 790 630.8, 790 618.6 C 790 608.3, 789.6 604, 788.8 603.3 C 786.8 601.8, 764 595.9, 756.4 595 C 744.7 593.5, 730.3 593.9, 722 596.1 M 760.2 675.7 C 760.4 676.7, 761.4 677.6, 762.5 677.8 C 763.6 678, 766.4 678.8, 768.7 679.6 C 775.4 682, 776.3 685, 775.8 703.9 C 775.4 722.5, 774.6 724.7, 766.9 728.5 C 752.9 735.6, 728.1 733.5, 715 724.1 C 710.5 720.8, 703.3 713.3, 701.4 709.8 C 700.6 708.2, 699.1 707, 698.2 707 C 696.1 707, 687.6 718.5, 688.3 720.4 C 689 722.3, 701.9 730.4, 708.9 733.4 C 717.9 737.2, 727.4 739, 742 739.7 C 756.2 740.3, 769.6 738.3, 785 733.2 L 793.5 730.4 794 708.8 C 794.7 679.2, 793.8 680.3, 818.3 680.1 C 831 680, 833.2 679.8, 833.7 678.4 C 835.2 674.3, 832.4 674, 795.2 674 C 762.2 674, 759.9 674.1, 760.2 675.7',
  },
  {
    ch: 'A',
    transform: 'translate(-153.344 -64.366) scale(0.3664)',
    d: 'M 902.5 597.8 C 901.4 598.6, 900.1 601.2, 891.8 619.8 C 886.5 631.8, 885.5 635.7, 888.1 634.8 C 888.5 634.6, 890.4 631.6, 892.2 628 C 894 624.4, 895.9 621.5, 896.4 621.5 C 897.4 621.5, 901.1 629.5, 924.6 683.4 C 943.6 727.2, 945.5 730.3, 956.7 735.3 C 962.5 737.9, 979.6 740.8, 982.6 739.6 C 985.2 738.6, 984.1 737.3, 980.2 736.6 C 978.1 736.3, 974.3 734.5, 971.6 732.6 C 962.8 726.4, 957.3 717.2, 943.7 686.5 C 939.6 677.2, 932.7 661.9, 928.5 652.5 C 924.3 643.2, 917.3 627.5, 913 617.8 C 903.7 596.7, 903.7 596.9, 902.5 597.8',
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

/** Sólo la marca: hexágono + banda dorada + LGA. Relación 248 × 211. */
export function MarcaLGA({ className, titulo = null }: Props) {
  return (
    <svg
      viewBox="-4 67 248 211"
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
 *
 * Va en `font-marca` (Cormorant Garamond 600, la serif del logo nuevo) y no
 * en la display del sitio: al lado del emblema, una grotesca en bold no tenía
 * nada que ver (Lautaro, 24/9/2026). Los cuerpos son más grandes que los que
 * llevaba General Sans porque la altura de mayúsculas de Cormorant es menor.
 */
export function LogoHeader({ oscuro = false }: { oscuro?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <MarcaLGA className="h-9 w-auto shrink-0" />
      <span className="flex flex-col leading-none">
        {/* duration-300: acompaña la transición del fondo del header, para
            que el logotipo no cambie de color antes que el resto. */}
        <span
          className={`font-marca text-[1.02rem] font-semibold uppercase leading-none tracking-[0.2em] transition-colors duration-300 ${
            oscuro ? 'text-white' : 'text-ink'
          }`}
        >
          Legal Group
        </span>
        <span
          className={`mt-[0.3rem] font-marca text-[0.6rem] font-semibold uppercase leading-none tracking-[0.42em] transition-colors duration-300 ${
            oscuro ? 'text-gold' : 'text-gold-ink'
          }`}
        >
          Abogados
        </span>
      </span>
    </span>
  );
}
