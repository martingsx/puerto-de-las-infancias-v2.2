import { motion, useReducedMotion } from 'framer-motion';
import { Compass, HeartHandshake, ShieldCheck, Sparkles, Trees } from 'lucide-react';
import photoAerial from '../assets/Banner Nocturno.webp';
import type { ActiveModalType, NavigateOptions, PageId } from '../types';

interface FamilyMagicBannerProps {
  onNavigate: (page: PageId, options?: NavigateOptions) => void;
  onOpenModal: (modal: ActiveModalType) => void;
}

const PARK_HIGHLIGHTS = [
  {
    icon: Sparkles,
    title: '3 Niveles',
    detail: 'Carrusel récord mundial',
  },
  {
    icon: Trees,
    title: 'Aire libre y salas',
    detail: 'Cine 4D y patio cubierto',
  },
  {
    icon: ShieldCheck,
    title: 'Juego seguro',
    detail: 'Pisos blandos antigolpes',
  },
  {
    icon: HeartHandshake,
    title: '100% Familiar',
    detail: 'Baños y cambiadores',
  },
];

export function FamilyMagicBanner({ onNavigate, onOpenModal }: FamilyMagicBannerProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="familia"
      className="py-6 sm:py-12 bg-white dark:bg-puerto-purple transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <motion.div
          data-dark-bg="true"
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="group relative rounded-[26px] sm:rounded-[34px] overflow-hidden bg-[#2E0B3C] text-white shadow-[0_20px_50px_rgba(46,11,60,0.24)] border border-white/10"
        >
          {/* MOBILE AERIAL HEADER WITH SEAMLESS GRADIENT MELT (No hard horizontal cut) */}
          <div className="relative h-[205px] sm:h-[260px] lg:hidden w-full overflow-hidden">
            <img
              src={photoAerial}
              alt="Vista aérea nocturna del Gran Carrusel y Tierra de Dinosaurios"
              loading="lazy"
              className="w-full h-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-black/10 via-[#2E0B3C]/45 to-[#2E0B3C]"
            />
          </div>

          {/* DESKTOP RIGHT FULL-BLEED AERIAL PHOTO WITH SEAMLESS LEFT MELT */}
          <div className="hidden lg:block absolute inset-y-0 right-0 w-[56%] overflow-hidden">
            <img
              src={photoAerial}
              alt="Vista aérea nocturna del Gran Carrusel y Tierra de Dinosaurios"
              loading="lazy"
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-1000 ease-out"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#2E0B3C] via-[#2E0B3C]/65 to-transparent"
            />
          </div>

          {/* EDITORIAL FOREGROUND CONTENT */}
          <div className="relative z-10 px-5 pb-6 -mt-6 sm:mt-0 sm:p-9 lg:p-14 lg:max-w-[58%]">
            <p className="text-puerto-yellow font-semibold text-xs sm:text-[13px] tracking-wide uppercase">
              El corazón del parque
            </p>

            <h2 className="mt-1.5 font-display text-white text-[28px] sm:text-[40px] lg:text-[46px] leading-[1.02]">
              ¡Viví la magia en familia al atardecer!
            </h2>

            <p className="mt-3 font-sans text-white/85 text-[13.5px] sm:text-[15.5px] leading-relaxed max-w-lg">
              Senderos iluminados, atracciones mecánicas icónicas, funciones 4D y espacios
              gastronómicos pensados para compartir sin apuro.
            </p>

            {/* Clean Architectural 2x2 Highlights (No boxes, no carousel arrows, zero text truncation) */}
            <div className="mt-6 pt-5 border-t border-white/15 grid grid-cols-2 gap-x-4 gap-y-4 sm:gap-x-8">
              {PARK_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-2.5">
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-puerto-yellow shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <span className="block font-display text-white text-[15px] sm:text-[17px] leading-none">
                        {item.title}
                      </span>
                      <span className="block text-[11.5px] sm:text-xs text-white/75 mt-1 leading-snug">
                        {item.detail}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Balanced Equal-Row Action Buttons */}
            <div className="mt-6 sm:mt-8 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('mapa')}
                className="inline-flex items-center justify-center gap-2 bg-puerto-yellow hover:bg-[#ffca26] text-[#1E1E1E] font-sans font-bold text-xs sm:text-[14px] px-4 sm:px-6 py-3 rounded-full shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <Compass className="w-4 h-4 text-puerto-purple shrink-0" />
                <span>Ver mapa</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenModal('consejos')}
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-sans font-semibold text-xs sm:text-[14px] px-4 sm:px-6 py-3 rounded-full transition-colors"
              >
                <span>Guía de visita</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
