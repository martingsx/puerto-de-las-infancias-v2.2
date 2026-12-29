import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import {
  ArrowRight,
  Baby,
  Camera,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Crown,
  ExternalLink,
  Film,
  HelpCircle,
  Mail,
  MapPin,
  Sparkles,
  Ticket,
} from 'lucide-react';
import posterPatrulla from '../assets/peliculas/Rectangle 1169.png';
import posterAvengers from '../assets/peliculas/Rectangle 1171.png';
import posterProjectX from '../assets/peliculas/Rectangle 1172.png';
import posterSpiderman from '../assets/peliculas/Rectangle 1173.png';
import posterBreakingBad from '../assets/peliculas/Rectangle 1174.png';
import mascotCinema from '../assets/personajes-iconos/image 489.png';
import photoAerial from '../assets/Banner Nocturno.webp';
import photoAtracciones from '../assets/El Gran Carrusel.webp';
import photoCine4d from '../assets/Cine 4D.webp';
import photoComidas from '../assets/Patio de Comidas.webp';
import photoDinos from '../assets/tierra-dinos.webp';
import photoJuegos from '../assets/Juegos Infantiles.webp';
import { useParkData } from '../context/useParkData';
import type { ActiveModalType, CinemaMovie, NavigateOptions, PageId, ParkNewsItem } from '../types';
import { PARK_ADDRESS, PARK_MAPS_URL } from './Navbar';

interface NewsAndInfoSectionProps {
  onNavigate: (page: PageId, options?: NavigateOptions) => void;
  onOpenModal: (modal: ActiveModalType) => void;
}

const POSTER_MAP: Record<CinemaMovie['posterKey'], string> = {
  patrulla: posterPatrulla,
  avengers: posterAvengers,
  projectx: posterProjectX,
  spiderman: posterSpiderman,
  breakingbad: posterBreakingBad,
};

const NEWS_IMAGE_MAP: Record<ParkNewsItem['imageKey'], string> = {
  dinos: photoDinos,
  aerial: photoAerial,
  atracciones: photoAtracciones,
  cine4d: photoCine4d,
  juegos: photoJuegos,
  comidas: photoComidas,
};

function RoundedYellowStar() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="news-star shrink-0"
    >
      <path
        d="M14.3 3.4C15 1.8 17 1.8 17.7 3.4L20.3 9C20.6 9.6 21.2 10 21.8 10.1L27.9 10.9C29.7 11.1 30.4 13.3 29.1 14.5L24.6 18.7C24.1 19.2 23.9 19.8 24 20.5L25.2 26.5C25.5 28.3 23.7 29.6 22.1 28.7L16.8 25.8C16.3 25.5 15.7 25.5 15.2 25.8L9.9 28.7C8.3 29.6 6.5 28.3 6.8 26.5L8 20.5C8.1 19.8 7.9 19.2 7.4 18.7L2.9 14.5C1.6 13.3 2.3 11.1 4.1 10.9L10.2 10.1C10.8 10 11.4 9.6 11.7 9L14.3 3.4Z"
        fill="#FABB0B"
      />
    </svg>
  );
}

