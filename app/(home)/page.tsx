import { LandingHero } from '@/components/landing/LandingHero';
import { StackAdaptersBand } from '@/components/landing/StackAdaptersBand';
import { LandingPrinciples } from '@/components/landing/LandingPrinciples';
import { LandingNumbers } from '@/components/landing/LandingNumbers';
import { LandingIndex } from '@/components/landing/LandingIndex';
import { LandingStart } from '@/components/landing/LandingStart';
import { FrameDivider } from '@/components/landing/FrameDivider';
import { frame, outerGuides, rails } from '@/lib/ui';
import { JsonLd } from '@/components/JsonLd';
import { absoluteUrl, siteConfig } from '@/lib/site';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Modular TypeScript for Bun',
  description:
    'Decorated controllers register as routes on a single server instance. Providers resolve at startup, not per request. Modules, validation, and CLI schematics included.',
  /*
   * A nested `openGraph` replaces the root object rather than merging into it,
   * so the image has to be repeated here or the page ships without one.
   */
  openGraph: {
    type: 'website',
    url: '/',
    siteName: siteConfig.name,
    locale: siteConfig.locale,
    title: 'AponiaJS | Modular TypeScript framework for Bun',
    description:
      'Modules, controllers, decorators, and constructor injection on Bun. Providers resolve at startup, not per request.',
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
    title: 'AponiaJS | Modular TypeScript framework for Bun',
    description:
      'Modules, controllers, decorators, and constructor injection on Bun.',
    images: [siteConfig.socialImage],
  },
  alternates: {
    canonical: '/',
    types: {
      'text/plain': [
        {
          url: '/llms.txt',
          title: 'AponiaJS documentation index for LLMs',
        },
        {
          url: '/llms-full.txt',
          title: 'Complete AponiaJS documentation for LLMs',
        },
      ],
    },
  },
};

/*
 * The application entity itself is declared once in the root layout under
 * `/#software`, so this node describes the source code and points at it rather
 * than restating it under the same identifier.
 */
const softwareJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareSourceCode',
  '@id': absoluteUrl('/#source-code'),
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.url,
  codeRepository: siteConfig.repository,
  programmingLanguage: {
    '@type': 'ComputerLanguage',
    name: 'TypeScript',
  },
  runtimePlatform: 'Bun',
  applicationCategory: 'DeveloperApplication',
  keywords: siteConfig.keywords.join(', '),
  license: 'https://opensource.org/license/mit',
  isAccessibleForFree: true,
  operatingSystem: 'Bun',
  targetProduct: {
    '@id': absoluteUrl('/#software'),
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={softwareJsonLd} />
      <main id="main-content" tabIndex={-1} className={`${rails} relative focus:outline-none`}>
        <span aria-hidden="true" className={`${outerGuides} text-rule dark:text-night-rule`} />
        <div className={`${frame} border-x border-rule dark:border-night-rule`}>
          <LandingHero />
          <FrameDivider />
          <StackAdaptersBand />
          <FrameDivider />
          <LandingPrinciples />
          <FrameDivider />
          <LandingIndex />
          <FrameDivider />
          <LandingNumbers />
          <FrameDivider />
          <LandingStart />
        </div>
      </main>
    </>
  );
}
