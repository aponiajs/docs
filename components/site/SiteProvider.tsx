'use client';

import { lazy, useSyncExternalStore, type ReactNode } from 'react';
import { RootProvider } from 'fumadocs-ui/provider/next';

const CommandPalette = lazy(() => import('./CommandPalette'));
const subscribe = () => () => {};

function CommandModifier() {
  const isApple = useSyncExternalStore(subscribe, () => /Mac|iPhone|iPad/.test(navigator.userAgent), () => true);
  return isApple ? '⌘' : 'Ctrl';
}

const searchHotKey = [
  {
    key: (event: KeyboardEvent) => (event.metaKey || event.ctrlKey) && !event.altKey && !event.repeat && !event.isComposing,
    display: <CommandModifier />,
  },
  {
    key: (event: KeyboardEvent) => event.key === 'k' || (event.shiftKey && event.key.toLowerCase() === 'p'),
    display: '⇧P',
  },
];

export function SiteProvider({ children }: { children: ReactNode }) {
  return (
    <RootProvider search={{ SearchDialog: CommandPalette, hotKey: searchHotKey }} theme={{ defaultTheme: 'system' }}>
      {children}
    </RootProvider>
  );
}
