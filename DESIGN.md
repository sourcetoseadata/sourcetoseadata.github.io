# Source to Sea Data: design notes

The locked design is "Flash sheet" (version A2, 23 November 2026). It is bold and bright but professional, with a tattoo flash sheet feel built from Emma's own tattoos.

Mockups: the "Source to Sea Data: three design directions" canvas in Claude (artboard A2).

## The idea

Source to sea. Emma's arms are floral (the source) and her legs are underwater (the sea), so the motifs run from a fell and hedgerow flowers down to jellyfish and a seal. Flowers appear occasionally; the site is not floral overall.

## Colours

| Name | Hex | Use | Text on it |
|---|---|---|---|
| Ink | #111111 | Outlines, shadows, body text, footer | Paper (16.3:1) |
| Paper | #F3EEE3 | Page background (beige) | Ink (16.3:1) |
| White | #FFFFFF | Tiles, buttons, cards | Ink (18.9:1) |
| Tomato | #FF5A36 | Highlight, main call to action | Ink (6.1:1) |
| Cobalt | #2340FF | Showpiece block, links | White (6.5:1); as link on paper 5.6:1 |
| Sunflower | #FFD23F | Stickers, price tags, buttons | Ink (13.1:1) |
| Kelp | #00B386 | Fell, labels | Ink (7.0:1) |
| Hot pink | #FF6FB0 | Dog rose, jellyfish, active nav | Ink (7.3:1) |
| Lilac | #B9A4FF | Summary and note boxes, step numbers, the About photo sticker | Ink (8.8:1) |
| Seal grey | #8A8F98 | Seal only | Ink (5.8:1) |
| Muted | #5A544A | Small print on paper | On paper 6.5:1 |

Every pairing used passes WCAG AA (4.5:1 or better). Never put white text on tomato, sunflower, kelp, or pink.

## Fonts

- **Bricolage Grotesque** (400, 700, 800): everything. Headings are 800 with tight letter spacing.
- **Space Mono** (400, 700): labels, stickers, prices, and small dry captions.

Both are served from this site (assets/fonts, SIL Open Font Licence), not from Google Fonts, so visitors make no requests to Google.

## Building blocks (classes in styles/s2s.scss)

- `.s2s-btn` plus a colour (`.tomato`, `.sun`, `.kelp`, `.pink`): outlined button with a hard shadow that "presses" on hover.
- `.s2s-card` (`.big` for the larger shadow) and `.ink-*` fills: bordered blocks.
- `.s2s-sticker`: tilted mono label. `.s2s-num`: number tag. `.s2s-highlight`: tilted tomato highlight for a few words.
- `.s2s-flash`, `.s2s-flash-grid`, `.s2s-tile`: the flash sheet.
- `.stipple`: light dotwork texture. Use on one or two blocks per page at most.
- `.s2s-band`: black band listing services (static, no scrolling).
- `.s2s-masthead`, `.s2s-wordmark`, `.s2s-motif-row`: homepage shop sign with the business name and one motif per live project (added 5 December 2026, option B on the "Source to Sea Data: homepage options" canvas). New projects go in the motif row and on a flash sheet.
- `.s2s-prices`, `.s2s-price`: package list with sunflower price tags.

## Hidden doors to undercurrent.ink
- Small doors drawn by Emma lead to the poster gallery at undercurrent.ink. They are meant to be found, not advertised: no labels, no buttons.
- Footer (every page): `.uc-door` link, 72 px wide, standing on the top edge of the footer at the right, in ballpoint blue on the page paper. Image strip `assets/uc-door/door_strip.webp` (16 frames); `assets/uc-door/uc-door.js` plays the frames on hover so the door opens, and on touch screens makes the first tap open the door and the second tap follow the link.
- 404 page (`404.qmd`): Emma's house front with the river leaking out under the door (`assets/uc-door/house_404.svg`); the house links to undercurrent.ink.
- Other spots (planned): last flash sheet tile, end of the motif row, About page.

## Motifs (assets/motifs/)

Fell, dog rose, thistle, bumblebee, salmon, wave, jellyfish, coral, seal, and sparkle. Bold flash outlines, flat inks, and dotwork shading, drawn from Emma's tattoos. The dog rose is the logo mark.

Service icons: REDCap = bumblebee, data plans and access = thistle, analysis = salmon, visualization = dog rose, indicators = jellyfish.

## Work page (work.qmd)

From top to bottom: the page head, the showpiece and experience cards, the field key, "All projects" with the skill filters, a disclaimer line, and a tomato contact block.

### Showpiece and experience cards

- The showpiece (whales) is a full-width `.s2s-proj.featured` card in the project's own colours (`.ink-whales`: blue, with a pale pink sticker and button).
- The experience card (`.s2s-exp`, lilac) lists real professional experience only, in general terms.

