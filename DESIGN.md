---
version: alpha
name: AponiaJS — Zed layout reference
description: Implementation targets for matching the composition of Zed.dev while using AponiaJS branding, examples, and destinations.
colors:
  primary: "#1348DC"
  light:
    surface: "#F5F5F3"
    chrome: "#F4F4F2"
    copy: "#393B43"
    heading: "#000000"
    rule: "#E1E2E6"
    rule-strong: "#CBCDD3"
    accent-fill: "#E5ECF4"
    accent-copy: "#1C398E"
    popover: "#FFFFFF"
  dark:
    surface: "#101115"
    copy: "#A8ABB5"
    heading: "#FFFFFF"
    rule: "#1A1C21"
    link: "#8EC5FF"
    accent-fill: "#182232"
    accent-copy: "#DBEAFE"
  docs:
    surface: "#F7F7F2"
    chrome: "#F4F2EC"
    copy: "#4B5362"
    link: "#094ACE"
  footer:
    surface: "#0D0E11"
    copy: "#BDBFC7"
---

# AponiaJS: Zed.dev layout specification

**Match the composition before tuning the colors.** The reference opens with a centered italic headline, a pair of equally prominent demo windows, and actions in the windows’ caption strips. Rails, ruler marks, and a faint grid make the hero feel like one continuous drawing. A left-aligned sales pitch beside one demo, even with matching colors and fonts, is not a match.

## Scope and evidence

