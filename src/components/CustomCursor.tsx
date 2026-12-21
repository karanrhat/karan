import { useEffect, useState, useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  AnimatePresence,
} from 'framer-motion';

type CursorVariant = 'default' | 'pointer' | 'folder' | 'project';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('default');
  const [isPressed, setIsPressed] = useState(false);
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const rippleCounter = useRef(0);
  const visibleRef = useRef(false);

  // Instant exact coordinates for the 6px inner dot
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  // Soft ambient spotlight coordinates (slightly smoothed for organic glow)
  const spotlightX = useSpring(mouseX, { damping: 32, stiffness: 260, mass: 0.4 });
  const spotlightY = useSpring(mouseY, { damping: 32, stiffness: 260, mass: 0.4 });

  // Target coordinates for trailing ring (allows subtle magnetic pull)
  const ringTargetX = useMotionValue(-100);
  const ringTargetY = useMotionValue(-100);

  // Fluid trailing physics for the outer ring / morphing pill
  const ringX = useSpring(ringTargetX, { damping: 24, stiffness: 280, mass: 0.55 });
  const ringY = useSpring(ringTargetY, { damping: 24, stiffness: 280, mass: 0.55 });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const updateEnabled = () => {
      const finePointer = mediaQuery.matches;
      setEnabled(finePointer);
      document.documentElement.classList.toggle('custom-cursor-active', finePointer);
    };

    updateEnabled();
    mediaQuery.addEventListener('change', updateEnabled);

    return () => {
      mediaQuery.removeEventListener('change', updateEnabled);
      document.documentElement.classList.remove('custom-cursor-active');
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let currentHoveredEl: HTMLElement | null = null;

    const resolveCursorState = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) {
        currentHoveredEl = null;
        return 'default' as CursorVariant;
      }

      const customEl = target.closest<HTMLElement>('[data-cursor]');
      if (customEl) {
        const mode = customEl.dataset.cursor as CursorVariant;
        currentHoveredEl = mode === 'pointer' ? customEl : null;
        return mode;
      }

      const interactiveEl = target.closest<HTMLElement>(
        'a, button, [role="button"], input, textarea, select'
      );
      if (interactiveEl) {
        currentHoveredEl = interactiveEl;
        return 'pointer';
      }

      currentHoveredEl = null;
      return 'default';
    };

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      mouseX.set(clientX);
      mouseY.set(clientY);

      // Update CSS variables for the ambient architectural grid illumination
      document.documentElement.style.setProperty('--cursor-x', `${clientX}px`);
      document.documentElement.style.setProperty('--cursor-y', `${clientY}px`);

      if (!visibleRef.current) {
        visibleRef.current = true;
        setVisible(true);
      }

      const nextVariant = resolveCursorState(e.target);
      setVariant(nextVariant);

      // Subtle magnetic pull when hovering standard links/buttons
      if (nextVariant === 'pointer' && currentHoveredEl) {
        const rect = currentHoveredEl.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const dx = (centerX - clientX) * 0.22;
        const dy = (centerY - clientY) * 0.22;
        // Clamp magnetic pull to keep it crisp and refined
        const maxPull = 10;
        const clampedX = Math.max(-maxPull, Math.min(maxPull, dx));
        const clampedY = Math.max(-maxPull, Math.min(maxPull, dy));
        ringTargetX.set(clientX + clampedX);
        ringTargetY.set(clientY + clampedY);
      } else {
        ringTargetX.set(clientX);
        ringTargetY.set(clientY);
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      setIsPressed(true);
      const id = ++rippleCounter.current;
      setRipples((prev) => [...prev.slice(-3), { id, x: e.clientX, y: e.clientY }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 550);
    };

    const handleMouseUp = () => setIsPressed(false);
    const handleMouseLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };
    const handleMouseEnter = () => {
      visibleRef.current = true;
      setVisible(true);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [enabled, mouseX, mouseY, ringTargetX, ringTargetY]);

  if (!enabled) return null;

  const isPill = variant === 'folder' || variant === 'project';
  const isPointer = variant === 'pointer';

  const scale = isPressed ? 0.75 : isPointer ? 1.6 : 1;

  return (
    <>
      {/* Ambient Grid Spotlight (350px radius soft white radial glow) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[5] h-[700px] w-[700px] rounded-full will-change-transform"
        style={{
          x: spotlightX,
          y: spotlightY,
          translateX: '-50%',
          translateY: '-50%',
          background:
            'radial-gradient(circle, rgba(255, 255, 255, 0.055) 0%, rgba(255, 255, 255, 0.02) 38%, rgba(255, 255, 255, 0) 70%)',
          opacity: visible ? 1 : 0,
        }}
      />

      {/* Click ripple rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9996] overflow-hidden"
      >
        <AnimatePresence>
          {ripples.map((ripple) => (
            <motion.span
              key={ripple.id}
              initial={{ opacity: 0.45, scale: 0.35 }}
              animate={{ opacity: 0, scale: 2.3 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
              className="absolute h-12 w-12 rounded-full border border-white/50 will-change-transform"
              style={{
                left: ripple.x,
                top: ripple.y,
                translateX: '-50%',
                translateY: '-50%',
              }}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Outer Trailing Ring / Morphing Contextual Pill */}
      <motion.div
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[9998] flex items-center justify-center will-change-transform ${
          isPointer ? 'mix-blend-difference' : ''
        }`}
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
        }}
        transition={{ opacity: { duration: 0.2 } }}
      >
        <motion.div
          animate={{
            width: variant === 'folder' ? 76 : variant === 'project' ? 84 : 34,
            height: variant === 'folder' ? 32 : variant === 'project' ? 34 : 34,
            scale,
            backgroundColor:
              variant === 'project'
                ? 'rgba(255, 255, 255, 0.96)'
                : variant === 'folder'
                  ? 'rgba(18, 18, 18, 0.78)'
                  : isPointer
                    ? 'rgba(255, 255, 255, 0.14)'
                    : 'rgba(255, 255, 255, 0.0)',
            borderColor:
              variant === 'project'
                ? 'rgba(255, 255, 255, 1)'
                : variant === 'folder'
                  ? 'rgba(255, 255, 255, 0.35)'
                  : isPointer
                    ? 'rgba(255, 255, 255, 0.85)'
                    : 'rgba(255, 255, 255, 0.35)',
          }}
          transition={{
            type: 'spring',
            stiffness: 420,
            damping: 30,
            mass: 0.45,
          }}
          className={`flex items-center justify-center rounded-full border ${
            variant === 'folder' ? 'backdrop-blur-md shadow-[0_8px_24px_rgba(0,0,0,0.45)]' : ''
          } ${
            variant === 'project' ? 'shadow-[0_10px_28px_rgba(0,0,0,0.5)]' : ''
          }`}
        >
          <AnimatePresence mode="wait">
            {isPill && (
              <motion.span
                key={variant}
                initial={{ opacity: 0, scale: 0.75 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.75 }}
                transition={{ duration: 0.16, ease: 'easeOut' }}
                className={`font-mono text-[10px] font-medium tracking-[0.14em] ${
                  variant === 'project' ? 'text-black' : 'text-white'
                }`}
              >
                {variant === 'folder' ? 'OPEN' : 'VIEW ↗'}
              </motion.span>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>

      {/* Inner Crisp 6px White Dot (instant exact tracking) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-[6px] w-[6px] rounded-full bg-white mix-blend-difference will-change-transform"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible && !isPill ? 1 : 0,
          scale: isPressed ? 0.6 : isPointer ? 0.5 : 1,
        }}
        transition={{ duration: 0.14 }}
      />
    </>
  );
}
