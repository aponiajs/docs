import { siteConfig } from '@/lib/site';

export const revalidate = false;

export function GET() {
  return Response.json({
    name: siteConfig.name,
    short_name: siteConfig.name,
    description: siteConfig.shortDescription,
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#f5f5f3',
    theme_color: '#f4f4f2',
    lang: siteConfig.language,
    icons: [192, 512].map((size) => ({
      src: `/brand/aponiajs-${size}.png`,
      sizes: `${size}x${size}`,
      type: 'image/png',
      purpose: 'any',
    })),
  });
}
