import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ArrowRight, Clock, Crown, Film, MapPin, Sparkles } from 'lucide-react';
import photoHero from '../assets/photo-hero.jpg';
import type { ActiveModalType, NavigateOptions, PageId } from '../types';

interface HeroSectionProps {
  onNavigate: (page: PageId, options?: NavigateOptions) => void;
  onOpenModal: (modal: ActiveModalType) => void;
}

export function HeroSection({ onNavigate, onOpenModal }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const raysRef = useRef<SVGSVGElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', shouldReduceMotion ? '0%' : '12%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, shouldReduceMotion ? 1.03 : 1.1]);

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

  return (
    <section id="inicio" ref={sectionRef} className="relative w-full">
      {/* Main Visual Hero Stage */}
      <div className="relative w-full overflow-hidden min-h-[560px] sm:min-h-[650px] lg:min-h-[730px] flex items-center">
        {/* Parallax Background Park Photograph */}
        <motion.img
          src={photoHero}
          style={{ y: bgY, scale: bgScale }}
          alt="Gran carrusel iluminado al atardecer y Tierra de Dinosaurios en Puerto de las Infancias"
          className="absolute inset-0 w-full h-full object-cover object-center will-change-transform"
        />

        {/* Modern Multi-Layered Atmospheric Scrim for High-Contrast Typography while keeping Right Carousel Glowing */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#2B0A38]/85 via-[#2B0A38]/45 to-black/10"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#2B0A38]/75 via-transparent to-black/15"
        />

        {/* Hero Foreground Content */}
        <div className="relative z-10 mx-auto max-w-[1320px] w-full px-4 sm:px-6 lg:px-8 pt-10 pb-36 sm:pb-44 lg:pb-48">
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="max-w-2xl"
          >
            {/* Top Welcome Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-xs sm:text-[13px] font-medium mb-4 shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-puerto-yellow shrink-0" />
              <span>Parque Recreativo Familiar · Entrada a la aventura</span>
            </div>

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
                <span className="block text-[44px] sm:text-[64px] lg:text-[78px] leading-[0.94] tracking-tight">
                  Puerto de las
                </span>
                <span className="block text-[44px] sm:text-[64px] lg:text-[78px] leading-[0.94] tracking-tight">
                  Infancias!
                </span>
              </h1>
            </div>

            <p className="mt-5 font-sans text-white/95 text-[15.5px] sm:text-[18px] leading-[1.55] drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] max-w-[540px]">
              Viví el <strong className="text-puerto-yellow font-semibold">carrusel más grande del mundo</strong>,
              emocionáte en nuestro <strong className="text-white font-semibold">Cine 4D E-Motion</strong>, explorá{' '}
              <strong className="text-white font-semibold">Tierra de Dinosaurios</strong>, áreas de juegos y patio
              de comidas en un solo lugar.
            </p>

            {/* Primary & Secondary Action Group */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#experiencias"
                className="group inline-flex items-center gap-2.5 bg-puerto-yellow-btn hover:bg-[#ffca26] text-[#1E1E1E] font-sans font-bold text-[14.5px] sm:text-[15.5px] px-7 py-3.5 rounded-full shadow-[0_10px_25px_rgba(249,189,3,0.4)] transition-all hover:scale-[1.03] active:scale-[0.98]"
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
                className="inline-flex items-center gap-2 bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/35 text-white font-sans font-semibold text-[14.5px] sm:text-[15.5px] px-6 py-3.5 rounded-full transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <MapPin className="w-4 h-4 text-puerto-yellow" />
                <span>Mapa Interactivo</span>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Smooth Organic Bottom Wave Transition */}
        <div
          aria-hidden="true"
          className="absolute -bottom-[1px] left-0 right-0 w-full overflow-hidden leading-none pointer-events-none"
        >
          <svg
            viewBox="0 0 1440 86"
            className="w-full h-[42px] sm:h-[64px] lg:h-[82px]"
            preserveAspectRatio="none"
          >
            <path
              d="M0,40 C190,34 390,74 630,76 C920,78 1200,40 1440,6 L1440,86 L0,86 Z"
              className="fill-white dark:fill-puerto-purple transition-colors duration-300"
            />
          </svg>
        </div>
      </div>

      {/* Floating Glass Quick-Access Bento Dock */}
      <div className="relative z-20 mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8 -mt-20 sm:-mt-24 lg:-mt-28">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 p-3 sm:p-4 rounded-[28px] glass-surface border border-puerto-purple/10 dark:border-white/15 shadow-[0_18px_45px_rgba(43,10,56,0.14)] dark:shadow-[0_18px_45px_rgba(0,0,0,0.4)]"
        >
          {/* Quick Item 1: World's Largest Carousel */}
          <button
            type="button"
            onClick={() => onOpenModal('carrusel')}
            className="group flex items-center gap-3.5 p-3.5 rounded-2xl bg-white dark:bg-puerto-purple-card/90 hover:bg-puerto-lavender dark:hover:bg-puerto-purple-card border border-gray-100 dark:border-white/10 text-left transition-all"
          >
            <div className="w-11 h-11 rounded-2xl bg-puerto-yellow/20 text-puerto-coral dark:text-puerto-yellow flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <Crown className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-puerto-magenta dark:text-puerto-yellow">
                Ícono Mundial
              </span>
              <span className="block font-display text-[17px] text-puerto-purple dark:text-white leading-tight truncate">
                El Gran Carrusel
              </span>
              <span className="block text-xs text-gray-500 dark:text-white/70 truncate">
                3 pisos iluminados · Plaza central
              </span>
            </div>
          </button>

          {/* Quick Item 2: Cine 4D */}
          <button
            type="button"
            onClick={() => onNavigate('cine4d')}
            className="group flex items-center gap-3.5 p-3.5 rounded-2xl bg-white dark:bg-puerto-purple-card/90 hover:bg-puerto-lavender dark:hover:bg-puerto-purple-card border border-gray-100 dark:border-white/10 text-left transition-all"
          >
            <div className="w-11 h-11 rounded-2xl bg-puerto-magenta/12 text-puerto-magenta dark:text-puerto-yellow flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <Film className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-puerto-magenta dark:text-puerto-yellow">
                Sala E-Motion
              </span>
              <span className="block font-display text-[17px] text-puerto-purple dark:text-white leading-tight truncate">
                Cines del Puerto 4D
              </span>
              <span className="block text-xs text-gray-500 dark:text-white/70 truncate">
                5 películas hoy · Pase QR
              </span>
            </div>
          </button>

          {/* Quick Item 3: Tierra de Dinosaurios */}
          <button
            type="button"
            onClick={() => onOpenModal('dinosaurios')}
            className="group flex items-center gap-3.5 p-3.5 rounded-2xl bg-white dark:bg-puerto-purple-card/90 hover:bg-puerto-lavender dark:hover:bg-puerto-purple-card border border-gray-100 dark:border-white/10 text-left transition-all"
          >
            <div className="w-11 h-11 rounded-2xl bg-puerto-green/15 text-puerto-green flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-puerto-green">
                ¡Nueva Atracción!
              </span>
              <span className="block font-display text-[17px] text-puerto-purple dark:text-white leading-tight truncate">
                Tierra de Dinosaurios
              </span>
              <span className="block text-xs text-gray-500 dark:text-white/70 truncate">
                Escala real y sendero jurásico
              </span>
            </div>
          </button>

          {/* Quick Item 4: Live Hours */}
          <button
            type="button"
            onClick={() => onOpenModal('horarios')}
            className="group flex items-center gap-3.5 p-3.5 rounded-2xl bg-white dark:bg-puerto-purple-card/90 hover:bg-puerto-lavender dark:hover:bg-puerto-purple-card border border-gray-100 dark:border-white/10 text-left transition-all"
          >
            <div className="w-11 h-11 rounded-2xl bg-puerto-sky/15 text-puerto-sky flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
              <Clock className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-puerto-sky">
                <span className="h-1.5 w-1.5 rounded-full bg-puerto-green animate-pulse" />
                Hoy Abierto
              </span>
              <span className="block font-display text-[17px] text-puerto-purple dark:text-white leading-tight truncate">
                14:00 a 20:00 hs
              </span>
              <span className="block text-xs text-gray-500 dark:text-white/70 truncate">
                Gastronomía y juegos activos
              </span>
            </div>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
