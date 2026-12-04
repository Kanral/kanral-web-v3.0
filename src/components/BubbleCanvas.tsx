import React, { useEffect, useRef } from 'react';

interface Bubble {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
  popped: boolean;
  popProgress: number;
}

function seededRandom(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

interface BubbleCanvasProps {
  colors: string[];
  seed?: number;
  count?: number;
  onPop?: () => void;
  style?: React.CSSProperties;
}

export function BubbleCanvas({
  colors,
  seed = 2077,
  count = 65,
  onPop,
  style,
}: BubbleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({ x: -9999, y: -9999, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const rand = seededRandom(seed);
    let width = (canvas.width = canvas.offsetWidth * window.devicePixelRatio);
    let height = (canvas.height = canvas.offsetHeight * window.devicePixelRatio);
    const dpr = window.devicePixelRatio || 1;

    const bubbles: Bubble[] = Array.from({ length: count }, () => ({
      x: rand() * width,
      y: rand() * height,
      vx: (rand() - 0.5) * 0.6 * dpr,
      vy: (rand() - 0.5) * 0.6 * dpr,
      r: (14 + rand() * 34) * dpr,
      color: colors[Math.floor(rand() * colors.length)] || '#2f47ff',
      popped: false,
      popProgress: 0,
    }));

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth * dpr;
      height = canvas.height = canvas.offsetHeight * dpr;
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: (e.clientX - rect.left) * dpr,
        y: (e.clientY - rect.top) * dpr,
        active: true,
      };
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    const handleClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const cx = (e.clientX - rect.left) * dpr;
      const cy = (e.clientY - rect.top) * dpr;
      for (let i = bubbles.length - 1; i >= 0; i--) {
        const b = bubbles[i];
        if (b.popped) continue;
        const dx = b.x - cx;
        const dy = b.y - cy;
        if (dx * dx + dy * dy <= b.r * b.r) {
          b.popped = true;
          onPop?.();
          break;
        }
      }
    };

    window.addEventListener('resize', handleResize);
    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerleave', handlePointerLeave);
    canvas.addEventListener('click', handleClick);

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const ptr = pointerRef.current;

      for (const b of bubbles) {
        if (b.popped) {
          b.popProgress += 0.08;
          if (b.popProgress >= 1) {
            b.popped = false;
            b.popProgress = 0;
            b.x = rand() * width;
            b.y = rand() * height;
          } else {
            ctx.save();
            ctx.beginPath();
            ctx.arc(b.x, b.y, b.r * (1 + b.popProgress * 0.6), 0, Math.PI * 2);
            ctx.strokeStyle = b.color;
            ctx.globalAlpha = 1 - b.popProgress;
            ctx.lineWidth = 2 * dpr;
            ctx.stroke();
            ctx.restore();
            continue;
          }
        }

        if (ptr.active) {
          const dx = b.x - ptr.x;
          const dy = b.y - ptr.y;
          const dist = Math.hypot(dx, dy);
          const minDist = 110 * dpr;
          if (dist < minDist && dist > 0.01) {
            const force = (1 - dist / minDist) * 1.4 * dpr;
            b.vx += (dx / dist) * force;
            b.vy += (dy / dist) * force;
          }
        }

        b.vx *= 0.97;
        b.vy *= 0.97;
        b.x += b.vx + Math.sin(Date.now() * 0.001 + b.r) * 0.15 * dpr;
        b.y += b.vy + Math.cos(Date.now() * 0.0012 + b.r) * 0.15 * dpr;

        if (b.x < -b.r) b.x = width + b.r;
        if (b.x > width + b.r) b.x = -b.r;
        if (b.y < -b.r) b.y = height + b.r;
        if (b.y > height + b.r) b.y = -b.r;

        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = b.color;
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
      canvas.removeEventListener('click', handleClick);
    };
  }, [colors, seed, count, onPop]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        cursor: 'crosshair',
        ...style,
      }}
    />
  );
}

interface BubbleWordmarkProps {
  word?: string;
  colors: string[];
  seed?: number;
  onPop?: () => void;
}

export function BubbleWordmark({
  word = 'KANRAL',
  colors,
  seed = 2077,
  onPop,
}: BubbleWordmarkProps) {
  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: 'clamp(140px, 22vw, 280px)',
        borderRadius: 16,
        overflow: 'hidden',
        border: '1px solid var(--aa-line)',
        background: colors[0] || '#2f47ff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <BubbleCanvas colors={colors} seed={seed} count={85} onPop={onPop} />
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          pointerEvents: 'none',
          fontFamily: 'var(--aa-display)',
          fontWeight: 800,
          fontSize: 'clamp(3.6rem, 15vw, 12.5rem)',
          letterSpacing: '-0.05em',
          lineHeight: 0.9,
          color: '#ffffff',
          mixBlendMode: 'overlay',
          userSelect: 'none',
        }}
      >
        {word}
      </div>
    </div>
  );
}
