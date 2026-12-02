type Props = {
  tone?: "pink" | "blue" | "sage" | "wine";
  size?: number;
  className?: string;
};

const TONES = {
  pink: ["#fbd0de", "#ee9bb5", "#c4456f"],
  blue: ["#e1effb", "#a9c9e8", "#5f8fba"],
  sage: ["#d9e8cc", "#a8bf98", "#5f7d54"],
  wine: ["#c9708f", "#7a2e4a", "#4a1a2c"],
};

export function Bow({ tone = "pink", size = 120, className = "" }: Props) {
  const [light, mid, dark] = TONES[tone];
  const id = `sat-${tone}`;
  return (
    <svg
      viewBox="0 0 200 140"
      width={size}
      height={(size * 140) / 200}
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={light} />
          <stop offset="35%" stopColor={mid} />
          <stop offset="55%" stopColor={light} />
          <stop offset="100%" stopColor={dark} />
        </linearGradient>
        <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodOpacity="0.25" />
        </filter>
      </defs>
      <g filter="url(#soft)">
        {/* tails */}
        <path d="M92 70 L60 132 L80 124 L90 138 L104 80 Z" fill={`url(#${id})`} />
        <path d="M108 70 L140 132 L120 124 L110 138 L96 80 Z" fill={`url(#${id})`} />
        {/* loops */}
        <path
          d="M100 66 C70 20, 12 14, 10 52 C8 90, 70 90, 100 70 Z"
          fill={`url(#${id})`}
          stroke={dark}
          strokeOpacity="0.35"
        />
        <path
          d="M100 66 C130 20, 188 14, 190 52 C192 90, 130 90, 100 70 Z"
          fill={`url(#${id})`}
          stroke={dark}
          strokeOpacity="0.35"
        />
        {/* loop inner folds */}
        <path d="M96 66 C70 40, 40 36, 28 52" fill="none" stroke={dark} strokeOpacity="0.3" strokeWidth="2" />
        <path d="M104 66 C130 40, 160 36, 172 52" fill="none" stroke={dark} strokeOpacity="0.3" strokeWidth="2" />
        {/* knot */}
        <rect x="86" y="54" width="28" height="30" rx="10" fill={`url(#${id})`} stroke={dark} strokeOpacity="0.4" />
        <path d="M92 60 Q100 56 108 60" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function RibbonBand({
  tone = "pink",
  className = "",
}: {
  tone?: "pink" | "blue" | "sage" | "wine";
  className?: string;
}) {
  const [light, mid, dark] = TONES[tone];
  return (
    <div
      aria-hidden
      className={className}
      style={{
        height: 22,
        background: `linear-gradient(180deg, ${dark} 0%, ${mid} 20%, ${light} 45%, ${mid} 70%, ${dark} 100%)`,
        boxShadow: "0 3px 6px rgba(0,0,0,0.2)",
        clipPath:
          "polygon(0 0, 100% 0, 100% 100%, 0 100%, 12px 50%)",
      }}
    />
  );
}