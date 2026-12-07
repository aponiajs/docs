# AponiaJS documentation site

Source for the AponiaJS website: the landing page and the documentation set. Built with Next.js and fumadocs, rendered as a
static export, deployed to Vercel.

## Stack

| Piece | Choice |
| --- | --- |
| Framework | Next.js 16, App Router, `output: 'export'` |
| Content | fumadocs-mdx, MDX under `content/docs` |
| Styling | Tailwind CSS v4 with tokens declared in `@theme` |
| Runtime | Bun |
| Hosting | Vercel (`vercel.json`) |

## Getting started

```bash
bun install
bun run dev
```

The site runs at `http://localhost:3000`. Set `NEXT_PUBLIC_SITE_URL` before a
production build so canonical URLs, the sitemap, and the LLM discovery files
resolve against the real origin.

```bash
NEXT_PUBLIC_SITE_URL=https://aponiajs.dev bun run build
bun run start
```

## Commands

| Command | Purpose |
| --- | --- |
| `bun run dev` | Development server |
| `bun run build` | Static export into `out/` |
| `bun run start` | Serve the `out/` static export locally |
| `bun run lint` | oxlint |
| `bun run types:check` | route typegen, fumadocs codegen, `tsc --noEmit` |
| `bun run docs:check` | Documentation integrity: pages, navigation, links |
| `bun run seo:check` | Canonical URLs, OG and Twitter tags, robots, sitemap, llms files |
| `bun run deploy` | Build, verify SEO output, publish to Vercel |

Run `lint`, `types:check`, `docs:check`, and `seo:check` before opening a pull
request. `seo:check` reads the built `out/` directory, so build first.

## Routes

| Route | Source | Notes |
| --- | --- | --- |
| `/` | `app/(home)` | Landing page with framework demos, benchmarks, and quickstart |
| `/docs/*` | `content/docs` | Documentation, generated from MDX |
| `/research.md` | `public` | Technical report on framework overhead, served as a static asset |
| `/llms.txt`, `/llms-full.txt` | `app/llms*` | Plain-text discovery for AI tools |

## Design system

The site uses the technical publication style in [DESIGN.md](./DESIGN.md)
with AponiaJS branding, warm Light surfaces, slate Dark surfaces, and a blue accent.
IBM Plex Serif sets headings, iA Writer Quattro sets prose and controls, and
Lilex sets code and technical labels. Font licenses are in `public/fonts/`.

Shared tokens live in `app/global.css`. Components consume them through
Tailwind utilities such as `bg-paper`, `border-rule`, `font-serif`, and
`dark:bg-night`. The documentation also uses Fumadocs theme variables.

## Repository layout

```
app/            routes, layouts, metadata, route handlers
components/     landing sections, navigation, shared brand mark
content/docs/   documentation MDX and navigation manifests
lib/            site config, source adapter, shared helpers
public/         fonts, brand mark, headers, the full report
scripts/        documentation and SEO verification
```

## Contributing

Documentation and site changes follow [CONTRIBUTING.md](./CONTRIBUTING.md).

## Legal independence

**AponiaJS is an independent open-source project. It is not affiliated with,
endorsed by, or sponsored by HoYoverse or ElysiaJS.**

HoYoverse, Honkai Impact 3rd, Aponia, Elysia, ElysiaJS, and all associated
names, characters, trademarks, and logos remain the property of their
respective rights holders. References, compatibility, or package dependencies
do not imply an official relationship, partnership, sponsorship, or
endorsement.
