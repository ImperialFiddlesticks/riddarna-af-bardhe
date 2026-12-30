# Design ideas

Ideas to try one at a time, based on the inspiration images. For each: build it, look at it in the browser, then mark it **Keep** or **Drop** (and why) so we don't revisit it.

Status: `[ ]` not tried · `[~]` trying now · `[x]` kept · `[-]` dropped

Colour scheme ground rules (decided):
- Bardhe colours are **blue / silver / black**. No gold — silver is the "metal".
- Parchment is the warm contrast colour.

Guard rails (from the Impeccable anti-slop rules, github.com/pbakaus/impeccable):
- No small caps label ("kicker") above headings. Impeccable bans it outright.
- No Unicode characters or emoji used as icons (→ ⚔ ✦ ▾). Use real SVG icons in one consistent style.
- No gradient text. Use weight or size for emphasis.
- No rows of identical icon + heading + text cards as page structure.
- Write Swedish dashes as en dashes with spaces ( – ), not em dashes (—).
- More space above a heading than below it.
- Ask before replacing factual copy or adding claims.

---

## 1. Buttons and calls to action

- [x] **1a. New main button styles.** Add two variants to `src/components/Button.tsx` and keep the existing ones:
  - `cta`: solid dark navy (`#131f36`) with silver text, for parchment backgrounds.
  - `cta-light`: silver metallic gradient (same as the header logo text) with navy text, for navy backgrounds.
  - Slightly bigger than today's buttons, with an SVG arrow icon (not a Unicode → or ⚔) that slides on hover.
  - _Result:_ v1 (rounded pill, simple silver gradient) felt off. v2: near-square (2px corners) like the gallery inspiration, Cinzel text, thin inner frame line, multi-band steel gradient with a soft glow. Kept (v3): 6px corners (`--btn-radius`), Cinzel at weight 500, double border, steel gradient with darker top/bottom and a narrow light band behind the text.
- [x] **1b. One main button per section.** Switch the most important button in each section to the new style; everything else stays outlined. Candidates: "Bli medlem" (Föreningen), "Kontakta oss" (Evenemang sections), "Se kommande datum" (Tornerspel).
  - _Result:_ Kept 2026-12-25. All page buttons now use cta / cta-light / outline-light. Toned down the silver hover glow and gave the navy button a steel-grey outer border.
- [x] **1c. "Bli medlem" in the menu bar.** A small silver button at the right of the sticky menu (`src/components/Header.tsx`), so it's always one click away. Needs a decision on where it points until the Bli Medlem page exists (see LAUNCH-CHECKLIST).
  - _Result:_ Built 2026-12-25: compact silver button (no arrow) at the right of the menu bar on large screens; on phones/tablets a navy button at the bottom of the dropdown menu. Points to Föreningen#medlemskap for now. Kept 2026-12-25 for now; may revisit later.
- [x] **1d. Shine on hover.** A light sweep across the silver button on hover, like light catching armour. Try it on top of 1a.
  - _Result:_ Built together with 1a v2; kept for now.

## 2. Header and footer colour

- [x] **2a. Make the colour switchable.** Put the header/footer blue in one CSS variable so it can be flipped between `#1e325f` (today, lighter) and `#131f36` (same as the dark sections) by changing one line.
  - _Result:_ Done 2026-12-25: `--color-chrome` in `src/index.css` (menu bar via `bg-chrome`, footer). `--color-navy` is unchanged, since blog text, card borders and the calendar also use it.
- [x] **2b. Compare the options** on a few pages and pick one:
  1. Same dark blue everywhere (recommended).
  2. Keep the lighter header, make the footer dark.
  3. Keep both lighter, with a thin silver line marking them as a frame.
  - _Result:_ Kept option 1 (dark blue `#131f36` everywhere), plus a thin steel line and soft shadow under the menu bar so it stays separate from dark sections.
