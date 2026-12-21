import { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Clock, Film, Sparkles, Ticket, Users, X } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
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
  const [selectedTime, setSelectedTime] = useState<string>(
    initialTime ?? movie?.showtimes[0] ?? '14:00'
  );
  const [tickets, setTickets] = useState(2);
  const [visitorName, setVisitorName] = useState('');
  const [confirmedCode, setConfirmedCode] = useState<string | null>(null);

  useEffect(() => {
    if (!movie) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [movie, onClose]);

  const handleReserve = (e: React.FormEvent) => {
    e.preventDefault();
    if (!movie) return;
    const randomCode = `C4D-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    setConfirmedCode(randomCode);
    if (!shouldReduceMotion) {
      confetti({
        particleCount: 65,
        spread: 68,
        origin: { y: 0.6 },
        colors: ['#5E1E74', '#DA0F84', '#FABB0B', '#1AA3E8'],
      });
    }
  };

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
                <span className="font-display text-xl">
                  {confirmedCode ? 'Pase Digital Cines del Puerto 4D' : 'Reserva de Función 4D'}
                </span>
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

            <div className="p-6">
              {!confirmedCode ? (
                <form onSubmit={handleReserve} className="space-y-5">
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

                  {/* Showtimes */}
                  <div className="pt-4 border-t border-gray-100 dark:border-white/15">
                    <p className="text-xs font-bold uppercase tracking-wider text-puerto-purple dark:text-puerto-yellow mb-2.5">
                      1. Seleccioná el horario de la función
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {movie.showtimes.map((time) => {
                        const active = selectedTime === time;
                        return (
                          <button
                            key={time}
                            type="button"
                            onClick={() => setSelectedTime(time)}
                            className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                              active
                                ? 'bg-puerto-magenta text-white shadow-md scale-105'
                                : 'bg-puerto-blush dark:bg-puerto-purple text-puerto-purple dark:text-white hover:bg-puerto-magenta/15'
                            }`}
                          >
                            {time} hs
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Reservation Details */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                    <div>
                      <label
                        htmlFor="reserve-name"
                        className="block text-xs font-bold uppercase tracking-wider text-puerto-purple dark:text-puerto-yellow mb-1.5"
                      >
                        2. Nombre del titular
                      </label>
                      <input
                        id="reserve-name"
                        type="text"
                        required
                        value={visitorName}
                        onChange={(e) => setVisitorName(e.target.value)}
                        placeholder="Ej: Sofía González"
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-300 dark:border-white/25 bg-white dark:bg-puerto-purple text-sm text-[#1E1E1E] dark:text-white placeholder:text-gray-400 dark:placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-puerto-magenta"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-puerto-purple dark:text-puerto-yellow mb-1.5">
                        3. Cantidad de asistentes
                      </label>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setTickets((n) => Math.max(1, n - 1))}
                          aria-label="Restar una entrada"
                          className="w-10 h-10 rounded-xl bg-puerto-blush dark:bg-puerto-purple font-bold text-lg text-puerto-purple dark:text-white hover:bg-puerto-lavender transition-colors"
                        >
                          -
                        </button>
                        <span className="inline-flex items-center gap-1.5 font-bold text-base min-w-[54px] justify-center">
                          <Users className="w-4 h-4 text-puerto-magenta dark:text-puerto-yellow" />
                          {tickets}
                        </span>
                        <button
                          type="button"
                          onClick={() => setTickets((n) => Math.min(8, n + 1))}
                          aria-label="Sumar una entrada"
                          className="w-10 h-10 rounded-xl bg-puerto-yellow font-bold text-lg text-[#1E1E1E] hover:bg-[#ffca26] transition-colors"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-end gap-3 pt-3 border-t border-gray-100 dark:border-white/10">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-5 py-2.5 rounded-full border border-gray-300 dark:border-white/30 text-sm font-semibold hover:bg-gray-50 dark:hover:bg-white/10"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 bg-puerto-yellow hover:bg-[#ffca26] text-[#1E1E1E] font-bold text-sm px-6 py-3 rounded-full shadow-md transition-transform hover:scale-[1.02]"
                    >
                      <Ticket className="w-4 h-4 text-puerto-purple" />
                      <span>Obtener pase QR ({selectedTime} hs)</span>
                    </button>
                  </div>
                </form>
              ) : (
                /* PERFORATED DIGITAL BOARDING PASS CONFIRMATION */
                <div className="space-y-5 py-1">
                  <div className="text-center">
                    <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-puerto-green/15 text-puerto-green text-xs font-bold">
                      <Check className="w-4 h-4" />
                      ¡Reserva confirmada con éxito!
                    </span>
                  </div>

                  <div className="rounded-3xl border-2 border-dashed border-puerto-purple/25 dark:border-white/25 bg-puerto-lavender/70 dark:bg-puerto-purple p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                    <div className="sm:col-span-7 space-y-2 text-center sm:text-left">
                      <span className="text-[11px] font-bold uppercase tracking-widest text-puerto-magenta dark:text-puerto-yellow">
                        Cines del Puerto 4D · Sala E-Motion
                      </span>
                      <h4 className="font-display text-2xl text-puerto-purple dark:text-white leading-tight">
                        {movie.title}
                      </h4>

                      <div className="grid grid-cols-2 gap-2 pt-2 text-xs">
                        <div className="rounded-xl bg-white dark:bg-puerto-purple-deep p-2.5">
                          <span className="block text-gray-500 dark:text-white/60">Horario</span>
                          <span className="font-bold text-sm text-puerto-purple dark:text-puerto-yellow">
                            {selectedTime} hs
                          </span>
                        </div>
                        <div className="rounded-xl bg-white dark:bg-puerto-purple-deep p-2.5">
                          <span className="block text-gray-500 dark:text-white/60">Asistentes</span>
                          <span className="font-bold text-sm text-puerto-purple dark:text-puerto-yellow">
                            {tickets} {tickets === 1 ? 'entrada' : 'entradas'}
                          </span>
                        </div>
                      </div>

                      <p className="pt-1 text-xs text-gray-600 dark:text-white/80">
                        Titular: <strong>{visitorName}</strong> · Código:{' '}
                        <strong className="text-puerto-magenta dark:text-puerto-yellow">
                          {confirmedCode}
                        </strong>
                      </p>
                    </div>

                    <div className="sm:col-span-5 flex flex-col items-center justify-center sm:border-l sm:border-dashed sm:border-puerto-purple/20 dark:sm:border-white/20 sm:pl-5">
                      <div className="p-3 bg-white rounded-2xl shadow-md">
                        <QRCodeSVG
                          value={`${confirmedCode}|${movie.id}|${selectedTime}|${tickets}`}
                          size={132}
                          fgColor="#5E1E74"
                        />
                      </div>
                      <span className="mt-2 text-[11px] font-semibold text-gray-500 dark:text-white/70 text-center">
                        Presentar 10 min antes en el ingreso
                      </span>
                    </div>
                  </div>

                  <div className="flex justify-center pt-1">
                    <button
                      type="button"
                      onClick={onClose}
                      className="bg-puerto-yellow hover:bg-[#ffca26] text-[#1E1E1E] font-bold text-sm px-8 py-2.5 rounded-full shadow-sm"
                    >
                      Listo, volver a cartelera
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
