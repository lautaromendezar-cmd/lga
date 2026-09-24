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
  rombo: 'M120 310.5 L128 318.5 L120 326.5 L112 318.5 Z',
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

/**
 * La firma «LEGAL GROUP · ABOGADOS» como paths (24/9/2026). Sale del SVG que
 * Lautaro exportó de Canva (`_material/logo-firma-canva.svg`): la fuente es
 * The Seasons, propia de Canva y sin licencia para la web, así que la firma no
 * puede ser texto en esa fuente; como es dibujo del logo, va como vector.
 * Canva exportó cada glifo como un anillo fino (texto con efecto): cada borde
 * venía como par de contornos a 0,45 unidades; se tomó el mayor de cada par y
 * los contadores van con `evenodd`. Optimizado con svgo a un decimal (6 KB).
 * Unidades: "LEGAL GROUP" mide 602,55 de ancho y 51,32 de alto con origen en
 * su esquina superior izquierda; "ABOGADOS" está centrada debajo, como en el
 * logo. El generador de OG lee estos arrays por regex: no cambiar el formato.
 */
export const LGA_FIRMA = {
  ancho: 602.55,
  legalGroupAlto: 51.32,
  abogados: { x0: 92.96, x1: 498.91, y0: 94.78, y1: 125.32 },
  glifosLegalGroup: [
    'M0 50.2V49l.3-.1q1.5-.5 2-1.9.5-1.6.5-5.7V10q0-4.2-.6-5.7Q1.7 2.9.3 2.5L0 2.4V.7h12.2v1.7H12q-1.4.6-2 1.9-.5 1.5-.5 5.7v36q0 1.2.7 2 .6.6 2 .6h8.4q5 0 7.5-1.4 2.6-1.5 4.3-5.3l.2-.3 1.5.3-.6 8.7H0Z',
    'M52 50.2V49l.4-.1q1.3-.5 1.9-1.9.5-1.6.5-5.7V10q0-4.2-.5-5.7-.5-1.4-2-1.8l-.3-.1V.7h33.5l.8 9.9-1.5.4-.2-.4Q83 6.2 79.8 4.4t-8.5-1.8H61v-.4h.5v21.2H61V23h9q4 0 6-.5 2.3-.6 3-1.5 1-1 1.4-2.5l.1-.3h1.6v11.5h-1.6v-.4Q80 27.8 79 27q-.9-1-3-1.5-2.2-.5-6.1-.5h-9v-.4h.5V46q0 1.5.6 2 .7.7 2 .7h9.2q5 0 8.1-1.7 3.2-1.7 5-6.4l.1-.4 1.5.3-.6 10.1H52Z',
    'M133.6 51.3q-8 0-13.8-3.1-6-3.1-9.2-8.8T107.4 26q0-5.4 1.9-10 1.8-4.8 5.3-8.3 3.4-3.5 8.3-5.5 4.7-2 10.4-2 3.1 0 6.3.6t5.6 1.3 4 1.8l.2.2.3 8.8-1.4.3-.2-.3q-1.2-3-3.7-5.4-2.4-2.3-5.8-3.7-3.3-1.4-7.3-1.4-5 0-8.8 2.2-4 2.2-6.2 6.5t-2.4 10.6q0 5 1.4 9.8 1.5 4.9 4.3 8.8 2.9 4 7 6.4 4 2.3 9.2 2.3 3.8 0 6.8-1.7 3-1.9 4.3-4.3l.4.2h-.4V36q0-3.1-.7-4.6-.6-1.2-2.6-1.7l-.4-.1V28h10v13.8q-2 3-5.3 5-3.3 2.3-7 3.3-3.6 1.2-7.3 1.2',
    'M168.5 50.2V49l.3-.1q1.4-.6 2.7-1.9t3-5.2l13.7-34.2.4.1-.4-.1q.6-1.5 0-3h-.1l-.8-1.9 6-2.7 17.5 41.8q1.6 3.8 2.8 5.3 1.2 1.3 2.3 1.8h.2v1.7h-11.7V49l.3-.1.9-.6q.3-.3.1-.9-.2-1.4-2-5.2l-4.2-10.3.4-.2v.4h-19.7v-.4l.4.2-4.2 10.2q-1.2 3.2-1 5 0 1.5 1.6 1.7l.3.1v1.7h-8.8Zm12-20h19v.4l-.4.2-9.6-23 .4-.2.4.2-9.3 23-.4-.2Z',
    'M232.2 50.2V49l.3-.1q1.4-.5 2-1.9.5-1.6.5-5.7V10q0-4.2-.6-5.7-.5-1.4-1.9-1.8l-.3-.1V.7h12.2v1.7h-.3q-1.5.6-2 1.9-.5 1.5-.5 5.7v36q0 1.2.7 2 .6.6 2 .6h8.4q5 0 7.5-1.4 2.6-1.5 4.3-5.3l.2-.3 1.4.3-.5 8.7h-33.4Z',
    'M339.2 51.3q-7.8 0-13.8-3.1t-9.1-8.8Q313 33.7 313 26q0-5.4 2-10 1.8-4.8 5.3-8.3 3.4-3.5 8.2-5.5t10.5-2q3.1 0 6.2.6 3 .5 5.7 1.3 2.5.9 4 1.8l.1.2.3 8.8-1.4.3-.1-.3q-1.2-3-3.7-5.4-2.5-2.3-5.8-3.7t-7.4-1.4q-5 0-8.8 2.2T322 11t-2.3 10.6q0 5 1.4 9.8 1.5 4.9 4.3 8.8t6.9 6.4q4 2.3 9.2 2.3 3.8 0 6.9-1.7 3-1.9 4.3-4.3l.4.2h-.5V36q0-3.1-.7-4.6-.5-1.2-2.6-1.7l-.3-.1V28h10v13.8q-2.1 3-5.4 5-3.1 2.3-7 3.3-3.6 1.2-7.3 1.2',
    'M415 51.1q-2.9 0-4.5-1.4-1.5-1.3-2.8-4l-2.7-6-2.6-6.5q-1-2.6-2.2-4.4-1.2-1.7-3-2.6-1.7-.9-4.8-.9h-4.5V25h.5v16.4q0 4.2.5 5.7t2 1.9h.3v1.7h-12.3V49l.3-.1q1.4-.5 2-1.9.5-1.6.5-5.7V10q0-4.2-.5-5.7-.6-1.4-2-1.8l-.3-.1V.7h14.3q7.2 0 11.3 1.5t5.8 4 1.7 5.9q0 5.1-3.6 8.7T397.8 25v-.8q3.3.3 5.4 1.4t3.5 2.9 2.4 4.2l2.3 5.7 2.9 6.5q1.1 2.3 2 3.1t1.9.9h1l.5-.2v1.7h-.2q-.9.4-2.2.5zm-27.5-26.8V1.9h.4l1.7-.1h1.6q5.3 0 8.6 1.6t4.8 4.3 1.5 6q0 4.6-3 7.6t-9.3 3Z',
    'M461.3 51.3q-4.6 0-9-1.5T444 45t-6-8q-2.1-5-2.1-11.5 0-7.3 3.2-13 3.2-5.9 9-9.1Q453.5.2 461.2.2q4.5 0 9 1.5t8 4.8 6 8 2.2 11.4-2.2 11.4-6 7.9-8.1 4.6-9 1.5m-19.8-29.8q-.3-5.8 1.7-10.2 2-4.5 5.9-7 3.8-2.5 9.3-2.5 4.8 0 8.9 2.4 4 2.4 7 6.4t4.8 9.2 2 10.7q0 5.3-1.7 9.7-1.8 4.4-5.6 6.8-3.9 2.6-9.6 2.6-4.8 0-9-2.4-4-2.4-7-6.4-3-3.9-4.8-9t-2-10.2Z',
    'M529 51.3q-3.9 0-7.5-1t-6.5-3.2-4.6-6q-1.7-3.6-1.7-9v-22q0-4.3-.6-5.8-.5-1.4-2-1.8l-.2-.1V.7H518v1.7h-.3q-1.5.6-2 1.9-.5 1.5-.5 5.7v21.7q0 6.5 2 10.2 2.2 3.8 5.8 5.4t8 1.7q2.2 0 4.6-.9 2.4-.7 4.4-2.7t3.4-5.3q1.3-3.4 1.3-8.4V12.8q0-3.9-.5-6t-1.5-3-2.4-1.3l-.4-.1V.7h9.6v1.7h-.3q-1.3.6-1.9 1.9-.6 1.5-.6 5.7v21.5q0 7-2.4 11.5-2.4 4.3-6.5 6.4-3.9 2-9 2',
    'M568.3 50.2V49l.3-.1q1.5-.5 2-1.9.5-1.6.5-5.7V10q0-4.2-.5-5.7-.6-1.4-2-1.8l-.3-.1V.7H583q7.4 0 11.6 2 4.4 2.2 6.1 5.5 1.9 3.2 1.8 6.8 0 7.2-5.1 11.7t-15.1 4.5h-5v-.4h.5v10.5q0 4.2.5 5.7t2 1.9h.3v1.7h-12.3Zm8.6-20V1.9h.4l1.4-.1h1.6q5.8 0 9.3 2 3.5 2.2 5.2 5.5 1.5 3.4 1.6 7.3 0 6.3-3.7 10-3.7 3.5-10.6 3.6Z',
  ],
  glifosAbogados: [
    'M93 124.6v-.7h.1q.9-.3 1.6-1.1.9-.8 1.8-3.2l8.2-20.3h.2-.2q.3-.9 0-1.8l-.6-1 3.6-1.7 10.4 24.9q1 2.3 1.7 3 .8.9 1.3 1.2h.2v1h-7v-1h.2q.4-.1.5-.4.2-.2.1-.5l-1.1-3.1-2.6-6.2h.3v.2H99.9v-.3l.2.1-2.4 6.1q-.7 2-.7 3t1 1h.2v1.1H93Zm7.1-11.8h11.3v.2l-.2.1-5.7-13.7.2-.1h.2l-5.5 13.8h-.3Z',
    'M147.5 124.6v-.7h.2q.9-.3 1.2-1.1.3-1 .3-3.5v-18.5q0-2.6-.3-3.5t-1.2-1l-.2-.1v-1h10q5 0 7.2 1.5 2.1 1.5 2.2 4.3 0 2.2-1.6 4t-5.2 2.5v-.5q3.5.1 5.6 1.3 2.2 1 3.3 2.9 1.2 1.7 1.1 3.8h-.2.2q0 1.9-.7 3.6t-2.3 3.2-4.3 2.3-6.5.8h-8.8Zm5.1-4.2v-12.9h4.5q3.3 0 5.3 1.2 2 1 3 3t1 4.4-1 4.2-3.1 3-5.6 1H155q-1.5 0-2-.8t-.5-3.1m0-13V95.8h3.5q3.3 0 5.1 1.6 2 1.6 1.9 4.3 0 2.5-1.6 4-1.5 1.7-4.7 1.7Z',
    'M213.2 125.3q-2.7 0-5.3-.9-2.7-.9-5-2.8-2.1-1.8-3.5-4.8-1.2-2.9-1.3-6.8 0-4.4 2-7.8 1.8-3.3 5.2-5.4 3.5-2 8-2 2.6 0 5.3 1t4.8 2.8q2.3 2 3.5 4.8 1.4 3 1.3 6.8 0 4-1.3 6.8-1.2 2.8-3.5 4.7-2.1 1.8-4.9 2.7-2.6 1-5.3 1m-11.7-17.7q-.2-3.5 1-6.1 1.2-2.7 3.5-4.2t5.5-1.5q3 0 5.3 1.5 2.4 1.4 4.2 3.8t2.8 5.5 1.2 6.3-1 5.8q-1 2.5-3.3 4-2.2 1.6-5.7 1.6-3 0-5.3-1.4-2.4-1.5-4.2-3.8-1.8-2.4-2.9-5.4t-1.1-6.1',
    'M272.6 125.3q-4.6 0-8.2-1.8-3.4-1.9-5.4-5.3-2-3.3-2-8 0-3 1.2-6 1-2.7 3.2-4.8 2-2.1 4.9-3.3 2.8-1.2 6.2-1.2 2 0 3.7.3l3.4.8q1.5.6 2.3 1.1h.1l.2 5.4-.8.1-.1-.2q-.7-1.7-2.2-3.1-1.4-1.5-3.5-2.3-2-.8-4.3-.8-3 0-5.3 1.3t-3.6 3.9-1.5 6.3q0 3 .9 5.8.8 3 2.5 5.3 1.8 2.3 4.1 3.8 2.4 1.4 5.5 1.4 2.4 0 4.1-1.1 1.8-1.1 2.6-2.5h.2-.2v-4.2q0-1.9-.5-2.7-.3-.8-1.5-1l-.2-.1v-1h6v8.2q-1.4 1.8-3.2 3-2 1.4-4.2 2t-4.4.7',
    'M310.1 124.6v-.7h.2q.7-.3 1.6-1.1.8-.8 1.7-3.2l8.3-20.3h.2-.2q.3-.9-.1-1.8l-.5-1 3.6-1.7 10.4 24.9q.9 2.3 1.6 3 .8.9 1.4 1.2h.1v1h-7v-1h.3l.5-.4v-.5q0-.8-1-3.1l-2.6-6.2h.2v.2h-11.7v-.3l.2.1-2.5 6.1q-.7 2-.6 3t1 1h.2v1.1H310Zm7.2-11.8h11.3v.2l-.3.1-5.7-13.7.3-.1h.2l-5.6 13.8h-.2Z',
    'M364.7 124.6v-.7h.2q1-.3 1.1-1.1.4-1 .4-3.5v-18.5q0-2.6-.4-3.5-.3-.8-1.1-1l-.2-.1v-1H375q4.4 0 7.5 1.3 3 1.2 5 3.3 2 2.2 2.9 4.6.9 2.5.9 5.1 0 4.5-1.8 8-1.9 3.4-5.4 5.4t-8.1 2h-11.2Zm5-3.6V95.8h3.2q4.8 0 8 2.1t4.9 5.6q1.5 3.5 1.6 7.7 0 6.6-3 9.8t-8.6 3.3h-3q-1.9 0-2.5-1-.5-.8-.5-2.3',
    'M435.1 125.3q-2.7 0-5.4-.9t-4.9-2.8-3.5-4.8-1.3-6.8q0-4.4 1.9-7.8t5.3-5.4 7.9-2q2.7 0 5.3 1 2.7 1 4.9 2.8 2.2 2 3.5 4.8 1.3 3 1.3 6.8 0 4-1.3 6.8t-3.5 4.7q-2.2 1.8-4.9 2.7-2.6 1-5.3 1m-11.8-17.7q0-3.5 1-6.1 1.3-2.7 3.6-4.2t5.5-1.5q2.9 0 5.3 1.5 2.4 1.4 4.2 3.8t2.8 5.5 1.2 6.3q0 3.1-1 5.8-1 2.5-3.4 4-2.3 1.6-5.6 1.6-3 0-5.3-1.4-2.4-1.5-4.3-3.8-1.8-2.4-2.8-5.4t-1.2-6.1',
    'M488.9 125.3q-3.3 0-6-1t-4.2-2l-.3-6.2.9-.2v.2q.9 2.2 2.2 4t3.4 2.9q2 1 4.8 1 1.5 0 3-.6 1.3-.6 2.2-1.9.8-1.1.8-2.7 0-1.5-.8-2.6-.7-1.2-2.1-2l-2.8-1.5-2.8-1.2-4.3-2q-1.8-1-2.9-2.6-1-1.5-1-3.8 0-2.5 1.3-4.3 1.3-1.9 3.7-2.9t5.4-1 5 .6q2.1.7 3.3 1.4h.1l.2 5.2-.8.3-.1-.2q-1.2-2.7-3.4-4.4-2.1-1.7-5.6-1.7-1.5 0-3 .6t-2.2 1.8q-.8 1.2-.8 2.8t.7 2.4q.6 1 1.8 1.8 1.1.8 2.5 1.4l2.7 1.2q2.3.9 4.4 2 2 1 3.4 2.5 1.3 1.6 1.3 4 0 2.8-1.5 4.7t-3.7 3q-2.3 1-4.8 1',
  ],
} as const;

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
 * Versión horizontal para el header: marca chica + firma en dos líneas
 * alineadas a la izquierda. La firma son los paths de `LGA_FIRMA` (la fuente
 * del logo es The Seasons, de Canva, sin licencia web: no puede ser texto), así
 * que el nombre accesible lo pone un `sr-only`. Historia: fue texto en
 * General Sans, después un día en Cormorant Garamond como sustituto, y desde el
 * 24/9/2026 es el trazo exacto que exportó Lautaro de Canva.
 *
 * "ABOGADOS" se corre a la izquierda (en el logo va centrada) y se acerca a
 * "LEGAL GROUP" (22 unidades en vez de 43, porque acá no hay regla en el
 * medio). `fill="currentColor"` en cada grupo: el color lo da la clase y
 * transiciona con el fondo del header, como antes.
 */
export function LogoHeader({ oscuro = false }: { oscuro?: boolean }) {
  const f = LGA_FIRMA;
  const separacion = 22;
  const dy = f.legalGroupAlto + separacion - f.abogados.y0;
  const alto = f.legalGroupAlto + separacion + (f.abogados.y1 - f.abogados.y0);
  return (
    <span className="flex items-center gap-3">
      <MarcaLGA className="h-9 w-auto shrink-0" />
      <span className="sr-only">Legal Group Abogados</span>
      <svg
        viewBox={`0 0 ${f.ancho} ${alto}`}
        className="h-[1.85rem] w-auto shrink-0"
        aria-hidden="true"
        focusable="false"
      >
        <g
          fill="currentColor"
          fillRule="evenodd"
          className={`transition-colors duration-300 ${oscuro ? 'text-white' : 'text-ink'}`}
        >
          {f.glifosLegalGroup.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
        <g
          fill="currentColor"
          fillRule="evenodd"
          transform={`translate(${-f.abogados.x0} ${dy})`}
          className={`transition-colors duration-300 ${oscuro ? 'text-gold' : 'text-gold-ink'}`}
        >
          {f.glifosAbogados.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
      </svg>
    </span>
  );
}
