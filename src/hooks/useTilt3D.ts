import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties, PointerEvent as ReactPointerEvent } from 'react';

export interface UseTilt3DOptions {
  /** Maximum rotation in degrees along X and Y axes (clamped to <= 5). */
  maxDeg?: number;
  /** CSS perspective distance in px. */
  perspective?: number;
  /** Optional subtle scale on hover (e.g. 1.01). */
  hoverScale?: number;
  /** Disable tilt programmatically. */
  disabled?: boolean;
}

export interface UseTilt3DResult<T extends HTMLElement> {
  ref: React.RefObject<T | null>;
  style: CSSProperties;
  isTiltActive: boolean;
  handlers: {
    onPointerMove: (event: ReactPointerEvent<T>) => void;
    onPointerLeave: () => void;
  };
}

function prefersReducedMotionOrCoarse(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return true;
  }
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
  return reducedMotion || coarsePointer;
}

/**
 * Restrained GPU-only 3D pointer-tilt hook for executive UI depth.
 * Automatically disabled on `prefers-reduced-motion: reduce` and coarse touch pointers.
 */
export function useTilt3D<T extends HTMLElement = HTMLDivElement>(
  options: UseTilt3DOptions = {},
): UseTilt3DResult<T> {
  const {
    maxDeg = 5,
    perspective = 960,
    hoverScale = 1,
    disabled = false,
  } = options;

  const clampedMax = Math.min(Math.max(maxDeg, 0), 5);
  const ref = useRef<T | null>(null);
  const [canTilt, setCanTilt] = useState<boolean>(() => !disabled && !prefersReducedMotionOrCoarse());
  const [tilt, setTilt] = useState<{ rx: number; ry: number; active: boolean; sx: number; sy: number }>({
    rx: 0,
    ry: 0,
    active: false,
    sx: 50,
    sy: 50,
  });

  useEffect(() => {
    if (disabled) {
      setCanTilt(false);
      return;
    }

    const updateCapability = () => {
      setCanTilt(!prefersReducedMotionOrCoarse());
    };

    updateCapability();

    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const pointerQuery = window.matchMedia('(pointer: coarse)');

    motionQuery.addEventListener('change', updateCapability);
    pointerQuery.addEventListener('change', updateCapability);

    return () => {
      motionQuery.removeEventListener('change', updateCapability);
      pointerQuery.removeEventListener('change', updateCapability);
    };
  }, [disabled]);

  const onPointerMove = useCallback(
    (event: ReactPointerEvent<T>) => {
      if (!canTilt || event.pointerType === 'touch') {
        return;
      }
      const el = ref.current;
      if (!el) {
        return;
      }
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) {
        return;
      }

      const normX = Math.min(Math.max((event.clientX - rect.left) / rect.width, 0), 1);
      const normY = Math.min(Math.max((event.clientY - rect.top) / rect.height, 0), 1);

      const ry = (normX - 0.5) * 2 * clampedMax;
      const rx = (0.5 - normY) * 2 * clampedMax;

      setTilt({
        rx: Number(rx.toFixed(2)),
        ry: Number(ry.toFixed(2)),
        active: true,
        sx: Math.round(normX * 100),
        sy: Math.round(normY * 100),
      });
    },
    [canTilt, clampedMax],
  );

  const onPointerLeave = useCallback(() => {
    setTilt((prev) =>
      prev.active || prev.rx !== 0 || prev.ry !== 0
        ? { rx: 0, ry: 0, active: false, sx: 50, sy: 50 }
        : prev,
    );
  }, []);

  const style: CSSProperties = canTilt
    ? ({
        transform: `perspective(${perspective}px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale3d(${
          tilt.active ? hoverScale : 1
        }, ${tilt.active ? hoverScale : 1}, 1)`,
        transition: tilt.active
          ? 'transform 120ms cubic-bezier(0.22, 1, 0.36, 1)'
          : 'transform 360ms cubic-bezier(0.22, 1, 0.36, 1)',
        willChange: tilt.active ? 'transform' : 'auto',
        '--sheen-x': `${tilt.sx}%`,
        '--sheen-y': `${tilt.sy}%`,
      } as CSSProperties)
    : {};

  return {
    ref,
    style,
    isTiltActive: canTilt && tilt.active,
    handlers: {
      onPointerMove,
      onPointerLeave,
    },
  };
}
