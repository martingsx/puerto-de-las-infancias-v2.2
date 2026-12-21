import type { MapPinData } from '../types';

/**
 * Listado centralizado de pines del Mapa del Parque.
 * Para agregar o mover un pin en el mapa, solo editá xPercent (0-100) e yPercent (0-100).
 */
export const MAP_PINS: MapPinData[] = [
  {
    id: 'carrusel',
    name: 'El Gran Carrusel',
    category: 'juegos',
    categoryLabel: 'Atracciones y juegos',
    xPercent: 49,
    yPercent: 52,
    description:
      'El carrusel gigante de tres pisos en el corazón de la plaza central, rodeado de luces y música.',
    highlight: 'Atracción principal',
  },
  {
    id: 'tierra-dinosaurios',
    name: 'Tierra de Dinosaurios',
    category: 'juegos',
    categoryLabel: 'Atracciones y juegos',
    xPercent: 21,
    yPercent: 40,
    description:
      'Sendero temático con dinosaurios a escala real, cascada y puntos fotográficos para toda la familia.',
    highlight: '¡Novedad!',
  },
  {
    id: 'juegos-infantiles-oeste',
    name: 'Juegos Infantiles Oeste',
    category: 'juegos',
    categoryLabel: 'Atracciones y juegos',
    xPercent: 26,
    yPercent: 74,
    description:
      'Sector con mangrullos, toboganes coloridos y piso antigolpes pensado para los más chicos.',
  },
  {
    id: 'juegos-infantiles-este',
    name: 'Rueda y Juegos Este',
    category: 'juegos',
    categoryLabel: 'Atracciones y juegos',
    xPercent: 76,
    yPercent: 64,
    description:
      'Juegos mecánicos, circuitos de aventura y vistas panorámicas hacia el río.',
  },
  {
    id: 'patio-comidas',
    name: 'Patio de Comidas + Arcade',
    category: 'gastronomia',
    categoryLabel: 'Gastronomía',
    xPercent: 31,
    yPercent: 22,
    description:
      'Espacio cubierto con propuestas gastronómicas, meriendas, mesas familiares y zona arcade.',
  },
  {
    id: 'cine-4d',
    name: 'Cines del Puerto 4D',
    category: 'servicios',
    categoryLabel: 'Servicios y Cine 4D',
    xPercent: 68,
    yPercent: 28,
    description:
      'Sala climatizada con tecnología E-Motion 4D, efectos de agua, viento y sonido envolvente.',
  },
  {
    id: 'sanitarios',
    name: 'Sanitarios y Cambiadores',
    category: 'servicios',
    categoryLabel: 'Servicios',
    xPercent: 57,
    yPercent: 72,
    description:
      'Baños familiares accesibles y sector de cambiadores para bebés en ubicación central.',
  },
  {
    id: 'ingreso',
    name: 'Acceso Principal e Informes',
    category: 'servicios',
    categoryLabel: 'Servicios',
    xPercent: 49,
    yPercent: 86,
    description:
      'Portal de bienvenida, puesto de asistencia al visitante y punto de encuentro.',
  },
];

export const MAP_REFERENCES = [
  { id: 'ref-1', label: 'Atracciones y juegos', category: 'juegos' as const },
  { id: 'ref-2', label: 'Tierra de Dinosaurios', category: 'juegos' as const },
  { id: 'ref-3', label: 'Juegos Infantiles', category: 'juegos' as const },
  { id: 'ref-4', label: 'Cines del Puerto 4D', category: 'servicios' as const },
  { id: 'ref-5', label: 'Patio de Comidas', category: 'gastronomia' as const },
  { id: 'ref-6', label: 'Sanitarios y Acceso', category: 'servicios' as const },
];
