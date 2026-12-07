import { getPageImageUrl, getPageMarkdownUrl, source } from '@/lib/source';
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  PageBreadcrumb,
  ViewOptionsPopover,
} from 'fumadocs-ui/layouts/docs/page';
import { InlineTOC } from 'fumadocs-ui/components/inline-toc';
import { notFound } from 'next/navigation';
import { getMDXComponents } from '@/components/mdx';
import type { Metadata } from 'next';
import { createRelativeLink } from 'fumadocs-ui/mdx';
import { gitConfig } from '@/lib/shared';
import { JsonLd } from '@/components/JsonLd';
import { absoluteUrl, siteConfig } from '@/lib/site';

/*
 * A crawler infers hierarchy from the URL alone unless it is stated. Each
 * ancestor segment is resolved back to its own index page so the trail carries
 * the section's real title rather than a de-slugged guess, and only falls back
 * to the segment when a folder has no index page.
 */
function breadcrumbItems(slugs: readonly string[]) {
  const trail = [
    { name: 'Documentation', url: absoluteUrl('/docs') },
    ...slugs.map((segment, index) => {
      const ancestor = source.getPage(slugs.slice(0, index + 1));

      return {
        name: ancestor?.data.title ?? segment.replace(/-/g, ' '),
        url: absoluteUrl(`/docs/${slugs.slice(0, index + 1).join('/')}`),
      };
    }),
  ];

  return trail.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: item.url,
  }));
}

