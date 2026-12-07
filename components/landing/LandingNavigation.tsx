'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useSearchContext } from 'fumadocs-ui/contexts/search';
import { FullSearchTrigger } from 'fumadocs-ui/layouts/shared/slots/search-trigger';
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, Search } from 'lucide-react';
import { AponiaLogo } from '@/components/brand/AponiaLogo';
import { ThemeControl } from '@/components/site/ThemeControl';
import { siteConfig } from '@/lib/site';
import { focus, frame, ghost, neutral, outerGuides, rails } from '@/lib/ui';

type NavEntry = {
  href: string;
  label: string;
  description: string;
  external?: boolean;
};

type MenuColumn = {
  heading: string;
  items: NavEntry[];
};

type MenuKey = 'framework' | 'resources';

const menus: Record<MenuKey, { label: string; width: string; columns: [MenuColumn, MenuColumn] }> = {
  framework: {
    label: 'Framework',
    width: 'w-[36rem]',
    columns: [
      {
        heading: 'AponiaJS',
        items: [
          {
            href: '/docs/build/dependency-injection',
            label: 'Modules & DI',
            description: 'Startup-resolved providers and strict visibility',
          },
          {
            href: '/docs/build/enhancers',
            label: 'Enhancers',
            description: 'Guards, interceptors, pipes, and filters',
          },
          {
            href: '/docs/platforms/adapters',
            label: 'HTTP Platforms',
            description: 'Run on Elysia, Hono, H3, or Serverless',
          },
          {
            href: '/docs/services',
            label: 'Services',
            description: 'Auth, Drizzle database, queues, and OpenAPI',
          },
          {
            href: '/docs/tooling/cli',
            label: 'CLI & Agent',
            description: 'Scaffolding, manifest, and MCP tooling',
          },
        ],
      },
      {
        heading: 'Guides',
        items: [
          {
            href: '/docs/learn',
            label: 'Learning Path',
            description: 'Follow the ordered 16-chapter walkthrough',
          },
          {
            href: '/docs/reference/packages',
            label: 'Package Catalog',
            description: 'All 39 packages in AponiaJS 1.0',
          },
          {
            href: '/docs/build/migrating-from-nest',
            label: 'Migrating from NestJS',
            description: 'Side-by-side concepts and porting guide',
          },
          {
            href: '/docs/compare',
            label: 'Compare Frameworks',
            description: 'NestJS, Elysia, Hono, Fastify, and more',
          },
          {
            href: '/docs/operations/deployment',
            label: 'Deployment',
            description: 'Probes, graceful drain, and scaling',
          },
        ],
      },
    ],
  },
  resources: {
    label: 'Resources',
    width: 'w-[32rem]',
    columns: [
      {
        heading: 'Reference',
        items: [
          {
            href: '/docs/api-reference',
            label: 'API Reference',
            description: 'Public package exports and contracts',
          },
          {
            href: '/docs/reference/feature-status',
            label: 'Feature Status',
            description: 'Completeness across every 1.0 package',
          },
          {
            href: '/docs/reference/stability',
            label: 'Stability & Support',
            description: 'SemVer contract and compatibility baseline',
          },
          {
            href: '/docs/reference/threat-model',
            label: 'Threat Model',
            description: 'Security boundaries across packages',
          },
        ],
      },
      {
        heading: 'Project',
        items: [
          {
            href: siteConfig.repository,
            label: 'GitHub',
            description: 'Source code, releases, and discussions',
            external: true,
          },
          {
            href: `${siteConfig.repository}/blob/tanya/ROADMAP.md`,
            label: 'Roadmap',
            description: 'Milestones and planned capabilities',
            external: true,
          },
          {
            href: `${siteConfig.repository}/issues`,
            label: 'Issues',
            description: 'Report bugs or follow active work',
            external: true,
          },
          {
            href: '/llms.txt',
            label: 'LLM Index',
            description: 'Plain-text documentation index for agents',
          },
        ],
      },
    ],
  },
};

const directLinks = [
  { href: '/docs/reference/packages', label: 'Packages' },
  { href: '/docs', label: 'Docs' },
  { href: '/docs/benchmark', label: 'Benchmarks' },
];

const drawerLink =
  'flex min-h-11 items-center rounded-control px-2 py-2 text-sm hover:bg-neutral-hover hover:text-blue-ink dark:hover:bg-night-hover dark:hover:text-night-link';

const menuItemClass = `${focus} group/item block rounded-control border border-transparent px-2.5 py-2 transition-colors duration-150 hover:border-rule-strong/80 hover:bg-chrome/70 focus-visible:-outline-offset-2! dark:hover:border-night-rule-strong dark:hover:bg-night-control`;

