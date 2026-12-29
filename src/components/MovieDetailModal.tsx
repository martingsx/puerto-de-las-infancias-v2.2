import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Clock, Film, Info, Sparkles, X } from 'lucide-react';
import type { CinemaMovie } from '../types';

interface MovieDetailModalProps {
  movie: CinemaMovie | null;
  initialTime?: string | null;
  posterSrc: string | null;
  onClose: () => void;
}

export function MovieDetailModal({
  movie,
  initialTime,
  posterSrc,
  onClose,
}: MovieDetailModalProps) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!movie) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [movie, onClose]);

  return (
    <AnimatePresence>
      {movie && posterSrc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="movie-detail-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/65 backdrop-blur-sm"
          />

          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 w-full max-w-2xl rounded-[28px] bg-white dark:bg-puerto-purple-card text-[#1E1E1E] dark:text-white border border-puerto-purple/15 dark:border-white/20 overflow-hidden shadow-2xl max-h-[92vh] overflow-y-auto"
          >
            {/* Header */}
            <div className="bg-puerto-purple dark:bg-puerto-purple-deep text-white px-6 py-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <Film className="w-5 h-5 text-puerto-yellow" />
                <span className="font-display text-xl">Cines del Puerto 4D · Ficha</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar detalle de película"
                className="p-1.5 rounded-full bg-white/15 hover:bg-white/25 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-start">
                <div className="sm:col-span-4 rounded-2xl overflow-hidden shadow-md">
                  <img
                    src={posterSrc}
                    alt={movie.title}
                    className="w-full h-56 sm:h-full object-cover"
                  />
                </div>

                <div className="sm:col-span-8 space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-0.5 rounded-full bg-puerto-lavender dark:bg-white/15 text-puerto-purple dark:text-puerto-yellow text-xs font-bold">
                      {movie.rating}
                    </span>
                    <span className="px-3 py-0.5 rounded-full bg-puerto-blush dark:bg-puerto-purple text-puerto-magenta dark:text-white text-xs font-bold">
                      ✨ {movie.effects}
                    </span>
                  </div>

                  <h3
                    id="movie-detail-title"
                    className="font-display text-2xl sm:text-3xl text-puerto-purple dark:text-white leading-tight"
                  >
                    {movie.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-gray-600 dark:text-white/75">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-puerto-magenta dark:text-puerto-yellow" />
                      {movie.duration}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-puerto-yellow" />
                      {movie.accessibility}
                    </span>
                  </div>

                  <p className="text-sm text-gray-700 dark:text-white/90 leading-relaxed">
                    {movie.synopsis}
                  </p>
                </div>
              </div>

              {/* Showtimes Display Only */}
              <div className="pt-4 border-t border-gray-100 dark:border-white/15 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-puerto-purple dark:text-puerto-yellow">
                  Horarios de funciones de hoy
                </p>

                <div className="flex flex-wrap gap-2">
                  {movie.showtimes.map((time) => {
                    const isHighlighted = initialTime === time;
                    return (
                      <span
                        key={time}
                        className={`px-4 py-2 rounded-full text-sm font-bold ${
                          isHighlighted
                            ? 'bg-puerto-magenta text-white shadow-sm'
                            : 'bg-puerto-blush dark:bg-puerto-purple text-puerto-purple dark:text-white border border-puerto-purple/10 dark:border-white/15'
                        }`}
                      >
                        {time} hs
                      </span>
                    );
                  })}
                </div>

                <div className="rounded-2xl bg-puerto-lavender/70 dark:bg-puerto-purple p-3.5 flex items-start gap-2.5 text-xs text-gray-700 dark:text-white/85">
                  <Info className="w-4 h-4 text-puerto-purple dark:text-puerto-yellow shrink-0 mt-0.5" />
                  <span>
                    Acercate a la sala <strong>Cines del Puerto 4D</strong> unos 10 minutos antes del
                    horario de tu preferencia.
                  </span>
                </div>
              </div>

              <div className="flex justify-end pt-1">
                <button
                  type="button"
                  onClick={onClose}
                  className="bg-puerto-yellow hover:bg-[#ffca26] text-[#1E1E1E] font-bold text-sm px-7 py-2.5 rounded-full shadow-sm transition-colors"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
