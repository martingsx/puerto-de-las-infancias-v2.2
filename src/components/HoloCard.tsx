import { useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';

interface HoloCardProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  dataAttr?: boolean;
}

export function HoloCard({ children, onClick, className = '', dataAttr = false }: HoloCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [hovered, setHovered] = useState(false);
  const [style, setStyle] = useState<CSSProperties>({
    transform: 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
    ['--mx' as string]: '50%',
    ['--my' as string]: '50%',
    ['--holo-angle' as string]: '115deg',
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = Math.max(0, Math.min(1, x / rect.width));
    const py = Math.max(0, Math.min(1, y / rect.height));

    const rotateY = (px - 0.5) * 18;
    const rotateX = (0.5 - py) * 18;
    const angle = 105 + (px - 0.5) * 60;

    setStyle({
      transform: `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2
      )}deg) scale3d(1.03, 1.03, 1.03)`,
      ['--mx' as string]: `${(px * 100).toFixed(1)}%`,
      ['--my' as string]: `${(py * 100).toFixed(1)}%`,
      ['--holo-angle' as string]: `${angle.toFixed(1)}deg`,
    });
  };

  const handleMouseEnter = () => {
    setHovered(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setStyle({
      transform: 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      ['--mx' as string]: '50%',
      ['--my' as string]: '50%',
      ['--holo-angle' as string]: '115deg',
    });
  };

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...(dataAttr ? { 'data-exp-card': '' } : {})}
      style={style}
      className={`holo-card relative overflow-hidden will-change-transform transition-transform duration-200 ease-out ${className}`}
    >
      {children}

      {/* Holographic Iridescent Rainbow Sheen */}
      <span
        aria-hidden="true"
        className="holo-sheen pointer-events-none absolute inset-0 z-20 rounded-[22px] transition-opacity duration-300"
        style={{ opacity: hovered ? 0.55 : 0 }}
      />

      {/* Specular Pointer Glare */}
      <span
        aria-hidden="true"
        className="holo-glare pointer-events-none absolute inset-0 z-20 rounded-[22px] transition-opacity duration-300"
        style={{ opacity: hovered ? 0.65 : 0 }}
      />
    </button>
  );
}
