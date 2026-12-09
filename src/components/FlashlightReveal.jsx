import { useEffect, useRef, useState } from 'react';
import { Eye, Flashlight } from 'lucide-react';

/**
 * Interactive torchlight reveal layer powered by requestAnimationFrame + CSS custom properties.
 * Updates --fl-x and --fl-y directly on the DOM node to avoid React re-renders per pointer move.
 */
export default function FlashlightReveal({
  baseLayer,
  revealedLayer,
  radius = 250,
  initialX = '68%',
  initialY = '42%',
  label = 'Torchlight',
  className = '',
  controlsClassName = '',
}) {
  const containerRef = useRef(null);
  const rafRef = useRef(null);
  const targetCoordsRef = useRef({ x: initialX, y: initialY, isPixels: false });

  const [revealAll, setRevealAll] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isPointerInside, setIsPointerInside] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const lowPowerHardware =
      typeof navigator !== 'undefined' &&
      typeof navigator.hardwareConcurrency === 'number' &&
      navigator.hardwareConcurrency <= 2;

    const updatePreference = () => {
      setReducedMotion(mediaQuery.matches || lowPowerHardware);
    };
    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);

    return () => {
      mediaQuery.removeEventListener('change', updatePreference);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.style.setProperty('--fl-x', initialX);
    el.style.setProperty('--fl-y', initialY);
    el.style.setProperty('--fl-radius', `${radius}px`);
  }, [initialX, initialY, radius]);

  const schedulePositionUpdate = (clientX, clientY) => {
    const el = containerRef.current;
    if (!el || reducedMotion || revealAll) return;

    const rect = el.getBoundingClientRect();
    targetCoordsRef.current = {
      x: clientX - rect.left,
      y: clientY - rect.top,
      isPixels: true,
    };

    if (rafRef.current !== null) return;

    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const node = containerRef.current;
      if (!node) return;
      const { x, y, isPixels } = targetCoordsRef.current;
      node.style.setProperty('--fl-x', isPixels ? `${x}px` : x);
      node.style.setProperty('--fl-y', isPixels ? `${y}px` : y);
    });
  };

  const handlePointerEnter = (e) => {
    if (reducedMotion) return;
    setIsPointerInside(true);
    schedulePositionUpdate(e.clientX, e.clientY);
  };

  const handlePointerMove = (e) => {
    if (reducedMotion) return;
    if (!isPointerInside) setIsPointerInside(true);
    schedulePositionUpdate(e.clientX, e.clientY);
  };

  const handlePointerLeave = () => {
    setIsPointerInside(false);
  };

  const handlePointerDown = (e) => {
    if (reducedMotion) return;
    setIsPointerInside(true);
    schedulePositionUpdate(e.clientX, e.clientY);
  };

  return (
    <div
      ref={containerRef}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      style={{ touchAction: 'pan-y' }}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Base Dark Editorial Layer (always legible & interactive) */}
      <div className="relative z-10">{baseLayer}</div>

      {/* Revealed Documentary Layer beneath/clipped into the torch beam */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-20 select-none transition-opacity duration-300 ${
          revealAll
            ? 'opacity-100'
            : reducedMotion
              ? 'opacity-0'
              : 'flashlight-masked opacity-100'
        }`}
      >
        {revealedLayer}
      </div>

      {/* Feathered Ambient Torch Beam Glow */}
      {!reducedMotion && !revealAll && (
        <div
          aria-hidden="true"
          className={`flashlight-ambient-glow pointer-events-none absolute inset-0 z-30 transition-opacity duration-300 ${
            isPointerInside ? 'opacity-100' : 'opacity-60'
          }`}
        />
      )}

      {/* Accessible Torchlight / Touch & Keyboard Toggle */}
      <div className={`relative z-40 mt-4 flex flex-wrap items-center gap-3 ${controlsClassName}`}>
        <button
          type="button"
          onClick={() => setRevealAll((prev) => !prev)}
          aria-pressed={revealAll}
          className="inline-flex items-center gap-2 rounded-full border border-[#EAE8E2]/20 bg-[#121216]/90 px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-wider text-[#EAE8E2] uppercase transition-colors hover:border-[#F4C940] hover:text-[#F4C940]"
        >
          {revealAll ? (
            <>
              <Eye className="h-3.5 w-3.5 text-[#F4C940]" aria-hidden="true" />
              <span>{label}: Full X-Ray On</span>
            </>
          ) : (
            <>
              <Flashlight className="h-3.5 w-3.5 text-[#F4C940]" aria-hidden="true" />
              <span>
                {reducedMotion ? `Show ${label} Notes` : `${label}: Move Cursor or Tap`}
              </span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
