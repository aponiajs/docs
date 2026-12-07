import Link from 'next/link';
import { frameworkVersion } from '@/lib/shared';
import { focus } from '@/lib/ui';
import { DecryptedText } from './DecryptedText';
import { GradientASCII } from './GradientASCII';
import { HeroActionBar } from './HeroActionBar';

export function LandingHero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[420px] w-full flex-col justify-end overflow-hidden bg-footer sm:min-h-[470px]"
    >
      <div className="absolute inset-0">
        <GradientASCII
          colors={['#1e3fd8', '#f6f8ff', '#a5d8ff', '#38bdf8']}
          shape="horizon"
          characters=" =+xX0S8#@"
          cellSize={18}
          density={0.8}
          fontFamily="'Lilex', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
        />
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-footer via-footer/90 via-45% to-transparent"
      />

      <div className="pointer-events-none relative z-10 mx-auto flex w-full max-w-xl flex-col items-center px-5 pt-28 pb-8 text-center sm:px-8 sm:pt-36 sm:pb-10">
        <p className="inline-flex items-center gap-2 rounded-control border border-white/14 bg-footer/75 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.08em] text-night-link uppercase backdrop-blur-xs">
          <span>AponiaJS</span>
          <span aria-hidden="true" className="text-white/25">/</span>
          <span className="text-footer-copy normal-case tracking-normal">v{frameworkVersion}</span>
        </p>

        <h1
          id="hero-title"
          className="mt-3 font-serif text-[clamp(1.75rem,1.35rem+1.65vw,2.35rem)]/[1.15] font-[340] tracking-[-0.025em] text-balance text-night-title italic"
        >
          From modules to a running API
        </h1>

        <p className="mt-2 max-w-[46ch] text-xs leading-6 text-pretty text-footer-copy sm:text-sm/6.5">
          Write modules and providers once — deploy cleanly on{' '}
          <Link
            href="/docs/platforms/adapters"
            aria-label="Supported adapters: Elysia, Hono, H3, Nitro, Serverless"
            className={`${focus} group pointer-events-auto relative mx-0.5 inline-flex items-center gap-1.5 rounded-control border border-night-link/45 bg-footer/85 px-2 py-0.5 font-mono text-[11px] font-medium text-night-title backdrop-blur-xs transition-colors hover:border-night-link hover:bg-night-blue-wash/90 sm:text-xs`}
          >
            <span aria-hidden="true" className="pointer-events-none absolute -top-0.5 -left-0.5 size-1 rotate-45 bg-night-link/80 transition-colors group-hover:bg-night-link" />
            <span aria-hidden="true" className="pointer-events-none absolute -top-0.5 -right-0.5 size-1 rotate-45 bg-night-link/80 transition-colors group-hover:bg-night-link" />
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-0.5 -left-0.5 size-1 rotate-45 bg-night-link/80 transition-colors group-hover:bg-night-link" />
            <span aria-hidden="true" className="pointer-events-none absolute -right-0.5 -bottom-0.5 size-1 rotate-45 bg-night-link/80 transition-colors group-hover:bg-night-link" />
            <DecryptedText
              text="Elysia, Hono, H3, Nitro, Serverless"
              animateOn="inViewHover"
              effect="scramble"
              sequential
              revealDirection="start"
              speed={45}
              maxIterations={10}
              hoverRadius={90}
              scrambleColor="#8ec5ff"
              useOriginalCharsOnly={false}
              className="text-night-title"
              encryptedClassName="text-night-link"
            />
          </Link>
        </p>

        <HeroActionBar />
      </div>
    </section>
  );
}
