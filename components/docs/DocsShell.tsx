'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, type ComponentProps } from 'react';
import { ArrowUpRight, ChevronRight, PanelLeft, X } from 'lucide-react';
import type { Node } from 'fumadocs-core/page-tree';
import { useTreeContext, useTreePath } from 'fumadocs-ui/contexts/tree';
import { useSearchContext } from 'fumadocs-ui/contexts/search';
import { AponiaLogo } from '@/components/brand/AponiaLogo';
import { SiteSearch } from '@/components/site/SiteSearch';
import { ThemeControl } from '@/components/site/ThemeControl';
import { siteConfig } from '@/lib/site';
import { ghost, neutral, primary, skipLink } from '@/lib/ui';

const chapterLink = 'block min-w-0 rounded-control border-l-2 border-transparent px-2.5 py-1.5 text-sm leading-5 wrap-anywhere hover:bg-fd-accent hover:text-fd-accent-foreground aria-[current=page]:border-fd-primary aria-[current=page]:bg-fd-accent aria-[current=page]:text-fd-primary';

function ChapterList({ nodes, onNavigate }: { nodes: Node[]; onNavigate?: () => void }) {
  const path = usePathname();
  const active = useTreePath();

  return (
    <ul className="grid gap-0.5">
      {nodes.map((node, index) => {
        if (node.type === 'separator') {
          return <li key={index} className="mx-2.5 mt-4 border-t border-fd-border pt-2.5 pb-1 font-mono text-caption text-fd-muted-foreground first:mt-0 first:border-t-0 first:pt-0">{node.name}</li>;
        }
        if (node.type === 'page') {
          return <li key={node.url}><Link href={node.url} aria-current={path === node.url ? 'page' : undefined} onClick={onNavigate} className={chapterLink}>{node.name}</Link></li>;
        }
        return (
          <li key={node.index?.url ?? index}>
            <details open={active.includes(node)} className="group/chapter">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-control px-2.5 py-1.5 text-sm leading-5 hover:bg-fd-accent [&::-webkit-details-marker]:hidden">
                {node.name} <ChevronRight aria-hidden="true" className="size-3.5 shrink-0 text-fd-muted-foreground group-open/chapter:rotate-90" />
              </summary>
              <div className="my-1 ml-3 border-l border-fd-border pl-1.5">
                <ChapterList nodes={node.index ? [node.index, ...node.children] : node.children} onNavigate={onNavigate} />
              </div>
            </details>
          </li>
        );
      })}
    </ul>
  );
}

function ChapterTree({ onNavigate }: { onNavigate?: () => void }) {
  const { root } = useTreeContext();

  return <nav aria-label="Documentation chapters"><ChapterList nodes={root.children} onNavigate={onNavigate} /></nav>;
}

