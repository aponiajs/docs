import { FullSearchTrigger, SearchTrigger } from 'fumadocs-ui/layouts/shared/slots/search-trigger';
import { neutral } from '@/lib/ui';

export function SiteSearch() {
  return (
    <>
      <FullSearchTrigger aria-label="Open search" className={`${neutral} rounded-control! max-sm:hidden! [&_kbd]:inline-grid [&_kbd]:h-5 [&_kbd]:min-w-5 [&_kbd]:place-items-center [&_kbd]:rounded-key [&_kbd]:border-rule [&_kbd]:bg-paper [&_kbd]:px-1 [&_kbd]:font-system-mono [&_kbd]:text-[0.6875rem]/[11px] dark:[&_kbd]:border-night-rule-strong dark:[&_kbd]:bg-night`} />
      <SearchTrigger aria-label="Open search" className={`${neutral} size-8! p-0! sm:hidden!`} />
    </>
  );
}
