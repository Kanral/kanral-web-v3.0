import React, { useEffect, useRef, useState } from 'react';

interface KanralCompassMarkProps {
  size?: number;
  accent?: string;
}

/**
 * Círculo con el monograma K & R de Kanral y una flecha/aguja
 * que sigue la posición del cursor en tiempo real.
 */
export default function KanralCompassMark({ size = 52, accent = 'currentColor' }: KanralCompassMarkProps) {
  const ref = useRef<SVGSVGElement | null>(null);
  const [angle, setAngle] = useState<number>(-45);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const deg = (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI;
      setAngle(deg);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <svg
      ref={ref}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-label="Kanral K&R Compass"
      style={{ display: 'block', flexShrink: 0, color: accent }}
    >
      {/* Outer ring */}
      <circle cx="32" cy="32" r="29" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="32" cy="32" r="23" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" opacity="0.55" />

      {/* Monogram K & R */}
      <text
        x="17"
        y="37"
        fill="currentColor"
        fontSize="16"
        fontWeight="800"
        fontFamily="Space Grotesk, Figtree, sans-serif"
        letterSpacing="-0.04em"
      >
        K
      </text>
      <text
        x="37"
        y="37"
        fill="currentColor"
        fontSize="16"
        fontWeight="800"
        fontFamily="Space Grotesk, Figtree, sans-serif"
        letterSpacing="-0.04em"
      >
        R
      </text>

      {/* Rotating pointer needle */}
      <g transform={`rotate(${angle} 32 32)`} style={{ transition: 'transform 60ms linear' }}>
        <line x1="32" y1="32" x2="54" y2="32" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        <polygon points="57,32 50,28.5 50,35.5" fill="currentColor" />
        <circle cx="32" cy="32" r="2.8" fill="currentColor" />
      </g>
    </svg>
  );
}
