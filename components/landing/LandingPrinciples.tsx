import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, Boxes, Route, Terminal } from 'lucide-react';
import { focus, sectionHeading, sectionInset, textLink } from '@/lib/ui';

const docLink = `${textLink} ${focus} inline-flex min-h-8 items-center gap-1.5 text-sm`;

function ModulesLineArt() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-52 w-full items-center justify-center overflow-hidden [mask-image:radial-gradient(ellipse_85%_85%_at_50%_50%,black_58%,transparent_100%)]"
    >
      <svg
        viewBox="0 0 320 200"
        fill="none"
        className="h-full w-full max-w-[320px] transition-transform duration-300 ease-out motion-safe:group-hover/card:scale-[1.02]"
      >
        {/* Subtle isometric guide rays */}
        <g className="stroke-rule dark:stroke-night-rule-strong" strokeWidth="1" strokeDasharray="3 4">
          <line x1="160" y1="14" x2="160" y2="186" />
          <line x1="46" y1="36" x2="274" y2="164" />
          <line x1="274" y1="36" x2="46" y2="164" />
        </g>

        {/* Left satellite module wireframe */}
        <g className="stroke-rule-strong dark:stroke-night-rule-strong" strokeWidth="1">
          <polygon points="74,78 96,65 118,78 96,91" className="fill-sheet dark:fill-night" />
          <polygon points="74,78 96,91 96,115 74,102" className="fill-pop dark:fill-night-panel" />
          <polygon points="118,78 96,91 96,115 118,102" className="fill-chrome dark:fill-night-control" />
        </g>

        {/* Right satellite module wireframe */}
        <g className="stroke-rule-strong dark:stroke-night-rule-strong" strokeWidth="1">
          <polygon points="202,78 224,65 246,78 224,91" className="fill-sheet dark:fill-night" />
          <polygon points="202,78 224,91 224,115 202,102" className="fill-pop dark:fill-night-panel" />
          <polygon points="246,78 224,91 224,115 246,102" className="fill-chrome dark:fill-night-control" />
        </g>

        {/* Central singleton cube (focal wireframe) */}
        <g className="transition-transform duration-300 ease-out motion-safe:group-hover/card:-translate-y-1">
          <polygon
            points="160,48 202,72 160,96 118,72"
            className="fill-pop stroke-title/55 dark:fill-night-control dark:stroke-night-title/65"
            strokeWidth="1.1"
          />
          <polygon
            points="118,72 160,96 160,144 118,120"
            className="fill-sheet stroke-title/55 dark:fill-night dark:stroke-night-title/65"
            strokeWidth="1.1"
          />
          <polygon
            points="202,72 160,96 160,144 202,120"
            className="fill-chrome stroke-title/55 dark:fill-night-panel dark:stroke-night-title/65"
            strokeWidth="1.1"
          />
          {/* Inner core wireframe */}
          <polygon
            points="160,72 180,83 160,94 140,83"
            className="stroke-title/30 dark:stroke-night-title/35"
            strokeWidth="0.9"
            strokeDasharray="2 2"
          />
          <line
            x1="160"
            y1="94"
            x2="160"
            y2="122"
            className="stroke-title/30 dark:stroke-night-title/35"
            strokeWidth="0.9"
            strokeDasharray="2 2"
          />
        </g>

        {/* Floating orbital nodes (crisp monochrome + minimal status dots) */}
        <circle cx="96" cy="52" r="2.2" className="fill-title/70 dark:fill-night-title/75" />
        <circle cx="224" cy="52" r="2.2" className="fill-syntax-string dark:fill-night-string" />
        <circle cx="160" cy="30" r="2.2" className="fill-syntax-string dark:fill-night-string" />
        <circle cx="114" cy="146" r="2" className="fill-rule-strong dark:fill-night-border" />
        <circle cx="208" cy="146" r="2.2" className="fill-syntax-string dark:fill-night-string" />
        <circle cx="160" cy="168" r="2" className="fill-title/65 dark:fill-night-title/70" />
        <circle cx="62" cy="122" r="1.8" className="fill-rule-strong dark:fill-night-rule-strong" />
        <circle cx="258" cy="122" r="1.8" className="fill-rule-strong dark:fill-night-rule-strong" />
      </svg>
    </div>
  );
}

