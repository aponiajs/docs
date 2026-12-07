'use client';

import { useSyncExternalStore } from 'react';
import { useTheme } from 'fumadocs-ui/provider/base';
import { Moon, Sun } from 'lucide-react';
import { cn } from '@/lib/cn';
import { focus, ghost, neutral } from '@/lib/ui';

const subscribe = () => () => {};

export function ThemeControl({ variant = 'icon' }: { variant?: 'icon' | 'drawer' }) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const target = mounted && resolvedTheme === 'dark' ? 'light' : 'dark';
  const label = `Switch to ${target} theme`;
  const Icon = target === 'dark' ? Moon : Sun;
  const inDrawer = variant === 'drawer';

  return (
    <button
      type="button"
      aria-label={inDrawer ? undefined : label}
      title={inDrawer ? undefined : label}
      onClick={() => setTheme(target)}
      className={cn(inDrawer ? neutral : ghost, inDrawer ? 'h-9 w-full bg-pop/50 dark:bg-night-copy/5' : 'size-7 px-0', focus)}
    >
      {inDrawer ? (target === 'dark' ? 'Turn dark mode on' : 'Turn dark mode off') : <Icon aria-hidden="true" className="size-4" />}
    </button>
  );
}
