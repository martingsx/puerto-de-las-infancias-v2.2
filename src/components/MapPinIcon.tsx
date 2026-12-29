import type { MapPinIconType } from '../types';

interface MapPinIconProps {
  type: MapPinIconType;
  className?: string;
}

/**
 * Íconos vectoriales personalizados para cada tipo de punto del mapa:
 * - atraccion: Caballito de calesita clásico
 * - comidas: Hamburguesa y vaso de gaseosa con sorbete
 * - banos: Sanitarios (figura hombre / mujer)
 * - cine: Claqueta / proyector de cine
 * - camping: Flecha hacia la derecha (Camping Municipal)
 * - parking: Flecha hacia la izquierda (Estacionamiento)
 * - boleteria: Ticket / entrada (Boletería)
 */
export function MapPinIcon({ type, className = 'w-4 h-4' }: MapPinIconProps) {
  switch (type) {
    case 'atraccion':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <defs>
            <mask id="carousel-horse-cutouts">
              <rect width="24" height="24" fill="white" />
              <path
                d="M9.2 10.6c0 1.7 1.3 2.7 3.1 2.7s2.8-1 2.8-2.7"
                stroke="black"
                strokeWidth="1.25"
                strokeLinecap="round"
                fill="none"
              />
              <line x1="11.4" y1="13.2" x2="11.4" y2="15.8" stroke="black" strokeWidth="0.9" />
              <path
                d="M14.4 9.5c1.1.8 2.4 1.3 3.6 1.5"
                stroke="black"
                strokeWidth="1.15"
                strokeLinecap="round"
              />
            </mask>
          </defs>
          <rect x="3" y="21" width="18" height="1.8" rx="0.9" fill="currentColor" />
          <circle cx="12.2" cy="3.6" r="1.4" fill="currentColor" />
          <rect x="11.45" y="4.8" width="1.5" height="15.4" rx="0.75" fill="currentColor" />
          <g mask="url(#carousel-horse-cutouts)">
            <path
              d="M6.4 10.8c-1.8.2-3 1.4-2.8 3.2.1 1-.3 1.7-1 2.2.9.4 2.1.2 2.9-.7.6-.7.8-1.6.9-2.6"
              fill="currentColor"
            />
            <path
              d="M18.3 5.2l.8 1.1.9-.7.1 1.4c.7.4 1.3 1.2 1.6 2 .2.5-.1 1-.6 1.1-.7.2-1.5 0-2.1-.5-.5-.4-.9-.9-1.3-1.4-.5.9-.5 2.1.1 3.1.9.3 2 .9 2.6 1.9.4.7.5 1.7.2 2.7-.2.5-.7.7-1.1.5-.4-.2-.6-.6-.4-1.1.2-.5.1-1-.2-1.4-.4-.6-1.1-.9-1.9-1l.9 1.6c.3.5.1 1.1-.4 1.4-.4.3-1 .1-1.3-.4l-1.5-2.5c-1.6.3-3.4.3-4.9-.1l-1.4 3.5c-.2.5-.7.7-1.2.5-.5-.2-.7-.7-.5-1.2l1.2-3.2c-.5-.3-.9-.7-1.2-1.2l-1.1 3.3c-.2.5-.7.7-1.2.5-.5-.2-.7-.7-.5-1.2l1.3-3.9c-.4-.8-.4-1.8.1-2.6.8-1.3 2.4-1.8 4-1.7l2.5.1c1-.1 1.7-.9 1.8-1.9.1-1.3.7-2.6 1.8-3.4.9-.7 2-.9 3.1-.7l.7-1.1z"
              fill="currentColor"
            />
          </g>
        </svg>
      );

    case 'comidas':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M18.8 3.2L17.6 7" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          <path
            d="M14.8 7.2h5.8l-.8 10.6c-.1.7-.6 1.2-1.3 1.2h-2.4c-.7 0-1.2-.5-1.3-1.2l-.8-10.6z"
            fill="currentColor"
            opacity="0.92"
          />
          <rect x="14.1" y="6.6" width="7.2" height="1.6" rx="0.8" fill="currentColor" />
          <path d="M3.2 13.4c0-2.3 2.1-3.8 4.8-3.8s4.8 1.5 4.8 3.8H3.2z" fill="currentColor" />
          <rect x="2.8" y="14.5" width="10.4" height="1.7" rx="0.85" fill="currentColor" />
          <path d="M3.3 17.2h9.4c0 1.4-1.2 2.2-2.7 2.2H6c-1.5 0-2.7-.8-2.7-2.2z" fill="currentColor" />
        </svg>
      );

    case 'banos':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="7.5" cy="5.5" r="1.8" fill="currentColor" />
          <path
            d="M5.4 9.2c0-.7.6-1.2 1.3-1.2h1.6c.7 0 1.3.5 1.3 1.2v4.6H8.8V19H6.2v-5.2H5.4V9.2z"
            fill="currentColor"
          />
          <line
            x1="12"
            y1="4.5"
            x2="12"
            y2="19.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            opacity="0.7"
          />
          <circle cx="16.5" cy="5.5" r="1.8" fill="currentColor" />
          <path d="M15.1 8h2.8l1.6 6.2h-1.8V19h-2.4v-4.8h-1.8L15.1 8z" fill="currentColor" />
        </svg>
      );

    case 'cine':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="8.5" width="18" height="11.5" rx="2.2" fill="currentColor" />
          <path d="M3.5 7.2L19.5 4l.8 3.2-16 3.2-.8-3.2z" fill="currentColor" />
          <path d="M10.2 11.4l5.2 3-5.2 3v-6z" fill="#FFFFFF" opacity="0.9" />
        </svg>
      );

    case 'camping':
      return (
        /* Flecha apuntando hacia la derecha -> Camping Municipal */
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 12h15m0 0l-5.5-5.5M19 12l-5.5 5.5"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'parking':
      return (
        /* Flecha apuntando hacia la izquierda <- Estacionamiento */
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M20 12H5m0 0l5.5-5.5M5 12l5.5 5.5"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'boleteria':
      return (
        /* Boletería / Ticket */
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path
            d="M4 7.5A1.5 1.5 0 015.5 6h13A1.5 1.5 0 0120 7.5V10a2 2 0 000 4v2.5A1.5 1.5 0 0118.5 18h-13A1.5 1.5 0 014 16.5V14a2 2 0 000-4V7.5z"
            fill="currentColor"
          />
          <line
            x1="9.5"
            y1="8.5"
            x2="9.5"
            y2="15.5"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeDasharray="2 2"
          />
        </svg>
      );
  }
}
