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

## Motifs (assets/motifs/)

Fell, dog rose, thistle, bumblebee, salmon, wave, jellyfish, coral, seal, and sparkle. Bold flash outlines, flat inks, and dotwork shading, drawn from Emma's tattoos. The dog rose is the logo mark.

Service icons: REDCap = bumblebee, data plans and access = thistle, analysis = salmon, visualization = dog rose, indicators = jellyfish.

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