function MegaMenuItem({ entry, onSelect }: { entry: NavEntry; onSelect: () => void }) {
  const Icon = entry.external ? ArrowUpRight : ArrowRight;
  const content = (
    <>
      <span className="inline-flex items-center gap-1.5 text-[0.9rem]/5 font-medium text-title transition-colors duration-150 group-hover/item:text-blue-ink dark:text-night-title dark:group-hover/item:text-night-link">
        {entry.label}
        <Icon
          aria-hidden="true"
          className="size-3.5 -translate-x-1 opacity-0 transition-[opacity,transform] duration-150 group-hover/item:translate-x-0 group-hover/item:opacity-100 group-focus-visible/item:translate-x-0 group-focus-visible/item:opacity-100"
        />
      </span>
      <span className="mt-0.5 block text-[0.8125rem] leading-[1.35] text-muted-copy dark:text-night-copy">
        {entry.description}
      </span>
    </>
  );

  if (entry.external) {
    return (
      <a href={entry.href} onClick={onSelect} className={menuItemClass}>
        {content}
      </a>
    );
  }

  return (
    <Link href={entry.href} onClick={onSelect} className={menuItemClass}>
      {content}
    </Link>
  );
}

export function LandingNavigation() {
  const drawer = useRef<HTMLDialogElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const triggerRefs = useRef<Record<MenuKey, HTMLButtonElement | null>>({
    framework: null,
    resources: null,
  });
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const { hotKey, setOpenSearch } = useSearchContext();

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    function handleViewportChange() {
      if (desktop.matches) drawer.current?.close();
      else setOpenMenu(null);
    }
    desktop.addEventListener('change', handleViewportChange);
    return () => desktop.removeEventListener('change', handleViewportChange);
  }, []);

  useEffect(() => {
    if (!openMenu) return;

    function handlePointerDown(event: PointerEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      const activeKey = openMenu;
      setOpenMenu(null);
      if (activeKey) triggerRefs.current[activeKey]?.focus();
    }

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openMenu]);

  function closeDrawer() {
    drawer.current?.close();
  }

  function closeDrawerForSearch() {
    if (!drawer.current?.open) return;
    // Remove the drawer from the top layer before the search field takes focus.
    drawer.current.dataset.searchHandoff = '';
    closeDrawer();
  }

  return (
    <header
      className={`sticky top-0 z-30 h-site-header border-b border-rule bg-chrome/95 text-title backdrop-blur-xs dark:border-night-rule dark:bg-night/95 dark:text-night-title print:hidden ${rails}`}
    >
      <span aria-hidden="true" className={`${outerGuides} text-rule dark:text-night-rule`} />
      <div className={`${frame} relative flex h-full items-center justify-between gap-4 border-x border-rule px-3.5 dark:border-night-rule`}>
        <Link href="/#top" aria-label="AponiaJS home" className="inline-flex h-8 shrink-0 items-center pr-1">
          <AponiaLogo />
        </Link>

        <nav ref={navRef} aria-label="Main navigation" className="mr-auto hidden items-center gap-1 lg:flex">
          {(['framework', 'resources'] as const).map((key) => {
            const config = menus[key];
            const isOpen = openMenu === key;
            return (
              <div key={key} className="relative">
                <button
                  ref={(el) => {
                    triggerRefs.current[key] = el;
                  }}
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  aria-controls={`nav-menu-${key}`}
                  onClick={() => setOpenMenu((current) => (current === key ? null : key))}
                  className={`${ghost} ${focus} px-3 ${
                    isOpen
                      ? 'bg-neutral-hover text-title ring-2 ring-blue-ink/35 dark:bg-night-hover dark:text-night-title dark:ring-night-link/35'
                      : 'text-title/85 hover:text-title dark:text-night-title/85 dark:hover:text-night-title'
                  }`}
                >
                  {config.label}
                  <ChevronDown
                    aria-hidden="true"
                    className={`size-3.5 text-muted-copy transition-transform duration-150 dark:text-night-copy ${isOpen ? 'rotate-180 text-title dark:text-night-title' : ''}`}
                  />
                </button>

                {isOpen && (
                  <div
                    id={`nav-menu-${key}`}
                    className={`absolute top-[calc(100%+11px)] left-0 grid ${config.width} max-w-[calc(100vw-2rem)] grid-cols-2 divide-x divide-rule/80 overflow-hidden rounded-b-control rounded-tr-control border border-rule-strong bg-pop shadow-command dark:divide-night-rule-strong dark:border-night-rule-strong dark:bg-night-panel`}
                  >
                    {config.columns.map((column) => (
                      <div key={column.heading} className="flex flex-col px-3.5 py-4">
                        <p className="px-2.5 pb-2.5 font-mono text-eyebrow tracking-[0.08em] text-muted-copy uppercase dark:text-night-copy">
                          {column.heading}
                        </p>
                        <div className="flex flex-col gap-1">
                          {column.items.map((entry) => (
                            <MegaMenuItem key={entry.href} entry={entry} onSelect={() => setOpenMenu(null)} />
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {directLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`${ghost} ${focus} px-3 text-title/85 hover:text-title dark:text-night-title/85 dark:hover:text-night-title`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <FullSearchTrigger
            aria-label="Open search"
            className={`${ghost} ${focus} h-8 gap-1.5 border-0 bg-transparent px-2 text-muted-copy hover:text-title dark:text-night-copy dark:hover:text-night-title [&_kbd]:inline-grid [&_kbd]:h-5 [&_kbd]:min-w-5 [&_kbd]:place-items-center [&_kbd]:rounded-key [&_kbd]:border [&_kbd]:border-rule-strong/80 [&_kbd]:bg-pop [&_kbd]:px-1 [&_kbd]:font-system-mono [&_kbd]:text-[0.6875rem]/[11px] [&_kbd]:text-muted-copy dark:[&_kbd]:border-night-rule-strong dark:[&_kbd]:bg-night-control dark:[&_kbd]:text-night-copy`}
          />
          <Link
            href="/docs/getting-started"
            className={`${neutral} ${focus} h-8 border-rule-strong/75 bg-pop px-3 text-title shadow-control hover:bg-neutral-hover dark:border-night-rule-strong dark:bg-night-control dark:text-night-title dark:hover:bg-night-hover`}
          >
            Quickstart
            <ArrowRight aria-hidden="true" className="size-3.5 text-muted-copy dark:text-night-copy" />
          </Link>
        </div>

        <button
          type="button"
          aria-label="Open navigation"
          aria-haspopup="dialog"
          aria-controls="site-menu"
          onClick={(event) => {
            if (!drawer.current) return;
            event.currentTarget.focus({ preventScroll: true });
            delete drawer.current.dataset.searchHandoff;
            drawer.current.showModal();
          }}
          className={`${neutral} ${focus} size-8 px-0 lg:hidden!`}
        >
          <Menu aria-hidden="true" className="size-4" />
        </button>
      </div>

      <dialog
        id="site-menu"
        ref={drawer}
        aria-labelledby="site-menu-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeDrawer();
        }}
        onKeyDown={(event) => {
          if (
            hotKey.length &&
            hotKey.every(({ key }) => (typeof key === 'string' ? event.key === key : key(event.nativeEvent)))
          ) {
            closeDrawerForSearch();
          }
        }}
        className="fixed inset-x-0 top-auto bottom-0 m-0 max-h-none w-full max-w-none translate-y-full overflow-hidden rounded-t-drawer border border-rule bg-pop p-0 text-copy open:translate-y-0 backdrop:bg-footer/50 motion-safe:transition-[translate,display,overlay] motion-safe:transition-discrete motion-safe:duration-[450ms] motion-safe:ease-drawer motion-safe:starting:open:translate-y-full data-[search-handoff]:transition-none! dark:border-night-rule-strong dark:bg-night-panel dark:text-night-copy"
      >
        <div className="flex max-h-[min(80dvh,42rem)] flex-col px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-6">
          <h2 id="site-menu-title" className="mb-3 font-serif text-xl text-title dark:text-night-title">
            Navigation
          </h2>
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => {
              closeDrawerForSearch();
              setOpenSearch(true);
            }}
            className={`${neutral} ${focus} mb-3 min-h-9 w-full justify-start`}
          >
            <Search aria-hidden="true" className="size-4" /> Search documentation and commands
          </button>
          <nav
            aria-label="Mobile navigation"
            className="min-h-0 divide-y divide-rule overflow-y-auto overscroll-contain border-y border-rule dark:divide-night-rule dark:border-night-rule"
          >
            <ul aria-label="Framework" className="p-1.5">
              {[
                { href: '/docs/getting-started', label: 'Quickstart' },
                ...menus.framework.columns.flatMap((col) => col.items),
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} onClick={closeDrawer} className={drawerLink}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul aria-label="Resources" className="p-1.5">
              {[
                ...directLinks,
                ...menus.resources.columns.flatMap((col) => col.items),
              ].map((entry) => (
                <li key={entry.href}>
                  {'external' in entry && entry.external ? (
                    <a href={entry.href} onClick={closeDrawer} className={drawerLink}>
                      {entry.label}
                    </a>
                  ) : (
                    <Link href={entry.href} onClick={closeDrawer} className={drawerLink}>
                      {entry.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="grid shrink-0 gap-2 pt-3">
            <ThemeControl variant="drawer" />
            <button type="button" onClick={closeDrawer} className={`${neutral} ${focus} h-9 w-full`}>
              Close
            </button>
          </div>
        </div>
      </dialog>
    </header>
  );
}