- [x] **2c. Bigger footer with a torn edge.** A torn divider on top (only lines up if the footer is `#131f36`, or with a new lighter-blue divider image), logo centred, link columns: Föreningen · Evenemang · Kontakt · Följ oss.
  - _Result:_ Built 2026-12-25: straight top with steel line + upward shadow (a torn top edge was tried and rejected: didn't like it at all), logo + name centred (links home), columns Utforska / Hitta hit / Följ oss, copyright line.

## 3. Header photo

- [x] **3a. Dark overlay on the header photo.** A gradient wash over the photo so the title stands out and the low-resolution image looks less soft. Keep it light enough that the photo still reads (Impeccable flags near-opaque washes that bury the image).
  - _Result:_ Kept 2026-12-25. A semi-transparent overlay made the photo grey, so the photo itself is darkened with a filter (brightness 0.8, saturate 1.12, contrast 1.06) plus a black vignette. Also: much darker wide text-shadow behind the title, and titles moved lower on every page so the rider's face shows.
- [x] **3b. Path line on subpages.** Small "Hem / Evenemang" line under the page title, linking back.
  - _Result:_ Kept 2026-12-25: moved out of the header to the top left of the first section (zero-height layer, no layout change), dark grey like the headlines, grows on hover instead of underline.
- [-] **3c. Decorative font for page titles only.** Try these Google Fonts on the header title, body text unchanged: Grenze Gotisch, UnifrakturMaguntia, IM Fell English SC, Pirata One.
  - _Result:_ Dropped 2026-12-25. Tried all four on the Hem title (and Pirata One with the silver gradient in the menu bar); Cinzel is cleaner and more modern.
- [ ] **3d. Sharper header photo.** Replace `public/header-files/header-clean.jpg` with a photo at least 1920px wide (ideally 2560px+), same filename.
  - _Result:_

## 4. Small details across the site

- [-] **4a. Small labels above section headings.** A tiny icon and short caps word above big headings, e.g. "✦ FÖRENINGEN" above "Vår Historia".
  - _Result:_ Dropped before trying. Impeccable bans kickers above headings as an AI-template tell.
- [x] **4b. Paper texture.** A very faint grain on the parchment and navy sections so the torn edges feel like real paper.
  - _Result:_ Generated grain (SVG noise) tried 2026-12-25 and removed again: it never looked like paper. Tried and rejected: far too faint (v1); fine single-pixel grain looked pixelly and made the divider read as a flat printed image; soft sideways-stretched grain looked worse; texture on sections but not dividers left the dividers as smooth bands; large soft mottling stopped in straight lines at every section/divider edge. Medium grain size and strength also looked bad.
  - Kept 2026-12-25: a real texture image. `public/textures/paper.jpg` is a neutral grey seamless tile made from `pastel-yellow-vignette-concrete-textured-background.jpg` (vignette and colour removed, 1300px, 390 KB). Sections: `.paper::before` layer in `src/index.css`; dividers: SVG filter in `src/components/PaperTexture.tsx`. Both soft-light at strength 0.75 (raised from 0.6).
  - Rolled out to all pages. Navy sections get a velvet texture instead (`public/textures/velvet.jpg`, from `bronze-pattern-background.jpg`, class `paper velvet`, size 600px, strength 0.2); the divider filter picks paper for light areas and velvet for dark areas by brightness. Credits on the new Bildkällor page (`/bildkallor`, linked from the footer).
- [x] **4c. More sketch backgrounds.** Large, faint sketches behind some sections (e.g. castle behind Kontakt, horse behind Instruktörer). Check `public/sketchy-pack-medieval-elements.png` first.
  - _Result:_ Kept 2026-12-25: dagger cut from the sketch pack as silver lines only (`public/sketches/dagger-silver.png`), behind the Tornerspel text on Evenemang (`.sketch-bg .sketch-dagger` in `src/index.css`, opacity 0.1). Gauntlet in brown lines behind the contact people on Kontakt (`gauntlet-brown.png`, opacity 0.15, made smaller after first look). Breastplate in brown lines behind Föreningens roller on Föreningen (`breastplate-brown.png`, opacity 0.15). Crown in brown lines behind the Bröllop text on Evenemang (`crown-brown.png`, opacity 0.15), from the second sheet `heraldic-symbols-set-black-doodle-sketch.png` (macrovector, credited on Bildkällor). From the same sheet: long sword in brown behind Riddaruppvisningar on Evenemang (`sword-brown.png`, opacity 0.15) and rampant lion in silver on the right of Hitta hit on Om oss (`lion-silver.png`, opacity 0.1). Already in use from the same pack: helmet on Hem, shield with laurel on Evenemang (Vad vi erbjuder). The pack is from Freepik and needs a credit on Bildkällor.

## 5. New sections

- [x] **5a. "Vill du rida? / Vill du titta?" on Hem.** Two columns with a knight sketch between: membership (→ Föreningen) and watching a tornerspel (→ Kalender).
  - _Result:_ Kept 2026-12-26 (text approved): light parchment section after the Evenemang shields on Hem (divider 5), helmet sketch from the heraldic sheet between the columns (hidden on phones), navy buttons Bli medlem → Föreningen#medlemskap and Se kalendern → Kalender. Buttons pinned to the bottom left of each column so they line up; helmet nudged 18px left.
- [x] **5b. "Nästa evenemang" spotlight on Hem.** One featured card for the next upcoming event, filled automatically from `src/data/events.ts`.
  - _Result:_ Kept 2026-12-26 (tried the same day): navy band between the intro and the Evenemang shields on Hem (dividers 1 and 4). Shows the next event that has not ended (title, date in Swedish, place, description, framed like the buttons) from `getNextEvent()` in `src/data/events.ts`, or "Nya datum kommer snart – håll utkik i kalendern." when there is none (true right now: all events are in 2026). Silver Se kalendern button. Removed the two English test events (Knight Training, Spring Tournament).
- [x] **5c. FAQ accordion on Föreningen.** "Vanliga frågor" using the shadcn Accordion: Behöver jag egen häst? Vad kostar medlemskap? Finns det en åldersgräns? Vad behöver jag för utrustning? Kan jag vara med utan att rida?
  - _Result:_ Kept 2026-12-26 (tried the same day): "Vanliga frågor" as its own light section after Föreningens roller (Styrelsen moved to dark, Galleri to light, dividers 5/6/5), Radix accordion in `src/components/FaqList.tsx`, several can be open at once. Four questions with answers drawn from text already on the site; age limit left out until the answer is known.
- [-] **5d. Band with selling points.** Ingen egen häst krävs · Plats för alla · Sedan 2012 · Bålsta. Not as a row of identical icon cards (Impeccable flags that); try it as one line of text, or worked into 5a.
  - _Result:_ Dropped 2026-12-26: tried as a line of small capitals between thin double rules under the Hem header photo, with diamonds between the points; did not like it. The points are already covered by the Föreningen intro and Vill du rida/titta.

## 6. Photos and portraits

- [x] **6a. Arched photo frames for instructors.** Arch-topped frames for the instructor photos once they exist (`.instructor-photo` in `om-oss.css`).
  - _Result:_ Done for now 2026-12-28 (Sandra still needs a photo): Rickard uses the Storman Åhl photo, Camilla the Riddaren af Apalle photo, Sandra keeps the initials placeholder. All three in arch-topped frames with the three tan lines (`.instructor-arch-frame`, shares the rules with the knight arches).
- [-] **6b. Handwritten-style names on knight cards.** A script font for the knight names under their portraits.
  - _Result:_ Dropped 2026-12-26: compared six script/medieval fonts, tried Grenze Gotisch and MedievalSharp on the knight cards; a fourth typeface felt out of place, so the names stay in Cormorant SC.
- [x] **6c. Pointed shield shape.** Try a classic pointed heraldic shield instead of the rounded-bottom shape on the Hem event photos (needs a cut-out shape, not border-radius).
  - _Result:_ Kept 2026-12-26 (tried the same day): Hem shields cut out with an SVG mask (flat top, straight sides to 58%, curving to a point), shadow moved to a wrapper as drop-shadow.
- [x] **6d. Smaller image files.** Make ~600px-wide copies of `deonda.jpg` and `degoda.jpg` (about 5 MB each today) for the Hem shields and Evenemang photos; keep the originals.
  - _Result:_ Done 2026-12-25 for all 18 photos over ~300 KB: copies in `public/web/` (max 1600px long edge, JPEG quality 82, phone rotation applied), originals kept. About 37 MB down to 6 MB. Transparent PNGs (sketches) left as they are.

## 7. Spacing leftovers

- [x] **7a. Less space under the header on Evenemang.** Same as was done on Om oss (100px → 60px above the intro box).
  - _Result:_ Done 2026-12-26: Evenemang now 60px like Om oss; the modifier is renamed `history-box-tight` (in `om-oss.css`) and used on both pages.

## 8. From the Impeccable rules (fixes to the current site)

- [x] **8a. Swedish dashes.** Replace em dashes (—) in the copy with Swedish tankstreck: en dash with spaces ( – ). Evenemang has 11, which is over Impeccable's limit of 8 per page; Om oss 4, Hem 3, Kalender 1.
  - _Result:_ Done 2026-12-25. All 24 em dashes (also 5 on Föreningen) replaced with spaced en dashes; none left in `src/`.
- [x] **8b. Even line breaks.** Add `text-wrap: balance` on headings and `text-wrap: pretty` on paragraphs, so headings don't wrap with one word alone and paragraphs don't end on a single word.
  - _Result:_ Done 2026-12-25, in the `@layer base` block of `src/index.css` (also covers `.section-headline`, `.subsection-headline` and `li`).
- [x] **8c. Heading structure.** Om oss has three `h1`s (page title, "Riddare", "Hästar"); the sections should be `h2`. The Hem cards use shadcn `CardTitle`, which isn't a real heading, so screen readers miss "Föreningen" and "Tornerspel".
  - _Result:_ Done 2026-12-26: Om oss "Riddare" and "Hästar" h1 → h2; shadcn CardTitle (a div) replaced by real headings: Hem Föreningen/Tornerspel and Om oss Vår Historia h2, knight/horse card names and Kalender event cards h3, knight page title h1. Each page now has one h1 (the header title, or the knight name).
- [x] **8d. Heading spacing.** Check that every heading has more space above it than below it.
  - _Result:_ Checked 2026-12-26: every heading already has more space above it than below (section padding, grid gaps or margins above; mb-2 to mb-8 below). No changes needed.
- [x] **8e. Grey text on navy.** `text-text-muted` (#cfcfcf) is a neutral grey on the navy sections. Impeccable suggests tinting it towards the background (a pale blue-silver), which also fits the silver theme. *Done: #cfcfcf → #cfd4da everywhere; body text on parchment unified to text-body (#2d2d2d).*
  - _Result:_
- [x] **8f. Unicode ornaments.** Replace ✦ (knight and horse cards, instructor specialties), ▾ (menu) and ← (blog) with SVG icons, or remove them.
  - _Result:_ Done 2026-12-26: all ✦ removed (knight cards, horse cards, instructor specialties; knight names enlarged to text-xl); phone menu button is a hamburger icon (lucide Menu, aria-label "Meny") instead of "Meny ▾"; blog back links use a lucide ArrowLeft instead of ←; the ⚔️ emoji on calendar event days is a lucide Swords icon.
- [x] **8g. Silver gradient text in the menu bar.** The "Riddarna af Bardhe" wordmark uses gradient text, which Impeccable flags. It's a deliberate silver logo effect, so either keep it as a conscious exception or replace it with an image of the logo text. *Kept: the silver gradient feels knightly.*
  - _Result:_ Kept as a deliberate exception: it's the logo effect. Also used on the footer wordmark (`.silver-text`).
- [x] **8h. Body font.** Body text falls back to the browser's default `system-ui` font (from the Vite template in `index.css`). Choose a real body font that suits Cinzel and Cormorant SC, e.g. Libre Baskerville (already used once) or EB Garamond. *Done: Libre Baskerville (400, 700, italic) at 14px with line-height 1.7, compared against EB Garamond on Om oss and a knight page.*
  - _Result:_
- [x] **8i. Write DESIGN.md.** Record the palette (blue/silver/black, parchment), fonts, torn dividers and shield shape. Impeccable flags beige backgrounds as an AI default, but here parchment is a deliberate choice; writing it down makes that explicit, and lets the detector check colours and fonts against it.
  - _Result:_ Done (2026-12-30): DESIGN.md covers the palette, fonts, layout, textures and torn dividers, frames and shapes, buttons, icons and ornaments, imagery and writing rules.
- [ ] **8j. Copy I wrote.** The Hem shield descriptions and "Upplev medeltiden med Riddarna af Bardhe" were written by me, not you. Check that you're happy with them.
  - _Result:_

## 9. From the gallery-style inspiration (Baroque arch page)

Translate its gold to silver; use at most one or two ornamental elements per page.

- [x] **9a. Two buttons in the Hem header photo.** Filled silver "Bli medlem" plus outlined "Se kalendern", under the title. Builds on 1a.
  - _Result:_ Built 2026-12-25. Good to see the buttons in place, but not sure they belong in the header; may move them later. Kept 2026-12-25 for now; may revisit later.
- [x] **9b. Subtitle under page titles.** *Drop (2026-12-30): not wanted.* A short italic line under the header title (e.g. "Tornerspel i Bålsta sedan 2012"), with thin silver lines on each side.
  - _Result:_
- [x] **9c. Thin silver ornamental lines (SVG).** A small centred flourish between some sections, and/or a line running from a heading to the edge. Could replace the Unicode ✦ ornaments (8f).
  - _Result:_ 2026-12-30: centred SVG flourish under headings tried and dropped. The heading line (`.heading-rule` in index.css: a tan hairline fading out to the right of a left-aligned heading) is kept on Hitta hit and Samarbetspartners (Om oss) and on the two column headings under Föreningens roller (Föreningen); tried on Biografi and dropped.
- [x] **9d. Photo grid in different sizes.** One large photo with two stacked beside it, titles on the photos (with a dark gradient behind the text so it stays readable). Candidate for the Galleri on Föreningen, or as an alternative layout for the Evenemang shields on Hem.
  - _Result:_ Drop for now (2026-12-30): an automatic mosaic (one large + two stacked, alternating) was tried on the Föreningen gallery, but it stretches and crops some photos. It would need a static, curated layout with each photo placed by hand. Later: a separate gallery page with sections, then a curated layout can be considered there.
- [x] **9e. Thin double-line silver frames around photos.** An outer line plus an inner line, like engraved armour trim.
  - _Result:_ Kept 2026-12-26 (tried the same day): `.photo-frame` on all content photos (Hem, Evenemang, Föreningen incl. gallery, Om oss, knight page and gallery): three lines outside the photo, styled after the Nästa evenemang card: a line right around the photo (1px ring from a background layer), 3px gap, faint line (border), 4px gap, strongest line (outline); no drop shadow. Parchment: warm tan lines (close to the paper, like silver on blue), gaps 2px and 3px. Blue: silver, gaps 2px and 4px. Klubbmästerskap placeholder framed too (tan fill); Klubbmästerskap and Bröllop sections got 12px bottom padding above their dividers. `.history-box.before-divider` got 12px bottom padding so the divider no longer covers the bottom lines. (Earlier tries: second line inside the photo; lines tight against the photo.) Also on the Hem shields (three SVG outlines of the shield shape) and the arched knight cards on Om oss (border, navy+silver box-shadow rings, outline). Not on instructor photos.
- [x] **9f. Arched frame.** Keep the arch for small things (instructor portraits, see 6a), not the torn-edge header.
  - _Result:_ Done (2026-12-30): the arch is used for the instructor portraits only (6a).

## 10. Later

- [x] **10a. Double silver border on the menu bar, footer and photos.** Same double-line look as the main buttons: an outer line plus a thin inner line. On the menu bar and footer it would replace the single steel line added in 2b. Around photos it overlaps with 9e (thin double-line frames), so try them together.
  - _Result:_ Drop (2026-12-30): an inner thin line 3px inside the menu bar and footer edge was tried; not needed, the single steel line stays. Photos already have the three-line frames (9e).

## 11. Fix up

- [x] **11a. Calendar styling.** The Kalender page (`src/routes/kalender/`). Known so far: `kalender.css` hard-codes the lighter blue `#1e325f` in four places, which now differs from the dark blue menu bar and footer; the event cards use the old rounded, bordered look.
  - Goal: make the whole calendar fit the overall theme (palette, fonts, buttons, torn-paper feel), not just fix colours.
  - _Result:_ Calendar and event card in square tan three-line frames on light parchment. Month and weekdays in Cinzel, day numbers in the body font. Fletched arrows change the month. Event days are tinted with a small swords mark, and the selected day is dark navy. The event card matches the site, and the page opens on the next upcoming event instead of today.
- [x] **11b. "Hitta hit" section(s).** The bottom section of Om oss (address, map button, Föreningen button, Samarbetspartners). Known so far: the lone "Föreningen" button sits between the two blocks without a heading or context, and the section now runs straight into the footer in the same dark blue.
  - Goal: it looks bland; try a new layout, perhaps with a map of Apalle gård (e.g. an embedded map next to the address, or a styled static map image that links to Google Maps).
  - _Result:_ Partly 2026-12-26: section switched from blue to dark parchment (divider 6, navy buttons, lion tinted brown) so no blue section sits on the footer. Layout still to do. Done 2026-12-30: a static OpenStreetMap banner (public/web/karta-apalle.jpg, tinted sepia, navy pin, links to Google Maps) across the top, with Hitta hit + Föreningen button and Samarbetspartners in two columns below; the Visa på karta button removed. Phones: address, map (cropped 4:3), partners.

- [x] **11c. Knight detail pages.** The pages at `/riddare/<id>` still have the old look (a card on a plain background, no header photo or torn dividers). Bring them in line with the rest of the site. *Done: "banner herald" layout (navy banner with coat of arms, name and motto; parchment with portrait, facts and bio; gallery; Föregående/Nästa).*
  - _Result:_
- [x] **11d. Open pages at the top.** Clicking a page in the menu bar sometimes lands in the middle or at the bottom of the new page; it should always start at the top (links to a section, like Bli medlem → #medlemskap, should still jump to that section). *Done: turned on the router's scrollRestoration in main.tsx (without it the router never reset the scroll); hash links still jump to their section.*
  - _Result:_
- [x] **11e. Border radius on the menu bar button.** The "Bli medlem" button in the menu bar has the wrong corner rounding compared with the other buttons. *Done: 4px instead of 6px on the compact button.*
  - _Result:_

## 12. Last

- [ ] **12a. Check everything on mobile.** Once the rest of the list is done, go through every page at phone widths (about 360–430px) and tablet width: layout, spacing around the torn dividers, sketches, buttons, menu, gallery modal, FAQ and the Hem shields.
  - _Result:_
- [ ] **12b. Docker and GitHub Actions.** Set up a Dockerfile for building and serving the site, and a GitHub Actions workflow that runs the type check and build on every push and pull request (and builds the Docker image).
  - _Result:_
