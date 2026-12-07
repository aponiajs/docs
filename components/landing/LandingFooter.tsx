import Link from 'next/link';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { AponiaLogo } from '@/components/brand/AponiaLogo';
import { siteConfig } from '@/lib/site';
import { frame, outerGuides, rails, sectionInset } from '@/lib/ui';

const footerLink = 'inline-flex min-h-8 items-center gap-1 text-sm text-footer-copy hover:text-white hover:underline hover:underline-offset-4 focus-visible:outline-white!';

export function LandingFooter() {
  return (
    <footer className={`${rails} relative border-t border-night-rule-strong bg-footer text-footer-copy`}>
      <span aria-hidden="true" className={`${outerGuides} text-night-rule-strong/55`} />
      <div className={`${frame} relative border-x border-night-rule-strong/65`}>
        <div className={`${sectionInset} grid gap-6 py-8 sm:grid-cols-[1fr_auto] sm:gap-12 md:py-12`}>
          <div>
            <Link href="/" aria-label="AponiaJS home" className="inline-flex h-8 items-center text-white focus-visible:outline-white!"><AponiaLogo /></Link>
            <p className="mt-2 max-w-[30ch] text-sm leading-5">An independent open-source framework for Bun, Elysia, Hono, H3, and serverless targets.</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 items-start gap-x-8 sm:gap-x-16">
            <div>
              <p className="mb-1 font-serif text-feature-title text-night-title">Documentation</p>
              <ul>
                <li><Link href="/docs" className={footerLink}>Docs</Link></li>
                <li><Link href="/docs/getting-started" className={footerLink}>Quickstart</Link></li>
              </ul>
            </div>
            <div>
              <p className="mb-1 font-serif text-feature-title text-night-title">Project</p>
              <ul>
                <li><a href={siteConfig.repository} className={footerLink}>Source <ArrowUpRight aria-hidden="true" className="size-3" /></a></li>
                <li><a href={`${siteConfig.repository}/issues`} className={footerLink}>Issues <ArrowUpRight aria-hidden="true" className="size-3" /></a></li>
              </ul>
            </div>
          </nav>
        </div>
        <div className={`${sectionInset} flex flex-wrap items-center justify-between gap-x-5 border-t border-night-rule-strong/65 py-3`}>
          <a href="https://opensource.org/license/mit" className={footerLink}>MIT license</a>
          <Link href="#top" className={footerLink}>Back to top <ArrowUp aria-hidden="true" className="size-3.5" /></Link>
        </div>
      </div>
    </footer>
  );
}