function DocsHeader() {
  const drawer = useRef<HTMLDialogElement>(null);
  const { setOpenSearch, open } = useSearchContext();

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 781px)');
    function closeDrawerOnDesktop() {
      if (desktop.matches) drawer.current?.close();
    }
    function onKeyDown(event: KeyboardEvent) {
      const target = event.target;
      if (open || drawer.current?.open || !desktop.matches || event.defaultPrevented || event.repeat || event.isComposing || event.key !== 's' || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
      if (target instanceof HTMLElement && (target.isContentEditable || target.closest('input, textarea, select, [role="dialog"]'))) return;
      event.preventDefault();
      setOpenSearch(true);
    }
    desktop.addEventListener('change', closeDrawerOnDesktop);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      desktop.removeEventListener('change', closeDrawerOnDesktop);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, setOpenSearch]);

  function closeDrawer() {
    drawer.current?.close();
  }

  return (
    <header className="sticky top-0 z-30 h-(--fd-header-height) border-b border-fd-border bg-fd-muted [grid-area:header] print:hidden">
      <a href="#main-content" className={skipLink}>Skip to content</a>
      <div className="mx-auto flex h-full max-w-[90rem] items-center justify-between gap-3 px-4 sm:px-6 min-[1120px]:grid min-[1120px]:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] min-[1120px]:gap-4">
        <div className="mr-auto flex min-w-0 items-center gap-3 min-[781px]:gap-6 min-[1120px]:mr-0">
          <Link href="/docs" aria-label="AponiaJS documentation" className="shrink-0 text-title dark:text-night-title"><AponiaLogo context="docs" /></Link>
          <button type="button" aria-label="Open chapters" aria-haspopup="dialog" aria-controls="docs-chapters" onClick={() => drawer.current?.showModal()} className={`${neutral} size-9 shrink-0 min-[781px]:hidden!`}>
            <PanelLeft aria-hidden="true" className="size-4" />
          </button>
          <nav aria-label="Documentation shortcuts" className="hidden items-center gap-1 min-[781px]:flex">
            <Link href="/" className={`${ghost} whitespace-nowrap`}>Home</Link>
            <Link href="/docs/getting-started" className={`${ghost} whitespace-nowrap max-lg:hidden!`}>Quickstart</Link>
            <Link href="/docs/api-reference" className={`${ghost} whitespace-nowrap max-lg:hidden!`}>API reference</Link>
          </nav>
        </div>
        <div className="flex shrink-0 min-[781px]:[&_[data-search-full]]:min-w-40"><SiteSearch /></div>
        <div className="flex shrink-0 items-center gap-1.5 justify-self-end">
          <ThemeControl />
          <a href={siteConfig.repository} className={`${primary} whitespace-nowrap max-[780px]:hidden!`}>GitHub <ArrowUpRight aria-hidden="true" className="size-3.5" /></a>
        </div>
      </div>
      <dialog
        ref={drawer}
        id="docs-chapters"
        aria-labelledby="docs-chapters-title"
        onClick={(event) => { if (event.target === event.currentTarget) closeDrawer(); }}
        className="fixed inset-y-0 left-0 m-0 h-dvh max-h-none w-[min(var(--spacing-docs-tree),100%-2rem)] max-w-none -translate-x-full overflow-y-auto overscroll-contain border-r border-fd-border bg-fd-muted p-0 text-fd-foreground open:translate-x-0 backdrop:bg-footer/50 motion-safe:transition-[translate,display,overlay] motion-safe:transition-discrete motion-safe:duration-[450ms] motion-safe:ease-drawer motion-safe:starting:open:-translate-x-full"
      >
        <div className="flex h-dvh flex-col">
          <div className="flex items-center justify-between gap-2 border-b border-fd-border px-3 py-2.5">
            <h2 id="docs-chapters-title" className="font-serif text-xl">Documentation</h2>
            <button type="button" aria-label="Close chapters" onClick={closeDrawer} className={`${neutral} size-10`}><X aria-hidden="true" className="size-4" /></button>
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto p-2.5"><ChapterTree onNavigate={closeDrawer} /></div>
          <div className="border-t border-fd-border px-3 py-2.5">
            <Link href="/" onClick={closeDrawer} className={ghost}>Home</Link>
          </div>
        </div>
      </dialog>
    </header>
  );
}

export function DocsShell({ children }: ComponentProps<'div'>) {
  return (
    <div
      id="nd-docs-layout"
      className="grid min-h-dvh grid-cols-[0_minmax(0,1fr)_0] grid-rows-[auto_1fr] overflow-x-clip bg-fd-background text-fd-foreground [--fd-header-height:var(--spacing-docs-header-mobile)] [grid-template-areas:'header_header_header'_'sidebar_main_toc'] min-[781px]:grid-cols-[var(--spacing-docs-tree)_minmax(0,1fr)_0] min-[781px]:[--fd-header-height:var(--spacing-docs-header)] min-[1201px]:grid-cols-[var(--spacing-docs-tree)_minmax(0,1fr)_var(--spacing-docs-outline)] [&_:is(a,button,select,summary):focus-visible]:outline-3 [&_:is(a,button,select,summary):focus-visible]:outline-offset-2 [&_:is(a,button,select,summary):focus-visible]:outline-blue-ink/50 dark:[&_:is(a,button,select,summary):focus-visible]:outline-white/50"
    >
      <DocsHeader />
      <aside aria-label="Chapter tree" className="sticky top-(--fd-header-height) hidden h-[calc(100dvh-var(--fd-header-height))] overflow-y-auto overscroll-contain border-r border-fd-border bg-fd-muted [grid-area:sidebar] min-[781px]:block print:hidden">
        <div className="px-4 py-5"><ChapterTree /></div>
      </aside>
      {children}
    </div>
  );
}
