import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { SystemMapScene } from './SystemMapScene';
import { scrollStore } from './scrollStore';

interface UniverseCanvasProps {
  reducedMotion: boolean;
  /** Stop rendering entirely (e.g. while a modal covers the scene) */
  paused: boolean;
}

const isTouchDevice = () =>
  typeof window !== 'undefined' && !!window.matchMedia?.('(pointer: coarse)').matches;

const maxDpr = () => {
  if (typeof window === 'undefined') return 1;
  return Math.min(window.devicePixelRatio || 1, isTouchDevice() ? 1.5 : 2);
};

const IDLE_FRAME_MS = 125;
const INTERACTION_GRACE_MS = 350;

// Keep ambient motion slow while idle. Reduced motion only redraws on changes.
function FrameGovernor({
  paused,
  reducedMotion,
  onSlow,
  onFast,
}: {
  paused: boolean;
  reducedMotion: boolean;
  onSlow: () => void;
  onFast: () => void;
}) {
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    if (paused) return;
    let raf = 0;
    let last = -Infinity;
    let input = -1;
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const busy =
        scrollStore.camMoving ||
        now - scrollStore.lastInput < INTERACTION_GRACE_MS;
      const redraw = reducedMotion
        ? input !== scrollStore.lastInput || scrollStore.camMoving
        : busy || now - last >= IDLE_FRAME_MS;
      if (redraw) {
        input = scrollStore.lastInput;
        last = now;
        invalidate();
      }
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [paused, invalidate, reducedMotion]);

  // Frame-time watch, counting only frames rendered while the visitor is actively interacting
  const watch = useRef({ time: 0, frames: 0, good: 0 });
  useFrame((_, delta) => {
    if (!scrollStore.camMoving || reducedMotion || delta > 0.25) return;
    const window_ = watch.current;
    window_.time += delta;
    window_.frames++;
    if (window_.time < 1) return;
    const avg = window_.time / window_.frames;
    window_.time = 0;
    window_.frames = 0;
    if (avg > 1 / 40) {
      window_.good = 0;
      onSlow();
    } else if (avg < 1 / 55 && ++window_.good >= 2) {
      window_.good = 0;
      onFast();
    }
  });

  return null;
}

export function UniverseCanvas({ reducedMotion, paused }: UniverseCanvasProps) {
  const [lite] = useState(() => isTouchDevice() || navigator.hardwareConcurrency <= 4);
  const [dprCeiling] = useState(maxDpr);
  const [dpr, setDpr] = useState(dprCeiling);
  const [isDocumentVisible, setIsDocumentVisible] = useState(() =>
    typeof document !== 'undefined' ? !document.hidden : true
  );

  useEffect(() => {
    const handleVisibility = () => {
      setIsDocumentVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  const isPaused = paused || !isDocumentVisible;

  return (
    <div
      className="universe-canvas-container"
      aria-hidden="true"
      style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none' }}
    >
      <Canvas
        camera={{ position: [0, 0, 0], fov: 48, near: 0.1, far: 250 }}
        dpr={dpr}
        frameloop={isPaused ? 'never' : 'demand'}
        gl={{ antialias: !lite, powerPreference: lite ? 'low-power' : 'default' }}
        style={{ width: '100%', height: '100%' }}
      >
        <FrameGovernor
          paused={isPaused}
          reducedMotion={reducedMotion}
          onSlow={() => setDpr((d) => Math.max(0.65, d - 0.35))}
          onFast={() => setDpr((d) => Math.min(dprCeiling, d + 0.35))}
        />
        <SystemMapScene reducedMotion={reducedMotion} lite={lite} />
      </Canvas>
    </div>
  );
}
