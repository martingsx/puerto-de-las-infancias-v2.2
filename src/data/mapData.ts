import type { MapPinData } from '../types';

/**
 * Listado centralizado de pines del Mapa del Parque (coordenadas calibradas sobre Mapa.webp).
 */
export const MAP_PINS: MapPinData[] = [
  {
    id: 'carrusel',
    name: 'Carrusel Titán — El más Grande del Mundo',
    category: 'juegos',
    categoryLabel: 'Atracciones y juegos',
    iconType: 'atraccion',
    xPercent: 50,
    yPercent: 71,
    description:
      'El carrusel gigante de tres pisos en el corazón del parque, rodeado de luces, música y carrozas clásicas.',
    highlight: 'Récord Mundial',
  },
  {
    id: 'tierra-dinosaurios',
    name: 'Tierra de Dinosaurios',
    category: 'juegos',
    categoryLabel: 'Atracciones y juegos',
    iconType: 'atraccion',
    xPercent: 72,
    yPercent: 40,
    description:
      'Sector temático con dinosaurios a escala real, carrusel jurásico y puntos fotográficos para toda la familia.',
    highlight: '¡Novedad!',
  },
  {
    id: 'gusanito',
    name: 'Gusanito',
    category: 'juegos',
    categoryLabel: 'Atracciones y juegos',
    iconType: 'atraccion',
    xPercent: 28,
    yPercent: 33,
    description:
      'Clásica montaña rusa infantil del Gusanito con recorrido suave y divertido para los más chicos.',
  },
  {
    id: 'juegos-infantiles-oeste',
    name: 'Juegos Infantiles',
    category: 'juegos',
    categoryLabel: 'Atracciones y juegos',
    iconType: 'atraccion',
    xPercent: 27,
    yPercent: 59,
    description:
      'Plaza infantil con mangrullos, toboganes coloridos y piso blando antigolpes.',
  },
  {
    id: 'juegos-infantiles-este',
    name: 'Juegos Infantiles',
    category: 'juegos',
    categoryLabel: 'Atracciones y juegos',
    iconType: 'atraccion',
    xPercent: 73,
    yPercent: 58,
    description:
      'Plaza infantil con el gran cohete interactivo, hamacas, toboganes y piso antigolpes.',
  },
  {
    id: 'munecos-tematicos',
    name: 'Muñecos Temáticos',
    category: 'juegos',
    categoryLabel: 'Atracciones y juegos',
    iconType: 'atraccion',
    xPercent: 73,
    yPercent: 86,
    description:
      'Esculturas y personajes temáticos del parque ideales para sacarse fotos en familia.',
  },
  {
    id: 'patio-comidas',
    name: 'Patio de Comidas',
    category: 'gastronomia',
    categoryLabel: 'Gastronomía',
    iconType: 'comidas',
    xPercent: 46.5,
    yPercent: 28.5,
    description:
      'Espacio cubierto con hamburguesas, gaseosas, meriendas, cafetería y mesas familiares.',
  },
  {
    id: 'boleteria',
    name: 'Boletería',
    category: 'servicios',
    categoryLabel: 'Entradas y Tickets',
    iconType: 'boleteria',
    xPercent: 53.5,
    yPercent: 28.5,
    description:
      'Sector de boletería en el Patio de Comidas para adquirir entradas al parque, atracciones y Cine 4D.',
  },
  {
    id: 'cine-4d',
    name: 'Cine 4D e-Motion',
    category: 'servicios',
    categoryLabel: 'Cine 4D',
    iconType: 'cine',
    xPercent: 49,
    yPercent: 16,
    description:
      'Sala climatizada con tecnología E-Motion 4D, butacas móviles, agua, viento y sonido envolvente.',
  },
  {
    id: 'banos-oeste',
    name: 'Baños (Oeste)',
    category: 'servicios',
    categoryLabel: 'Sanitarios',
    iconType: 'banos',
    xPercent: 39,
    yPercent: 31,
    description:
      'Sanitarios familiares accesibles y cambiadores para bebés junto al Patio de Comidas (ala izquierda).',
  },
  {
    id: 'banos-este',
    name: 'Baños (Este)',
    category: 'servicios',
    categoryLabel: 'Sanitarios',
    iconType: 'banos',
    xPercent: 61,
    yPercent: 31,
    description:
      'Sanitarios familiares accesibles y cambiadores para bebés junto al Patio de Comidas (ala derecha).',
  },
  {
    id: 'parking',
    name: 'Estacionamiento',
    category: 'servicios',
    categoryLabel: 'Estacionamiento',
    iconType: 'parking',
    xPercent: 16,
    yPercent: 44,
    description:
      'Acceso al estacionamiento vehicular ubicado sobre el lateral izquierdo del predio.',
  },
  {
    id: 'camping',
    name: 'Camping Municipal',
    category: 'servicios',
    categoryLabel: 'Camping',
    iconType: 'camping',
    xPercent: 90,
    yPercent: 76,
    description:
      'Conexión hacia el Camping Municipal sobre el lateral derecho del parque.',
  },
];

export const MAP_REFERENCES = [
  { id: 'ref-1', label: 'Atracciones y Juegos', category: 'juegos' as const, iconType: 'atraccion' as const },
  { id: 'ref-2', label: 'Patio de Comidas', category: 'gastronomia' as const, iconType: 'comidas' as const },
  { id: 'ref-3', label: 'Boletería', category: 'servicios' as const, iconType: 'boleteria' as const },
  { id: 'ref-4', label: 'Cine 4D e-Motion', category: 'servicios' as const, iconType: 'cine' as const },
  { id: 'ref-5', label: 'Baños y Sanitarios', category: 'servicios' as const, iconType: 'banos' as const },
  { id: 'ref-6', label: 'Estacionamiento / Camping', category: 'servicios' as const, iconType: 'parking' as const },
];
