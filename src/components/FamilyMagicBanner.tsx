import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import photoAerial from '../assets/photo-aerial.jpg';
import type { PageId } from '../types';

interface FamilyMagicBannerProps {
  onNavigate: (page: PageId) => void;
}

export function FamilyMagicBanner({ onNavigate }: FamilyMagicBannerProps) {
  const bannerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useGSAP(
    () => {
      if (shouldReduceMotion || !bannerRef.current) return;
      gsap.to('.magic-sparkle', {
        y: -8,
        rotation: 15,
        opacity: 0.9,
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
    <section id="familia" className="pt-8 sm:pt-12 pb-6 bg-white dark:bg-puerto-purple transition-colors duration-300">
      <div className="mx-auto max-w-[1280px] xl:max-w-[1340px] px-4 sm:px-8">
        <motion.div
          ref={bannerRef}
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="group rounded-[34px] overflow-hidden bg-puerto-purple dark:bg-puerto-purple-deep dark:border dark:border-white/15 shadow-md grid grid-cols-1 md:grid-cols-12 min-h-[290px] lg:min-h-[345px] relative"
        >
          {/* Subtle Floating Sparkles in Purple Side */}
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="#FABB0B"
            aria-hidden="true"
            className="magic-sparkle hidden sm:block absolute top-7 left-[42%] opacity-45 pointer-events-none z-20"
          >
            <path d="M12 2 L14.4 9.6 L22 12 L14.4 14.4 L12 22 L9.6 14.4 L2 12 L9.6 9.6 Z" />
          </svg>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="#DA0F84"
            aria-hidden="true"
            className="magic-sparkle hidden sm:block absolute bottom-8 left-[36%] opacity-55 pointer-events-none z-20"
          >
            <path d="M12 2 L14.4 9.6 L22 12 L14.4 14.4 L12 22 L9.6 14.4 L2 12 L9.6 9.6 Z" />
          </svg>

          {/* Left Purple Copy Block */}
          <div className="md:col-span-6 p-7 sm:p-11 lg:pl-16 flex flex-col justify-center items-start z-10">
            <h2 className="font-display text-white text-[30px] sm:text-[40px] lg:text-[44px] leading-[1.02]">
              <span className="block">¡Viví la magia</span>
              <span className="block">en familia!</span>
            </h2>

            <p className="mt-3.5 mb-6 font-playful font-semibold text-white/95 text-[15px] sm:text-[17px] leading-[1.35] max-w-[310px]">
              Un parque para que grandes y chicos se diviertan.
            </p>

            <button
              type="button"
              onClick={() => onNavigate('mapa')}
              className="inline-flex items-center gap-2 bg-puerto-magenta hover:bg-[#ef1794] text-white font-sans font-medium text-[14px] px-6 py-2.5 rounded-full shadow-md transition-all hover:scale-[1.04] active:scale-[0.98]"
            >
              <span>Ver mapa</span>
              <svg
                width="13"
                height="15"
                viewBox="0 0 12 14"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M6 0.5C3.1 0.5 0.75 2.85 0.75 5.75C0.75 9.5 6 13.5 6 13.5C6 13.5 11.25 9.5 11.25 5.75C11.25 2.85 8.9 0.5 6 0.5ZM6 7.6C4.98 7.6 4.15 6.77 4.15 5.75C4.15 4.73 4.98 3.9 6 3.9C7.02 3.9 7.85 4.73 7.85 5.75C7.85 6.77 7.02 7.6 6 7.6Z"
                  fill="#FFFFFF"
                />
              </svg>
            </button>
          </div>

          {/* Right Twilight Aerial Photo with Curved Left Arc */}
          <div className="md:col-span-6 relative min-h-[240px] md:min-h-full overflow-hidden">
            <img
              src={photoAerial}
              alt="Vista aérea nocturna del Gran Carrusel y Tierra de Dinosaurios"
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />

            <svg
              viewBox="0 0 76 300"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="hidden md:block absolute top-0 bottom-0 -left-[1px] h-full w-[68px] pointer-events-none"
            >
              <path
                d="M0,0 L76,0 C10,76 10,224 76,300 L0,300 Z"
                className="fill-puerto-purple dark:fill-puerto-purple-deep transition-colors duration-300"
              />
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