### Project cards (projects.yml and projects.ejs)

- projects.yml lists every portfolio project in source-to-sea order. The field notes at the top of the file explain each field.
- projects.ejs groups the cards like the flash sheets: Source (land, forest, and fire), People (health, homes, and services), Roads (bikes and products), River (fish and fresh water), and Sea (oceans and marine life). An empty group is skipped.
- Each card (`.s2s-pcard`) uses the project's own two main colours: `bg` and `tx` for the card, `sb` and `st` for the sticker. The sticker shows the first skill. Never use black as a card background, and check that each pairing passes 4.5:1.

### Skill filters

- Chip buttons (`.s2s-chip`, with `aria-pressed`) show only the cards tagged with that skill, hide any group left empty, and update a count.
- The skills are Maps, Dashboards, Scrollytelling, Indicators, REDCap, Quality checks, and Analysis. A new skill needs a new chip button in work.qmd.
- Without JavaScript the filters stay hidden and every project shows.

### Field key

- A dichotomous key, like in a field guide, for finding projects by interest. Each couplet has two leads; a lead goes to another couplet or to a result. The trail above it records the path (Start, then each lead, then Identified).
- Each result names a related service and reuses the project cards from "All projects", matched by link, so a result link must match a `path` in projects.yml exactly.
- Box colours: every box along any path is a different colour. First couplet: pink or tomato. Second (2 or 5): lilac or sunflower. Last (3, 4, 6, 7): cobalt or white. Start is paper and Identified is ink. A new couplet must keep this rule.
- Without JavaScript the key stays hidden.

### Adding a project

1. Add its motif to assets/motifs/ (bold flash outline, flat inks, dotwork).
2. Add a block to projects.yml in source-to-sea order, with its sheet group, skills, tools, a one-liner that matches the portfolio hub, and its own two colours.
3. Add its link to one result in the field key (`RESULTS` in work.qmd), adding a couplet if needed and keeping every box on a path a different colour.
4. Elsewhere on this site: add its motif to the homepage masthead row (source-to-sea order) and a tile on the right flash sheet, and add a Fresh ink item to news.yml with the date it went live.

### Press coverage

When a project is covered in the news, add a Fresh ink item to news.yml: title "In the news: <topic>", a one-sentence description naming the outlet and what it reported, the article as the link, the project's motif, and the date it was published. Only link articles that are live, and check that the numbers and credit in the article are accurate first.

## Infographics page (infographics.qmd)

A free-to-reuse gallery of the maps and charts made in ~/projects/s2s-infographics, newest first. A lilac "How to credit" card sits at the top (lilac, so it differs from the yellow sticker), then the finder, then one tile per graphic (`.s2s-ig`): a square web cover, a number tag, the place, the title, a short data credit, and download links.

- Items come from infographics.yml, drawn by infographics.ejs.
- The finder (`.s2s-finder`, hidden without JavaScript) has a search box (ignores case and accents; also searches each item's optional `keywords`), place buttons with counts, and an "Animations only" toggle. Each item also has a `topic` in infographics.yml; it isn't shown on the page, but it's there for checking where the gaps are.
- Web covers are square and bright: each graphic gets its own bright colour (similar colours may repeat, never the same colour side by side), a white sticker, a big title (ink on light colours, white on darker ones), and the map and charts in a thick ink frame. They follow the style rules in ~/projects/s2s-infographics/STYLE.md (titles, stickers, and colours live in its series.csv), are saved as `output/NN_name/web/NN_web.png`, and are copied here as 640 px JPEGs in assets/infographics/. The title on this page is the two title lines from series.csv joined.
- Full-size PNG and MP4 files are not in this repo. They're attached to a GitHub release (tag `infographics-2026-12`), so the site stays small.

### Adding an infographic

1. In ~/projects/s2s-infographics, run `zsh build/site_assets.sh` (in Terminal). It makes the JPEG thumbnails here and copies the full PNG (and MP4) into the release folder.
2. Upload its PNG (and MP4, for an animation) to the release.
3. Add a block at the top of infographics.yml.

## Voice

- Canadian spelling: colour, centre, and licence, but organization, analyze, program, and visualization.
- Plain, slightly dry, friendly. One joke per section at most, usually in the small print.
- No em dashes. Oxford commas.
- Only claim real experience: no line management, production ML, or outbreak investigation; Python is basic.

## Accessibility and ADHD-friendly rules

- One clear next step per section. Pages on this site open in the same tab; links to other sites (portfolio projects, external references) open in a new tab.
- Short sections, easy to scan, obvious navigation.
- No autoplay and no moving bands. Anyone with reduced motion turned on gets no motion at all.
- Text contrast 4.5:1 or better; focus outlines are visible (cobalt, 3px).
- Decorative motifs have empty alt text; meaningful images get real alt text.
