import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { Compass, HeartHandshake, ShieldCheck, Sparkles, Trees } from 'lucide-react';
import photoAerial from '../assets/photo-aerial.jpg';
import type { ActiveModalType, NavigateOptions, PageId } from '../types';

interface FamilyMagicBannerProps {
  onNavigate: (page: PageId, options?: NavigateOptions) => void;
  onOpenModal: (modal: ActiveModalType) => void;
}

const PARK_PILLARS = [
  {
    icon: Sparkles,
    stat: '3 Niveles',
    label: 'Gran Carrusel récord mundial iluminado',
  },
  {
    icon: Trees,
    stat: 'Aire Libre + Salas',
    label: 'Senderos arbolados, Cine 4D y Patio cubierto',
  },
  {
    icon: ShieldCheck,
    stat: '100% Seguro',
    label: 'Pisos antigolpes y personal en cada juego',
  },
  {
    icon: HeartHandshake,
    stat: 'Accesible',
    label: 'Baños familiares y cambiadores de bebés',
  },
];

export function FamilyMagicBanner({ onNavigate, onOpenModal }: FamilyMagicBannerProps) {
  const bannerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useGSAP(
    () => {
      if (shouldReduceMotion || !bannerRef.current) return;
      gsap.to('.magic-sparkle', {
        y: -8,
        rotation: 15,
        opacity: 0.95,
        duration: 2.2,
        stagger: 0.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    },
    { scope: bannerRef, dependencies: [shouldReduceMotion] }
  );

  return (
    <section
      id="familia"
      className="py-10 sm:py-14 bg-white dark:bg-puerto-purple transition-colors duration-300"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={bannerRef}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="group rounded-[32px] overflow-hidden bg-puerto-purple dark:bg-puerto-purple-deep border border-puerto-purple/15 dark:border-white/15 shadow-[0_20px_50px_rgba(94,30,116,0.22)] grid grid-cols-1 lg:grid-cols-12 relative"
        >
          {/* Floating Carnival Sparkles */}
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="#FABB0B"
            aria-hidden="true"
            className="magic-sparkle hidden sm:block absolute top-7 left-[48%] opacity-55 pointer-events-none z-20"
          >
            <path d="M12 2 L14.4 9.6 L22 12 L14.4 14.4 L12 22 L9.6 14.4 L2 12 L9.6 9.6 Z" />
          </svg>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="#DA0F84"
            aria-hidden="true"
            className="magic-sparkle hidden sm:block absolute bottom-9 left-[44%] opacity-65 pointer-events-none z-20"
          >
            <path d="M12 2 L14.4 9.6 L22 12 L14.4 14.4 L12 22 L9.6 14.4 L2 12 L9.6 9.6 Z" />
          </svg>

          {/* Left Editorial & Highlights Block */}
          <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-center z-10">
            <span className="inline-flex items-center gap-2 self-start px-3.5 py-1 rounded-full bg-white/12 border border-white/20 text-puerto-yellow text-xs font-bold uppercase tracking-wider mb-4">
              Sobre Puerto de las Infancias
            </span>

            <h2 className="font-display text-white text-[32px] sm:text-[42px] lg:text-[46px] leading-[1.02]">
              ¡Viví la magia en familia al atardecer!
            </h2>

            <p className="mt-4 font-sans text-white/90 text-sm sm:text-[16px] leading-relaxed max-w-xl">
              Diseñamos un paseo recreativo pensado para que cada generación tenga su momento
              inolvidable: senderos iluminados, atracciones mecánicas icónicas, espectáculos 4D y
              rincones gastronómicos para compartir sin apuro.
            </p>

            {/* 4 Mini Feature Cards */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PARK_PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.stat}
                    className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 px-4 py-3 flex items-start gap-3"
                  >
                    <div className="w-9 h-9 rounded-xl bg-puerto-yellow/20 text-puerto-yellow flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block font-display text-white text-base leading-tight">
                        {pillar.stat}
                      </span>
                      <span className="block text-xs text-white/80 leading-snug mt-0.5">
                        {pillar.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('mapa')}
                className="inline-flex items-center gap-2 bg-puerto-magenta hover:bg-[#ef1794] text-white font-sans font-bold text-[14px] px-6 py-3 rounded-full shadow-lg transition-all hover:scale-[1.03] active:scale-[0.98]"
              >
                <Compass className="w-4 h-4" />
                <span>Recorrer el mapa interactivo</span>
              </button>

              <button
                type="button"
                onClick={() => onOpenModal('consejos')}
                className="inline-flex items-center gap-2 bg-white/12 hover:bg-white/20 border border-white/25 text-white font-sans font-semibold text-[14px] px-6 py-3 rounded-full transition-colors"
              >
                <span>Consejos para tu visita</span>
              </button>
            </div>
          </div>

          {/* Right Twilight Aerial Photograph */}
          <div className="lg:col-span-5 relative min-h-[280px] sm:min-h-[340px] lg:min-h-full overflow-hidden">
            <img
              src={photoAerial}
              alt="Vista aérea nocturna del Gran Carrusel y Tierra de Dinosaurios"
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-puerto-purple dark:from-puerto-purple-deep via-transparent to-transparent opacity-80 lg:opacity-65 pointer-events-none"
            />

            {/* Caption Pill over Aerial Photo */}
            <div className="absolute bottom-4 right-4 left-4 sm:left-auto px-4 py-2 rounded-2xl bg-[#2B0A38]/80 backdrop-blur-md border border-white/20 text-white text-xs font-medium">
              ✨ Vista aérea nocturna de la Plaza Central y Tierra de Dinosaurios
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
