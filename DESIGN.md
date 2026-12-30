# Design – Riddarna af Bardhe

The look of the site, written down so new pages and changes stay consistent. The site is a jousting club's: it should feel like heraldry, parchment and steel, not a generic template. What was tried and kept or dropped along the way is in `DESIGN-IDEAS.md`.

## Palette

Tokens live in `:root` in `src/index.css` (and are exposed to Tailwind through `@theme`).

| Token | Value | Use |
| --- | --- | --- |
| `--color-chrome` | `#131f36` | Dark navy: menu bar, footer, navy (velvet) sections, solid buttons, selected calendar day |
| `--color-parchment` | `#e2d1b0` | Main page background ("light" in divider names) |
| `--color-parchment-mid` | `#d5c09d` | Darker parchment for alternating sections ("dark" in divider names) |
| `--color-parchment-light` | `#f7ecd8` | Cards and panels on parchment (calendar, event card, map label) |
| `--color-tan` | `#b89973` | Warm tan; frames use it as `rgb(160 128 90)` |
| `--color-text-body` | `#2d2d2d` | Body text on parchment |
| `--color-dark` | `#242424` | Headings on parchment |
| `--color-text-muted` | `#cfd4da` | Pale blue-silver text on navy |
| brown accent | `rgb(110 82 54)` | Small labels (fact labels, weekdays, date lines), credits, icons on parchment |
| silver | `#cfd4da` → `#e9eaec` | Lines, rims and gradients on navy |

The beige/parchment background is a deliberate choice, not a default: the site is meant to look like an old document. Navy is the only blue; the older lighter blue `--color-navy` (`#1e325f`) remains only on the legacy `primary` button variant and should not be used for new work. Weekend dates in the calendar use a deep medieval red, `#8f2a22`.

## Typography

Fonts load from Google Fonts in `index.html`. `font-synthesis: none` is set, so any weight used must be loaded.

- **Cinzel**: the display face. Page titles, the site name, knight names, button labels, small uppercase labels (calendar month, facts, pager). Loaded 400–900.
- **Cormorant SC**: section and subsection headings (`.section-headline`, `.subsection-headline`). 400 and 700.
- **Libre Baskerville**: all body text, at **14px** (`0.875rem`) with **line-height 1.7**. Regular, bold and italic. Larger intro paragraphs (such as the Kalender intro) use 16px.

Headings use `text-wrap: balance` and paragraphs `text-wrap: pretty`. Mottos are set in italic within curly quotes (“…”).

## Layout

