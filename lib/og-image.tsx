/* oxlint-disable next/no-img-element -- ImageResponse renders native image elements to PNG. */
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { siteConfig } from './site';

let assets: Promise<[Buffer, Buffer]> | undefined;

export async function siteImage(title: string, description: string, label: string) {
  assets ??= Promise.all([
    readFile(join(process.cwd(), 'lib/plex-serif-og.woff')),
    readFile(join(process.cwd(), 'public/brand/aponiajs-192.png')),
  ]);
  const [serif, mark] = await assets;

  return new ImageResponse(
    <div tw="flex h-full w-full bg-[#f5f5f3] px-17" style={{ color: '#393b43' }}>
      <div tw="flex h-full w-full flex-col border-l border-r border-[#d4d9e4] px-13 pt-12">
        <div tw="flex items-center justify-between border-b border-[#d4d9e4] pb-6">
          <div tw="flex items-center" style={{ gap: 12 }}>
            <img src={`data:image/png;base64,${mark.toString('base64')}`} width={40} height={40} alt="" />
            <span style={{ fontFamily: 'Plex', fontSize: 27, color: '#101115' }}>{siteConfig.name}</span>
          </div>
          <span tw="text-lg text-[#1348dc]">{label}</span>
        </div>
        <div tw="flex min-h-0 flex-1 items-center" style={{ gap: 45 }}>
          <div tw="flex min-w-0 flex-1 flex-col" style={{ gap: 20 }}>
            <span style={{ fontFamily: 'Plex', fontSize: title.length > 45 ? 55 : 68, lineHeight: 1.04, letterSpacing: -1.8, color: '#101115' }}>{title}</span>
            <span tw="text-2xl" style={{ lineHeight: 1.35, lineClamp: 3 }}>{description}</span>
          </div>
          <div tw="flex h-53 w-53 items-center justify-center rounded-lg border border-[#c7d3e7] bg-[#e5ecf4]" style={{ boxShadow: '8px 8px 0 #d9e4f5' }}>
            <img src={`data:image/png;base64,${mark.toString('base64')}`} width={123} height={123} alt="" />
          </div>
        </div>
        <div tw="flex items-center justify-between border-t border-[#d4d9e4] py-6 text-lg">
          <span>TypeScript / Bun / Multi-Adapter</span><span tw="text-[#1348dc]">{new URL(siteConfig.url).hostname}</span>
        </div>
      </div>
    </div>,
    { width: 1200, height: 630, fonts: [{ name: 'Plex', data: serif, weight: 400, style: 'normal' }] },
  );
}