Observed in **Aside Browser on December 6, 2026**: [Zed homepage](https://zed.dev/) in Light and Dark, its command menu, the Zed feature section, the mobile navigation drawer, and the [Installation docs](https://zed.dev/docs/installation) with the mobile chapter drawer open and closed. Primary comparisons are `1440 × 900` and `390 × 844` CSS pixels. Layout measurements are browser bounding boxes; color swatches are sRGB approximations of computed colors, including compositing over the stated canvas. Grain and other visual details were judged from screenshots.

The values under **Reference** describe Zed. The rules under **Aponia** specify the intended implementation, not the current site. Reproduce the spatial hierarchy, responsive transitions, and treatment of controls. Use AponiaJS names, logos, copy, and real examples. Do not reuse Zed or Delta product art, import their website CSS, or invent a second product, customer logos, downloads, or account flows. Pricing, Releases, Blog, and Extensions are not new routes in this scope.

## Visual foundations

| Role | Typeface | Treatment |
|---|---|---|
| Homepage headline | IBM Plex Serif | Italic, centered, balanced wrapping; `clamp(2.6rem, 2rem + 2.5vw, 2.8rem)` at a `16px` root; `1.2` leading; `−0.02em` tracking. Weight `340` Light / `320` Dark. |
| Homepage section heading | IBM Plex Serif | Upright `25.6px/32px` desktop, `22.4px` minimum on small screens. Weight `390` Light / `360` Dark. |
| Walkthrough stage title | IBM Plex Serif | `20px/25px`. |
| Docs title and H2 | IBM Plex Serif | Title `34px`, weight `400`, docs link color; H2 `24px`, weight `400`, high-contrast ink. |
| Body / article prose | iA Writer Quattro | `16/24px` for site copy, `16/26px` in docs. Use comfortable line lengths, not full-width paragraphs. |
| Labels, buttons, and code | Writer for controls; Lilex for code and technical metadata | Controls `14/20px`, with tight tracking; uppercase technical labels `11px`; code `14/20px`; keycaps `11px` system mono. |

- Start with `4px` spacing steps. Use `2px` for keycap corners, `4px` for regular controls and window corners, `6px` for the command menu, and `12px` for the mobile sheet’s upper corners. The frame and divider bands are square.
- Keep light surfaces warm and near white. Dark is near black, with slightly higher contrast on control boundaries and a pale blue link accent. Keep the footer dark in both themes. Use subtle borders and compact inset/offset shadows, not fluffy cards or colored outer glows.
- The primary caption action uses the blue tint, not solid blue. The reference pairs blue with a brick-colored secondary product tint (`#F2E6E3` / `#62291F` in Light). For Aponia, keep the second caption action neutral: it is another step in the same framework, not another brand. Use translucent tints over demo surfaces; the swatches are comparison values, not opaque overlays.
- Use existing tokens in `app/global.css`. Implement styling with Tailwind utilities in the existing components. No new font, canvas effect, styling dependency, or external texture download is required.

## Homepage frame and header

**Reference.** The sticky header is `57px` including its bottom rule. Its navigation shares the content frame and has about `12–14px` of internal horizontal padding. At desktop the wordmark and navigation sit left; a low-chrome command trigger and a `32px` sign-up control sit right. Below `1024px`, the homepage header shows the wordmark and a single menu button. It is not the docs header.

| CSS viewport | Observed frame | Hero flow |
|---|---:|---|
| `390px` | `343px` inside a `375px` client area; left rail at `16px` | Stacked; `16px` between windows |
| `640–767px` | `24px` outer rails; `577px` inner width at `640px` | Stacked; `24px` between windows and `32px` pane insets |
| `768–1023px` | `680px` at `768px`, `912px` at `1023px`; left rail at `48px` in both samples | Stacked; demo media `614 × 420px` at `768px` |
| `1024–1279px` | `920px` at both endpoints | Two equal panes; media `419 × 349px` each at `1024px` |
| `1280px` and above | `1120px` at `1280`, `1440`, and `1536px`; left rail at `152.5px` at `1440px` with a `15px` scrollbar | Two equal panes; media `519 × 432px` each at `1440px` |

**Aponia.** Use Aponia’s mark in the left header slot, grouped project/resource links next to it, and the command menu and Quickstart on the right. On phones, move secondary controls into the menu. Keep the left and right frame rails continuous across every section. On wide desktop, show a second pair of quiet guide rails aligned with the outer page gutters. Full-width, `1px` horizontal rules continue out into the margins; the `14px` diagonal hatch band has denser lines inside the content frame, with small diamond nodes at the rail intersections. Align the nodes to the rail, not to inner text. Use `16px` for the phone content inset and `48px` for desktop section text. The desktop hero windows are the exception: their outer edges align with the main rails.

## Hero: headline → two windows → attached actions

```text
DESKTOP (inside the 1120px rail-to-rail frame)
┌──────────────────────────── sticky header ─────────────────────────────┐
│        ──┤   From TypeScript to a running API   ├──                   │
├──────────────────────────────┬─────────────────────────────────────────┤
│  Controller                  │              HTTP request / response    │
│  file bar and code editor    │              editable route and JSON    │
│                              │                                         │
│  title + detail [Quickstart] │        title + detail [Create project]   │
╞══════════════════════════════╧═════════════════════════════════════════╡
│                         Bun / Elysia / TypeScript                      │
└────────────────────────────────────────────────────────────────────────┘

PHONE
┌──────── AponiaJS ─────────── Menu ┐
│         Centered headline         │
├───────────────────────────────────┤
│  Controller window                │
│  title + detail                   │
│  [         Quickstart          ]  │
│  HTTP preview window              │
│  title + detail                   │
│  [       Create project        ]  │
└───────────────────────────────────┘
```

**Reference.** At `1440 × 900`, the main frame starts at `y=57`. The headline starts at `y=105`, has one `54px` line, and is the only content in its band. Hairlines with short vertical end ticks flank it on desktop. The next horizontal rule is at `y≈207`, `48px` after the headline. Media starts at `y≈241`, ends at `y≈673`, and joins a `72px` in-window caption with a `32px` action on the right. A centered vertical seam splits the two panes, with `40px` of space on **each** side of it. The hero divider starts at `y≈778`.

At `390 × 844`, the headline still starts at `y=105` and uses two `49.92px` lines; the side rules disappear. The headline band ends at `y≈253`. The first window starts at `y≈279`, has `309 × 280px` of demo media, then its caption and full-width `32px` action. The second window begins at `y≈707`. There is no text-and-button block between the headline and the first demo.

**Aponia.** Split the current `LandingHero` workbench into two complete sibling windows. Use the controller sample left/top, with compact file chrome and readable code. Use the editable greeting request and JSON result right/bottom, with an explicit simulated preview label. Keep Run in the demo and keep the two navigation actions in the attached caption bars. Put explanatory copy in those captions and move version metadata out of the headline band. On desktop, both windows start at the same y-coordinate and their caption baselines align. On phones, drop the center seam, stack the windows in the same order, and stack each action below its caption copy. Preserve the editable name, response announcement, and keyboard-scrollable code. Keep any scroll inside the code pane, not on the page.

Behind the hero, build the drafting-paper effect from a faint square grid, short ruler ticks beside the outer edges of the windows, and the thin crosshair rules. Use a restrained gradient: in Light, a very pale blue tint into cream into transparent; in Dark, use a barely visible charcoal wash rather than a blue spotlight. Grid and ticks should nearly disappear at a glance, and must not cross demo text or receive pointer events. Fine geometry matters more than reproducing Zed’s grain shader.

## Sections after the hero

Zed goes from the hero to a short centered proof band, then to larger product feature blocks, an ecosystem/catalog area, editorial cards, and a closing call to action. Respect that rhythm without adding unsupported pages or claims.

| Order | Aponia content | Reference treatment |
|---|---|---|
| `#top` | Controller and HTTP preview | Two-window hero above |
| Runtime strip | Bun, Elysia, and TypeScript facts | Centered, shallow proof band between hatch dividers. No customer-logo marquee. |
| `#how-it-work` | Startup dependency resolution, HTTP routing, optional native Elysia access | “How it works” guide with three numbered stages |
| `#index` | Getting started, core concepts, comparisons, and source | Compact, square-edged resource cells in a ruled grid, not detached rounded cards |
| `#numbers` | Archived benchmark with version and methodology | Quiet editorial reading block; don't promote historical results as current performance |
| `#start`, then footer | Existing create command and docs link; project navigation | Centered closing title, small controls, dark grouped footer |

### Feature section

**Reference.** The featured Zed section has a left-aligned intro inset `48px`, with actions opposite it on desktop. A rule separates intro and demo. At `1440px`, the feature rail is `466.7px` wide and the outer demo track is `652.3px` (`5:7`); the inner panel is about `620 × 349px` after `16px` insets. The selected row expands *in place* to fill the space above the inactive `44–45px` rows. Its title, description, and contextual link are in that expanded row. At `768–1023px`, stack the tabs and panel; below `768px`, Zed swaps the tablist for horizontal cards and slide controls.

**Aponia.** Keep the **How it works** guide at `#how-it-work`, with `#principles` as a legacy anchor to the same section. Link to Quickstart from the introduction. Show all three numbered stages in a ruled list. Place each phase and title beside its explanation on desktop and above it on phones. Keep each explanation and docs link visible, with a keyboard-accessible disclosure for its TypeScript example. Exclude feature tabs, carousels, graph views, 3D models, and decorative motion.

1. **At startup.** `AppModule` imports `GreetingModule`. Aponia validates the module declarations, creates the singleton `GreetingService`, and injects it into `GreetingController` before Bun starts listening. [Explore the module system](/docs/essentials/modules).
2. **Per request.** A `GET /greetings/:name` request reaches the controller, which reads the name from the URL and calls its injected service. Elysia sends the result as JSON. [Read the first-route guide](/docs/getting-started/first-route).
3. **Optional native Elysia access.** Use `AponiaFactory.createNative` with `configureNative` to add a `/health` route alongside the decorated greeting route on the same Elysia app. [See native Elysia access](/docs/elysia/native-access).

### Menus and focus

- **Command menu:** `576px` wide at desktop, centered `64px` from the top, `6px` corner radius, and `400px` maximum for the grouped list. Use a quiet border, soft shadow, and dim/blur behind the menu. On desktop the compact trigger shows a keyboard hint (`⌘⇧P` on macOS); preserve the existing supported shortcut. Open into the search field, support Up/Down and Enter, and return focus on Escape. Use an appropriate narrow-screen cap.
- **Marketing drawer:** Full client width, bottom anchored, `12px` top corners. Use section rules between groups, a full-width theme control, and a clearly labeled Close control at the bottom. Keep search accessible here on phones. Preserve Escape, focus return, and dismissal on navigation.
- Keep Light, Dark, and System choices. Typical transitions are `150ms` for utilities, `200ms` for the palette, `450ms` for the drawer; don't require motion to understand state. Honor reduced motion and use a visible `3px` keyboard outline with a `2px` offset. Keep inactive controls and low-contrast decorative rules distinct from text and focus indicators.

## Docs: separate reading shell

**Reference.** The Installation page has a `53px` sticky header at `781px` and above, and `61px` at `780px` and below. On desktop the mark is left, search is centered, and theme and the small primary action are right-aligned. A `280px` chapter tree occupies the left rail below the header. The article is capped at `690px`; a `200px` sticky outline is visible above `1200px`. At `1440px`, the article begins at `x≈390, y=85`. The light Installation page uses the docs paper and chrome tokens above. The desktop title is blue, has a compact copy button at the far right, and uses the same `34px` type size at `390px`.

At `390px`, the header shows the mark, chapter toggle, search, and theme. The article H1 starts around `x=16, y=77`, copy moves below it, and there is no full-width sticky outline strip between header and title. The left chapter drawer overlays the article, rather than pushing it. The outline is hidden; on desktop the outline and chapter tree are separate from the article scroll. Article headings use fine rules and code examples use thin, mostly square frames.

**Aponia.** Retain Fumadocs routing, indexed search, chapter groups, article copy and open actions, and deep links. Match the slot alignment: center desktop search, place the `280px` tree below the header, use the `690px` reading measure, and display the `200px` outline only above `1200px`. On phones, put the chapter button by the mark; put any article outline disclosure within the article, not in an always-on bar above the title. Put page tools inline with the title at desktop and directly beneath it on phones. Keep code and comparison overflow inside their own regions. Use the docs palette only within the docs shell; don't make docs look like the marketing hero.

## Acceptance checks for the next implementation

- Compare `1440 × 900` and `390 × 844` screenshots with the live reference in both themes. Take them at the top after fonts load; record `clientWidth` so scrollbar differences aren't mistaken for layout drift.
- **Desktop hero:** centered italic headline with no above-demo CTA; two equal windows about `520px` wide, divided by a seam with `40px` of space on either side. Both caption actions are below the media inside their own windows. Aim for the title, media top, and hero divider to land near `y=105`, `y=241`, and `y=778` respectively with a one-line title.
- **Phone hero:** headline centered and balanced; first pane is controller, then caption and full-width action, then HTTP pane. At `390px`, target the first media top near `y=279` and `280px` media height, allowing copy to wrap. At `320px`, the Run button and name input are visible and usable, and only the code panel may scroll horizontally.
- **Frame and sections:** test `640`, `768`, `1024`, and `1280px` for stack-to-split behavior, consistent rails, and the unbroken sequence from hero through proof band, walkthrough, resources, and close.
- **How it works:** on desktop and phones, all three numbered explanations and docs links remain visible in reading order. Verify each TypeScript example opens independently by keyboard and both `#how-it-work` and `#principles` land on the guide.
- **Docs:** test `780/781px` for the drawer and `1200/1201px` for the outline. Verify readable article width, anchored headings clearing the sticky header, search navigation, copy controls, and Escape/focus return. Use the existing layout and Tailwind tokens before adding anything new.
