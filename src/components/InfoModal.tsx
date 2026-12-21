import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Clock,
  Crown,
  ExternalLink,
  Info,
  MapPin,
  ShieldCheck,
  Sparkles,
  Utensils,
  X,
} from 'lucide-react';
import photoAtracciones from '../assets/photo-atracciones.jpg';
import photoComidas from '../assets/photo-comidas.jpg';
import photoDinos from '../assets/photo-dinos.jpg';
import photoJuegos from '../assets/photo-juegos.jpg';
import type { ActiveModalType, NavigateOptions, PageId } from '../types';

interface InfoModalProps {
  activeModal: ActiveModalType;
  onClose: () => void;
  onNavigate: (page: PageId, options?: NavigateOptions) => void;
}

const MODAL_TITLES: Record<Exclude<ActiveModalType, null>, string> = {
  carrusel: 'El Gran Carrusel',
  dinosaurios: 'Tierra de Dinosaurios',
  juegos: 'Juegos Infantiles y Circuitos',
  comidas: 'Patio de Comidas + Arcade',
  horarios: 'Horarios del Parque',
  consejos: 'Guía y Consejos para tu Visita',
  contacto: 'Canales de Contacto',
  terminos: 'Normas y Términos de Visita',
};

export function InfoModal({ activeModal, onClose, onNavigate }: InfoModalProps) {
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
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-lg rounded-[28px] bg-white dark:bg-puerto-purple-card text-[#1E1E1E] dark:text-white border border-puerto-purple/15 dark:border-white/20 overflow-hidden shadow-2xl"
          >
            <div className="bg-puerto-purple dark:bg-puerto-purple-deep text-white px-6 py-4 flex items-center justify-between gap-3">
              <h3 className="font-display text-xl sm:text-2xl">{MODAL_TITLES[activeModal]}</h3>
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
              {activeModal === 'carrusel' && (
                <>
                  <img
                    src={photoAtracciones}
                    alt="El Gran Carrusel de tres pisos"
                    className="w-full h-60 object-cover object-center rounded-2xl"
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-puerto-yellow text-[#1E1E1E] font-bold text-xs">
                      <Crown className="w-3.5 h-3.5 text-puerto-purple" />
                      El carrusel más grande del mundo
                    </span>
                    <span className="px-3 py-1 rounded-full bg-puerto-lavender dark:bg-puerto-purple text-puerto-purple dark:text-white font-semibold text-xs">
                      3 Niveles · Plaza Central
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-gray-700 dark:text-white/90 leading-relaxed">
                    Ubicado en el corazón de la Plaza Central, El Gran Carrusel deslumbra con sus
                    tres pisos ornamentados, carrozas clásicas, caballos tallados, escaleras
                    imperiales y una iluminación mágica al caer el sol.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('mapa', { pinId: 'carrusel' })}
                    className="inline-flex items-center gap-2 bg-puerto-magenta hover:bg-[#ef1794] text-white font-bold text-xs px-5 py-2.5 rounded-full transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Ver ubicación en el mapa</span>
                  </button>
                </>
              )}

              {activeModal === 'dinosaurios' && (
                <>
                  <img
                    src={photoDinos}
                    alt="Tierra de Dinosaurios"
                    className="w-full h-52 object-cover rounded-2xl"
                  />
                  <div className="flex items-center gap-2 text-puerto-green font-bold text-xs uppercase tracking-wider">
                    <Sparkles className="w-4 h-4" />
                    <span>¡Nueva atracción temática!</span>
                  </div>
                  <p className="text-sm sm:text-base text-gray-700 dark:text-white/90 leading-relaxed">
                    Adentrate en “Tierra de Dinosaurios”: un sendero inmersivo con figuras a escala
                    real, cascada, vegetación jurásica y puntos fotográficos diseñados para
                    sorprender a toda la familia.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('mapa', { pinId: 'tierra-dinosaurios' })}
                    className="inline-flex items-center gap-2 bg-puerto-magenta hover:bg-[#ef1794] text-white font-bold text-xs px-5 py-2.5 rounded-full transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Ver ubicación en el mapa</span>
                  </button>
                </>
              )}

              {activeModal === 'juegos' && (
                <>
                  <img
                    src={photoJuegos}
                    alt="Juegos Infantiles y toboganes"
                    className="w-full h-56 object-cover rounded-2xl"
                  />
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-puerto-green/15 text-puerto-green font-bold text-xs">
                      Piso Antigolpes Continuo
                    </span>
                    <span className="px-3 py-1 rounded-full bg-puerto-lavender dark:bg-puerto-purple text-puerto-purple dark:text-white font-semibold text-xs">
                      Sectores Oeste y Este
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-gray-700 dark:text-white/90 leading-relaxed">
                    Contamos con dos grandes áreas recreativas: Juegos Infantiles Oeste con
                    mangrullos multinivel y toboganes tubo sobre piso blando antigolpes, y el sector
                    Rueda y Juegos Este con circuitos de aventura y vistas hacia el río.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('mapa', { pinId: 'juegos-infantiles-oeste' })}
                    className="inline-flex items-center gap-2 bg-puerto-magenta hover:bg-[#ef1794] text-white font-bold text-xs px-5 py-2.5 rounded-full transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Explorar sectores en el mapa</span>
                  </button>
                </>
              )}

              {activeModal === 'comidas' && (
                <>
                  <img
                    src={photoComidas}
                    alt="Patio de Comidas"
                    className="w-full h-52 object-cover rounded-2xl"
                  />
                  <div className="flex items-center gap-2 text-puerto-coral font-bold text-xs uppercase tracking-wider">
                    <Utensils className="w-4 h-4" />
                    <span>Espacio Cubierto + Zona Arcade</span>
                  </div>
                  <p className="text-sm sm:text-base text-gray-700 dark:text-white/90 leading-relaxed">
                    Un salón cubierto y cómodo para hacer una pausa en familia: cafetería,
                    medialunas, alfajores artesanales, jugos naturales, comidas rápidas, mesas con
                    espacio para que los chicos dibujen y sector de juegos Arcade.
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('mapa', { pinId: 'patio-comidas' })}
                    className="inline-flex items-center gap-2 bg-puerto-magenta hover:bg-[#ef1794] text-white font-bold text-xs px-5 py-2.5 rounded-full transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Ubicar Patio de Comidas</span>
                  </button>
                </>
              )}

              {activeModal === 'horarios' && (
                <div className="space-y-3.5">
                  <div className="bg-puerto-lavender dark:bg-puerto-purple rounded-2xl p-4 flex items-center gap-3.5 border border-puerto-purple/10 dark:border-white/15">
                    <div className="w-11 h-11 rounded-xl bg-puerto-sky/15 text-puerto-sky flex items-center justify-center shrink-0">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-display text-lg text-puerto-purple dark:text-puerto-yellow">
                        ¡Hoy abrimos!
                      </p>
                      <p className="font-playful font-bold text-lg text-[#1E1E1E] dark:text-white">
                        14:00 a 20:00 hs
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-white/85 leading-relaxed">
                    Te recomendamos llegar en las primeras horas de la tarde para recorrer sin filas
                    Tierra de Dinosaurios y los Juegos Infantiles, reservar tu función en Cines del
                    Puerto 4D y quedarte a vivir el encendido de luces de El Gran Carrusel al
                    atardecer.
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
                      <p>
                        Ideal para caminar por los senderos arbolados, Tierra de Dinosaurios y las
                        plazas de juegos.
                      </p>
                    </div>
                  </div>
                  <div className="bg-puerto-lavender dark:bg-puerto-purple rounded-2xl p-4 flex items-start gap-3">
                    <Utensils className="w-5 h-5 text-puerto-coral shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-puerto-purple dark:text-puerto-yellow">
                        Gastronomía, bebés y descanso
                      </p>
                      <p>
                        Contamos con Patio de Comidas cubierto, mesas familiares, sanitarios
                        accesibles y cambiadores para bebés en el área central.
                      </p>
                    </div>
                  </div>
                  <div className="bg-puerto-blush dark:bg-puerto-purple rounded-2xl p-4 flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-puerto-sky shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-puerto-purple dark:text-puerto-yellow">
                        Punto de encuentro e informes
                      </p>
                      <p>
                        En el Acceso Principal nuestro equipo de asistencia está disponible durante
                        toda la jornada.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeModal === 'contacto' && (
                <div className="space-y-4 text-sm text-gray-700 dark:text-white/85">
                  <p className="text-base text-[#1E1E1E] dark:text-white leading-relaxed">
                    Seguinos en nuestro Instagram oficial para enterarte de actividades especiales,
                    espectáculos en vivo y novedades de cada fin de semana.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="https://www.instagram.com/puertodelasinfancias/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-puerto-magenta hover:bg-[#ef1794] text-white font-bold text-xs px-5 py-2.5 rounded-full transition-colors"
                    >
                      <span>@puertodelasinfancias</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href="https://share.google/uU6c2liykMUqEMmpB"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-puerto-lavender dark:bg-puerto-purple text-puerto-purple dark:text-white font-bold text-xs px-5 py-2.5 rounded-full transition-colors"
                    >
                      <span>Ubicación en Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )}

              {activeModal === 'terminos' && (
                <div className="space-y-2.5 text-sm text-gray-700 dark:text-white/85 leading-relaxed">
                  <p>
                    El ingreso y uso de las instalaciones de Puerto de las Infancias está sujeto a
                    las normas de convivencia y seguridad indicadas por el personal operativo en
                    cada atracción.
                  </p>
                  <p>
                    Los menores deben permanecer acompañados por un adulto responsable durante su
                    recorrido por el parque, áreas de juegos y funciones de Cines del Puerto 4D.
                  </p>
                </div>
              )}

              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="bg-puerto-yellow hover:bg-[#ffca26] text-[#1E1E1E] font-bold text-sm px-6 py-2.5 rounded-full transition-colors"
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
