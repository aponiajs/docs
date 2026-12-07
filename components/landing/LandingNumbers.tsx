import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { focus, sectionHeading, sectionInset, textLink } from '@/lib/ui';
import { BenchmarkTabsPanel } from './BenchmarkTabsPanel';

export function LandingNumbers() {
  return (
    <section
      id="numbers"
      aria-labelledby="numbers-title"
      className={`${sectionInset} grid items-start gap-6 py-7 md:py-9 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-10`}
    >
      <div>
        <h2 id="numbers-title" className={sectionHeading}>HTTP benchmark</h2>
        <p className="mt-2 max-w-[42ch] leading-6 text-pretty">
          AponiaJS sustains 150,198&nbsp;req/s on Bun across Ping, Query, JSON Body, and Video — tracking closely behind bare Elysia, Hono, and H3.
        </p>

        <dl className="mt-4 grid grid-cols-2 gap-px border border-rule bg-rule font-mono dark:border-night-rule-strong dark:bg-night-rule-strong">
          <div className="bg-sheet px-3 py-2.5 dark:bg-night">
            <dt className="text-[11px] text-muted-copy dark:text-night-copy">Bun average</dt>
            <dd className="mt-0.5 text-sm font-medium text-blue-ink tabular-nums dark:text-night-link">150,198&nbsp;req/s</dd>
          </div>
          <div className="bg-sheet px-3 py-2.5 dark:bg-night">
            <dt className="text-[11px] text-muted-copy dark:text-night-copy">Cold startup</dt>
            <dd className="mt-0.5 text-sm font-medium text-title tabular-nums dark:text-night-title">55.8&nbsp;ms</dd>
          </div>
        </dl>

        <Link href="/docs/benchmark" className={`${textLink} ${focus} mt-3 inline-flex min-h-8 items-center gap-1.5 text-sm`}>
          Full benchmark results <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </div>

      <BenchmarkTabsPanel />
    </section>
  );
}
