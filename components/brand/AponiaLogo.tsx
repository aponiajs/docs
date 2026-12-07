import Image from 'next/image';
import { brand } from '@/lib/brand';

type AponiaLogoProps = {
  context?: 'site' | 'docs';
};

export function AponiaLogo({ context = 'site' }: AponiaLogoProps) {
  return (
    <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap">
      <Image src={brand.mark} alt="" width={24} height={24} className="size-6 shrink-0" />
      <span className="font-serif text-[1.125rem] leading-none tracking-[-0.045em]">{brand.name}</span>
      {context === 'docs' && (
        <span className="border-l border-fd-border pl-2 text-xs text-fd-muted-foreground">Docs</span>
      )}
    </span>
  );
}