const routeRows = [
  { tag: 'module', endpoint: '.../greetings', highlight: false, offset: 'pl-3' },
  { tag: 'GET', endpoint: '.../greetings/Ada', highlight: true, offset: 'pl-6' },
  { tag: 'param', endpoint: 'name → Ada', highlight: false, offset: 'pl-2' },
  { tag: '200 OK', endpoint: '"Hello, Ada!"', highlight: false, offset: 'pl-8' },
];

function RoutingLineArt() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-52 w-full flex-col justify-center gap-3 overflow-hidden px-4 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
    >
      {routeRows.map(({ tag, endpoint, highlight, offset }) => (
        <div key={tag} className={`relative flex items-center gap-2.5 ${offset}`}>
          <span className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 border-t border-dashed border-rule dark:border-night-rule-strong" />
          <span
            className={`inline-flex shrink-0 items-center rounded-control border px-2 py-1 font-mono text-[0.6875rem] leading-none transition-colors duration-200 ${
              highlight
                ? 'border-title/40 bg-sheet text-title dark:border-night-border dark:bg-night-control dark:text-night-title'
                : 'border-rule-strong bg-pop text-muted-copy dark:border-night-rule-strong dark:bg-night dark:text-night-copy'
            }`}
          >
            {tag}
          </span>
          <span
            className={`inline-flex shrink-0 items-center rounded-full border px-2.5 py-1 font-mono text-[0.6875rem] leading-none transition-transform duration-300 ease-out ${
              highlight
                ? 'border-title/35 bg-pop text-title shadow-control motion-safe:group-hover/card:translate-x-1 dark:border-night-border/70 dark:bg-night-panel dark:text-night-title'
                : 'border-rule-strong bg-chrome/80 text-muted-copy dark:border-night-rule-strong dark:bg-night-control dark:text-night-copy'
            }`}
          >
            {endpoint}
          </span>
        </div>
      ))}
    </div>
  );
}

function NativeLineArt() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-52 w-full items-center justify-center overflow-hidden [mask-image:radial-gradient(ellipse_92%_90%_at_50%_62%,black_55%,transparent_100%)]"
    >
      <svg viewBox="0 0 320 200" fill="none" className="absolute inset-0 h-full w-full">
        {/* Curved perspective wireframe dome */}
        <g className="stroke-rule-strong/90 dark:stroke-night-rule-strong" strokeWidth="0.9">
          <ellipse cx="160" cy="212" rx="154" ry="126" />
          <ellipse cx="160" cy="212" rx="134" ry="104" />
          <ellipse cx="160" cy="212" rx="112" ry="82" />
          <ellipse cx="160" cy="212" rx="88" ry="60" />
          <ellipse cx="160" cy="212" rx="62" ry="38" />
          {/* Longitude arcs */}
          <path d="M160 86 L160 200" />
          <path d="M160 86 Q116 138 96 200" />
          <path d="M160 86 Q204 138 224 200" />
          <path d="M160 86 Q76 130 36 196" />
          <path d="M160 86 Q244 130 284 196" />
        </g>

        {/* Crisp monochrome dots on mesh intersections */}
        <circle cx="110" cy="128" r="2.4" className="fill-title dark:fill-night-title" />
        <circle cx="212" cy="120" r="2.4" className="fill-title dark:fill-night-title" />
        <circle cx="160" cy="130" r="2.4" className="fill-syntax-string dark:fill-night-string" />
        <circle cx="248" cy="168" r="2.4" className="fill-title dark:fill-night-title" />
        <circle cx="74" cy="170" r="2" className="fill-muted-copy dark:fill-night-copy" />
      </svg>

      {/* Single floating native endpoint pill above the wireframe arc */}
      <div className="relative z-10 -mt-14 inline-flex items-center gap-2 rounded-full border border-rule-strong bg-pop px-3.5 py-1.5 font-mono text-xs shadow-control transition-transform duration-300 ease-out motion-safe:group-hover/card:-translate-y-0.5 dark:border-night-rule-strong dark:bg-night dark:shadow-none">
        <span className="text-muted-copy dark:text-night-copy">elysia / hono / h3</span>
        <span className="text-syntax-string dark:text-night-string">GET /health</span>
      </div>
    </div>
  );
}

