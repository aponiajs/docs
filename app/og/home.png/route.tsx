import { siteImage } from '@/lib/og-image';
import { siteConfig } from '@/lib/site';

export const revalidate = false;

export function GET() {
  return siteImage('From TypeScript to a running API.', siteConfig.shortDescription, 'Framework for Bun');
}
