import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import photoHero from '../assets/photo-hero.jpg';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const raysRef = useRef<SVGSVGElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', shouldReduceMotion ? '0%' : '14%']);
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
    <section
      id="inicio"
      ref={sectionRef}
      className="relative w-full overflow-hidden min-h-[480px] sm:min-h-[580px] lg:min-h-[670px] flex items-center"
    >
      {/* Parallax Background Park Photograph */}
      <motion.img
        src={photoHero}
        style={{ y: bgY, scale: bgScale }}
        alt="Gran carrusel iluminado al atardecer y Tierra de Dinosaurios en Puerto de las Infancias"
        className="absolute inset-0 w-full h-full object-cover object-center will-change-transform"
      />

      {/* Subtle Left Vignette for Crisp White Typography */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/20 to-transparent"
      />

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto max-w-[1280px] xl:max-w-[1340px] w-full px-5 sm:px-8 pt-10 pb-24 sm:pb-28">
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="max-w-xl"
        >
          {/* 3 Animated Golden Spark Rays above "¡Bienvenidos" */}
          <svg
            ref={raysRef}
            width="60"
            height="40"
            viewBox="0 0 54 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="mb-1.5 ml-1"
            aria-hidden="true"
          >
            <path
              d="M11 31 C6 25, 2 18, 4 14 C6 11, 11 15, 15 26 C16 29, 13 33, 11 31 Z"
              fill="#FEB70D"
            />
            <path
              d="M25 27 C23 18, 23 7, 27 6 C31 5, 32 16, 30 26 C29 29, 26 30, 25 27 Z"
              fill="#FEB70D"
            />
            <path
              d="M38 30 C41 22, 46 14, 50 16 C53 18, 49 26, 42 32 C40 34, 37 32, 38 30 Z"
              fill="#FEB70D"
            />
          </svg>

          {/* Tilted Playful White Title */}
          <h1 className="font-display text-white -rotate-[2deg] origin-left drop-shadow-[0_3px_12px_rgba(0,0,0,0.5)]">
            <span className="block text-[28px] sm:text-[40px] lg:text-[46px] leading-[1.05]">
              ¡Bienvenidos a
            </span>
            <span className="block text-[44px] sm:text-[62px] lg:text-[74px] leading-[0.95]">
              Puerto de las
            </span>
            <span className="block text-[44px] sm:text-[62px] lg:text-[74px] leading-[0.95]">
              Infancias!
            </span>
          </h1>

          <p className="mt-4 font-playful font-semibold text-white text-[16px] sm:text-[20px] leading-[1.32] drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)] max-w-[340px]">
            Diversión, juegos y aventuras para toda la familia.
          </p>

          <div className="mt-6">
            <a
              href="#experiencias"
              className="group inline-flex items-center gap-2.5 bg-puerto-yellow-btn hover:bg-[#ffca26] text-[#2A1D03] font-sans font-semibold text-[14.5px] sm:text-[16px] px-7 py-3 rounded-full shadow-lg transition-all hover:scale-[1.04] active:scale-[0.98]"
            >
              <span>Conocé el parque</span>
              <ArrowRight
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                strokeWidth={2.2}
              />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Exact Bottom Asymmetric White Wave */}
      <div
        aria-hidden="true"
        className="absolute -bottom-[1px] left-0 right-0 w-full overflow-hidden leading-none pointer-events-none"
      >
        <svg
          viewBox="0 0 1440 86"
          className="w-full h-[40px] sm:h-[60px] lg:h-[76px]"
          preserveAspectRatio="none"
        >
          <path
            d="M0,40 C190,34 390,74 630,76 C920,78 1200,40 1440,6 L1440,86 L0,86 Z"
            className="fill-white dark:fill-puerto-purple transition-colors duration-300"
          />
        </svg>
      </div>
    </section>
  );
}
