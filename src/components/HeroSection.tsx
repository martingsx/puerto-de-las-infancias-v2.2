import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ArrowRight, Clock, Crown, Film, MapPin, Sparkles } from 'lucide-react';
import photoHero from '../assets/Hero.webp';
import { useParkData } from '../context/useParkData';
import type { ActiveModalType, NavigateOptions, PageId } from '../types';

interface HeroSectionProps {
  onNavigate: (page: PageId, options?: NavigateOptions) => void;
  onOpenModal: (modal: ActiveModalType) => void;
}

export function HeroSection({ onNavigate, onOpenModal }: HeroSectionProps) {
  const { parkData } = useParkData();
  const { schedule, movies } = parkData;
  const sectionRef = useRef<HTMLElement>(null);
  const raysRef = useRef<SVGSVGElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', shouldReduceMotion ? '0%' : '10%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, shouldReduceMotion ? 1 : 1.06]);

  useGSAP(
    () => {
      if (shouldReduceMotion || !raysRef.current) return;
      const paths = raysRef.current.querySelectorAll('path');
      gsap.fromTo(
        paths,
        { scale: 0.85, opacity: 0.75, transformOrigin: '50% 100%' },
        {
          scale: 1.08,
          opacity: 1,
          duration: 1.3,
          stagger: 0.18,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        }
      );
    },
    { scope: sectionRef, dependencies: [shouldReduceMotion] }
  );

  const quickShortcuts = [
    {
      id: 'carrusel',
      label: 'Carrusel',
      desktopTitle: 'El Gran Carrusel',
      tag: '3 pisos',
      desktopSubtitle: 'Ícono mundial · Plaza central',
      icon: Crown,
      ringBg:
        'bg-gradient-to-br from-puerto-yellow/30 to-puerto-coral/20 text-puerto-coral dark:text-puerto-yellow border-puerto-yellow/40',
      onClick: () => onOpenModal('carrusel'),
    },
    {
      id: 'cine4d',
      label: 'Cine 4D',
      desktopTitle: 'Cines del Puerto 4D',
      tag: 'Cartelera',
      desktopSubtitle: `${movies.length} ${movies.length === 1 ? 'película' : 'películas'} hoy · Sala E-Motion`,
      icon: Film,
      ringBg:
        'bg-gradient-to-br from-puerto-magenta/20 to-puerto-purple/15 text-puerto-magenta dark:text-puerto-yellow border-puerto-magenta/30',
      onClick: () => onNavigate('cine4d'),
    },
    {
      id: 'dinosaurios',
      label: 'Dinos',
      desktopTitle: 'Tierra de Dinosaurios',
      tag: '¡Nuevo!',
      desktopSubtitle: 'Figuras a escala real',
      icon: Sparkles,
      ringBg:
        'bg-gradient-to-br from-puerto-green/25 to-puerto-green/10 text-puerto-green border-puerto-green/35',
      onClick: () => onOpenModal('dinosaurios'),
    },
    {
      id: 'horarios',
      label: 'Horarios',
      desktopTitle: schedule.isOpen ? schedule.openHoursText : schedule.closedBannerText,
      tag: schedule.isOpen ? 'Abierto' : 'Cerrado',
      desktopSubtitle: schedule.isOpen
        ? '¡Hoy abrimos! Juegos y patio'
        : 'Revisá el aviso de cierre de hoy',
      liveDot: schedule.isOpen,
      icon: Clock,
      ringBg: schedule.isOpen
        ? 'bg-gradient-to-br from-puerto-sky/25 to-puerto-sky/10 text-puerto-sky border-puerto-sky/35'
        : 'bg-red-100 text-[#DC2626] border-red-300',
      onClick: () => onOpenModal('horarios'),
    },
  ];

  return (
    <section id="inicio" ref={sectionRef} className="relative w-full bg-white dark:bg-puerto-purple">
      {/* Original Hero Stage Size */}
      <div
        data-dark-bg="true"
        className="relative w-full overflow-hidden min-h-[470px] sm:min-h-[580px] lg:min-h-[650px] flex items-center bg-[#2B0A38]"
      >
        {/* Background Park Photograph aligned so collage & sign frame cleanly without initial zoom */}
        <motion.img
          src={photoHero}
          style={{ y: bgY, scale: bgScale }}
          alt="Puerto de las Infancias: Tierra de Dinosaurios, juegos, Gran Carrusel y Cine 4D"
          className="absolute inset-0 w-full h-full object-cover object-[70%_center] sm:object-center will-change-transform"
        />

        {/* Multi-Layered Atmospheric Scrim for High-Contrast Typography */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#2B0A38]/85 via-[#2B0A38]/40 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#2B0A38]/65 via-transparent to-black/10"
        />

        {/* Hero Foreground Content */}
        <div className="relative z-10 mx-auto max-w-[1320px] w-full px-4 sm:px-6 lg:px-8 pt-8 pb-20 sm:pb-24 lg:pb-28">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="max-w-2xl"
          >
            {/* 3 Animated Golden Spark Rays + Expressive Title */}
            <div className="relative">
              <svg
                ref={raysRef}
                width="54"
                height="36"
                viewBox="0 0 54 36"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="mb-1 ml-1"
                aria-hidden="true"
              >
                <path
                  d="M11 31 C6 25, 2 18, 4 14 C6 11, 11 15, 15 26 C16 29, 13 33, 11 31 Z"
                  fill="#FABB0B"
                />
                <path
                  d="M25 27 C23 18, 23 7, 27 6 C31 5, 32 16, 30 26 C29 29, 26 30, 25 27 Z"
                  fill="#FABB0B"
                />
                <path
                  d="M38 30 C41 22, 46 14, 50 16 C53 18, 49 26, 42 32 C40 34, 37 32, 38 30 Z"
                  fill="#FABB0B"
                />
              </svg>

              <h1 className="font-display text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)]">
                <span className="block text-[26px] sm:text-[36px] lg:text-[42px] leading-[1.05] text-puerto-yellow">
                  ¡Bienvenidos a
                </span>
                <span className="block text-[42px] sm:text-[62px] lg:text-[76px] leading-[0.94] tracking-tight">
                  Puerto de las
                </span>
                <span className="block text-[42px] sm:text-[62px] lg:text-[76px] leading-[0.94] tracking-tight">
                  Infancias!
                </span>
              </h1>
            </div>

            <p className="mt-4 sm:mt-5 font-sans text-white/95 text-[15px] sm:text-[17.5px] leading-[1.52] drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] max-w-[540px]">
              Viví el <strong className="text-puerto-yellow font-semibold">carrusel más grande del mundo</strong>,
              emocionáte en nuestro <strong className="text-white font-semibold">Cine 4D E-Motion</strong>, explorá{' '}
              <strong className="text-white font-semibold">Tierra de Dinosaurios</strong>, áreas de juegos y patio
              de comidas en un solo lugar.
            </p>

            {/* Primary & Secondary Action Group */}
            <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#experiencias"
                className="group inline-flex items-center gap-2.5 bg-puerto-yellow-btn hover:bg-[#ffca26] text-[#1E1E1E] font-sans font-bold text-[14px] sm:text-[15.5px] px-6 sm:px-7 py-3 sm:py-3.5 rounded-full shadow-[0_10px_25px_rgba(249,189,3,0.4)] transition-all hover:scale-[1.03] active:scale-[0.98]"
              >
                <span>Descubrir el parque</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-1"
                  strokeWidth={2.4}
                />
              </a>

              <button
                type="button"
                onClick={() => onNavigate('mapa')}
                className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/35 text-white font-sans font-semibold text-[14px] sm:text-[15.5px] px-5 sm:px-6 py-3 sm:py-3.5 rounded-full transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <MapPin className="w-4 h-4 text-puerto-yellow" />
                <span>Mapa Interactivo</span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Clean Unobstructed Organic Bottom Wave */}
        <div
          aria-hidden="true"
          className="absolute -bottom-[1px] left-0 right-0 w-full overflow-hidden leading-none pointer-events-none"
        >
          <svg
            viewBox="0 0 1440 86"
            className="w-full h-[36px] sm:h-[58px] lg:h-[76px]"
            preserveAspectRatio="none"
          >
            <path
              d="M0,40 C190,34 390,74 630,76 C920,78 1200,40 1440,6 L1440,86 L0,86 Z"
              className="fill-white dark:fill-puerto-purple transition-colors duration-300"
            />
          </svg>
        </div>
      </div>

      {/* Quick Access Bar */}
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 pt-3 sm:pt-4 pb-2">
        <div className="lg:hidden grid grid-cols-4 gap-2 sm:gap-4">
          {quickShortcuts.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className="group flex flex-col items-center text-center py-1.5 rounded-2xl active:scale-95 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-puerto-magenta"
              >
                <div
                  className={`relative w-[52px] h-[52px] sm:w-14 sm:h-14 rounded-2xl border flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform ${item.ringBg}`}
                >
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                  {item.liveDot && (
                    <span className="absolute -top-1 -right-1 flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-puerto-green opacity-75" />
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-puerto-green border-2 border-white dark:border-puerto-purple" />
                    </span>
                  )}
                </div>

                <span className="mt-2 font-display text-[13.5px] sm:text-[15px] text-puerto-purple dark:text-white leading-none">
                  {item.label}
                </span>
                <span className="mt-1 text-[10.5px] sm:text-xs font-semibold text-gray-500 dark:text-puerto-yellow/90 leading-none">
                  {item.tag}
                </span>
              </button>
            );
          })}
        </div>

        <div className="hidden lg:grid lg:grid-cols-4 rounded-3xl bg-white dark:bg-puerto-purple-card border border-puerto-purple/10 dark:border-white/15 shadow-[0_10px_30px_rgba(94,30,116,0.07)] divide-x divide-gray-100 dark:divide-white/10 overflow-hidden">
          {quickShortcuts.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className="group flex items-center gap-3.5 px-6 py-4 hover:bg-puerto-lavender/60 dark:hover:bg-white/5 text-left transition-colors"
              >
                <div
                  className={`relative w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform ${item.ringBg}`}
                >
                  <Icon className="w-5 h-5" />
                  {item.liveDot && (
                    <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-puerto-green ring-2 ring-white dark:ring-puerto-purple-card" />
                  )}
                </div>
                <div className="min-w-0">
                  <span className="block font-display text-[17px] text-puerto-purple dark:text-white leading-tight truncate group-hover:text-puerto-magenta dark:group-hover:text-puerto-yellow transition-colors">
                    {item.desktopTitle}
                  </span>
                  <span className="block text-xs text-gray-500 dark:text-white/70 truncate mt-0.5">
                    {item.desktopSubtitle}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
