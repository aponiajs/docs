import { SiteProvider } from '@/components/site/SiteProvider';
import './global.css';
import type { Metadata, Viewport } from 'next';
import { JsonLd } from '@/components/JsonLd';
import { absoluteUrl, siteConfig } from '@/lib/site';
import { frameworkVersion } from '@/lib/shared';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: '%s | AponiaJS',
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [
    {
      name: 'AponiaJS contributors',
      url: siteConfig.organization,
    },
  ],
  creator: 'AponiaJS contributors',
  publisher: 'AponiaJS',
  category: 'technology',
  keywords: [...siteConfig.keywords],
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [{ url: '/brand/aponiajs-32.png', type: 'image/png', sizes: '32x32' }],
    shortcut: ['/brand/aponiajs-32.png'],
    apple: [{ url: '/brand/aponiajs-180.png', type: 'image/png', sizes: '180x180' }],
  },
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    url: '/',
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    images: [
      {
        url: siteConfig.socialImage,
        width: 1200,
        height: 630,
        alt: `${siteConfig.name}: ${siteConfig.shortDescription}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.socialImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  formatDetection: {
    address: false,
    email: false,
    telephone: false,
  },
};

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    {
      media: '(prefers-color-scheme: light)',
      color: '#f4f4f2',
    },
    {
      media: '(prefers-color-scheme: dark)',
      color: '#101115',
    },
  ],
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': absoluteUrl('/#organization'),
      name: siteConfig.name,
      alternateName: [...siteConfig.alternateNames],
      url: siteConfig.url,
      logo: absoluteUrl(siteConfig.logo),
      sameAs: [siteConfig.organization, siteConfig.repository],
    },
    {
      '@type': 'WebSite',
      '@id': absoluteUrl('/#website'),
      name: siteConfig.name,
      alternateName: [...siteConfig.alternateNames],
      url: siteConfig.url,
      description: siteConfig.description,
      inLanguage: siteConfig.language,
      publisher: {
        '@id': absoluteUrl('/#organization'),
      },
    },
    /*
     * Declared on every page, not only the landing page: a docs page is
     * frequently the entry point from search, and its TechArticle `about`
     * reference has to resolve to something in the same graph.
     */
    {
      '@type': 'SoftwareApplication',
      '@id': absoluteUrl('/#software'),
      name: siteConfig.name,
      alternateName: [...siteConfig.alternateNames],
      url: siteConfig.url,
      description: siteConfig.shortDescription,
      applicationCategory: 'DeveloperApplication',
      applicationSubCategory: 'Web application framework',
      operatingSystem: 'Bun',
      softwareVersion: frameworkVersion,
      softwareRequirements: 'Bun runtime',
      programmingLanguage: 'TypeScript',
      license: 'https://opensource.org/license/mit',
      isAccessibleForFree: true,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      publisher: {
        '@id': absoluteUrl('/#organization'),
      },
    },
  ],
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="en"
      className="scroll-pt-24 [scrollbar-gutter:stable] has-[dialog[open]]:overflow-hidden motion-safe:scroll-smooth"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="flex min-h-dvh flex-col bg-paper font-sans text-copy antialiased selection:bg-blue-wash selection:text-blue-text dark:bg-night dark:text-night-copy dark:selection:bg-night-blue-hover dark:selection:text-night-blue-text">
        <JsonLd data={websiteJsonLd} />
        <SiteProvider>{children}</SiteProvider>
      </body>
    </html>
  );
}
