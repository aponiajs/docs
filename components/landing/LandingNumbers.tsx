import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { focus, sectionHeading, sectionInset, textLink } from '@/lib/ui';

export function LandingNumbers() {
  return (
    <section id="numbers" aria-labelledby="numbers-title" className={`${sectionInset} grid items-start gap-5 py-6 md:py-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12`}>
      <div>
        <h2 id="numbers-title" className={sectionHeading}>Archived benchmark</h2>
        <p className="mt-2 max-w-[44ch] leading-6 text-pretty">
          AponiaJS added 0.190&nbsp;µs to median latency in this run. Each route held its singleton providers and made zero lookups per request.
        </p>
        <Link href="/docs/benchmark" className={`${textLink} ${focus} mt-2 inline-flex min-h-8 items-center gap-1.5 text-sm`}>
          Benchmark methodology <ArrowRight aria-hidden="true" className="size-3.5" />
        </Link>
      </div>
      <table className="w-full border-collapse text-sm leading-5">
        <caption className="pb-3 text-left font-mono text-caption text-muted-copy dark:text-night-copy">
          In-process run · AponiaJS&nbsp;v0.3.17 · Bun&nbsp;1.3.14
        </caption>
        <thead className="border-y border-rule text-title dark:border-night-rule-strong dark:text-night-title">
          <tr>
            <th scope="col" className="py-2 text-left font-normal">Metric</th>
            <th scope="col" className="py-2 ps-2 text-right font-normal">Elysia baseline</th>
            <th scope="col" className="py-2 ps-2 text-right font-normal">AponiaJS</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-rule border-b border-rule font-mono tabular-nums dark:divide-night-rule-strong dark:border-night-rule-strong">
          <tr>
            <th scope="row" className="py-2.5 text-left font-sans font-normal">Relative throughput</th>
            <td className="ps-2 text-right">100%</td>
            <td className="ps-2 text-right">74.57%</td>
          </tr>
          <tr>
            <th scope="row" className="py-2.5 text-left font-sans font-normal">Median latency</th>
            <td className="ps-2 text-right">0.531&nbsp;µs</td>
            <td className="ps-2 text-right">0.721&nbsp;µs</td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}