type StageCard = {
  number: string;
  phase: string;
  title: string;
  docHref: string;
  docLabel: string;
  icon: typeof Boxes;
  description: ReactNode;
  art: ReactNode;
};

const stages: StageCard[] = [
  {
    number: '01',
    phase: 'At startup',
    title: 'Wire the application',
    docHref: '/docs/essentials/modules',
    docLabel: 'Explore the module system',
    icon: Boxes,
    description: (
      <>
        Aponia validates your modules and creates <strong>one singleton graph at boot</strong>, before Bun starts
        listening.
      </>
    ),
    art: <ModulesLineArt />,
  },
  {
    number: '02',
    phase: 'Per request',
    title: 'Return a greeting',
    docHref: '/docs/getting-started/first-route',
    docLabel: 'Read the first-route guide',
    icon: Route,
    description: (
      <>
        Your HTTP adapter — Elysia, Hono, or H3 — matches each URL directly and hands it to{' '}
        <strong>your wired controller</strong> for instant JSON responses.
      </>
    ),
    art: <RoutingLineArt />,
  },
  {
    number: '03',
    phase: 'Optional',
    title: 'Add a native route',
    docHref: '/docs/platforms/adapters',
    docLabel: 'Explore platform adapters',
    icon: Terminal,
    description: (
      <>
        Attach <strong>native Elysia, Hono, H3, Nitro, or Serverless handlers</strong> beside your modules on the exact same
        application host.
      </>
    ),
    art: <NativeLineArt />,
  },
];

export function LandingPrinciples() {
  return (
    <section id="how-it-work" aria-labelledby="how-it-works-title">
      <span id="principles" aria-hidden="true" className="block" />
      <header className={`${sectionInset} flex flex-wrap items-end justify-between gap-4 border-b border-rule py-6 md:py-8 dark:border-night-rule-strong`}>
        <div>
          <h2 id="how-it-works-title" className={sectionHeading}>How it works</h2>
          <p className="mt-2 max-w-[58ch] leading-6 text-pretty">
            Follow a greeting API from startup wiring to a live JSON response.
          </p>
        </div>
        <Link href="/docs/getting-started" className={docLink}>
          Quickstart <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </header>

      <ol
        aria-label="AponiaJS walkthrough"
        className="grid grid-cols-1 gap-px bg-rule lg:grid-cols-3 dark:bg-night-rule-strong"
      >
        {stages.map(({ number, phase, title, docHref, docLabel, icon: Icon, description, art }) => (
          <li
            key={number}
            className="group/card flex min-w-0 flex-col justify-between bg-pop transition-colors duration-150 hover:bg-sheet dark:bg-night-panel dark:hover:bg-night-control"
          >
            <div className="px-5 pt-6 sm:px-7 sm:pt-7">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-title dark:text-night-title">
                  <Icon aria-hidden="true" className="size-4 text-muted-copy dark:text-night-copy" strokeWidth={1.6} />
                  <h3 className="font-serif text-[1.15rem]/6 font-[390] dark:font-[360]">{title}</h3>
                </span>
                <span className="font-mono text-eyebrow tracking-[0.06em] text-muted-copy uppercase tabular-nums dark:text-night-copy">
                  {number} · {phase}
                </span>
              </div>
              <p className="mt-3 max-w-[38ch] text-sm leading-6 text-pretty text-muted-copy dark:text-night-copy [&_strong]:font-normal [&_strong]:text-title dark:[&_strong]:text-night-title">
                {description}
              </p>
            </div>

            <div className="my-2">{art}</div>

            <div className="px-5 pb-5 sm:px-7 sm:pb-6">
              <Link href={docHref} className={docLink}>
                {docLabel} <ArrowRight aria-hidden="true" className="size-3.5 shrink-0" />
              </Link>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