export default async function Page(props: PageProps<'/docs/[[...slug]]'>) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const MDX = page.data.body;
  const markdownUrl = getPageMarkdownUrl(page).url;
  const imageUrl = getPageImageUrl(page).url;
  const faq = page.data.faq;
  const toc = faq?.length
    ? [
        ...page.data.toc,
        { title: 'Frequently asked questions', url: '#faq', depth: 2 },
      ]
    : page.data.toc;
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    '@id': `${absoluteUrl(page.url)}#breadcrumb`,
    itemListElement: breadcrumbItems(page.slugs),
  };
  const faqJsonLd = faq?.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        '@id': `${absoluteUrl(page.url)}#faq`,
        inLanguage: siteConfig.language,
        mainEntity: faq.map((entry) => ({
          '@type': 'Question',
          name: entry.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: entry.answer,
          },
        })),
      }
    : undefined;
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: page.data.title,
    description: page.data.description,
    url: absoluteUrl(page.url),
    mainEntityOfPage: absoluteUrl(page.url),
    inLanguage: siteConfig.language,
    isPartOf: {
      '@id': absoluteUrl('/#website'),
    },
    author: {
      '@id': absoluteUrl('/#organization'),
    },
    publisher: {
      '@id': absoluteUrl('/#organization'),
    },
    image: absoluteUrl(imageUrl),
    isAccessibleForFree: true,
    breadcrumb: {
      '@id': `${absoluteUrl(page.url)}#breadcrumb`,
    },
    ...(page.data.keywords?.length
      ? { keywords: page.data.keywords.join(', ') }
      : {}),
    about: {
      '@id': absoluteUrl('/#software'),
    },
  };

  return (
    <DocsPage
      toc={toc}
      full={page.data.full}
      id="main-content"
      role="main"
      tabIndex={-1}
      className="min-w-0 max-w-[calc(var(--spacing-docs-reading)+2*var(--docs-gutter)+var(--docs-end-inset,0px))]! gap-3 ps-(--docs-gutter)! pe-[calc(var(--docs-gutter)+var(--docs-end-inset,0px))]! pt-4! pb-10 [--docs-gutter:--spacing(4)] focus:outline-none sm:gap-4 min-[781px]:pt-8! min-[781px]:[--docs-gutter:--spacing(6)] xl:[--docs-gutter:--spacing(8)] xl:[--docs-end-inset:--spacing(12)]"
      breadcrumb={{ enabled: false }}
      tableOfContent={{
        container: {
          role: 'navigation',
          'aria-labelledby': 'toc-title',
          className: 'top-(--fd-header-height)! hidden! h-[calc(100dvh-var(--fd-header-height))]! w-docs-outline! self-start border-l border-fd-border px-4 pt-8 min-[1201px]:flex! [&_h3]:font-mono [&_h3]:text-caption [&_h3_svg]:hidden',
        },
        list: { className: '[&_a]:text-[0.8125rem]' },
      }}
      tableOfContentPopover={{ enabled: false }}
      footer={{ className: 'mt-5 border-t border-fd-border pt-5 [&>a]:rounded-control [&>a]:bg-fd-card [&>a]:p-3 [&>a:hover]:bg-fd-accent' }}
    >
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      {faqJsonLd ? <JsonLd data={faqJsonLd} /> : null}
      <header className="grid gap-2.5 border-b border-fd-border pb-4 sm:pb-5">
        <div className="flex flex-col items-start gap-2 min-[781px]:flex-row min-[781px]:items-center min-[781px]:justify-between">
          <DocsTitle className="min-w-0 font-serif text-[2.125rem]/[1.2] font-normal tracking-[-0.02em] text-balance wrap-anywhere text-fd-primary">
            {page.data.title}
          </DocsTitle>
          <div className="flex shrink-0 flex-wrap items-center gap-1.5 [&>button]:h-8 [&>button]:rounded-control [&>button]:border-fd-border [&>button]:bg-fd-card [&>button]:px-2 [&>button]:text-xs [&>button:hover]:bg-fd-accent">
            <MarkdownCopyButton markdownUrl={markdownUrl} aria-label="Copy page as Markdown" />
            <ViewOptionsPopover
              markdownUrl={markdownUrl}
              githubUrl={`https://github.com/${gitConfig.user}/${gitConfig.repo}/blob/${gitConfig.branch}/content/docs/${page.path}`}
            />
          </div>
        </div>
        <DocsDescription className="mb-0 max-w-[60ch] text-base leading-6 text-pretty text-fd-muted-foreground">
          {page.data.description}
        </DocsDescription>
        <PageBreadcrumb role="navigation" aria-label="Breadcrumb" className="text-xs [&_a:hover]:text-fd-primary" />
      </header>
      {toc.length > 0 && (
        <InlineTOC items={toc} className={`rounded-control text-sm ${page.data.full ? '' : 'min-[1201px]:hidden'}`}>
          On this page
        </InlineTOC>
      )}
      <DocsBody className="min-w-0 text-base leading-[1.625] text-fd-foreground [&_:is(h2,h3,h4,h5,h6)[id]]:scroll-mt-0 [&_:is(h2,h3,h4)]:font-serif [&_:is(h2,h3,h4)]:leading-tight [&_:is(h2,h3,h4)]:font-normal [&_:is(h2,h3,h4)]:text-title dark:[&_:is(h2,h3,h4)]:text-night-title [&_h2]:text-2xl [&_h2[id]]:border-b [&_h2[id]]:border-fd-border [&_h2[id]]:pb-2 [&_h3]:text-[1.35rem] [&_h4]:text-lg [&_:is(h2,h3,h4)_button:focus-visible]:opacity-100 [&_a:not([data-card])]:text-fd-primary [&_a:not([data-card])]:decoration-fd-primary/20 [&_a:not([data-card]):hover]:decoration-fd-primary/80 [&_:is(table,code,pre,kbd)]:tabular-nums [&_figure.shiki]:rounded-control [&_figure.shiki]:border-fd-border [&_figure.shiki]:shadow-none [&_table]:text-sm [&_th]:bg-fd-muted [&_th]:font-mono [&_th]:text-xs [&_th]:whitespace-nowrap">
        <MDX
          components={getMDXComponents({
            // this allows you to link to other pages with relative file paths
            a: createRelativeLink(source, page),
          })}
        />
        {faq?.length ? (
          /*
           * Rendered, not just serialised. FAQ structured data is only valid
           * when it summarises content the reader can see, so the frontmatter
           * is the single source for both the markup and the JSON-LD above.
           */
          <section aria-labelledby="faq">
            <h2 id="faq">Frequently asked questions</h2>
            <dl className="grid gap-6">
              {faq.map((entry) => (
                <div key={entry.question} className="grid gap-2">
                  <dt className="font-semibold text-fd-foreground">
                    {entry.question}
                  </dt>
                  <dd className="m-0 text-fd-muted-foreground">
                    {entry.answer}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}
      </DocsBody>
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(props: PageProps<'/docs/[[...slug]]'>): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  /*
   * The root template appends "| AponiaJS". A title that already names the
   * project — "AponiaJS vs NestJS" — would repeat it, and a repeated brand
   * costs characters in a result that is already truncated, so those opt out
   * of the template instead.
   */
  const title = page.data.title.includes(siteConfig.name)
    ? { absolute: page.data.title }
    : page.data.title;

  return {
    title,
    description: page.data.description,
    /*
     * Only page-specific terms. Omitting the field inherits the sitewide list
     * from the root layout, which is the right answer for a page that has
     * nothing of its own to add — repeating one list across sixty pages says
     * nothing about any of them.
     */
    ...(page.data.keywords?.length ? { keywords: [...page.data.keywords] } : {}),
    alternates: {
      canonical: page.url,
      types: {
        'text/markdown': [
          {
            url: getPageMarkdownUrl(page).url,
            title: `${page.data.title} (Markdown)`,
          },
        ],
      },
    },
    openGraph: {
      type: 'article',
      url: page.url,
      siteName: siteConfig.name,
      title: page.data.title,
      description: page.data.description,
      images: [
        {
          url: getPageImageUrl(page).url,
          width: 1200,
          height: 630,
          alt: `${page.data.title} — AponiaJS documentation`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.data.title,
      description: page.data.description,
      images: [getPageImageUrl(page).url],
    },
  };
}
