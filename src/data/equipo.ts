import type { Profesional } from './types';

/**
 * Los cuatro profesionales del estudio.
 *
 * Nombres y composición: cuestionario del cliente.
 * Bios y especialidades de Aldo y Florencia Luján: captura `datos-abogados-lujan.png`
 * (texto del sitio anterior, Abogados Luján Penalistas). No se agregó nada que no
 * estuviera ahí.
 * Matrículas, colegio, y los datos de Moreno y Barraza: el cliente todavía no los pasó.
 */
export const equipo: Profesional[] = [
  {
    slug: 'florencia-lujan',
    nombre: 'Dra. Florencia Luján',
    rol: 'Abogada penalista · Socia fundadora',
    matricula: '{{FALTA: matrícula, tomo y folio}}',
    colegio: '{{FALTA: colegio de abogados}}',
    especialidades: ['Juicio por jurado', 'Litigación penal', 'Cibercrimen', 'Narcotráfico'],
    bio: [
      'Abogada penalista egresada de la Universidad de la Policía Federal Argentina y licenciada en Relaciones Públicas por la Universidad Argentina de la Empresa (UADE).',
      'Cuenta con un posgrado en Derecho Penal y Juicio por Jurado por la Universidad de Buenos Aires. Además realizó la maestría en Cibercrimen y la especialización en represión penal del narcotráfico.',
      'Su formación académica y su práctica profesional la consolidaron como especialista en juicios por jurado, con un enfoque técnico, estratégico y una sólida preparación en litigación penal.',
    ],
    foto: '/images/equipo/dra-lujan-florencia.jpg',
    fotoAlt: 'Dra. Florencia Luján, abogada penalista y socia fundadora de Legal Group Abogados',
  },
  {
    slug: 'aldo-lujan',
    nombre: 'Dr. Aldo Luján',
    rol: 'Abogado y contador público (UBA) · Socio fundador',
    matricula: '{{FALTA: matrícula, tomo y folio}}',
    colegio: '{{FALTA: colegio de abogados}}',
    especialidades: [
      'Penal económico',
      'Evasión fiscal',
      'Lavado de activos',
      'Responsabilidad penal empresaria',
    ],
    bio: [
      'Contador público y abogado por la Universidad de Buenos Aires (UBA).',
      'Cuenta con más de 30 años de trayectoria profesional. Se desempeñó como gerente general a nivel internacional en importantes empresas multinacionales, donde desarrolló sus competencias contables y jurídicas.',
      'Esa formación e integración de las dos disciplinas le permiten una especialización sólida en derecho penal económico y tributario.',
    ],
    foto: '/images/equipo/dr-lujan-aldo.jpg',
    fotoAlt: 'Dr. Aldo Luján, abogado y contador público, socio fundador de Legal Group Abogados',
  },
  {
    slug: 'natalia-moreno',
    nombre: 'Dra. Natalia Moreno',
    rol: 'Abogada',
    matricula: '{{FALTA: matrícula, tomo y folio}}',
    colegio: '{{FALTA: colegio de abogados}}',
    especialidades: [],
    bio: ['{{FALTA: reseña profesional y área de la Dra. Natalia Moreno}}'],
    foto: '/images/equipo/dra-moreno-natalia.jpg',
    fotoAlt: 'Dra. Natalia Moreno, abogada de Legal Group Abogados',
  },
  {
    slug: 'daniela-barraza',
    nombre: 'Dra. Daniela Barraza',
    rol: 'Abogada',
    matricula: '{{FALTA: matrícula, tomo y folio}}',
    colegio: '{{FALTA: colegio de abogados}}',
    especialidades: [],
    bio: ['{{FALTA: reseña profesional y área de la Dra. Daniela Barraza}}'],
    foto: '/images/equipo/dra-barraza.jpg',
    fotoAlt: 'Dra. Daniela Barraza, abogada de Legal Group Abogados',
  },
];
