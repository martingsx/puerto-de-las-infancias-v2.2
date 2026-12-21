import { useRef, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';

interface HoloCardProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  dataAttr?: boolean;
  asDiv?: boolean;
}

export function HoloCard({
  children,
  onClick,
  className = '',
  dataAttr = false,
  asDiv = false,
}: HoloCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [hovered, setHovered] = useState(false);
  const [style, setStyle] = useState<CSSProperties>({
    transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
    ['--mx' as string]: '50%',
    ['--my' as string]: '50%',
    ['--holo-angle' as string]: '115deg',
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = Math.max(0, Math.min(1, x / rect.width));
    const py = Math.max(0, Math.min(1, y / rect.height));

    const rotateY = (px - 0.5) * 8;
    const rotateX = (0.5 - py) * 8;
    const angle = 105 + (px - 0.5) * 55;

    setStyle({
      transform: `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2
      )}deg) scale3d(1.012, 1.012, 1.012)`,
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
      transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      ['--mx' as string]: '50%',
      ['--my' as string]: '50%',
      ['--holo-angle' as string]: '115deg',
    });
  };

  const sharedProps = {
    onMouseEnter: handleMouseEnter,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    ...(dataAttr ? { 'data-exp-card': '' } : {}),
    style,
    className: `holo-card relative overflow-hidden will-change-transform transition-all duration-300 ease-out ${className}`,
  };

  const overlays = (
    <>
      <span
        aria-hidden="true"
        className="holo-sheen pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-300"
        style={{ opacity: hovered ? 0.45 : 0 }}
      />
      <span
        aria-hidden="true"
        className="holo-glare pointer-events-none absolute inset-0 z-20 rounded-[inherit] transition-opacity duration-300"
        style={{ opacity: hovered ? 0.5 : 0 }}
      />
    </>
  );

  if (asDiv) {
    return (
      <div
        ref={(node) => {
          cardRef.current = node;
        }}
        onClick={onClick}
        {...sharedProps}
      >
        {children}
        {overlays}
      </div>
    );
  }

  return (
    <button
      ref={(node) => {
        cardRef.current = node;
      }}
      type="button"
      onClick={onClick}
      {...sharedProps}
    >
      {children}
      {overlays}
    </button>
  );
}
