import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';
import photoDinos from '../assets/photo-dinos.jpg';
import type { ActiveModalType, PageId } from '../types';

interface NewsAndInfoSectionProps {
  onNavigate: (page: PageId) => void;
  onOpenModal: (modal: ActiveModalType) => void;
}

function RoundedYellowStar() {
  return (
    <svg
      width="36"
      height="36"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className="news-star shrink-0"
    >
      <path
        d="M14.3 3.4C15 1.8 17 1.8 17.7 3.4L20.3 9C20.6 9.6 21.2 10 21.8 10.1L27.9 10.9C29.7 11.1 30.4 13.3 29.1 14.5L24.6 18.7C24.1 19.2 23.9 19.8 24 20.5L25.2 26.5C25.5 28.3 23.7 29.6 22.1 28.7L16.8 25.8C16.3 25.5 15.7 25.5 15.2 25.8L9.9 28.7C8.3 29.6 6.5 28.3 6.8 26.5L8 20.5C8.1 19.8 7.9 19.2 7.4 18.7L2.9 14.5C1.6 13.3 2.3 11.1 4.1 10.9L10.2 10.1C10.8 10 11.4 9.6 11.7 9L14.3 3.4Z"
        fill="#FABC05"
      />
    </svg>
  );
}

function BlueClockIcon() {
  return (
    <svg width="50" height="50" viewBox="0 0 48 48" fill="none" aria-hidden="true" className="shrink-0">
      <circle cx="24" cy="24" r="19" stroke="#1AA3E8" strokeWidth="2.8" />
      <path
        d="M20.5 18.5 L24 24.5 L26.5 15"
        stroke="#1AA3E8"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MagentaPinIcon() {
  return (
    <svg width="46" height="50" viewBox="0 0 44 48" fill="none" aria-hidden="true" className="shrink-0">
      <path
        d="M22 4C12.6 4 5 11.4 5 20.6C5 32.3 22 44 22 44C22 44 39 32.3 39 20.6C39 11.4 31.4 4 22 4Z"
        stroke="#DA0F84"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <circle cx="22" cy="20.5" r="6.5" stroke="#DA0F84" strokeWidth="2.8" />
    </svg>
  );
}

function GreenInfoIcon() {
  return (
    <svg width="50" height="50" viewBox="0 0 48 48" fill="none" aria-hidden="true" className="shrink-0">
      <circle cx="24" cy="24" r="19" stroke="#6DB344" strokeWidth="2.6" />
      <circle cx="25.2" cy="14.5" r="2.1" fill="#6DB344" />
      <path
        d="M21 21.5 H25.5 L22.8 32.5 C22.5 33.7 23.6 34.4 25.8 33.4"
        stroke="#6DB344"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function NewsAndInfoSection({ onNavigate, onOpenModal }: NewsAndInfoSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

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
    <section id="novedades" ref={sectionRef} className="pt-8 sm:pt-12 pb-14 sm:pb-20 bg-white dark:bg-puerto-purple transition-colors duration-300">
      <div className="mx-auto max-w-[1280px] xl:max-w-[1340px] px-4 sm:px-8">
        {/* Novedades Heading */}
        <div className="flex items-center gap-3 mb-5">
          <RoundedYellowStar />
          <h2 className="font-display text-[#1E1E1E] dark:text-white text-[28px] sm:text-[35px] leading-none">
            Novedades
          </h2>
        </div>

        {/* Novedades Feature Card */}
        <motion.article
          initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="group bg-puerto-lavender dark:bg-puerto-purple-card dark:border dark:border-white/15 rounded-[24px] p-5 sm:p-6 flex flex-col md:flex-row items-center gap-6 sm:gap-9 relative transition-shadow hover:shadow-md"
        >
          <div className="w-full md:w-[375px] lg:w-[410px] h-[175px] sm:h-[195px] rounded-[16px] overflow-hidden shrink-0">
            <img
              src={photoDinos}
              alt="Portal de madera Tierra de Dinosaurios en Puerto de las Infancias"
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>

          <div className="flex-1 w-full pb-3 md:pb-0">
            <h3 className="font-display text-puerto-purple dark:text-puerto-yellow text-[24px] sm:text-[31px] leading-[1.05]">
              <span className="block">¡Nuevas atracciones</span>
              <span className="block">en el Parque!</span>
            </h3>

            <p className="mt-3 font-playful font-semibold text-[#1E1E1E] dark:text-white/95 text-[15px] sm:text-[17px] leading-[1.35] max-w-[490px]">
              Vení a conocer “Tierra de Dinosaurios”. Una atracción para disfrutar en familia.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenModal('dinosaurios')}
            className="self-end md:absolute md:bottom-5 md:right-7 inline-flex items-center gap-1.5 text-puerto-magenta dark:text-puerto-yellow hover:underline font-sans text-[14px] font-medium group/btn"
          >
            <span>Ver más</span>
            <ArrowRight
              className="w-4 h-4 transition-transform group-hover/btn:translate-x-1"
              strokeWidth={2}
            />
          </button>
        </motion.article>

        {/* 3 Bottom Info Cards */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-[1fr_1.08fr_1.35fr] gap-5">
          <motion.button
            type="button"
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
            onClick={() => onOpenModal('horarios')}
            className="bg-puerto-blush dark:bg-puerto-purple-card dark:border dark:border-white/15 hover:bg-[#f6e5f3] dark:hover:bg-puerto-purple-deep rounded-[18px] px-7 py-7 flex items-center gap-5 text-left transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-puerto-magenta"
          >
            <BlueClockIcon />
            <div>
              <span className="block font-display text-puerto-purple dark:text-white text-[23px] leading-none">
                Horarios
              </span>
              <span className="block font-playful font-bold text-[#1E1E1E] dark:text-puerto-yellow text-[16px] mt-1.5">
                14 a 20 hs
              </span>
            </div>
          </motion.button>

          <motion.button
            type="button"
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
            onClick={() => onNavigate('mapa')}
            className="bg-puerto-blush dark:bg-puerto-purple-card dark:border dark:border-white/15 hover:bg-[#f6e5f3] dark:hover:bg-puerto-purple-deep rounded-[18px] px-7 py-7 flex items-center gap-5 text-left transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-puerto-magenta"
          >
            <MagentaPinIcon />
            <span className="font-display text-puerto-purple dark:text-white text-[23px] leading-none">
              Cómo llegar
            </span>
          </motion.button>

          <motion.button
            type="button"
            whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
            onClick={() => onOpenModal('consejos')}
            className="bg-puerto-blush dark:bg-puerto-purple-card dark:border dark:border-white/15 hover:bg-[#f6e5f3] dark:hover:bg-puerto-purple-deep rounded-[18px] px-7 py-7 flex items-center gap-5 text-left transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-puerto-magenta"
          >
            <GreenInfoIcon />
            <span className="font-display text-puerto-purple dark:text-white text-[23px] leading-[1.06]">
              <span className="block">Consejos para</span>
              <span className="block">tu visita</span>
            </span>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
