'use client';

import { useRouter } from 'next/navigation';
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { focus } from '@/lib/ui';

const KNOB_SIZE = 28;
const TRACK_PADDING = 3;
const DEFAULT_MAX_DRAG = 180;
const ASCII_TRACK_GLYPHS = '· : + = x X 0 S 8 # @';

export function HeroActionBar() {
  const router = useRouter();
  const reducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const [maxDrag, setMaxDrag] = useState(DEFAULT_MAX_DRAG);
  const [unlocked, setUnlocked] = useState(false);

  const x = useMotionValue(0);
  const labelOpacity = useTransform(x, [0, Math.max(1, maxDrag * 0.52)], [1, 0]);
  const fillWidth = useTransform(x, (latest) => latest + KNOB_SIZE + TRACK_PADDING * 2);
  const fillOpacity = useTransform(x, [0, 10, Math.max(20, maxDrag * 0.35)], [0, 0.8, 1]);
  const endOpacity = useTransform(x, [0, Math.max(1, maxDrag * 0.65)], [0.55, 0]);

  useEffect(() => {
    const node = trackRef.current;
    if (!node) return;

    const updateBounds = () => {
      const next = Math.max(80, node.clientWidth - KNOB_SIZE - TRACK_PADDING * 2);
      setMaxDrag(next);
    };

    updateBounds();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(updateBounds);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const completeSlide = () => {
    if (unlocked) return;
    setUnlocked(true);
    if (reducedMotion) {
      x.set(maxDrag);
      router.push('/docs/getting-started');
      return;
    }
    animate(x, maxDrag, {
      duration: 0.24,
      ease: [0.22, 1, 0.36, 1],
      onComplete: () => {
        router.push('/docs/getting-started');
      },
    });
  };

  return (
    <div className="pointer-events-auto mt-4 flex justify-center">
      <div
        ref={trackRef}
        role="button"
        tabIndex={0}
        aria-label="Slide to open Quickstart"
        onClick={() => {
          if (draggingRef.current) return;
          completeSlide();
        }}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            completeSlide();
          }
        }}
        className={`${focus} group/slider relative flex h-9 w-[216px] cursor-pointer items-center overflow-hidden rounded-control border border-night-link/35 bg-footer/92 p-[3px] font-mono shadow-[inset_0_1px_2px_rgba(0,0,0,0.55),0_8px_20px_-8px_rgba(0,0,0,0.7)] select-none backdrop-blur-xs transition-colors duration-200 hover:border-night-link/70 sm:w-[232px]`}
      >
        {/* Subtle idle ASCII character field across the track */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-end overflow-hidden pr-6 text-[9px] tracking-[0.18em] whitespace-nowrap text-night-link/14"
        >
          {ASCII_TRACK_GLYPHS}
        </span>

        {/* Illuminated ASCII trail revealed as the block handle slides */}
        <motion.span
          aria-hidden="true"
          style={{ width: fillWidth, opacity: fillOpacity }}
          className="pointer-events-none absolute inset-y-0 left-0 overflow-hidden rounded-[3px] border-r border-night-link/50 bg-blue-ink/20"
        >
          <span className="flex h-full items-center pl-2 text-[9px] tracking-[0.18em] whitespace-nowrap text-night-link/75">
            {ASCII_TRACK_GLYPHS}
          </span>
        </motion.span>

        {/* Right-edge ASCII bracket endpoint */}
        <motion.span
          aria-hidden="true"
          style={{ opacity: endOpacity }}
          className="pointer-events-none absolute right-2 z-0 text-[9px] text-night-link/70"
        >
          [→]
        </motion.span>

        {/* Centered ASCII command prompt with letter-clipped shimmer */}
        <motion.span
          aria-hidden="true"
          style={{ opacity: labelOpacity }}
          className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center pl-5 text-[10.5px] font-medium tracking-[0.01em]"
        >
          {unlocked ? (
            <span className="text-night-link">&gt; opening docs...</span>
          ) : (
            <motion.span
              animate={
                reducedMotion
                  ? undefined
                  : { backgroundPosition: ['120% 0%', '-120% 0%'] }
              }
              transition={
                reducedMotion
                  ? undefined
                  : {
                      duration: 2.6,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatDelay: 0.85,
                      ease: 'linear',
                    }
              }
              className="bg-[linear-gradient(110deg,var(--color-footer-copy)_35%,#ffffff_50%,var(--color-night-link)_60%,var(--color-footer-copy)_70%)] bg-[length:240%_100%] bg-clip-text text-transparent"
            >
              &gt; slide to quickstart
            </motion.span>
          )}
        </motion.span>

        {/* Draggable ASCII block thumb */}
        <motion.div
          drag={unlocked ? false : 'x'}
          dragConstraints={{ left: 0, right: maxDrag }}
          dragElastic={0.04}
          dragMomentum={false}
          style={{ x }}
          onDragStart={() => {
            draggingRef.current = true;
          }}
          onDragEnd={(_event, info) => {
            const current = x.get();
            const fastForward = info.velocity.x > 340 && current > maxDrag * 0.28;
            if (current >= maxDrag * 0.72 || fastForward) {
              completeSlide();
            } else {
              animate(x, 0, { type: 'spring', stiffness: 460, damping: 32 });
            }
            window.setTimeout(() => {
              draggingRef.current = false;
            }, 40);
          }}
          whileTap={{ scale: 0.96 }}
          className="relative z-10 flex size-[28px] shrink-0 cursor-grab items-center justify-center rounded-[3px] border border-white/85 bg-linear-to-b from-[#ffffff] to-[#e4e7ee] text-[11px] font-semibold text-blue-ink shadow-[0_2px_8px_rgba(0,0,0,0.45),inset_0_-2px_0_rgba(19,72,220,0.16)] active:cursor-grabbing"
        >
          {unlocked ? (
            <span aria-hidden="true" className="text-emerald-600">
              ✓
            </span>
          ) : (
            <span
              aria-hidden="true"
              className="inline-block tracking-[-0.14em] transition-transform duration-200 group-hover/slider:translate-x-0.5 motion-reduce:transition-none"
            >
              &gt;&gt;
            </span>
          )}
        </motion.div>
      </div>
    </div>
  );
}
