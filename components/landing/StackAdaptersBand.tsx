import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowUpRight, Boxes, Layers } from 'lucide-react';
import { frameworkVersion } from '@/lib/shared';
import { focus, sectionInset, textLink } from '@/lib/ui';

type Pillar = {
  name: string;
  role: string;
  icon: ReactNode;
};

const pillars: Pillar[] = [
  {
    name: 'Bun',
    role: 'Runtime and tooling',
    icon: (
      <Image
        src="/logos/bun.svg"
        alt=""
        width={80}
        height={70}
        className="h-4.5 w-auto shrink-0 object-contain"
      />
    ),
  },
  {
    name: '5 Adapters',
    role: 'HTTP & serverless hosts',
    icon: <Layers aria-hidden="true" className="size-4 shrink-0 text-blue-ink dark:text-night-link" />,
  },
  {
    name: 'Modular DI',
    role: 'Modules, guards, and pipes',
    icon: <Boxes aria-hidden="true" className="size-4 shrink-0 text-blue-ink dark:text-night-link" />,
  },
];

type AdapterEntry = {
  name: string;
  role: string;
  href: string;
  logo: string;
};

const adapters: AdapterEntry[] = [
  {
    name: 'Elysia',
    role: 'Bun native & Eden Treaty',
    href: '/docs/platforms/adapters?platform=elysia#boot-the-same-app-on-any-runtime',
    logo: '/logos/elysia.svg',
  },
  {
    name: 'Hono',
    role: 'Web Standards & middleware',
    href: '/docs/platforms/adapters?platform=hono#boot-the-same-app-on-any-runtime',
    logo: '/logos/hono.svg',
  },
  {
    name: 'H3',
    role: 'UnJS HTTP router',
    href: '/docs/platforms/adapters?platform=h3#boot-the-same-app-on-any-runtime',
    logo: '/logos/h3.svg',
  },
  {
    name: 'Nitro',
    role: 'Nitro server routes',
    href: '/docs/platforms/adapters?platform=nitro#boot-the-same-app-on-any-runtime',
    logo: '/logos/nitro.svg',
  },
  {
    name: 'Serverless',
    role: 'Web Fetch & AWS Lambda',
    href: '/docs/platforms/adapters?platform=serverless#boot-the-same-app-on-any-runtime',
    logo: '/logos/serverless.svg',
  },
];

export function StackAdaptersBand() {
  return (
    <section aria-labelledby="runtime-title">
      <h2 id="runtime-title" className="sr-only">
        Supported runtime and HTTP platform adapters
      </h2>

      <div className={`${sectionInset} py-5 text-center sm:py-6`}>
        <dl className="mx-auto grid max-w-2xl grid-cols-3 divide-x divide-rule dark:divide-night-rule-strong">
          {pillars.map((pillar) => (
            <div key={pillar.name} className="min-w-0 px-1 sm:px-4">
              <dt className="inline-flex items-center justify-center gap-2 font-serif text-feature-title text-title sm:text-[1.35rem]/7 dark:text-night-title">
                {pillar.icon}
                <span>{pillar.name}</span>
              </dt>
              <dd className="mt-1 text-xs leading-[18px] text-pretty text-muted-copy sm:text-sm sm:leading-5 dark:text-night-copy">
                {pillar.role}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <ul
        aria-label="Official platform and delivery adapters"
        className="grid grid-cols-1 gap-px border-y border-rule bg-rule sm:grid-cols-2 lg:grid-cols-5 dark:border-night-rule-strong dark:bg-night-rule-strong"
      >
        {adapters.map((adapter) => (
          <li key={adapter.name} className="min-w-0 sm:last:col-span-2 lg:last:col-span-1">
            <Link
              href={adapter.href}
              className={`${focus} group flex h-full flex-col gap-2.5 bg-pop px-4 py-3.5 text-left transition-colors hover:bg-blue-wash focus-visible:-outline-offset-3! sm:px-5 sm:py-4 dark:bg-night-panel dark:hover:bg-night-blue-wash`}
            >
              <span className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className="inline-flex size-7 shrink-0 items-center justify-center rounded-[3px] border border-rule bg-paper p-1 transition-colors group-hover:border-blue-ink/25 dark:border-night-rule-strong dark:bg-night dark:group-hover:border-night-link/30"
                  >
                    <Image
                      src={adapter.logo}
                      alt=""
                      width={18}
                      height={18}
                      className="h-4 w-auto shrink-0 object-contain"
                    />
                  </span>
                  <span className="font-serif text-feature-title text-title group-hover:text-blue-text dark:text-night-title dark:group-hover:text-night-link">
                    {adapter.name}
                  </span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-3.5 shrink-0 text-blue-ink opacity-70 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100 dark:text-night-link"
                />
              </span>
              <span className="text-[11px] leading-4 text-pretty text-muted-copy dark:text-night-copy">
                {adapter.role}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className={`${sectionInset} flex flex-wrap items-center justify-center gap-x-3 gap-y-1 bg-sheet/50 py-3 font-mono text-xs dark:bg-night/40`}>
        <Link href="/docs/project/version-compatibility" className={`${textLink} ${focus} inline-flex min-h-6 items-center`}>
          AponiaJS v{frameworkVersion}
        </Link>
        <span aria-hidden="true" className="text-rule-strong dark:text-night-rule-strong">·</span>
        <Link href="/docs/platforms/adapters" className={`${textLink} ${focus} inline-flex min-h-6 items-center`}>
          Compare adapters &amp; runtime support
        </Link>
      </div>
    </section>
  );
}
