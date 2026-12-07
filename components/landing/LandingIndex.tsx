import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '@/lib/site';
import { focus, sectionHeading, sectionInset } from '@/lib/ui';

const entries = [
  { href: '/docs/getting-started', title: 'Getting started', description: 'Scaffold a project and serve your first route.' },
  { href: '/docs/essentials', title: 'Core concepts', description: 'Modules, providers, enhancers, routing, and validation.' },
  { href: '/docs/platforms/adapters', title: 'Platforms & adapters', description: 'Run on Elysia, Hono, H3, Nitro, or Serverless hosts.' },
  { href: '/docs/compare', title: 'Compare frameworks', description: 'How Aponia compares with Bun and Node.js frameworks.' },
  { href: '/docs/benchmark', title: 'HTTP benchmarks', description: 'Throughput, latency, startup, and memory across 22 framework runs.' },
  { href: siteConfig.repository, title: 'Source code', description: 'Packages, tests, and examples on GitHub.' },
];

export function LandingIndex() {
  return (
    <section id="index" aria-labelledby="index-title">
      <h2 id="index-title" className={`${sectionHeading} ${sectionInset} py-6 md:py-8`}>Explore AponiaJS</h2>
      <ul className="grid gap-px border-t border-rule bg-rule sm:grid-cols-2 lg:grid-cols-3 dark:border-night-rule-strong dark:bg-night-rule-strong">
        {entries.map(({ href, title, description }) => {
          const Icon = href.startsWith('/') ? ArrowRight : ArrowUpRight;
          return (
            <li key={href} className="min-w-0">
              <Link
                href={href}
                className={`${sectionInset} ${focus} group grid h-full grid-cols-[minmax(0,1fr)_auto] content-start items-center gap-x-3 gap-y-1.5 bg-paper py-4 hover:bg-blue-wash focus-visible:-outline-offset-3! md:py-5 dark:bg-night dark:hover:bg-night-blue-wash`}
              >
                <span className="font-serif text-feature-title text-title group-hover:text-blue-text dark:text-night-title dark:group-hover:text-night-link">{title}</span>
                <Icon aria-hidden="true" className="size-3.5 text-blue-ink dark:text-night-link" />
                <span className="col-span-full text-sm leading-5 text-muted-copy dark:text-night-copy">{description}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
