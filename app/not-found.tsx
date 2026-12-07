import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { AponiaLogo } from '@/components/brand/AponiaLogo';
import { SiteSearch } from '@/components/site/SiteSearch';
import { ThemeControl } from '@/components/site/ThemeControl';
import { siteConfig } from '@/lib/site';
import { focus, frame, neutral, primary, rails, skipLink, textLink } from '@/lib/ui';

export default function NotFound() {
  return (
    <div className={`${rails} flex min-h-dvh flex-1 flex-col bg-paper dark:bg-night`}>
      <a href="#main-content" className={`${skipLink} ${focus}`}>Skip to content</a>
      <header className={`${frame} flex h-site-header items-center justify-between gap-2 border-b border-rule text-title dark:border-night-rule dark:text-night-title`}>
        <Link href="/" aria-label="AponiaJS home" className={focus}><AponiaLogo /></Link>
        <div className="flex items-center gap-1.5"><SiteSearch /><ThemeControl /></div>
      </header>
      <main id="main-content" tabIndex={-1} className={`${frame} flex flex-1 items-center justify-center border-x border-rule px-4 py-12 focus:outline-none dark:border-night-rule`}>
        <div className="w-full max-w-md">
          <p className="font-mono text-xs tracking-wider text-blue-ink dark:text-night-link">HTTP 404</p>
          <h1 className="mt-3 font-serif text-[clamp(2.2rem,7vw,2.8rem)] leading-[1.13] tracking-[-0.02em] text-title dark:text-night-title">Page not found</h1>
          <p className="mt-3 max-w-[42ch] leading-6">This address may have moved. Search the docs or return to the homepage.</p>
          <nav aria-label="Recovery links" className="mt-5 flex flex-wrap items-center gap-2">
            <Link href="/docs" className={`${primary} ${focus} h-9`}>Documentation <ArrowRight aria-hidden="true" className="size-3.5" /></Link>
            <Link href="/" className={`${neutral} ${focus} h-9`}>Back to home</Link>
          </nav>
          <a href={`${siteConfig.repository}/issues`} className={`${textLink} ${focus} mt-5 inline-flex min-h-8 items-center gap-1.5 text-sm`}>Report a broken link <ArrowUpRight aria-hidden="true" className="size-3.5" /></a>
        </div>
      </main>
    </div>
  );
}
