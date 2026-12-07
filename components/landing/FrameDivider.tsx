export function FrameDivider() {
  return (
    <div aria-hidden="true" className="pointer-events-none relative isolate h-3.5 [--hatch:var(--color-rule)] before:absolute before:top-1/2 before:-left-px before:z-1 before:size-1 before:-translate-1/2 before:rotate-45 before:bg-rule-strong after:absolute after:top-1/2 after:-right-px after:z-1 after:size-1 after:translate-x-1/2 after:-translate-y-1/2 after:rotate-45 after:bg-rule-strong dark:[--hatch:var(--color-night-rule-strong)] dark:before:bg-night-border/50 dark:after:bg-night-border/50">
      <span className="absolute inset-y-0 left-1/2 w-screen -translate-x-1/2 border-y border-rule bg-[repeating-linear-gradient(135deg,transparent_0_10px,var(--hatch)_10px_11px)] opacity-60 dark:border-night-rule-strong dark:opacity-35" />
      <span className="absolute inset-0 border-y border-rule bg-paper bg-[repeating-linear-gradient(135deg,transparent_0_4px,var(--hatch)_4px_5px)] dark:border-night-rule-strong/60 dark:bg-night dark:[--hatch:var(--color-night-rule)]" />
    </div>
  );
}
