import React from 'react';

export interface QrisponLogoProps {
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const SIZE_MAP = {
  sm: { icon: 28, text: 'text-lg' },
  md: { icon: 34, text: 'text-xl' },
  lg: { icon: 42, text: 'text-2xl' },
};

/**
 * Faceted hexagonal Q-symbol (#06B6D4 cyan, #0066FF cobalt, #10B981 emerald)
 * paired with an adaptive wordmark (#0B192C in light mode, #F8FAFC in dark mode).
 */
export const QrisponLogo: React.FC<QrisponLogoProps> = ({
  showWordmark = true,
  size = 'md',
  className = '',
}) => {
  const { icon, text } = SIZE_MAP[size];

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <svg
        width={icon}
        height={icon}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer faceted hexagon */}
        {/* Top-left & top facet: Cyan */}
        <polygon points="24,3 41,13 33,18 24,13 15,18 7,13" fill="#06B6D4" />
        {/* Left facet: Cobalt-Cyan transition */}
        <polygon points="7,13 15,18 15,30 7,35" fill="#0066FF" />
        {/* Right upper facet: Cyan-Cobalt */}
        <polygon points="41,13 41,35 33,30 33,18" fill="#0066FF" fillOpacity="0.88" />
        {/* Bottom-left facet: Emerald */}
        <polygon points="7,35 15,30 24,35 24,45" fill="#10B981" />
        {/* Bottom-right facet: Emerald-Cyan */}
        <polygon points="41,35 24,45 24,35 33,30" fill="#06B6D4" fillOpacity="0.9" />
        {/* Crisp inner hexagonal aperture */}
        <polygon
          points="24,14 32,19 32,29 24,34 16,29 16,19"
          fill="var(--bg-page, #F8FAFC)"
        />
        {/* Faceted Q-tail cutting cleanly from core to bottom-right */}
        <polygon points="25,27 30,24 44,41 38,44" fill="#10B981" />
        <polygon points="25,27 30,24 38,44 33,42" fill="#0066FF" fillOpacity="0.85" />
      </svg>

      {showWordmark && (
        <span
          className={`font-display font-bold tracking-tight leading-none ${text}`}
          style={{ color: 'var(--ink-primary)' }}
        >
          Qrispon
        </span>
      )}
    </span>
  );
};
