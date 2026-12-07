const vercelSiteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;
const rawSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? (vercelSiteUrl ? `https://${vercelSiteUrl}` : undefined);

if (!rawSiteUrl) {
  console.error(
    'NEXT_PUBLIC_SITE_URL is required before a direct production deployment.',
  );
  process.exit(1);
}

const siteUrl = new URL(rawSiteUrl);

if (siteUrl.protocol !== 'https:') {
  console.error('The production site URL must use HTTPS.');
  process.exit(1);
}

console.log(`Using canonical site URL: ${siteUrl.toString()}`);
