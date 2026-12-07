'use client';

import { useEffect, useMemo, useState } from 'react';
import { useDocsSearch } from 'fumadocs-core/search/client';
import { oramaStaticClient } from 'fumadocs-core/search/client/orama-static';
import { useTheme } from 'fumadocs-ui/provider/base';
import { Check, Monitor, Moon, Sun } from 'lucide-react';
import {
  SearchDialog,
  SearchDialogClose,
  SearchDialogContent,
  SearchDialogFooter,
  SearchDialogHeader,
  SearchDialogIcon,
  SearchDialogInput,
  SearchDialogList,
  SearchDialogListItem,
  SearchDialogOverlay,
  useSearchList,
  type SearchItemType,
  type SharedProps,
} from 'fumadocs-ui/components/dialog/search';
import { focus } from '@/lib/ui';

const shortcuts = [
  { title: 'Getting started', url: '/docs/getting-started' },
  { title: 'Core concepts', url: '/docs/essentials' },
  { title: 'API reference', url: '/docs/api-reference' },
].map(({ title, url }) => ({ id: url, type: 'page' as const, content: title, url }));

const themeCommands = [
  { value: 'light', label: 'Switch to light theme', Icon: Sun },
  { value: 'dark', label: 'Switch to dark theme', Icon: Moon },
  { value: 'system', label: 'Use system theme', Icon: Monitor },
];

function optionId(id: string) {
  return `documentation-result-${encodeURIComponent(id)}`;
}

function Result({ item, onClick, onActive }: { item: SearchItemType; onClick: () => void; onActive: (id: string) => void }) {
  const { active } = useSearchList();
  const id = optionId(item.id);

  useEffect(() => {
    if (active === item.id) onActive(id);
  }, [active, item.id, id, onActive]);

  return <SearchDialogListItem id={id} item={item} onClick={onClick} role="option" tabIndex={-1} data-command={item.type === 'action' ? '' : undefined} className="min-h-[37px] rounded-control! px-2 py-2 text-sm leading-[21px]" />;
}

export default function CommandPalette(props: SharedProps) {
  const { search, setSearch, query } = useDocsSearch({ client: oramaStaticClient() });
  const { theme, setTheme } = useTheme();
  const [active, setActive] = useState<string>();
  const term = search.trim().toLowerCase();
  const items = useMemo(() => {
    const commands = themeCommands
      .filter(({ label, value }) => `${label.toLowerCase()} ${value} mode appearance switch theme`.includes(term))
      .map(({ value, label, Icon }): SearchItemType => ({
        id: `theme-${value}`,
        type: 'action',
        node: (
          <span className="flex items-center gap-1.5">
            <Icon aria-hidden="true" className="size-4 shrink-0" />
            {label}
            {theme === value && (
              <>
                <span className="sr-only"> (current theme)</span>
                <Check aria-hidden="true" className="ml-auto size-3.5 text-blue-ink dark:text-night-link" />
              </>
            )}
          </span>
        ),
        onSelect: () => setTheme(value),
      }));

    if (!term) return [...shortcuts, ...commands];
    if (query.isLoading || query.error || !Array.isArray(query.data)) return commands;
    return [...commands, ...query.data];
  }, [term, theme, setTheme, query.data, query.isLoading, query.error]);
  const showResults = items.length > 0;
  const message = query.isLoading ? 'Searching documentation…' : query.error ? 'Search is temporarily unavailable.' : 'No matching documentation or commands.';

  return (
    <SearchDialog {...props} search={search} onSearchChange={setSearch} isLoading={query.isLoading}>
      <SearchDialogOverlay className="bg-footer/45 backdrop-blur-xs motion-reduce:animate-none!" />
      <SearchDialogContent className="top-4 w-[calc(100%-2rem)] max-w-command! rounded-popover! border-rule bg-pop text-copy shadow-command has-[input:focus-visible]:border-blue-ink/50 data-closed:animate-command-out data-open:animate-command-in md:top-16 motion-reduce:animate-none! dark:border-night-rule-strong dark:bg-night dark:text-night-copy dark:has-[input:focus-visible]:border-white/50">
        <SearchDialogHeader className="gap-2.5 px-3 py-2.5">
          <SearchDialogIcon />
          <SearchDialogInput
            role="combobox"
            aria-label="Search documentation and commands"
            aria-autocomplete="list"
            aria-expanded={showResults}
            aria-controls={showResults ? 'documentation-results' : undefined}
            aria-activedescendant={showResults ? active : undefined}
            placeholder="Search docs or switch theme…"
            className={`${focus} h-9 rounded-control px-1 text-base leading-5 focus-visible:outline-solid! sm:text-sm`}
          />
          <SearchDialogClose
            onKeyDownCapture={(event) => {
              // Keep the results list from handling Enter on the Close button.
              if (event.key === 'Enter') event.stopPropagation();
            }}
            className={`${focus} h-5 min-w-5 rounded-key! px-1 font-system-mono text-[0.6875rem]/[11px]`}
          />
        </SearchDialogHeader>
        {showResults ? (
          <SearchDialogList
            id="documentation-results"
            role="listbox"
            aria-label="Documentation and commands"
            items={items}
            className="motion-reduce:transition-none [&>div]:max-h-[min(400px,calc(100dvh-8rem))] md:[&>div]:max-h-[min(400px,calc(100dvh-11rem))] [&_[data-command]+button:not([data-command])]:mt-2 [&_button:not([data-command])+[data-command]]:mt-2"
            Item={({ item, onClick }) => <Result item={item} onClick={onClick} onActive={setActive} />}
          />
        ) : (
          <p role="status" className="px-4 py-5 text-sm text-fd-muted-foreground">{message}</p>
        )}
        <SearchDialogFooter className="flex flex-wrap gap-x-5 gap-y-1 px-3 py-2 font-mono text-xs text-fd-muted-foreground">
          <span>↑ ↓ Navigate</span><span>↵ Open</span><span>Esc Close</span>
        </SearchDialogFooter>
      </SearchDialogContent>
    </SearchDialog>
  );
}
