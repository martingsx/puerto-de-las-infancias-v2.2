import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { AlertTriangle, CalendarX2, X } from 'lucide-react';
import { useParkData } from '../context/useParkData';
import type { PageId } from '../types';

interface ClosedParkModalProps {
  currentPage: PageId;
}

export function ClosedParkModal({ currentPage }: ClosedParkModalProps) {
  const { parkData } = useParkData();
  const { schedule } = parkData;
  const shouldReduceMotion = useReducedMotion();
  const [dismissedKey, setDismissedKey] = useState<string | null>(null);

  const shouldShowPopup =
    currentPage !== 'admin' &&
    !schedule.isOpen &&
    (schedule.closedAlertMode === 'both' || schedule.closedAlertMode === 'popup') &&
    dismissedKey !== parkData.updatedAt;

  useEffect(() => {
    if (!shouldShowPopup) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDismissedKey(parkData.updatedAt);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [shouldShowPopup, parkData.updatedAt]);

  return (
    <AnimatePresence>
      {shouldShowPopup && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="closed-park-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDismissedKey(parkData.updatedAt)}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.9, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: 10 }}
            transition={{ type: 'spring', stiffness: 360, damping: 26 }}
            className="relative z-10 w-full max-w-md rounded-[28px] bg-white dark:bg-puerto-purple-card border-4 border-[#DC2626] overflow-hidden shadow-[0_24px_60px_rgba(220,38,38,0.45)]"
          >
            {/* High-Impact Red Header */}
            <div className="bg-[#DC2626] text-white px-6 py-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-white/20 flex items-center justify-center shrink-0 animate-pulse">
                  <AlertTriangle className="w-6 h-6 text-puerto-yellow" />
                </div>
                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-widest text-white/90">
                    Aviso Importante
                  </span>
                  <h2 id="closed-park-title" className="font-display text-2xl sm:text-3xl leading-none">
                    {schedule.closedBannerText || 'HOY NO ABRIMOS'}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setDismissedKey(parkData.updatedAt)}
                aria-label="Cerrar aviso"
                className="p-1.5 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-red-100 dark:bg-red-500/20 text-[#DC2626] dark:text-red-300 flex items-center justify-center mx-auto">
                <CalendarX2 className="w-7 h-7" />
              </div>

              <p className="text-sm sm:text-base text-[#1E1E1E] dark:text-white/90 leading-relaxed font-medium">
                {schedule.closedReasonText}
              </p>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setDismissedKey(parkData.updatedAt)}
                  className="w-full bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold text-sm px-6 py-3 rounded-full shadow-md transition-colors"
                >
                  Entendido, ver la web igualmente
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
