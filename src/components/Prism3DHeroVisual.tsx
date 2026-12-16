import React from 'react';
import { Check, Layers, Sparkles } from 'lucide-react';
import { useTilt3D } from '../hooks/useTilt3D';

/**
 * Executive 3D layered geometric prism stage for the Hero section.
 * Uses GPU-composited translateZ planes, pointer-follow tilt (max ±5 deg),
 * and calm idle motion that respects `prefers-reduced-motion`.
 */
export const Prism3DHeroVisual: React.FC = () => {
  const { ref, style, handlers, isTiltActive } = useTilt3D<HTMLDivElement>({
    maxDeg: 5,
    perspective: 1100,
    hoverScale: 1.01,
  });

  return (
    <div
      ref={ref}
      {...handlers}
      style={style}
      className="relative w-full max-w-[460px] mx-auto select-none"
      aria-hidden="true"
    >
      {/* Subtle architectural backdrop grid */}
      <div
        className="relative rounded-2xl border p-6 sm:p-8 overflow-hidden shadow-sm"
        style={{
          backgroundColor: 'var(--bg-card)',
          borderColor: 'var(--border-subtle)',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Subtle specular sheen following pointer */}
        <div
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: isTiltActive ? 0.55 : 0.2,
            background:
              'radial-gradient(circle at var(--sheen-x, 50%) var(--sheen-y, 35%), rgba(6, 182, 212, 0.14), transparent 62%)',
          }}
        />

        {/* Depth Plane 1 (Back): Versnippering */}
        <div
          className="relative rounded-xl border p-3.5 mb-3 transition-transform duration-300"
          style={{
            backgroundColor: 'var(--bg-page)',
            borderColor: 'var(--border-subtle)',
            transform: 'translateZ(12px)',
          }}
        >
          <div className="flex items-center justify-between text-xs font-medium" style={{ color: 'var(--ink-secondary)' }}>
            <span className="inline-flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-[#06B6D4]" />
              1. Versnipperde schermen &amp; ruis
            </span>
            <span className="px-2 py-0.5 rounded-full text-[11px] border" style={{ borderColor: 'var(--border-subtle)' }}>
              Losgelaten
            </span>
          </div>
          <div className="mt-2.5 grid grid-cols-3 gap-2 opacity-60">
            <div className="h-2 rounded bg-[#94A3B8]/35" />
            <div className="h-2 rounded bg-[#94A3B8]/25" />
            <div className="h-2 rounded bg-[#94A3B8]/35" />
          </div>
        </div>

        {/* Depth Plane 2 (Middle): Ontballasten Prism Stage */}
        <div
          className="relative rounded-xl border p-4 mb-3 float-3d-slow"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'rgba(0, 102, 255, 0.28)',
            transform: 'translateZ(28px)',
            boxShadow: '0 10px 26px -12px rgba(0, 102, 255, 0.18)',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0066FF]">
              <Sparkles className="w-3.5 h-3.5" />
              2. Ontballasten tot de kern
            </span>
            <span className="text-[11px] font-medium text-[#10B981]">
              Direct doelgericht
            </span>
          </div>

          {/* Geometric Faceted Prism Core */}
          <div className="mt-3 flex items-center gap-4">
            <svg
              width="52"
              height="52"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0"
            >
              <polygon points="24,4 42,14 33,19 24,14 15,19 6,14" fill="#06B6D4" />
              <polygon points="6,14 15,19 15,29 6,34" fill="#0066FF" />
              <polygon points="42,14 42,34 33,29 33,19" fill="#0066FF" fillOpacity="0.88" />
              <polygon points="6,34 15,29 24,34 24,44" fill="#10B981" />
              <polygon points="42,34 24,44 24,34 33,29" fill="#06B6D4" fillOpacity="0.92" />
              <polygon points="24,14 32,19 32,29 24,34 16,29 16,19" fill="var(--bg-card, #FFFFFF)" />
              <polygon points="25,27 30,24 43,40 37,43" fill="#10B981" />
            </svg>
            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="text-sm font-bold" style={{ color: 'var(--ink-primary)' }}>
                Heldere Qrispon-kern
              </div>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                Geen overbodige menu’s. Alleen de stappen die nu rust en overzicht geven.
              </p>
            </div>
          </div>
        </div>

        {/* Depth Plane 3 (Front): Actionable Micro-App */}
        <div
          className="relative rounded-xl border p-4"
          style={{
            backgroundColor: 'var(--bg-page)',
            borderColor: 'rgba(16, 185, 129, 0.35)',
            transform: 'translateZ(42px)',
          }}
        >
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs font-semibold" style={{ color: 'var(--ink-primary)' }}>
              3. Direct uitvoerbaar
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#10B981]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#10B981]">
              Offline-ready PWA
            </span>
          </div>
          <ul className="space-y-1.5 text-xs" style={{ color: 'var(--ink-secondary)' }}>
            <li className="flex items-center gap-2">
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#10B981] text-white shrink-0">
                <Check className="w-2.5 h-2.5" />
              </span>
              <span>Stap 1: Kernoverzicht in 30 seconden</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#06B6D4] text-white shrink-0">
                <Check className="w-2.5 h-2.5" />
              </span>
              <span>Stap 2: Lokaal &amp; AVG-vriendelijk opgeslagen</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
