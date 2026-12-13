# Design tokens

Owner: Member 1 (measurements). Member 3 owns the dark-theme CSS implementation.
Source of truth: the Figma file linked in the Phase 1 brief, frame "Light theme" and frame "Dark Theme".
Rule: a value is here only if it was read from the file. Where a value could not be read, the cell says so.

## 0. Where every number comes from

Three sources, kept separate on purpose:

1. **The file's own layer values**, read on 12 December from a local copy of the file (Figma menu, File, Save local copy,
   which writes a `.fig`). Every size, radius, fill, opacity, effect, font, size, line height and letter spacing below
   comes from this pass, so it is exact. It replaces the panel reads that came before it, and it needs no account.
2. **The frame renders**, a 335 px wide export of each full frame. Only used where a layer value cannot answer the
   question, which after this pass is nowhere in sections 1 to 7.
3. **Placeholders**, clearly labelled, where the template has no such layer. Nothing in this file is a guess presented
   as a measurement.

A fill that carries an opacity is written as the layer stores it, and the flat colour it produces is given next to it
and marked COMPUTED, because the flat colour depends on what sits underneath.

## 1. Page frame

| Property | Value | Source |
| --- | --- | --- |
| Figma file | Premium Stays website Template (Community), the file named in the Phase 1 brief | The brief |
| Landing frame, light | "Light theme" | Frame layer |
| Width x Height, light | **1280 x 4888 px** | Frame layer |
| Background, light | **#F7F7F7** | Frame fill |
| Landing frame, dark | "Dark Theme" | Frame layer |
| Width x Height, dark | **1280 x 4888 px** | Frame layer |
| Background, dark | **#23262D** | Frame fill |
| Children per frame | 44 layers in the light frame, 42 in the dark frame. The same names at the same coordinates, apart from two amenity rows only the light frame has | Layer tree |

## 2. Sections, top to bottom

y is measured from the top of the frame, and comes from the layers themselves, so it is exact rather than within 5 px.

