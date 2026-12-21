import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Clock, Info, Sparkles, X } from 'lucide-react';
import photoDinos from '../assets/photo-dinos.jpg';
import type { ActiveModalType } from '../types';

interface InfoModalProps {
  activeModal: ActiveModalType;
  onClose: () => void;
}

export function InfoModal({ activeModal, onClose }: InfoModalProps) {
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!activeModal) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeModal, onClose]);

  return (
    <AnimatePresence>
      {activeModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-sm"
          />

          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-lg rounded-[26px] bg-white dark:bg-puerto-purple-card text-[#1E1E1E] dark:text-white dark:border dark:border-white/20 overflow-hidden shadow-2xl"
          >
            <div className="bg-puerto-purple dark:bg-puerto-purple-deep text-white px-6 py-4 flex items-center justify-between gap-3">
              <h3 className="font-display text-xl sm:text-2xl">
                {activeModal === 'dinosaurios' && 'Tierra de Dinosaurios'}
                {activeModal === 'horarios' && 'Horarios del Parque'}
                {activeModal === 'consejos' && 'Consejos y Preguntas Frecuentes'}
                {activeModal === 'contacto' && 'Contacto'}
                {activeModal === 'terminos' && 'Términos y condiciones'}
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar ventana"
                className="p-1.5 rounded-full bg-white/15 hover:bg-white/25 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[82vh] overflow-y-auto">
              {activeModal === 'dinosaurios' && (
                <>
                  <img
                    src={photoDinos}
                    alt="Tierra de Dinosaurios"
                    className="w-full h-48 object-cover rounded-2xl"
                  />
                  <div className="flex items-center gap-2 text-puerto-purple dark:text-puerto-yellow font-bold text-sm">
                    <Sparkles className="w-4 h-4 text-puerto-yellow" />
                    <span>¡Nueva atracción!</span>
                  </div>
                  <p className="font-playful font-semibold text-[#1E1E1E] dark:text-white/95 text-base">
                    Adentrate en “Tierra de Dinosaurios”: un recorrido sorprendente con figuras a
                    escala real, ambientación jurásica y puntos fotográficos para disfrutar en
                    familia.
                  </p>
                </>
              )}

              {activeModal === 'horarios' && (
                <div className="space-y-3">
                  <div className="bg-puerto-blush dark:bg-puerto-purple rounded-2xl p-4 flex items-center gap-3">
                    <Clock className="w-6 h-6 text-puerto-sky shrink-0" />
                    <div>
                      <p className="font-display text-lg text-puerto-purple dark:text-puerto-yellow">
                        ¡Hoy abrimos!
                      </p>
                      <p className="font-playful font-bold text-[#1E1E1E] dark:text-white">
                        14:00 a 20:00 hs
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-white/85 leading-relaxed">
                    Te recomendamos llegar temprano para disfrutar con tranquilidad del Gran
                    Carrusel, Tierra de Dinosaurios, los Juegos Infantiles y Cines del Puerto 4D.
                  </p>
                </div>
              )}

              {activeModal === 'consejos' && (
                <div className="space-y-3 text-sm text-gray-700 dark:text-white/85">
                  <div className="bg-puerto-blush dark:bg-puerto-purple rounded-2xl p-4 flex items-start gap-3">
                    <Info className="w-5 h-5 text-puerto-green shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-puerto-purple dark:text-puerto-yellow">
                        Ropa y calzado cómodo
                      </p>
                      <p>Ideal para recorrer todo el predio y disfrutar las áreas de juegos.</p>
                    </div>
                  </div>
                  <div className="bg-puerto-lavender dark:bg-puerto-purple rounded-2xl p-4">
                    <p className="font-bold text-puerto-purple dark:text-puerto-yellow">
                      Gastronomía y descanso
                    </p>
                    <p>
                      Contamos con Patio de Comidas, mesas familiares y sanitarios accesibles en el
                      parque.
                    </p>
                  </div>
                </div>
              )}

              {activeModal === 'contacto' && (
                <div className="space-y-3 text-sm text-gray-700 dark:text-white/85">
                  <p className="font-playful font-semibold text-base text-[#1E1E1E] dark:text-white">
                    Seguinos en nuestro Instagram oficial (@puertodelasinfancias) para enterarte de
                    actividades especiales, espectáculos y novedades del fin de semana.
                  </p>
                </div>
              )}

              {activeModal === 'terminos' && (
                <div className="space-y-2 text-sm text-gray-700 dark:text-white/85">
                  <p>
                    El ingreso y uso de las instalaciones de Puerto de las Infancias está sujeto a
                    las normas de convivencia y seguridad indicadas por el personal en cada
                    atracción.
                  </p>
                </div>
              )}

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="bg-puerto-yellow hover:bg-[#ffca26] text-[#1E1E1E] font-bold text-sm px-6 py-2 rounded-full transition-colors"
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