- Horizontal page padding is `--page-padding-x` (`clamp(1.5rem, 6vw, 8rem)`), through the `.page-content` class.
- **Two widths.** Section content stops at the **content width, 70rem (1120px)**, centred, while backgrounds, dividers and the hero run edge to edge. `.page-content` applies it (in `@layer components`, so a narrower Tailwind `max-w-*` on a section still wins); the first sections (`.info-box` on Hem, `.history-box > *` elsewhere), the knight page body follow the same column; the breadcrumbs sit at the page edge (`--page-padding-x`). Text that stands on its own – centred intro paragraphs, the FAQ list, Bildkällor – keeps to a **reading width of about 42rem (670px)** (`max-w-2xl`). Sections may be narrower than 70rem (such as the row of knight cards), never wider.
- Layouts with nested components are written in plain CSS (grid or flex in the route's CSS file), not Tailwind flex utilities, which proved unreliable through several wrapper layers.
- Breakpoints follow Tailwind's: 640px (phone → large phone), 768px (tablet), 1024px (desktop).
- Route-specific CSS lives next to its route (`src/routes/<page>/<page>.css`) and is imported from `src/index.css`.

## Sections, textures and dividers

**Textures.** Sections get `.paper` (a soft-light paper texture from `public/textures/paper.jpg`). Navy sections get `.paper.velvet` (velvet texture, `public/textures/velvet.jpg`). The menu bar and footer carry the same velvet layer through their own `::before`, because `.paper` would break the sticky menu bar.

**Torn dividers.** Changes of section colour use the torn-paper images in `public/torn-dividers/`, placed as standalone `<img class="section-divider paper">` elements between sections, never absolutely positioned. The neighbouring sections' padding is trimmed so the image supplies the spacing.

| File | Top → bottom | Tear |
| --- | --- | --- |
| `1-light-top-blue-bottom.png` | parchment → navy | low |
| `2-blue-top-light-bottom.png` | navy → parchment | high |
| `3-dark-top-blue-bottom.png` | parchment-mid → navy | low |
| `4-blue-top-dark-bottom.png` | navy → parchment-mid | high |
| `5-dark-top-light-bottom.png` | parchment-mid → parchment | high |
| `6-light-top-dark-bottom.png` | parchment → parchment-mid | low |

Spacing: for low tears (1, 3, 6) zero the bottom padding above and use about 1rem top padding below. For high tears (2, 4, 5) keep about 2rem bottom padding above and zero the top padding below. The `before-divider` / `after-divider` classes do this for shared section classes. The texture is applied to the divider images through the SVG filter in `src/components/PaperTexture.tsx`; keep its strength in step with `.paper::before`.

No blue section should sit directly on the footer; the last section of a page is parchment.

## Frames and shapes

- **Photo frame** (`.photo-frame`): three thin lines around a photo – a 1px ring, a gap, a faint line, another gap and the strongest line. Warm tan on parchment, silver on velvet. All photos and framed panels (calendar, event card, map) use it.
- **Arch** (`.knight-arch-frame`, `.instructor-arch-frame`): the same three lines following an arched top. Only for small portraits (knight and instructor cards), not for large images or headers.
- **Shield**: the club's shield shape (pointed base) for the Hem event shields and the logo. Corners elsewhere are square or nearly so; avoid rounded "app" cards.

## Buttons and links

Use the `Button` component (`src/components/Button.tsx`).

- `cta`: solid navy with a steel outer border and a thin inner line, for parchment backgrounds.
- `cta-light`: silver, for navy backgrounds.
- `outline-light`: near-solid navy with blur, for buttons over photos (the Hem hero).
- `.btn-cta-compact`: the small menu-bar version ("Bli medlem"), with a 4px radius. Other buttons use `--btn-radius` (6px).

Both main variants have a sliding sheen on hover and the fletched arrow, which slides a few pixels. Text links that lead on (event links, the knight pager, calendar month arrows) use the same arrow.

## Icons and ornaments

- **SVG only.** No Unicode symbols as icons (✦, ▾, ← and similar were all replaced).
- **Fletched arrow** (`src/components/icons/FletchedArrow.tsx`): an arrow with fletching, pointing right. Its `size` is the width; the height is half. Mirror it with `scale: -1 1` for "back".
- **lucide-react** for utility icons (menu, chevrons, close, the calendar's crossed swords).
- **Heading line** (`.heading-rule`): a tan hairline that fades out to the right of a left-aligned heading. Used only where two columns each start with a heading: Hitta hit and Samarbetspartners on Om oss, and the two column headings under Föreningens roller. Not on centred headings and not on Biografi.
- **Sketches** (`.sketch-bg` with `.sketch-lion`, `.sketch-breastplate`, `.sketch-gauntlet`): faint line drawings from `public/sketches/` behind a block of text, brown on parchment and silver on navy, at about 10–15% opacity. One per section at most.
- Centred flourishes under headings were tried and dropped.

## Imagery

- Originals are kept in the git-ignored `photos/<Knight>/` folders. The site uses web copies in `public/web/`: at most 1600px on the long side, JPEG quality 82, with the EXIF orientation applied.
- Coats of arms are transparent PNGs about 600px high in `public/vapen/`, shown on the navy knight banner.
- **Credit photographers.** Whenever a photo carries a watermark or credit, add it to the Bildkällor page (`src/routes/bildkallor/index.tsx`). The map credits OpenStreetMap under the map itself.
- Alt texts are in Swedish and name knights by their colours (for example "Storman Björnklo i rött och grönt").
- Only active knights get a page.
- Galleries are even grids of equal tiles. A mixed-size mosaic was tried and dropped because it crops photos; a hand-curated gallery page is a possible later project.

## Writing

- Swedish throughout. The document language is `sv`.
- No kicker labels (small uppercase words above headings).
- Spaced en dashes ( – ) as dashes.
- Copy and claims are written or approved by the club: placeholders are fine, invented details are not. A knight without a motto shows the placeholder "Lorem ipsum dolor sit amet."

## Accessibility

- Every page sets its own tab title with `usePageTitle("…")`, shown as "Om oss – Riddarna af Bardhe".
- Page content sits in `<main>`; the skip link "Hoppa till innehållet" is the first Tab stop.
- Keyboard focus: a 2px ring in `--color-chrome` on parchment, `--color-parchment-light` on the header, footer and velvet sections (set in the base layer). Never remove it without a replacement; tan is too faint for a ring (1.8:1).
- Text needs 4.5:1. The brown accent `rgb(110 82 54)` passes on parchment (4.8:1) but not on parchment-mid (4.1:1); use `rgb(90 67 48)` there.
- Alt text describes the photo in Swedish. Decorative images (dividers, sketches, logos next to the name) get `alt=""`, and so does a photo whose link already carries the name, such as the knight cards.
- Headings go in order without skipping levels; the footer column headings are h2.