export function NewsAndInfoSection({ onNavigate, onOpenModal }: NewsAndInfoSectionProps) {
  const { parkData } = useParkData();
  const { schedule, pricing, movies, news } = parkData;
  const activeNews = news.filter((n) => n.isActive);

  const sectionRef = useRef<HTMLElement>(null);
  const moviesTrackRef = useRef<HTMLDivElement>(null);
  const [activeMovieSlide, setActiveMovieSlide] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-precios');

  const faqItems = [
    {
      id: 'faq-precios',
      question: '¿Cuál es el valor de las entradas al parque, las atracciones y el Cine 4D?',
      isPricing: true,
      answer: '',
    },
    {
      id: 'faq-horarios',
      question: '¿En qué horario abre Puerto de las Infancias?',
      answer: `Nuestro horario habitual es de ${schedule.openHoursText}. Podés verificar en la barra superior de la web el estado de apertura actualizado del día antes de salir.`,
    },
    {
      id: 'faq-cine4d',
      question: '¿Cómo consulto las funciones de Cines del Puerto 4D?',
      answer:
        'Desde la sección Cine 4D de esta web podés consultar la cartelera del día, filtrar por horario o efectos sensoriales (Agua + Viento, Movimiento 4D, Burbujas + Aromas) y revisar los horarios de cada función.',
    },
    {
      id: 'faq-reservas',
      question: '¿Cómo se reservan visitas escolares o sesiones de fotos de 15 años?',
      isReservations: true,
      answer: `Para coordinar contingentes escolares, jardines o producciones fotográficas de 15 años en el parque, podés escribirnos directamente a ${pricing.reservationsEmail} usando el botón de reservas especiales.`,
    },
    {
      id: 'faq-edades',
      question: '¿Las atracciones son aptas para todas las edades?',
      answer:
        'Sí. El parque está diseñado para toda la familia: contamos con sectores de juegos con piso antigolpes para los más chiquitos, circuitos de aventura, sendero peatonal en Tierra de Dinosaurios, el Gran Carrusel de tres pisos y películas ATP y para adolescentes/adultos en la sala 4D.',
    },
    {
      id: 'faq-servicios',
      question: '¿Hay opciones gastronómicas, espacios cubiertos y cambiadores?',
      answer:
        '¡Por supuesto! Disponemos de un Patio de Comidas cubierto con meriendas, cafetería, opciones dulces y saladas, mesas familiares y zona Arcade, además de sanitarios accesibles y sector de cambiadores para bebés en ubicación central.',
    },
  ];

  useGSAP(
    () => {
      if (shouldReduceMotion || !sectionRef.current) return;
      gsap.to('.news-star', {
        rotation: 12,
        scale: 1.08,
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    },
    { scope: sectionRef, dependencies: [shouldReduceMotion] }
  );

  useEffect(() => {
    const track = moviesTrackRef.current;
    if (!track) return;
    const onScroll = () => {
      const card = track.querySelector<HTMLElement>('[data-home-movie-card]');
      if (!card) return;
      const step = card.offsetWidth + 14;
      if (step > 0) {
        const idx = Math.round(track.scrollLeft / step);
        setActiveMovieSlide(Math.max(0, Math.min(movies.length - 1, idx)));
      }
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => track.removeEventListener('scroll', onScroll);
  }, [movies.length]);

  const scrollMoviesBy = (dir: -1 | 1) => {
    const track = moviesTrackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>('[data-home-movie-card]');
    const step = (card?.offsetWidth ?? 180) + 14;
    const maxScroll = track.scrollWidth - track.clientWidth;

    if (dir === 1 && track.scrollLeft >= maxScroll - 12) {
      track.scrollTo({ left: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    } else if (dir === -1 && track.scrollLeft <= 12) {
      track.scrollTo({ left: maxScroll, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    } else {
      track.scrollBy({ left: dir * step, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  const scrollMoviesTo = (idx: number) => {
    const track = moviesTrackRef.current;
    if (!track) return;
    const card = track.querySelector<HTMLElement>('[data-home-movie-card]');
    const step = (card?.offsetWidth ?? 180) + 14;
    track.scrollTo({ left: idx * step, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <section
      id="novedades"
      ref={sectionRef}
      className="pt-6 sm:pt-10 pb-14 sm:pb-22 bg-white dark:bg-puerto-purple transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-18">
        {/* ============================================================
            1. NOVEDADES DEL PARQUE (DINÁMICAS DESDE PANEL ADMIN)
            ============================================================ */}
        {activeNews.length > 0 && (
          <div>
            <div className="flex items-center gap-3 mb-5">
              <RoundedYellowStar />
              <div>
                <span className="block text-[11px] font-bold uppercase tracking-wider text-puerto-magenta dark:text-puerto-yellow">
                  Imperdible de la Temporada
                </span>
                <h2 className="font-display text-[#1E1E1E] dark:text-white text-[26px] sm:text-[36px] leading-none">
                  Novedades en el Parque
                </h2>
              </div>
            </div>

            <div className="space-y-5">
              {activeNews.map((item) => {
                const imgSrc = item.customImageUrl || NEWS_IMAGE_MAP[item.imageKey] || photoDinos;
                return (
                  <motion.article
                    key={item.id}
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45 }}
                    className="group rounded-[26px] sm:rounded-[30px] bg-puerto-lavender dark:bg-puerto-purple-card border border-puerto-purple/10 dark:border-white/15 overflow-hidden shadow-[0_12px_34px_rgba(94,30,116,0.08)] grid grid-cols-1 lg:grid-cols-12"
                  >
                    <div className="lg:col-span-6 relative h-[200px] sm:h-[270px] lg:h-auto lg:min-h-[300px] overflow-hidden">
                      <img
                        src={imgSrc}
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
                      />
                      <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-puerto-green text-white text-xs font-bold shadow-md">
                        <Sparkles className="w-3.5 h-3.5" />
                        {item.badge}
                      </span>
                      {item.photoCaption && (
                        <span className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md text-white text-xs font-medium">
                          <Camera className="w-3.5 h-3.5 text-puerto-yellow" />
                          {item.photoCaption}
                        </span>
                      )}
                    </div>

                    <div className="lg:col-span-6 p-5 sm:p-9 lg:p-11 flex flex-col justify-center">
                      <h3 className="font-display text-puerto-purple dark:text-puerto-yellow text-[24px] sm:text-[34px] leading-[1.03]">
                        {item.title}
                      </h3>

                      <p className="mt-2.5 sm:mt-3.5 font-sans text-gray-700 dark:text-white/90 text-xs sm:text-[15.5px] leading-relaxed">
                        {item.description}
                      </p>

                      {item.chips.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-1.5 sm:gap-2">
                          {item.chips.map((chip) => (
                            <span
                              key={chip}
                              className="px-2.5 py-1 rounded-full bg-white dark:bg-puerto-purple text-puerto-purple dark:text-white text-[11px] font-semibold border border-puerto-purple/10 dark:border-white/15"
                            >
                              {chip}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="mt-5 sm:mt-7 flex flex-wrap items-center gap-2.5 sm:gap-3">
                        {item.mapPinId && (
                          <button
                            type="button"
                            onClick={() => onNavigate('mapa', { pinId: item.mapPinId })}
                            className="inline-flex items-center gap-2 bg-puerto-purple dark:bg-puerto-yellow hover:bg-puerto-magenta dark:hover:bg-[#ffca26] text-white dark:text-[#1E1E1E] font-bold text-xs sm:text-sm px-5 py-2.5 sm:py-3 rounded-full transition-all shadow-sm"
                          >
                            <MapPin className="w-4 h-4" />
                            <span>Ver en el mapa</span>
                          </button>
                        )}

                        {item.id === 'tierra-dinosaurios' && (
                          <button
                            type="button"
                            onClick={() => onOpenModal('dinosaurios')}
                            className="inline-flex items-center gap-1.5 text-puerto-magenta dark:text-puerto-yellow font-bold text-xs sm:text-sm px-3.5 py-2 rounded-full hover:bg-white/70 dark:hover:bg-white/10 transition-colors"
                          >
                            <span>Más información</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        )}

        {/* ============================================================
            2. HOME PREVIEW: HOY EN CARTELERA E-MOTION
            ============================================================ */}
        <div className="rounded-[26px] sm:rounded-[30px] bg-puerto-blush dark:bg-puerto-purple-deep border border-puerto-purple/10 dark:border-white/15 p-5 sm:p-8 lg:p-10 relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5 sm:mb-6">
            <div className="flex items-center gap-3.5">
              <img
                src={mascotCinema}
                alt="Carpincho con anteojos 3D y pochoclos"
                loading="lazy"
                className="w-14 h-14 sm:w-18 sm:h-18 object-contain shrink-0 rounded-2xl bg-white dark:bg-puerto-purple-card p-1 shadow-sm border border-puerto-purple/10 dark:border-white/15"
              />
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-puerto-magenta dark:text-puerto-yellow">
                  <Film className="w-3.5 h-3.5" />
                  Cines del Puerto 4D
                </span>
                <h2 className="font-display text-puerto-purple dark:text-white text-[22px] sm:text-[34px] leading-[1.03] mt-0.5">
                  Hoy en Cartelera E-Motion
                </h2>
              </div>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate('cine4d')}
                className="inline-flex items-center gap-2 bg-puerto-yellow hover:bg-[#ffca26] text-[#1E1E1E] font-bold text-xs sm:text-sm px-4 sm:px-5 py-2.5 rounded-full shadow-sm transition-transform hover:scale-[1.02]"
              >
                <span>Ver cartelera y horarios</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => scrollMoviesBy(-1)}
                  aria-label="Película anterior"
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white dark:bg-puerto-purple-card border border-puerto-purple/15 dark:border-white/20 text-puerto-purple dark:text-puerto-yellow flex items-center justify-center hover:bg-puerto-magenta hover:text-white transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollMoviesBy(1)}
                  aria-label="Siguiente película"
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white dark:bg-puerto-purple-card border border-puerto-purple/15 dark:border-white/20 text-puerto-purple dark:text-puerto-yellow flex items-center justify-center hover:bg-puerto-magenta hover:text-white transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div
            ref={moviesTrackRef}
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            className="flex flex-nowrap gap-3.5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-1 [&::-webkit-scrollbar]:hidden"
          >
            {movies.map((movie) => {
              const posterSrc = movie.customPosterUrl || POSTER_MAP[movie.posterKey];
              return (
                <button
                  key={movie.id}
                  type="button"
                  data-home-movie-card=""
                  onClick={() => onNavigate('cine4d')}
                  className="snap-start shrink-0 w-[158px] sm:w-[195px] lg:w-[222px] group rounded-2xl bg-white dark:bg-puerto-purple-card border border-puerto-purple/10 dark:border-white/15 p-2.5 text-left shadow-sm hover:shadow-md hover:-translate-y-1 transition-all flex flex-col"
                >
                  <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden">
                    <img
                      src={posterSrc}
                      alt={movie.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#2B0A38]/85 backdrop-blur-sm text-puerto-yellow text-[10px] font-bold">
                      {movie.effects}
                    </span>
                  </div>

                  <div className="pt-2.5 px-1 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-display text-puerto-purple dark:text-white text-[14.5px] sm:text-[16px] leading-tight line-clamp-2">
                        {movie.title}
                      </h3>
                      <p className="mt-0.5 text-[11px] text-gray-500 dark:text-white/70 truncate">
                        {movie.rating}
                      </p>
                    </div>

                    <div className="mt-2 pt-2 border-t border-gray-100 dark:border-white/10 flex items-center justify-between text-[11px] font-bold text-puerto-magenta dark:text-puerto-yellow">
                      <span>{movie.showtimes[0]} hs</span>
                      <span>
                        {movie.showtimes.length > 1 ? `+${movie.showtimes.length - 1} func.` : 'Única'}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-3.5 lg:hidden flex items-center justify-center gap-1.5">
            {movies.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                onClick={() => scrollMoviesTo(idx)}
                aria-label={`Deslizar a ${m.title}`}
                className={`h-1.5 rounded-full transition-all ${
                  idx === activeMovieSlide
                    ? 'w-5 bg-puerto-magenta dark:bg-puerto-yellow'
                    : 'w-1.5 bg-puerto-purple/25 dark:bg-white/30'
                }`}
              />
            ))}
          </div>
        </div>

        {/* ============================================================
            3. PLANIFICÁ TU VISITA + PREGUNTAS FRECUENTES (CON PRECIOS Y RESERVAS)
            ============================================================ */}
        <div id="visita" className="scroll-mt-28">
          <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-puerto-lavender dark:bg-white/10 text-puerto-purple dark:text-puerto-yellow text-xs font-bold uppercase tracking-wider mb-2.5">
              Información Útil
            </span>
            <h2 className="font-display text-[28px] sm:text-[42px] leading-[1.02]">
              <span className="text-puerto-purple-title dark:text-white">Planificá tu </span>
              <span className="text-puerto-magenta-title dark:text-puerto-yellow">visita</span>
            </h2>
            <p className="mt-2 text-xs sm:text-[15.5px] text-gray-600 dark:text-white/80">
              Horarios, tarifas, ubicación y reservas especiales para disfrutar el día al máximo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {/* Card 1: Horarios Dinámicos */}
            <div className="rounded-[24px] bg-puerto-blush dark:bg-puerto-purple-card border border-puerto-purple/10 dark:border-white/15 p-5 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-puerto-sky/15 text-puerto-sky flex items-center justify-center mb-3.5">
                  <Clock className="w-5 h-5" />
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-bold mb-1 ${
                    schedule.isOpen ? 'text-puerto-green' : 'text-[#DC2626] dark:text-red-300'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      schedule.isOpen ? 'bg-puerto-green animate-pulse' : 'bg-[#DC2626]'
                    }`}
                  />
                  {schedule.isOpen ? 'Abierto hoy' : schedule.closedBannerText}
                </span>
                <h3 className="font-display text-puerto-purple dark:text-white text-xl sm:text-2xl">
                  Horarios del Parque
                </h3>
                <p className="mt-1 font-playful font-bold text-puerto-magenta dark:text-puerto-yellow text-lg sm:text-xl">
                  {schedule.isOpen ? schedule.openHoursText : 'Hoy cerrado'}
                </p>
                <p className="mt-2 text-xs sm:text-sm text-gray-600 dark:text-white/80 leading-relaxed">
                  {schedule.isOpen
                    ? 'Llegá temprano para disfrutar el atardecer iluminado en El Gran Carrusel y las funciones de Cine 4D.'
                    : schedule.closedReasonText}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onOpenModal('horarios')}
                className="mt-4 self-start inline-flex items-center gap-1.5 text-xs font-bold text-puerto-purple dark:text-puerto-yellow hover:underline"
              >
                <span>Ver recomendaciones de horario</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Card 2: Cómo llegar */}
            <div className="rounded-[24px] bg-puerto-lavender dark:bg-puerto-purple-card border border-puerto-purple/10 dark:border-white/15 p-5 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-puerto-magenta/15 text-puerto-magenta dark:text-puerto-yellow flex items-center justify-center mb-3.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <span className="block text-xs font-bold text-puerto-magenta dark:text-puerto-yellow mb-1">
                  Ubicación Oficial
                </span>
                <h3 className="font-display text-puerto-purple dark:text-white text-xl sm:text-2xl">
                  Cómo llegar
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm font-semibold text-[#1E1E1E] dark:text-white">
                  {PARK_ADDRESS}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-gray-600 dark:text-white/80 leading-relaxed">
                  Abrí la ruta directa en Google Maps o explorá las 8 zonas del predio en el mapa
                  interno.
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={PARK_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-puerto-magenta hover:bg-[#ef1794] text-white text-xs font-bold px-4 py-2 rounded-full transition-colors"
                >
                  <span>Abrir Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('mapa')}
                  className="text-xs font-bold text-puerto-purple dark:text-puerto-yellow hover:underline"
                >
                  Mapa interno
                </button>
              </div>
            </div>

            {/* Card 3: Servicios y Reservas Especiales */}
            <div className="rounded-[24px] bg-puerto-blush dark:bg-puerto-purple-card border border-puerto-purple/10 dark:border-white/15 p-5 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-2xl bg-puerto-green/15 text-puerto-green flex items-center justify-center mb-3.5">
                  <Baby className="w-5 h-5" />
                </div>
                <span className="block text-xs font-bold text-puerto-green mb-1">
                  Familias, Escuelas y 15 Años
                </span>
                <h3 className="font-display text-puerto-purple dark:text-white text-xl sm:text-2xl">
                  Servicios y Reservas
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-gray-600 dark:text-white/80 leading-relaxed">
                  Sanitarios accesibles, cambiadores, Patio de Comidas cubierto y reservas por
                  correo para escuelas o producciones fotográficas de 15 años.
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenModal('reservas')}
                  className="inline-flex items-center gap-1.5 bg-puerto-purple dark:bg-puerto-yellow text-white dark:text-[#1E1E1E] text-xs font-bold px-4 py-2 rounded-full transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Reservas 15 / Escuelas</span>
                </button>
                <button
                  type="button"
                  onClick={() => onOpenModal('consejos')}
                  className="text-xs font-bold text-puerto-magenta dark:text-puerto-yellow hover:underline"
                >
                  Consejos
                </button>
              </div>
            </div>
          </div>

          {/* Interactive FAQ Accordion */}
          <div className="mt-6 sm:mt-8 rounded-[24px] sm:rounded-[26px] bg-white dark:bg-puerto-purple-card border border-gray-200/80 dark:border-white/15 p-5 sm:p-8 shadow-[0_8px_28px_rgba(94,30,116,0.05)]">
            <div className="flex items-center gap-2.5 mb-4 sm:mb-5">
              <HelpCircle className="w-5 h-5 text-puerto-magenta dark:text-puerto-yellow shrink-0" />
              <h3 className="font-display text-puerto-purple dark:text-white text-xl sm:text-2xl">
                Preguntas Frecuentes y Tarifas
              </h3>
            </div>

            <div className="divide-y divide-gray-100 dark:divide-white/10">
              {faqItems.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="py-3 first:pt-1 last:pb-1">
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left py-1.5 group focus-visible:outline-none"
                    >
                      <span className="font-sans font-semibold text-sm sm:text-[15.5px] text-[#1E1E1E] dark:text-white group-hover:text-puerto-magenta dark:group-hover:text-puerto-yellow transition-colors">
                        {faq.question}
                      </span>
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all ${
                          isOpen
                            ? 'bg-puerto-magenta text-white rotate-180'
                            : 'bg-puerto-lavender dark:bg-white/10 text-puerto-purple dark:text-puerto-yellow'
                        }`}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          {faq.isPricing ? (
                            <div className="pt-3 pb-2 space-y-3">
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                <div className="rounded-2xl bg-puerto-lavender/75 dark:bg-puerto-purple p-4 border border-puerto-purple/10 dark:border-white/15">
                                  <div className="flex items-center gap-2 text-puerto-purple dark:text-puerto-yellow font-bold text-xs uppercase tracking-wider mb-1.5">
                                    <Ticket className="w-4 h-4 shrink-0" />
                                    <span>Ingreso al Parque</span>
                                  </div>
                                  <p className="text-xs sm:text-sm text-[#1E1E1E] dark:text-white/95 font-medium leading-relaxed">
                                    {pricing.parkEntryPrice}
                                  </p>
                                </div>

                                <div className="rounded-2xl bg-puerto-blush dark:bg-puerto-purple p-4 border border-puerto-purple/10 dark:border-white/15">
                                  <div className="flex items-center gap-2 text-puerto-magenta dark:text-puerto-yellow font-bold text-xs uppercase tracking-wider mb-1.5">
                                    <Crown className="w-4 h-4 shrink-0" />
                                    <span>Atracciones y Juegos</span>
                                  </div>
                                  <p className="text-xs sm:text-sm text-[#1E1E1E] dark:text-white/95 font-medium leading-relaxed">
                                    {pricing.attractionsPrice}
                                  </p>
                                </div>

                                <div className="rounded-2xl bg-puerto-lavender/75 dark:bg-puerto-purple p-4 border border-puerto-purple/10 dark:border-white/15">
                                  <div className="flex items-center gap-2 text-puerto-purple dark:text-puerto-yellow font-bold text-xs uppercase tracking-wider mb-1.5">
                                    <Film className="w-4 h-4 shrink-0" />
                                    <span>Cines del Puerto 4D</span>
                                  </div>
                                  <p className="text-xs sm:text-sm text-[#1E1E1E] dark:text-white/95 font-medium leading-relaxed">
                                    {pricing.cinema4dPrice}
                                  </p>
                                </div>
                              </div>

                              {pricing.pricingNote && (
                                <p className="text-xs text-gray-500 dark:text-white/70 italic">
                                  * {pricing.pricingNote}
                                </p>
                              )}
                            </div>
                          ) : (
                            <div className="pt-2 pb-2 pr-8 space-y-2.5">
                              <p className="text-xs sm:text-sm text-gray-600 dark:text-white/80 leading-relaxed">
                                {faq.answer}
                              </p>
                              {faq.isReservations && (
                                <button
                                  type="button"
                                  onClick={() => onOpenModal('reservas')}
                                  className="inline-flex items-center gap-1.5 bg-puerto-magenta hover:bg-[#ef1794] text-white text-xs font-bold px-4 py-2 rounded-full transition-colors"
                                >
                                  <Mail className="w-3.5 h-3.5" />
                                  <span>Abrir solicitud de reserva por e-mail</span>
                                </button>
                              )}
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
