import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  Camera,
  Check,
  Clock,
  Copy,
  Crown,
  ExternalLink,
  GraduationCap,
  Info,
  Mail,
  MapPin,
  ShieldCheck,
  Sparkles,
  Ticket,
  Utensils,
  X,
} from 'lucide-react';
import photoAtracciones from '../assets/El Gran Carrusel.webp';
import photoComidas from '../assets/Patio de Comidas.webp';
import photoDinos from '../assets/tierra-dinos.webp';
import photoJuegos from '../assets/Juegos Infantiles.webp';
import { useParkData } from '../context/useParkData';
import type { ActiveModalType, NavigateOptions, PageId } from '../types';
import { PARK_ADDRESS, PARK_MAPS_URL } from './Navbar';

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
  reservas: 'Reservas: Fotos de 15 y Escuelas',
  consejos: 'Guía, Tarifas y Consejos',
  contacto: 'Canales de Contacto',
  terminos: 'Normas y Términos de Visita',
};

export function InfoModal({ activeModal, onClose, onNavigate }: InfoModalProps) {
  const { parkData } = useParkData();
  const { schedule, pricing } = parkData;
  const shouldReduceMotion = useReducedMotion();
  const [bookingType, setBookingType] = useState<'quince' | 'escuela'>('quince');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (!activeModal) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeModal, onClose]);

  const emailAddress = pricing.reservationsEmail || 'reservas@puertodelasinfancias.com.ar';

  const mailSubject =
    bookingType === 'quince'
      ? 'Reserva Sesión de Fotos de 15 Años - Puerto de las Infancias'
      : 'Reserva Visita Escolar / Institución - Puerto de las Infancias';

  const mailBody =
    bookingType === 'quince'
      ? `Hola equipo de Puerto de las Infancias,\n\nQuisiera consultar disponibilidad para realizar una producción fotográfica de 15 años en el parque.\n\n- Nombre y apellido:\n- Fecha estimada:\n- Horario estimado:\n- Cantidad de acompañantes / fotógrafo:\n- Teléfono de contacto:\n\n¡Muchas gracias!`
      : `Hola equipo de Puerto de las Infancias,\n\nQuisiera solicitar información y disponibilidad para una visita escolar / institucional al parque.\n\n- Nombre de la institución educativa:\n- Localidad:\n- Nivel / Grado y cantidad aproximada de alumnos:\n- Cantidad de docentes acompañantes:\n- Fecha estimada:\n- Nombre y teléfono de contacto:\n\n¡Muchas gracias!`;

  const mailtoHref = `mailto:${emailAddress}?subject=${encodeURIComponent(
    mailSubject
  )}&body=${encodeURIComponent(mailBody)}`;

  const gmailWebHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    emailAddress
  )}&su=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // ignore clipboard errors
    }
  };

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
              {activeModal === 'reservas' && (
                <div className="space-y-4">
                  <p className="text-sm text-gray-700 dark:text-white/90 leading-relaxed">
                    Coordiná por correo electrónico tu reserva especial para{' '}
                    <strong>producciones fotográficas de 15 años</strong> en El Gran Carrusel y
                    jardines del parque, o para <strong>contingentes y visitas escolares</strong>.
                  </p>

                  {/* Selector: 15 Años vs Escuelas */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => setBookingType('quince')}
                      className={`p-3 rounded-2xl border text-left transition-all flex items-center gap-2.5 ${
                        bookingType === 'quince'
                          ? 'bg-puerto-lavender dark:bg-puerto-purple-deep border-puerto-magenta dark:border-puerto-yellow shadow-sm'
                          : 'bg-gray-50 dark:bg-puerto-purple border-gray-200 dark:border-white/15'
                      }`}
                    >
                      <div className="w-9 h-9 rounded-xl bg-puerto-magenta/15 text-puerto-magenta dark:text-puerto-yellow flex items-center justify-center shrink-0">
                        <Camera className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="block font-display text-sm text-puerto-purple dark:text-white leading-tight">
                          Fotos de 15 Años
                        </span>
                        <span className="block text-[11px] text-gray-500 dark:text-white/70">
                          Books y producciones
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setBookingType('escuela')}
                      className={`p-3 rounded-2xl border text-left transition-all flex items-center gap-2.5 ${
                        bookingType === 'escuela'
                          ? 'bg-puerto-lavender dark:bg-puerto-purple-deep border-puerto-magenta dark:border-puerto-yellow shadow-sm'
                          : 'bg-gray-50 dark:bg-puerto-purple border-gray-200 dark:border-white/15'
                      }`}
                    >
                      <div className="w-9 h-9 rounded-xl bg-puerto-sky/15 text-puerto-sky flex items-center justify-center shrink-0">
                        <GraduationCap className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="block font-display text-sm text-puerto-purple dark:text-white leading-tight">
                          Visitas Escolares
                        </span>
                        <span className="block text-[11px] text-gray-500 dark:text-white/70">
                          Colegios y jardines
                        </span>
                      </div>
                    </button>
                  </div>

                  {/* Pre-filled data checklist */}
                  <div className="rounded-2xl bg-puerto-blush dark:bg-puerto-purple p-4 border border-puerto-purple/10 dark:border-white/15 space-y-2">
                    <span className="block text-xs font-bold uppercase tracking-wider text-puerto-magenta dark:text-puerto-yellow">
                      {bookingType === 'quince'
                        ? 'El correo ya incluye plantilla para Fotos de 15:'
                        : 'El correo ya incluye plantilla para Escuelas:'}
                    </span>
                    <p className="text-xs text-gray-600 dark:text-white/85 leading-relaxed">
                      {bookingType === 'quince'
                        ? 'Nombre completo, fecha y horario estimado de la sesión, cantidad de acompañantes/equipo fotográfico y teléfono de contacto.'
                        : 'Nombre de la institución, localidad, nivel/grado, cantidad estimada de alumnos y docentes, fecha deseada y teléfono de contacto.'}
                    </p>
                  </div>

                  {/* Official Email Display + Copy + Send Buttons */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-gray-50 dark:bg-puerto-purple-deep border border-gray-200 dark:border-white/15 text-xs">
                      <span className="font-semibold text-puerto-purple dark:text-puerto-yellow truncate">
                        {emailAddress}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1 font-bold text-puerto-magenta dark:text-white hover:underline shrink-0"
                      >
                        {copiedEmail ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-puerto-green" />
                            <span>¡Copiado!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copiar e-mail</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center justify-center gap-2 bg-puerto-magenta hover:bg-[#ef1794] text-white font-bold text-xs sm:text-sm px-4 py-3 rounded-full shadow-sm transition-colors"
                      >
                        <Mail className="w-4 h-4" />
                        <span>Enviar por App de Correo</span>
                      </a>

                      <a
                        href={gmailWebHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 bg-puerto-lavender dark:bg-puerto-purple hover:bg-puerto-blush text-puerto-purple dark:text-white border border-puerto-purple/15 dark:border-white/20 font-bold text-xs sm:text-sm px-4 py-3 rounded-full transition-colors"
                      >
                        <span>Abrir en Gmail Web</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              )}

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
                  <div
                    className={`rounded-2xl p-4 flex items-center gap-3.5 border ${
                      schedule.isOpen
                        ? 'bg-puerto-lavender dark:bg-puerto-purple border-puerto-purple/10 dark:border-white/15'
                        : 'bg-red-50 dark:bg-red-950/40 border-red-300 dark:border-red-500/40'
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                        schedule.isOpen
                          ? 'bg-puerto-sky/15 text-puerto-sky'
                          : 'bg-[#DC2626] text-white'
                      }`}
                    >
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <p
                        className={`font-display text-lg ${
                          schedule.isOpen
                            ? 'text-puerto-purple dark:text-puerto-yellow'
                            : 'text-[#DC2626] dark:text-red-300'
                        }`}
                      >
                        {schedule.isOpen ? '¡Hoy abrimos!' : schedule.closedBannerText}
                      </p>
                      <p className="font-playful font-bold text-lg text-[#1E1E1E] dark:text-white">
                        {schedule.isOpen ? schedule.openHoursText : 'Parque cerrado por hoy'}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-white/85 leading-relaxed">
                    {schedule.isOpen
                      ? 'Te recomendamos llegar en las primeras horas de la tarde para recorrer sin filas Tierra de Dinosaurios y los Juegos Infantiles, disfrutar una función en Cines del Puerto 4D y quedarte a vivir el encendido de luces de El Gran Carrusel al atardecer.'
                      : schedule.closedReasonText}
                  </p>
                </div>
              )}

              {activeModal === 'consejos' && (
                <div className="space-y-3 text-sm text-gray-700 dark:text-white/85">
                  <div className="bg-puerto-lavender dark:bg-puerto-purple rounded-2xl p-4 flex items-start gap-3">
                    <Ticket className="w-5 h-5 text-puerto-magenta dark:text-puerto-yellow shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <p className="font-bold text-puerto-purple dark:text-puerto-yellow">
                        Valor de entradas y atracciones
                      </p>
                      <p>
                        <strong>Ingreso:</strong> {pricing.parkEntryPrice}
                      </p>
                      <p>
                        <strong>Atracciones:</strong> {pricing.attractionsPrice}
                      </p>
                      <p>
                        <strong>Cine 4D:</strong> {pricing.cinema4dPrice}
                      </p>
                    </div>
                  </div>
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
                    Seguinos en nuestro Instagram oficial para enterarte de actividades especiales y
                    espectáculos, o escribinos por correo para reservas institucionales y sesiones de
                    fotos de 15 años.
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href="https://www.instagram.com/puertodelasinfancias/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-puerto-magenta hover:bg-[#ef1794] text-white font-bold text-xs px-5 py-2.5 rounded-full transition-colors"
                    >
                      <span>@puertodelasinfancias</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onNavigate('home', { sectionId: 'visita' })}
                      className="hidden"
                    />
                    <a
                      href={`mailto:${emailAddress}`}
                      className="inline-flex items-center gap-2 bg-puerto-purple text-white font-bold text-xs px-5 py-2.5 rounded-full transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-puerto-yellow" />
                      <span>{emailAddress}</span>
                    </a>
                    <a
                      href={PARK_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-puerto-lavender dark:bg-puerto-purple text-puerto-purple dark:text-white font-bold text-xs px-5 py-2.5 rounded-full transition-colors"
                    >
                      <span>{PARK_ADDRESS}</span>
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
