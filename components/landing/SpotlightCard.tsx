'use client';

import { useRef, type PointerEventHandler, type ReactNode } from 'react';

// Adapted from React Bits SpotlightCard (Copyright 2025 David Haz).
// https://github.com/DavidHDev/react-bits/blob/c83b5e7e026f003af33ff9ebc3d93afb5c86ad22/src/ts-tailwind/Components/SpotlightCard/SpotlightCard.tsx
// License: public/licenses/react-bits.txt
export function SpotlightCard({ children, className }: { children: ReactNode; className: string }) {
  const light = useRef<HTMLDivElement>(null);

  const moveSpotlight: PointerEventHandler<HTMLDivElement> = (event) => {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const { left, top } = event.currentTarget.getBoundingClientRect();
    light.current?.style.setProperty('--spotlight-x', `${event.clientX - left}px`);
    light.current?.style.setProperty('--spotlight-y', `${event.clientY - top}px`);
  };

  return (
    <div onPointerMove={moveSpotlight} className={`group/spotlight relative isolate ${className}`}>
      <div
        ref={light}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 text-blue-ink/15 opacity-0 [background:radial-gradient(ellipse_11rem_8rem_at_var(--spotlight-x,50%)_var(--spotlight-y,50%),currentColor,transparent)] motion-safe:transition-opacity motion-safe:duration-200 motion-safe:pointer-fine:group-hover/spotlight:opacity-100 dark:text-night-link/17"
      />
      {children}
    </div>
  );
}
