'use client';

import { Tabs } from 'fumadocs-ui/components/tabs';
import { type ComponentProps, useEffect, useState } from 'react';

type TabsComponentProps = ComponentProps<typeof Tabs>;

export function SyncedTabs({ items, defaultIndex, ...props }: TabsComponentProps) {
  const [matchedIndex, setMatchedIndex] = useState<number | undefined>(undefined);

  useEffect(() => {
    if (!items || items.length === 0) return;
    const param = new URLSearchParams(window.location.search).get('platform')?.trim().toLowerCase();
    if (!param) return;

    const index = items.findIndex((item) => {
      const normalized = item.toLowerCase();
      return normalized === param || normalized.startsWith(`${param} `) || normalized.startsWith(`${param}(`);
    });
    if (index >= 0) {
      setMatchedIndex(index);
    }
  }, [items]);

  const effectiveIndex = matchedIndex ?? defaultIndex;

  return <Tabs key={matchedIndex === undefined ? 'default' : `p-${matchedIndex}`} items={items} defaultIndex={effectiveIndex} {...props} />;
}
