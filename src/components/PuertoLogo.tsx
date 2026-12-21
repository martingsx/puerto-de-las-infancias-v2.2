interface PuertoLogoProps {
  color?: string;
  className?: string;
}

export function PuertoLogo({ color = '#5E1E74', className = 'w-20 h-auto' }: PuertoLogoProps) {
  const topDots = [
    [34, 48],
    [45, 44],
    [57, 45],
    [69, 46],
    [81, 44],
    [92, 37],
    [100, 29],
    [108, 37],
    [119, 44],
    [131, 46],
    [143, 45],
    [155, 44],
    [166, 48],
  ];

  const sideLeftDots = [
    [26, 56],
    [23, 67],
    [23, 78],
  ];

  const sideRightDots = [
    [174, 56],
    [177, 67],
    [177, 78],
  ];

  const bottomDots = [
    [38, 104],
    [49, 111],
    [62, 112],
    [75, 109],
    [88, 108],
    [100, 112],
    [112, 108],
    [125, 109],
    [138, 112],
    [151, 111],
    [162, 104],
  ];

  return (
    <svg
      viewBox="0 0 200 148"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Puerto de las Infancias - Parque Recreativo"
    >
      {/* Top 5 Carnival Stars */}
      <polygon
        points="100,4 103,11 110,11 104.5,15.5 106.5,22.5 100,18 93.5,22.5 95.5,15.5 90,11 97,11"
        fill={color}
      />
      <polygon
        points="58,18 60,23 65,23 61,26 62.5,31 58,28 53.5,31 55,26 51,23 56,23"
        fill={color}
      />
      <polygon
        points="142,18 144,23 149,23 145,26 146.5,31 142,28 137.5,31 139,26 135,23 140,23"
        fill={color}
      />
      <circle cx="36" cy="28" r="2.8" fill={color} />
      <circle cx="164" cy="28" r="2.8" fill={color} />

      {/* Top Decorative Scroll Flourishes */}
      <path
        d="M72 28 C78 19, 88 22, 91 17 C85 26, 77 31, 70 28 Z"
        stroke={color}
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M128 28 C122 19, 112 22, 109 17 C115 26, 123 31, 130 28 Z"
        stroke={color}
        strokeWidth="2"
        fill="none"
      />

      {/* Outer Ornate Marquee Frame */}
      <path
        d="M100 21 C108 32, 118 40, 134 40 C148 40, 160 36, 171 42 C182 48, 184 64, 182 81 C182 95, 172 108, 157 115 C144 121, 128 113, 114 114 C106 115, 103 119, 100 121 C97 119, 94 115, 86 114 C72 113, 56 121, 43 115 C28 108, 18 95, 18 81 C16 64, 18 48, 29 42 C40 36, 52 40, 66 40 C82 40, 92 32, 100 21 Z"
        stroke={color}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />

      {/* Inner Ornate Marquee Frame */}
      <path
        d="M100 34 C107 43, 118 49, 134 49 C146 49, 156 46, 164 51 C172 56, 173 68, 171 81 C170 92, 162 102, 151 106 C140 110, 126 104, 112 105 C105 106, 102 109, 100 111 C98 109, 95 106, 88 105 C74 104, 60 110, 49 106 C38 102, 30 92, 29 81 C27 68, 28 56, 36 51 C44 46, 54 49, 66 49 C82 49, 93 43, 100 34 Z"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Side Circular Rosettes */}
      <circle cx="25" cy="90" r="10.5" fill="none" stroke={color} strokeWidth="2.4" />
      <circle cx="25" cy="90" r="5" fill={color} />
      <circle cx="175" cy="90" r="10.5" fill="none" stroke={color} strokeWidth="2.4" />
      <circle cx="175" cy="90" r="5" fill={color} />

      {/* Marquee Bulbs (Dots) */}
      {[...topDots, ...sideLeftDots, ...sideRightDots, ...bottomDots].map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="1.9" fill={color} />
      ))}

      {/* Bottom Symmetrical Flourishes */}
      <path
        d="M84 120 C75 123, 62 136, 55 128 C49 121, 61 116, 66 123 C70 128, 60 137, 74 137 C83 137, 92 127, 96 122"
        stroke={color}
        strokeWidth="2.3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M116 120 C125 123, 138 136, 145 128 C151 121, 139 116, 134 123 C130 128, 140 137, 126 137 C117 137, 108 127, 104 122"
        stroke={color}
        strokeWidth="2.3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M96 124 C91 134, 86 142, 92 144 C97 145, 99 136, 100 130 C101 136, 103 145, 108 144 C114 142, 109 134, 104 124"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      {/* Brand Lettering */}
      <text
        x="100"
        y="71"
        textAnchor="middle"
        fill={color}
        fontFamily="'Lilita One', 'Fredoka', sans-serif"
        fontSize="19"
        letterSpacing="0.2"
      >
        Puerto de las
      </text>
      <text
        x="100"
        y="90"
        textAnchor="middle"
        fill={color}
        fontFamily="'Lilita One', 'Fredoka', sans-serif"
        fontSize="21.5"
        letterSpacing="0.3"
      >
        Infancias
      </text>
      <text
        x="100"
        y="100"
        textAnchor="middle"
        fill={color}
        fontFamily="'Poppins', sans-serif"
        fontWeight="600"
        fontSize="6.5"
        letterSpacing="0.6"
      >
        Parque Recreativo
      </text>
    </svg>
  );
}
