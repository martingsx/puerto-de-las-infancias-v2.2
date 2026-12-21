import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Crown, Film, MapPin, Sparkles, Utensils } from 'lucide-react';
import photoAtracciones from '../assets/photo-atracciones.jpg';
import photoCine4d from '../assets/photo-cine4d.jpg';
import photoComidas from '../assets/photo-comidas.jpg';
import photoJuegos from '../assets/photo-juegos.jpg';
import type { ActiveModalType, NavigateOptions, PageId } from '../types';
import { HoloCard } from './HoloCard';

interface ExperiencesSectionProps {
  onNavigate: (page: PageId, options?: NavigateOptions) => void;
  onOpenModal: (modal: ActiveModalType) => void;
}

function CarouselCardIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path d="M5 10.5 L14 5 L23 10.5 Z" fill="#F26532" />
      <rect x="13.2" y="10.5" width="1.6" height="10.5" fill="#F26532" />
      <path d="M8.5 16.5 C8.5 14.8, 10.5 14, 12 15 L12 18.5 L9 18.5 Z" fill="#F26532" />
      <path d="M16 15 C17.5 14, 19.5 14.8, 19.5 16.5 L19 18.5 L16 18.5 Z" fill="#F26532" />
      <line x1="10" y1="10.5" x2="10" y2="21" stroke="#F26532" strokeWidth="1.4" />
      <line x1="18" y1="10.5" x2="18" y2="21" stroke="#F26532" strokeWidth="1.4" />
      <rect x="5.5" y="21" width="17" height="2.4" rx="1.2" fill="#F26532" />
    </svg>
  );
}

function SlideCardIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path
        d="M8 22 V8.5 C8 7.4 8.9 6.5 10 6.5 C11.1 6.5 12 7.4 12 8.5 V22"
        stroke="#F26532"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line x1="8" y1="12" x2="12" y2="12" stroke="#F26532" strokeWidth="1.8" />
      <line x1="8" y1="16" x2="12" y2="16" stroke="#F26532" strokeWidth="1.8" />
      <line x1="8" y1="20" x2="12" y2="20" stroke="#F26532" strokeWidth="1.8" />
      <path
        d="M12 10.5 C15.5 10.5, 17 19.5, 22 21.5"
        stroke="#F26532"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ExperiencesSection({ onNavigate, onOpenModal }: ExperiencesSectionProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="experiencias"
      className="pt-14 sm:pt-20 pb-10 bg-white dark:bg-puerto-purple bg-carnival-dots transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Section Editorial Header */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 sm:mb-12"
        >
          <div>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-puerto-lavender dark:bg-white/10 border border-puerto-purple/10 dark:border-white/15 text-puerto-magenta dark:text-puerto-yellow text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              Mundos de Diversión
            </span>
            <h2 className="font-display text-[32px] sm:text-[44px] lg:text-[50px] leading-[0.98]">
              <span className="text-puerto-purple-title dark:text-white">Descubrí nuestras </span>
              <span className="text-puerto-magenta-title dark:text-puerto-yellow">experiencias</span>
            </h2>
          </div>

          <p className="text-sm sm:text-[15.5px] text-gray-600 dark:text-white/80 max-w-md leading-relaxed">
            Desde el carrusel de tres niveles más grande del mundo hasta cine inmersivo E-Motion,
            plazas blandas y gastronomía cubierta para toda la familia.
          </p>
        </motion.div>

        {/* ASYMMETRIC MODERN BENTO GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* 1. FLAGSHIP FEATURED CARD: EL GRAN CARRUSEL (Spans 5 cols & 2 rows on Desktop to frame the 3-story portrait photo!) */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 lg:row-span-2"
          >
            <HoloCard
              asDiv
              className="group h-full rounded-[28px] bg-puerto-lavender dark:bg-puerto-purple-card border border-puerto-purple/10 dark:border-white/15 shadow-[0_10px_30px_rgba(94,30,116,0.08)] hover:shadow-[0_18px_40px_rgba(94,30,116,0.18)] flex flex-col overflow-hidden"
            >
              {/* Tall Portrait Photo Container showing all 3 levels of the Carousel */}
              <div className="relative h-[320px] sm:h-[380px] lg:h-[410px] w-full overflow-hidden">
                <img
                  src={photoAtracciones}
                  alt="Gran carrusel de tres niveles en Puerto de las Infancias"
                  loading="lazy"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#2B0A38]/80 via-[#2B0A38]/15 to-transparent"
                />

                {/* Top Floating Badge */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-puerto-yellow text-[#1E1E1E] text-xs font-bold shadow-md">
                    <Crown className="w-3.5 h-3.5 text-puerto-purple" />
                    El más grande del mundo
                  </span>
                  <span className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center shrink-0">
                    <CarouselCardIcon />
                  </span>
                </div>

                {/* Bottom Overlay Chips */}
                <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-semibold border border-white/25">
                    3 Pisos Iluminados
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-xs font-semibold border border-white/25">
                    Plaza Central
                  </span>
                </div>
              </div>

              {/* Card Copy & Dual Actions */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-puerto-purple dark:text-white text-[26px] sm:text-[30px] leading-[1.05]">
                    El Gran Carrusel
                  </h3>
                  <p className="mt-2.5 text-sm sm:text-[15px] text-gray-700 dark:text-white/85 leading-relaxed">
                    Nuestra atracción insignia en el corazón del parque: tres niveles de arte
                    clásico, carrozas, escaleras imperiales, música y miles de luces cálidas para
                    maravillar a grandes y chicos.
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-puerto-purple/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('mapa', { pinId: 'carrusel' })}
                    className="inline-flex items-center gap-1.5 bg-puerto-purple dark:bg-puerto-yellow text-white dark:text-[#1E1E1E] hover:bg-puerto-magenta dark:hover:bg-[#ffca26] text-xs sm:text-[13.5px] font-bold px-4 py-2.5 rounded-full transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Ubicar en el mapa</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenModal('carrusel')}
                    className="inline-flex items-center gap-1 text-xs sm:text-[13.5px] font-bold text-puerto-magenta dark:text-puerto-yellow hover:underline"
                  >
                    <span>Ver detalles</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </HoloCard>
          </motion.div>

          {/* 2. WIDE TOP-RIGHT BENTO CARD: CINES DEL PUERTO 4D */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="lg:col-span-7"
          >
            <HoloCard
              asDiv
              className="group h-full rounded-[28px] bg-puerto-blush dark:bg-puerto-purple-card border border-puerto-purple/10 dark:border-white/15 shadow-[0_10px_30px_rgba(94,30,116,0.06)] hover:shadow-[0_18px_40px_rgba(94,30,116,0.16)] grid grid-cols-1 sm:grid-cols-12 overflow-hidden"
            >
              <div className="sm:col-span-6 relative min-h-[220px] sm:min-h-full overflow-hidden">
                <img
                  src={photoCine4d}
                  alt="Marquesina roja de Cines del Puerto 4D"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-puerto-magenta text-white text-[11px] font-bold shadow-md">
                  <Film className="w-3.5 h-3.5" />
                  Tecnología E-Motion
                </span>
              </div>

              <div className="sm:col-span-6 p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-puerto-magenta dark:text-puerto-yellow">
                    Experiencia Sensorial
                  </span>
                  <h3 className="mt-1 font-display text-puerto-purple dark:text-white text-[25px] sm:text-[28px] leading-[1.05]">
                    Cines del Puerto 4D
                  </h3>
                  <p className="mt-2.5 text-sm text-gray-700 dark:text-white/85 leading-relaxed">
                    Butacas sincronizadas, ráfagas de viento, rocío de agua, aromas y sonido
                    envolvente 360° en nuestra sala climatizada.
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {['Agua + Viento', 'Movimiento 4D', 'Aromas'].map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-lg bg-white dark:bg-puerto-purple text-puerto-purple dark:text-puerto-yellow text-[11px] font-semibold border border-puerto-purple/10 dark:border-white/15"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-puerto-purple/10 dark:border-white/10 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('cine4d')}
                    className="inline-flex items-center gap-2 bg-puerto-magenta hover:bg-[#ef1794] text-white text-xs sm:text-[13.5px] font-bold px-4 py-2.5 rounded-full transition-colors shadow-sm"
                  >
                    <span>Cartelera y Pases QR</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigate('mapa', { pinId: 'cine-4d' })}
                    className="p-2 rounded-full text-puerto-purple dark:text-white/80 hover:bg-white dark:hover:bg-white/10 transition-colors"
                    title="Ver Cine 4D en el mapa"
                    aria-label="Ver Cine 4D en el mapa"
                  >
                    <MapPin className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </HoloCard>
          </motion.div>

          {/* 3. BOTTOM-RIGHT CARD A: JUEGOS INFANTILES */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <HoloCard
              asDiv
              className="group h-full rounded-[28px] bg-puerto-lavender dark:bg-puerto-purple-card border border-puerto-purple/10 dark:border-white/15 shadow-[0_10px_30px_rgba(94,30,116,0.06)] hover:shadow-[0_18px_40px_rgba(94,30,116,0.16)] flex flex-col overflow-hidden"
            >
              <div className="relative h-[205px] w-full overflow-hidden">
                <img
                  src={photoJuegos}
                  alt="Juegos infantiles coloridos y toboganes en el parque"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center">
                  <SlideCardIcon />
                </span>
                <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-puerto-green text-white text-[11px] font-bold shadow">
                  Piso Antigolpes
                </span>
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-puerto-purple dark:text-white text-[22px] leading-tight">
                    Juegos Infantiles
                  </h3>
                  <p className="mt-2 text-xs sm:text-[13.5px] text-gray-700 dark:text-white/85 leading-relaxed">
                    Mangrullos multinivel, toboganes tubo, trepadores y circuitos seguros para
                    todas las edades.
                  </p>
                </div>

                <div className="mt-4 pt-3.5 border-t border-puerto-purple/10 dark:border-white/10 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onNavigate('mapa', { pinId: 'juegos-infantiles-oeste' })}
                    className="inline-flex items-center gap-1 text-xs font-bold text-puerto-purple dark:text-puerto-yellow hover:underline"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Ver sectores</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenModal('juegos')}
                    className="text-xs font-bold text-puerto-magenta dark:text-white/90 hover:underline"
                  >
                    + Info
                  </button>
                </div>
              </div>
            </HoloCard>
          </motion.div>

          {/* 4. BOTTOM-RIGHT CARD B: PATIO DE COMIDAS + ARCADE */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="lg:col-span-4"
          >
            <HoloCard
              asDiv
              className="group h-full rounded-[28px] bg-puerto-blush dark:bg-puerto-purple-card border border-puerto-purple/10 dark:border-white/15 shadow-[0_10px_30px_rgba(94,30,116,0.06)] hover:shadow-[0_18px_40px_rgba(94,30,116,0.16)] flex flex-col overflow-hidden"
            >
              <div className="relative h-[205px] w-full overflow-hidden">
                <img
                  src={photoComidas}
                  alt="Mesa del patio de comidas con merienda y lápices de colores"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white shadow-md flex items-center justify-center text-puerto-coral">
                  <Utensils className="w-4 h-4" />
                </span>
                <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-puerto-coral text-white text-[11px] font-bold shadow">
                  Espacio Cubierto + Arcade
                </span>
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-puerto-purple dark:text-white text-[22px] leading-tight">
                    Patio de Comidas
                  </h3>
                  <p className="mt-2 text-xs sm:text-[13.5px] text-gray-700 dark:text-white/85 leading-relaxed">
                    Meriendas, alfajores, cafetería, comidas rápidas, mesas familiares para dibujar
                    y sector de videojuegos Arcade.
                  </p>
                </div>

                <div className="mt-4 pt-3.5 border-t border-puerto-purple/10 dark:border-white/10 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => onNavigate('mapa', { pinId: 'patio-comidas' })}
                    className="inline-flex items-center gap-1 text-xs font-bold text-puerto-purple dark:text-puerto-yellow hover:underline"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Ubicar patio</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenModal('comidas')}
                    className="inline-flex items-center gap-1 text-xs font-bold text-puerto-magenta dark:text-white/90 hover:underline"
                  >
                    <span>Ver propuesta</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </HoloCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
