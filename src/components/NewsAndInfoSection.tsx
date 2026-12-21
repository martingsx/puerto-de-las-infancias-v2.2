import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import {
  ArrowRight,
  Baby,
  Camera,
  ChevronDown,
  Clock,
  ExternalLink,
  Film,
  HelpCircle,
  MapPin,
  Sparkles,
} from 'lucide-react';
import posterPatrulla from '../assets/peliculas/Rectangle 1169.png';
import posterAvengers from '../assets/peliculas/Rectangle 1171.png';
import posterProjectX from '../assets/peliculas/Rectangle 1172.png';
import posterSpiderman from '../assets/peliculas/Rectangle 1173.png';
import posterBreakingBad from '../assets/peliculas/Rectangle 1174.png';
import mascotCinema from '../assets/personajes-iconos/image 489.png';
import photoDinos from '../assets/photo-dinos.jpg';
import { CINEMA_MOVIES } from '../data/cinemaData';
import type { ActiveModalType, CinemaMovie, NavigateOptions, PageId } from '../types';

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

const FAQ_ITEMS = [
  {
    id: 'faq-horarios',
    question: '¿En qué horario abre Puerto de las Infancias?',
    answer:
      '¡Hoy abrimos de 14:00 a 20:00 hs! Te recomendamos llegar temprano para recorrer con tranquilidad El Gran Carrusel, Tierra de Dinosaurios, ambos sectores de Juegos Infantiles y disfrutar una función en Cines del Puerto 4D.',
  },
  {
    id: 'faq-cine4d',
    question: '¿Cómo reservo lugares para Cines del Puerto 4D?',
    answer:
      'Desde la sección Cine 4D de esta web podés consultar la cartelera del día, filtrar por horario o efectos sensoriales (Agua + Viento, Movimiento 4D, Burbujas + Aromas) y generar al instante tu pase digital con código QR para presentar 10 minutos antes de la función.',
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

function RoundedYellowStar() {
  return (
    <svg
      width="34"
      height="34"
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
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-horarios');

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

  return (
    <section
      id="novedades"
      ref={sectionRef}
      className="pt-6 sm:pt-10 pb-16 sm:pb-24 bg-white dark:bg-puerto-purple transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-20">
        {/* ============================================================
            1. NOVEDAD DESTACADA: TIERRA DE DINOSAURIOS
            ============================================================ */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <RoundedYellowStar />
            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-puerto-magenta dark:text-puerto-yellow">
                Imperdible de la Temporada
              </span>
              <h2 className="font-display text-[#1E1E1E] dark:text-white text-[28px] sm:text-[38px] leading-none">
                Novedades en el Parque
              </h2>
            </div>
          </div>

          <motion.article
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="group rounded-[30px] bg-puerto-lavender dark:bg-puerto-purple-card border border-puerto-purple/10 dark:border-white/15 overflow-hidden shadow-[0_12px_34px_rgba(94,30,116,0.08)] grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Dinosaur Portal Image */}
            <div className="lg:col-span-6 relative min-h-[250px] sm:min-h-[300px] overflow-hidden">
              <img
                src={photoDinos}
                alt="Portal de madera Tierra de Dinosaurios en Puerto de las Infancias"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
              />
              <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-puerto-green text-white text-xs font-bold shadow-md">
                <Sparkles className="w-3.5 h-3.5" />
                ¡Nueva Atracción!
              </span>
              <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/55 backdrop-blur-md text-white text-xs font-medium">
                <Camera className="w-3.5 h-3.5 text-puerto-yellow" />
                Puntos fotográficos jurásicos
              </span>
            </div>

            {/* Content & Actions */}
            <div className="lg:col-span-6 p-6 sm:p-9 lg:p-11 flex flex-col justify-center">
              <h3 className="font-display text-puerto-purple dark:text-puerto-yellow text-[28px] sm:text-[36px] leading-[1.03]">
                ¡Expedición a “Tierra de Dinosaurios”!
              </h3>

              <p className="mt-3.5 font-sans text-gray-700 dark:text-white/90 text-sm sm:text-[16px] leading-relaxed">
                Cruzá el gran portal de madera y adentrate en un sendero natural rodeado de
                dinosaurios a escala real, cascada, vegetación jurásica y estaciones interactivas
                ideales para sacar las mejores fotos en familia.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {['Dinosaurios a escala real', 'Sendero con cascada', 'Apto toda la familia'].map(
                  (chip) => (
                    <span
                      key={chip}
                      className="px-3 py-1 rounded-full bg-white dark:bg-puerto-purple text-puerto-purple dark:text-white text-xs font-semibold border border-puerto-purple/10 dark:border-white/15"
                    >
                      {chip}
                    </span>
                  )
                )}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('mapa', { pinId: 'tierra-dinosaurios' })}
                  className="inline-flex items-center gap-2 bg-puerto-purple dark:bg-puerto-yellow hover:bg-puerto-magenta dark:hover:bg-[#ffca26] text-white dark:text-[#1E1E1E] font-bold text-sm px-6 py-3 rounded-full transition-all shadow-sm"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Ver ubicación en el mapa</span>
                </button>

                <button
                  type="button"
                  onClick={() => onOpenModal('dinosaurios')}
                  className="inline-flex items-center gap-1.5 text-puerto-magenta dark:text-puerto-yellow font-bold text-sm px-4 py-2.5 rounded-full hover:bg-white/70 dark:hover:bg-white/10 transition-colors"
                >
                  <span>Más información</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.article>
        </div>

        {/* ============================================================
            2. HOME PREVIEW: HOY EN CINES DEL PUERTO 4D
            ============================================================ */}
        <div className="rounded-[30px] bg-puerto-blush dark:bg-puerto-purple-deep border border-puerto-purple/10 dark:border-white/15 p-6 sm:p-9 lg:p-10 relative overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7">
            <div className="flex items-center gap-4">
              <img
                src={mascotCinema}
                alt="Carpincho con anteojos 3D y pochoclos"
                loading="lazy"
                className="w-16 h-16 sm:w-20 sm:h-20 object-contain shrink-0 rounded-2xl bg-white dark:bg-puerto-purple-card p-1 shadow-sm border border-puerto-purple/10 dark:border-white/15"
              />
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-puerto-magenta dark:text-puerto-yellow">
                  <Film className="w-3.5 h-3.5" />
                  Cines del Puerto 4D · Sala Climatizada
                </span>
                <h2 className="font-display text-puerto-purple dark:text-white text-[26px] sm:text-[36px] leading-[1.03] mt-0.5">
                  Hoy en Cartelera E-Motion
                </h2>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('cine4d')}
              className="self-start lg:self-auto inline-flex items-center gap-2 bg-puerto-yellow hover:bg-[#ffca26] text-[#1E1E1E] font-bold text-sm px-6 py-3 rounded-full shadow-sm transition-transform hover:scale-[1.02]"
            >
              <span>Ver horarios y reservar pase QR</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* 5 Movies Compact Poster Row */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {CINEMA_MOVIES.map((movie) => (
              <button
                key={movie.id}
                type="button"
                onClick={() => onNavigate('cine4d')}
                className="group rounded-2xl bg-white dark:bg-puerto-purple-card border border-puerto-purple/10 dark:border-white/15 p-2.5 text-left shadow-sm hover:shadow-md hover:-translate-y-1 transition-all flex flex-col"
              >
                <div className="relative w-full aspect-[3/4] rounded-xl overflow-hidden">
                  <img
                    src={POSTER_MAP[movie.posterKey]}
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
                    <h3 className="font-display text-puerto-purple dark:text-white text-[15px] sm:text-[16.5px] leading-tight line-clamp-2">
                      {movie.title}
                    </h3>
                    <p className="mt-1 text-[11px] text-gray-500 dark:text-white/70 truncate">
                      {movie.rating}
                    </p>
                  </div>

                  <div className="mt-2 pt-2 border-t border-gray-100 dark:border-white/10 flex items-center justify-between text-[11px] font-bold text-puerto-magenta dark:text-puerto-yellow">
                    <span>{movie.showtimes[0]} hs</span>
                    <span>+{movie.showtimes.length - 1} func.</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* ============================================================
            3. PLANIFICÁ TU VISITA + PREGUNTAS FRECUENTES (ACCORDION)
            ============================================================ */}
        <div id="visita" className="scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-puerto-lavender dark:bg-white/10 text-puerto-purple dark:text-puerto-yellow text-xs font-bold uppercase tracking-wider mb-3">
              Información Útil
            </span>
            <h2 className="font-display text-[30px] sm:text-[42px] leading-[1.02]">
              <span className="text-puerto-purple-title dark:text-white">Planificá tu </span>
              <span className="text-puerto-magenta-title dark:text-puerto-yellow">visita</span>
            </h2>
            <p className="mt-2.5 text-sm sm:text-[15.5px] text-gray-600 dark:text-white/80">
              Todo lo que necesitás saber antes de venir para disfrutar el día al máximo.
            </p>
          </div>

          {/* 3 Modern Visitor Bento Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Card 1: Horarios */}
            <div className="rounded-[24px] bg-puerto-blush dark:bg-puerto-purple-card border border-puerto-purple/10 dark:border-white/15 p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-puerto-sky/15 text-puerto-sky flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6" />
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-puerto-green mb-1">
                  <span className="h-2 w-2 rounded-full bg-puerto-green animate-pulse" />
                  Abierto hoy
                </span>
                <h3 className="font-display text-puerto-purple dark:text-white text-2xl">
                  Horarios del Parque
                </h3>
                <p className="mt-1 font-playful font-bold text-puerto-magenta dark:text-puerto-yellow text-xl">
                  14:00 a 20:00 hs
                </p>
                <p className="mt-2 text-sm text-gray-600 dark:text-white/80 leading-relaxed">
                  Llegá temprano para disfrutar el atardecer iluminado en El Gran Carrusel y las
                  funciones de Cine 4D.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onOpenModal('horarios')}
                className="mt-5 self-start inline-flex items-center gap-1.5 text-xs font-bold text-puerto-purple dark:text-puerto-yellow hover:underline"
              >
                <span>Ver recomendaciones de horario</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Card 2: Cómo llegar */}
            <div className="rounded-[24px] bg-puerto-lavender dark:bg-puerto-purple-card border border-puerto-purple/10 dark:border-white/15 p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-puerto-magenta/15 text-puerto-magenta dark:text-puerto-yellow flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6" />
                </div>
                <span className="block text-xs font-bold text-puerto-magenta dark:text-puerto-yellow mb-1">
                  Acceso Principal e Informes
                </span>
                <h3 className="font-display text-puerto-purple dark:text-white text-2xl">
                  Cómo llegar
                </h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-white/80 leading-relaxed">
                  Consultá nuestra ubicación exacta en Google Maps o explorá de antemano las 8 zonas
                  del predio en el mapa ilustrado.
                </p>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href="https://share.google/uU6c2liykMUqEMmpB"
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

            {/* Card 3: Servicios y Consejos */}
            <div className="rounded-[24px] bg-puerto-blush dark:bg-puerto-purple-card border border-puerto-purple/10 dark:border-white/15 p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-puerto-green/15 text-puerto-green flex items-center justify-center mb-4">
                  <Baby className="w-6 h-6" />
                </div>
                <span className="block text-xs font-bold text-puerto-green mb-1">
                  Comodidad Familiar
                </span>
                <h3 className="font-display text-puerto-purple dark:text-white text-2xl">
                  Servicios y Consejos
                </h3>
                <p className="mt-2 text-sm text-gray-600 dark:text-white/80 leading-relaxed">
                  Sanitarios accesibles, cambiadores para bebés, Patio de Comidas cubierto, puestos
                  de asistencia y áreas de descanso.
                </p>
              </div>

              <button
                type="button"
                onClick={() => onOpenModal('consejos')}
                className="mt-5 self-start inline-flex items-center gap-1.5 text-xs font-bold text-puerto-purple dark:text-puerto-yellow hover:underline"
              >
                <span>Ver guía completa para familias</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Interactive FAQ Accordion */}
          <div className="mt-8 rounded-[26px] bg-white dark:bg-puerto-purple-card border border-gray-200/80 dark:border-white/15 p-5 sm:p-8 shadow-[0_8px_28px_rgba(94,30,116,0.05)]">
            <div className="flex items-center gap-2.5 mb-5">
              <HelpCircle className="w-5 h-5 text-puerto-magenta dark:text-puerto-yellow shrink-0" />
              <h3 className="font-display text-puerto-purple dark:text-white text-xl sm:text-2xl">
                Preguntas Frecuentes
              </h3>
            </div>

            <div className="divide-y divide-gray-100 dark:divide-white/10">
              {FAQ_ITEMS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="py-3.5 first:pt-1 last:pb-1">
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
                          <p className="pt-2 pb-2 pr-10 text-sm text-gray-600 dark:text-white/80 leading-relaxed">
                            {faq.answer}
                          </p>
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