| # | Section | Top layer (px) | Height (px) | Background | Key layers |
| --- | --- | --- | --- | --- | --- |
| 1 | Header over the hero photo | 0 | 135 (hairline at y 134, drawn over the hero) | None. Transparent over the hero photo | Logo 111 x 53 at (59, 45), nav row 563.26 x 26 at (295, 58), button 99 x 42 at (1122, 54), hairline 1162 px at y 134 |
| 2 | Hero | 0 | 785 (the photo height, measured) | Photo with a #000000 overlay at 58% | Photo 1280 x 785 at (0, 0) with a 58% #000000 overlay, vignette 878 x 236 at (59, 289), headline at y 337, sub-line at y 398, chevron 23 x 23 at (629, 728) |
| 3 | About | 885 | 478 (y 785 to 1263, COMPUTED from the next section's top) | Page background: #F7F7F7 light, #23262D dark | Stat badge 194 x 143.7 at (83, 908), eyebrow at y 909, heading at y 954, text column 519 x 220 at (677, 885) |
| 4 | Photo strip | 1263 | 373 (the card height, measured) | Page background, with the four photos under #000000 overlays of 20%, 20%, 38% and 35% | Four cards **254 x 373** at x 75, 367, 659, 951, labels at y 1433 |
| 5 | Amenities | 1748 | 743 (y 1748 to 2491, COMPUTED) | Page background: #F7F7F7 light, #23262D dark | Eyebrow and heading 265 x 119.7 at (80, 1756.3), then rows of four items at y 1748, 1975 and 2221 in the light frame (eleven items) and at y 1748 and 1975 in the dark frame (seven items). Each item 278 wide with a 9 gap |
| 6 | Why choose us | 2491 | 550 (y 2491 to 3041, COMPUTED) | Page background; the four accordion rows are #787878 at 9% (#ECECEC) light and #FFFFFF at 9% (#373A40) dark | Photo 471 x 438 at (70, 2491), eyebrow at y 2491, heading at y 2540, award symbol 56.77 x 47.1 at (460, 2519), four accordion rows 622 x 52 at y 2596, 2668, 2740, 2812 |
| 7 | Testimonials | 3041 | 467 (y 3041 to 3508, COMPUTED) | Page background; the two cards are #1D1D1D at 3% (#F0F0F0) light and #FFFFFF at 24% (#585A5F) dark | Eyebrow at y 3041, heading at y 3090, two cards 542 x 229 at (80, 3146) and (658, 3146), carousel row 100 x 11 at (589.5, 3417), arrows 35 x 35 |
| 8 | Service offerings | 3508 | 938 (y 3508 to 4446, COMPUTED) | Page background: #F7F7F7 light, #23262D dark | Eyebrow at y 3508, heading at y 3557, paragraph at y 3609, photos 663 x 467, 663 x 467 and 451 x 317 (the last one bleeds off the left edge at x -344), divider 1133 px at y 4161, caption at (247, 3889), "Find your location" at (126, 4229) |
| 9 | Newsletter | 4446 | 222 (the panel height, measured) | Page background; the panel is #1D1D1D at 10% (#E1E1E1) light and #FFFFFF at 10% (#393C42) dark | Panel 1056 x 222 at (112, 4446), radius 10, text at (168, 4496), button 350 x 42 at (775.5, 4508) |
| 10 | Footer | 4612 | 276 (y 4612 to 4888); the 87 px dark bar is the bottom of it, from y 4801 | #FFFFFF panel over a #23262D bar, identical in both themes | White panel 1280 x 276 at y 4612, dark bar 1280 x 87 at y 4801, logo at (70, 4680), link columns at x 321, 484, 673, 1006 on a 46 px row pitch, social circles 40.8 x 40.8 |

The newsletter panel runs to y 4668 and the footer panel starts at 4612, so the two overlap by 56 px in the file.

## 3. Colours

### 3.1 Light frame

| Token | Value | Source | Used for |
| --- | --- | --- | --- |
| --bg | **#F7F7F7** | Frame fill | Page background |
| --surface | **#FFFFFF** | Footer panel, header button | Cards, panels, table rows |
| --surface-2 | **#787878 at 9%** = **#ECECEC** over the page (COMPUTED) | The four accordion rows | Hover, table header, input background |
| --surface-card | **#1D1D1D at 3%** = **#F0F0F0** over the page (COMPUTED) | The two testimonial cards | Card surfaces on the page background |
| --surface-panel | **#1D1D1D at 10%** = **#E1E1E1** over the page (COMPUTED) | The newsletter panel | Feature panels |
| --line | not in the file | | The only dividers are 1 px lines at #FFFFFF 14% (under the header) and #1D1D1D 1 px (service band). The only strokes are the avatars, 1.86 px and 2 px, and the Google badge, 0.67 px |
| --ink | **#1D1D1D** | Headings, paragraphs, labels, card text | Headings and body text |
| --ink-muted | **#B6B6B6** | The open accordion answer, 13 px | Secondary text and captions. It is 2:1 on #F7F7F7, so it is a caption colour, not a body colour |
| --ink-faint | **#1D1D1D at 56%** | "Find your location" | Watermarks, large faint display text |
| --ink-caption | **#9E9D9D** | The 48 px "Chuo-dori" caption | Large decorative captions |
| --brand | **#FEA500** | Every icon vector and accent fill | Primary buttons, active tab, price |
| --brand-alt | **#FFA600** | The five eyebrow text layers | The eyebrow, kept apart from the accent |
| --brand-ink | not in the file | | The frame has no accent-filled button. Its two button labels are #23262D on #FFFFFF and #FFFFFF on #1D1D1D |
| --brand-soft | not in the file | | Tags, chips and selected filters do not exist in the frame |
| --badge | **#FFC964** frame, #F7F7F7 core, **#2C2C2C** text | The 35 years badge | Badges |
| --footer-link | **#393C42** | Footer links, footer logo, bullets | Footer |
| --footer-bar-text | **#CFCFCF** | The copyright line | Footer bar |
| --success, --danger, --focus | not in the file | | Toasts, errors, focus ring. Placeholders in base.css |

### 3.2 Dark frame (measured)

| Token | Value | Where it was read |
| --- | --- | --- |
| Page background | **#23262D** | frame fill |
| Surface 2 (rows, hover) | **#FFFFFF at 9%**, which is **#373A40** over the background | accordion rows |
| Card surface | **#FFFFFF at 24%**, which is **#585A5F** over the background | testimonial cards |
| Newsletter panel | **#FFFFFF at 10%**, which is **#393C42** over the background | Rectangle 15 |
| Ink, headings | **#FFFFFF** | section headings, nav, accordion labels, testimonial names |
| Ink, body | **#F5F5F5** | About heading and paragraph |
| Muted text | **#ECECEC** | amenity labels and descriptions, the "Experience comfort" heading |
| Answer text | **#B6B6B6** | the open accordion answer, same as light |
| Accent and eyebrow | #FEA500 and #FFA600, unchanged | |
| Header button | **#FFFFFF** fill, **#23262D** text; 99 x 42 at (1122, 54) | Layers 5:336–337 |
| Header, hero and strip | **#FFFFFF** wordmark, nav, title, chevron and strip labels; hero lead **#FFFFFF at 92%**; hairline **#FFFFFF at 14%** | Layers 5:225–237, 5:330–340, 5:409–411 |
| About badge | **#FFC964** frame, **#23262D** core and masks, **#FFFFFF** number and caption | Layers 5:218–224; same geometry as light |
| Hero and strip photos | Hero black overlay **58%**; strip **20%, 20%, 38%, 35%**; card 2 carries an additional 20%-opacity gradient on one of its image layers | Layers 5:225–237, 5:328–329 |
| Badge circle | **#FFFFFF** fill with a **#EAEAEA** 0.67 px stroke | testimonial Google badge |
| Avatar stroke | #F0F0F0 at 1.86 px, #C6C6C6 at 2 px | the two avatars |
| Footer | identical to the light frame: white panel, #23262D bar, #393C42 links, #CFCFCF copyright | |
| Newsletter button | **#FFFFFF** fill, **#000000** label; 350 x 42 at (775.5, 4508) | Layers 5:346–347 |

The [dark layer measurements](figma-dark-layers.md) capture exact positions, sizes, paints, font metrics, and visible effects by layer. Dark CSS implementation is still Member 3's. The template has no measured input, tag, price, focus, error, success, or global border tokens.

## 4. Typography

The fonts are in the file, all read from the layers themselves:

| Family in the frame | Where | In this project |
| --- | --- | --- |
| **Roslindale** Deck Narrow Bold | every display heading, the stat number | **Playfair Display** 700. Roslindale is commercial and not on Google Fonts; Playfair is the only one of the three the team shortlisted with real 700 and 800 weights, which a bold condensed display serif needs. Not a metric match, so line breaks differ slightly |
| **Manrope** Regular, Medium, SemiBold, Bold | hero sub-line, buttons, testimonial names, testimonial age, footer | **Manrope**, a real match, on Google Fonts |
| **Raleway** Regular, Bold | eyebrows, body paragraphs, amenity labels, accordion rows, testimonial meta | **Raleway**, a real match, on Google Fonts |
| **Playfair Display SC** Regular | the logo, header and footer | **Playfair Display SC**, a real match, on Google Fonts |
| **EB Garamond** Regular | the five nav links | Substitute needed, it is on Google Fonts |
| **Old Standard TT** Regular | the four strip card labels, the stat badge caption | Substitute needed, it is on Google Fonts |

Every layer measured. Each row belongs to its own layer; do not spread one row's line-height ratio across the scale.
Letter spacing is in px unless it says PERCENT.

| Role | Font | Size | Line height | Letter spacing | Colour | Case |
| --- | --- | --- | --- | --- | --- | --- |
| Hero headline | Roslindale Deck Narrow Bold | 42 | 30.03 | 1 | #FFFFFF | Title |
| Hero sub-line (lead) | Manrope Medium | 21 | 38.45 | 1 | #FFFFFF at 92% | Title |
| Nav link | EB Garamond Regular | 22 | 25.41 | -0.4419 | #FFFFFF | as typed |
| Header button label | Manrope SemiBold | 15 | 25.41 | -0.4419 | #23262D | as typed |
| Newsletter button label | Manrope SemiBold | 15 | 25.41 | 0 | #FFFFFF | as typed |
| Eyebrow ("About Us", "Why choose us", "Testimonials", "Service Areas") | Raleway Regular | 17 | 31.37 | 3 | #FFA600 | Title |
| Eyebrow, services ("Our Services") | Raleway Regular | 14.917 | 27.53 | 2.632 | #FFA600 | Title |
| About heading | Roslindale Deck Narrow Bold | 28 | 42 | -0.5456 | #1D1D1D | Title |
| Section heading ("Unmatched quality...") | Roslindale Deck Narrow Bold | 28 | 31.37 | 0 | #1D1D1D | Title |
| Section heading, amenities ("Experience comfort...") | Roslindale Deck Narrow Bold | 22.815 | 36.85 | -0.4787 | #1D1D1D | Title |
| Section heading, service offerings ("Explore Our Extensive...") | Roslindale Deck Narrow Bold | 26 | 31.37 | 0 | #1D1D1D | Title |
| Section heading ("What our clients say") | Roslindale Deck Narrow Bold | **26** | 31.37 | 0 | #1D1D1D | Title |
| About paragraph | Raleway Regular | 16 | 31.37 | 0 | #1D1D1D | Lower |
| Amenity label ("Shuttle") | Raleway Regular | 16 | 31.37 | 0 | #1D1D1D | Lower, and it renders lower |
| Amenity label ("Wi-Fi") | Roslindale Deck Narrow Bold | 16 | 31.37 | 0 | #1D1D1D | Upper |
| Amenity description | Raleway Regular | 10 | 19 | 0 | #1D1D1D | Lower |
| Strip card label ("Balcony", "Pool") | Old Standard TT Regular | 20 | 31.37 | 0 | #FFFFFF | Lower or Upper, per card |
| Accordion label | Raleway Regular | 15 | 31.37 | 0 | #1D1D1D | Lower |
| Accordion answer | Raleway Regular | 13 | 22 | 0 | #B6B6B6 | Lower |
| Testimonial name ("Robert") | Manrope Bold | 24.83 | 27.83 | 0 | #1D1D1D | as typed |
| Testimonial meta ("Local Guide") | Raleway Regular | 13.916 | 27.83 | 0 | #1D1D1D | as typed |
| Testimonial meta ("27 reviews") | Raleway Bold | 14.844 | 27.83 | 0 | #1D1D1D | as typed |
| Testimonial age ("6 months ago") | Manrope Regular | 11.133 | 27.83 | 0 | #1D1D1D | as typed |
| Testimonial body | Raleway Regular (card 1), Manrope Medium (card 2) | 14.41 | 30 | 0 | #1D1D1D | as typed |
| Service paragraph | Raleway Regular | 16 | 27 | 0 | #1D1D1D | Lower |
| Service-areas paragraph | Raleway Regular | 16 | 33 | 0 | #1D1D1D | Lower |
| Newsletter text | Raleway Regular | 16 | 33 | 0 | #1D1D1D | Lower |
| "Find your location" | Roslindale Deck Narrow Bold | 26 | 31.37 | 0 | #1D1D1D at 56% | Title |
| "Chuo-dori" caption | Raleway Regular | 48 | 19 | 0 | #9E9D9D | Lower |
| Stat badge number ("35") | Raleway Bold | 43.909 | 27.39 | 0 | #2C2C2C | Upper |
| Stat badge caption ("Years of experience") | Old Standard TT Regular | 16.598 | 17.8 | -0.3095 | #2C2C2C | Lower |
| Footer link ("Home") | Manrope Regular | 16 | 100% | 0 | #393C42 | as typed |
| Footer column heading ("Contact Info") | Manrope Bold | 16 | 100% | 0 | #393C42 | as typed |
| Copyright line | Manrope Regular | 20 | 100% | 0 | #CFCFCF | as typed |
| Logo | Playfair Display SC Regular | 40 | 100% | 0 | #FFFFFF header, #393C42 footer | as typed |

The dark frame repeats every row with these colour changes: headings, nav, accordion labels, testimonial names, meta and
body become #FFFFFF; the About heading and paragraph become #F5F5F5; amenity labels and descriptions and the services
heading become #ECECEC; the newsletter button label becomes #000000; the footer stays as it is in the light frame.

Still not measured, because the template has no such layer: the tag, the price and the input text style. They keep the
placeholder sizes from section 12.6 of the team distribution document, labelled in base.css.

Text box geometry, exact: hero headline 1042 x 31 at (119, 337); hero sub-line 961 x 39 at (159, 398); the About text
column 519 x 220 at (677, 885); the logo 111 x 53 at (59, 45) in the header and at (70, 4680) in the footer;
"Find your location" 159 x 63 at (126, 4229); the service-areas paragraph 506 x 66; the nav row 563.26 x 26 at
(295, 58) with its five boxes 54, 63, 76, 89 and 73 wide.

## 5. Spacing

Measured from the layers: the text margin is **80 px** (the eyebrows and headings sit at x 80), the four strip cards are
**254 x 373 px** with a **38 px** gap and a **75 px** margin on each side, and card 2 starts at x 367, which closes the
row exactly: 75 + 254 + 38 + 254 + 38 + 254 + 38 + 254 + 75 = 1280.

Also exact: the amenity grid is four columns **278 px** wide with a **9 px** gap, starting at x 70, with row tops at
y 1748, 1975 and 2221 in the light frame. The accordion rows are 622 wide and 72 apart, with 11 px horizontal and 10 px
vertical padding. The two testimonial cards are 542 wide with a 36 px gap between them. The newsletter panel is 1056
wide at x 112, so its side margin is 112. The footer link columns start at x 321, 484, 673 and 1006 on a 46 px row
pitch.

Everything else in the spacing scale in base.css is the placeholder 4/8 scale.

## 6. Radius, borders, shadows

Radius, every value in the file:

| Layer | Size | Radius |
| --- | --- | --- |
| Newsletter panel | 1056 x 222 | **10** |
| Google badge circle | 43 x 43 | **21.5** (a circle) |
| Carousel active dot | 37 x 11 | **5.5** |
| Star master, internal canvas | 56 x 56 | 2 (the 15.4 rating stars in the cards are instances of it) |
| Star container frame, internal canvas | 96 x 232 | 5 |
| Everything else | | **0**: hero and all photos, the four strip cards, both testimonial cards, the accordion rows, both buttons, the stat badge, the footer panel and bar |

The strip cards are a "rounded rectangle" layer type with radius 0, and the photo assets have no rounded corners baked
in, so they render sharp. base.css sets `--radius-sm`, `--radius-md` and `--radius-lg` to 0, which is what the frame
uses on buttons, cards and images. `--radius-pill` is 999px, a generic chip default that is not from the frame and is
not used on Home.

Borders: the file has no border token. The strokes are the two avatars (1.86 px and 2 px, #1D1D1D in the light frame)
and the Google badge (0.67 px, #1D1D1D light, #EAEAEA dark). Dividers are 1 px lines: #FFFFFF at 14% under the header,
and #1D1D1D (light) or #FFFFFF (dark) in the service band.

Shadows, every effect in the file:

| Layer | Effect |
| --- | --- |
| Avatar, testimonial card 1 | DROP_SHADOW 0 / 7.42, blur 7.42, spread 0, #000000 at 8% |
| Avatar, testimonial card 2 | DROP_SHADOW 0 / 8, blur 8, spread 0, #000000 at 8% |
| Testimonial cards | DROP_SHADOW 18.56 / 7.42, blur 74.22, spread 0, #000000 at 16%, **switched off in the file** |

Buttons, inputs, the nav, the accordion rows, the newsletter panel and the stat badge carry no shadow.

## 7. Image slots

| Slot | Where it is used | Figma width x height | Source asset | Format |
| --- | --- | --- | --- | --- |
| logo | Header and footer, both themes | **111 x 53** (a text layer in Playfair Display SC 40) | none | SVG + PNG 2x, per 12.3 |
| hero photo | Home hero | **1280 x 785** | 2000 x 1121 | WebP + JPG |
| strip card photo | Home strip | **254 x 373** | 2000 x 1121, 2000 x 2000, 2000 x 2000, 1333 x 2000 | WebP + JPG |
| why-choose-us photo | Home | **471 x 438** | 1415 x 2000 | WebP + JPG |
| amenity icon | Home amenities grid | **34 x 34** (one layer is 36 x 36) | vector | SVG |
| testimonial avatar | Home testimonials | **74.22 x 74.22** and **74.22 x 75** | 200 x 200 | WebP + JPG |
| service-area photo | Home service areas | **663 x 467**, **663 x 467**, **451 x 317** | 2000 x 1445 and 1333 x 2000 | WebP + JPG |
| footer social glyph | Footer bar | circle **40.8 x 40.8**, glyph 16.4 or 20.1 | vector | SVG |
| class photo | Classes cards | NOT IN FILE | | WebP + JPG |
| class photo, wide | Class details hero | NOT IN FILE | | WebP + JPG |
| page header band | The four own pages | NOT IN FILE | | WebP + JPG |
| coach portrait | Details page | NOT IN FILE | | WebP + JPG |

The four rows marked NOT IN FILE are pages the template does not have. Their sizes stay the export sizes from the team's
asset list (section 12.3) and are not measurements of anything. The logo is the one slot where the two disagree: the
frame draws the wordmark as a text layer, 111 x 53 set in Playfair Display SC 40, while 12.3 asks for a 168 x 40 image.
index.html follows the frame: the header logo is the text "Forge" in Playfair Display SC 40, 111 x 53 at (59, 45), not an
image. No logo file is needed for the header.

All photos use fill mode FILL, which is a cover crop. The hero carries a #000000 overlay at 58%; the strip cards carry
#000000 at 20%, 20%, 38% and 35%.

## 8. Shared components

| Component | Values |
| --- | --- |
| Nav | Five links, EB Garamond Regular 22, #FFFFFF, 52.06 apart, row 563.26 x 26 at (295, 58) |
| Primary button | 99 x 42 (header) and 350 x 42 (newsletter), fill #FFFFFF or #1D1D1D, radius 0, no shadow, padding 16 horizontal and 8 vertical, label Manrope SemiBold 15 |
| Accordion row | 622 x 52, fill #787878 at 9%, radius 0, padding 11 / 10, inner row 591 x 32 with 13 px padding, label left, 23 x 23 chevron right, rows 72 apart |
| Testimonial card | 542 x 229, fill #1D1D1D at 3% light or #FFFFFF at 24% dark, radius 0, shadow off, background photo at 8%, avatar 74.22 circle with a 1.86 px stroke and an 8% shadow |
| Newsletter panel | 1056 x 222, radius 10, fill #1D1D1D at 10% light or #FFFFFF at 10% dark |
| Footer | White panel 1280 x 276 over a #23262D bar 1280 x 87, identical in both frames |
| Inputs, tags, prices | NOT IN FILE. No form field, chip or price layer exists in either frame |

## 9. What is still not measurable

* The tag, the price and the input styles: the template has no such layer.
* The success, error and focus colours: not in the frame.
* The class photo, wide class photo, page header band and coach portrait sizes: the template has no Classes, Details,
  Manage or Bookings frame.
* A border colour: the frame has strokes and hairline dividers, but no border token.

## 10. Member 1 implementation and limits

- The 1280 px light Home slice includes the measured header, text wordmark, white booking button, hero, original vector chevron, three-block About layout and four plain-label photo cards. Wordmark and labels retain gym wording; the About badge keeps 12.
- The hero picture overlay is 58%; the 878 x 236 vignette and second-card gradient use CSS approximations of Figma's gradient transforms. The source stops and opacities are recorded in the dark layer measurements. The second card has two source image layers; the project uses one gym image per card.
- The hero and About display headings use Playfair Display as a substitute for Roslindale Deck Narrow Bold; no licensed web font for Roslindale was supplied. The other fonts load from Google Fonts.
- The generic chip radius, narrow container width and ink on orange are project CSS defaults, not measurements. No hero search or decorative pills on Home. Later class filtering belongs on Classes.
- The hero and four gym photo files are not in the archive. The exact slots and paths are ready, but a visual match with finished gym photography cannot be verified yet. Member 2's sections and Member 3's dark CSS are intentionally unfinished; 4888 px is the full reference frame, not the height of this starter slice.

## 11. Light and dark colour table (Member 3)

| Token | Light | Dark |
| --- | --- | --- |
| --bg | #f7f7f7 | #23262d |
| --surface | #ffffff | #393c42 |
| --surface-2 | #ececec | #373a40 |
| --ink | #1d1d1d | #ffffff |
| --ink-muted | #5b5f66 | #b6b6b6 |
| --line | #e2e2e2 | rgb(255 255 255 / 14%) |
| --brand | #fea500 | #fea500 |
| --brand-ink | #23262d | #23262d |
| --brand-soft | #fbe7e1 | not in the frame, keeps light value |
| --success | #1f7a4d | not in the frame, keeps light value |
| --danger | #b3261e | not in the frame, keeps light value |
| --focus | #1d4ed8 | not in the frame, keeps light value |
| --ink-footer | #393c42 | #393c42 |
| --ink-copyright | #cfcfcf | #cfcfcf |
| --brand-alt | #ffa600 | #ffa600 |
| --shadow | 0 1px 2px rgba(0, 0, 0, 0.06), 0 8px 24px rgba(0, 0, 0, 0.06) | not in the frame, keeps light value |

| Home variable | Light (home.css) | Dark |
| --- | --- | --- |
| --home-ink | #1d1d1d | #ffffff |
| --home-muted-ink | #1d1d1d | #ececec |
| --home-about-ink | #1d1d1d | #f5f5f5 |
| --home-stat-ink | #2c2c2c | #ffffff |
| --home-award | var(--brand) | #ffffff |
| --home-row | rgb(120 120 120 / 9%) | rgb(255 255 255 / 9%) |
| --home-answer | #1d1d1d | #b6b6b6 |
| --home-card | rgb(29 29 29 / 3%) | rgb(255 255 255 / 24%) |
| --home-badge-line | #1d1d1d | #eaeaea |
| --home-control | var(--brand) | #ffffff |
| --home-arrow-ink | #fff | #23262d |
| --home-caption | #9e9d9d | #ffffff |
| --home-faint-ink | rgb(29 29 29 / 56%) | rgb(255 255 255 / 56%) |
| --home-panel | rgb(29 29 29 / 10%) | rgb(255 255 255 / 10%) |
| --home-button | #1d1d1d | #ffffff |
| --home-button-ink | #fff | #000000 |

`--surface` in dark uses the newsletter panel colour. The frame's footer and header button stay white in both themes, but cards on the team's own pages need a dark fill behind white text.
