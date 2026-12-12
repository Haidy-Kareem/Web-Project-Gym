# Figma design handoff (team reference)

Start here before opening Figma. Every number below was read from a **local copy of the file**
("Save local copy" in Figma, the `.fig` file), opened layer by layer on 12 December 2026. No account was used and
nothing here comes from a screenshot, so the values are the layers' own stored values: sizes, corner radii, fills,
opacity, effects, font, size, line height and letter spacing.

Legend: **VERIFIED** = the layer's own value in the file. **COMPUTED** = a fill that carries an opacity, blended over
the background it sits on. **NOT IN FILE** = the template has no such layer, so there is nothing to measure.

Full token tables live in docs/design-tokens.md. This page is the by-page index into them. Section 10 there records
which of these values are now applied in the code and which were left alone on purpose.

## Both frames

| Item | Value | Status |
| --- | --- | --- |
| Frames | "Light theme" and "Dark Theme", both 1280 x 4888 | VERIFIED |
| Background, light | #F7F7F7 | VERIFIED |
| Background, dark | #23262D | VERIFIED |
| Accent | #FEA500 (every icon vector, every accent fill) | VERIFIED |
| Eyebrow colour | #FFA600 on the five eyebrow text layers, one step off the accent | VERIFIED |
| Heading ink | #1D1D1D, light frame | VERIFIED |
| Fonts in the file | Roslindale Deck Narrow Bold, Manrope (Regular/Medium/SemiBold/Bold), Raleway (Regular/Bold), Playfair Display SC Regular, EB Garamond Regular, Old Standard TT Regular | VERIFIED |

The two frames share one layout: the same layer names at the same x/y, with the dark frame holding 42 direct children and
the light frame 44. The difference is colour, plus two extra amenity rows the light frame carries and the dark one does
not (section 5).

## Home page, top to bottom

Positions are y from the top of the frame, x from its left edge. Layer names are the file's own.

| # | Block | Layers, with exact geometry |
| --- | --- | --- |
| 1 | Header over the hero photo | Logo text 111 x 53 at (59, 45). Nav row 563.26 x 26 at (295, 58), five links, 52.06 apart. "Book Now" button 99 x 42 at (1122, 54). Hairline under the header: 1162 wide, 1 px, at (59, 134). |
| 2 | Hero | Photo 1280 x 785 at (0, 0) with a #000000 overlay at 58%. Radial vignette 878 x 236 at (59, 289). Headline box 1042 x 31 at (119, 337). Sub-line box 961 x 39 at (159, 398). One 23 x 23 chevron at (629, 728). |
| 3 | About | Stat badge 194 x 143.7 at (83, 908): two rounded rects 194 x 106.2 and 186 x 99.8, plus two 75 x 35.1 masks. Eyebrow 95 x 32 at (333, 909). Heading box 288 x 126 at (333, 954). Text column 519 x 220 at (677, 885). |
| 4 | Photo strip | Four cards 254 x 373 at x 75, 367, 659, 951, y 1263. Labels sit at y 1433. |
| 5 | Amenities | Eyebrow and heading block 265 x 119.7 at (80, 1756.3). Then rows of four items, each item 278 wide with a 9 gap and an icon frame 34 x 34 (one 36 x 36), label in a 32 tall box at row top + 41, description 231 x 57 at row top + 80. The light frame has three rows at y 1748, 1975 and 2221, eleven items. The dark frame has two, at y 1748 and 1975, seven items. The light frame also carries a stray copy of the 2221 row at y 1037, inside the About band, with the dark frame's #ECECEC label colour, which renders almost invisible on #F7F7F7. |
| 6 | Why choose us | Eyebrow 162 x 32 at (590, 2491). Heading box 622 x 32 at (590, 2540). Photo 471 x 438 at (70, 2491). Award symbol 56.77 x 47.1 at (460, 2519). Four accordion rows 622 x 52 at y 2596, 2668, 2740, 2812. |
| 7 | Testimonials | Eyebrow 131 x 32 at (80, 3041). Heading box 302 x 32 at (80, 3090). Two cards 542 x 229 at (80, 3146) and (658, 3146). Carousel row 100 x 11 at (589.5, 3417). Two arrow buttons 35 x 35 at (1115, 3080) and (1200, 3115). |
| 8 | Service offerings | Eyebrow 143 x 32 at (80, 3508). Heading box 452 x 32 at (80, 3557). Paragraph 1120 x 54 at (80, 3609). Three photos: 663 x 467 at (398, 3782), 663 x 467 at (1173, 3845), 451 x 317 at (-344, 4010) so it bleeds off the left edge. Divider 1133 wide, 1 px, at (67, 4161). Caption 262 x 67 at (247, 3889). "Find your location" 159 x 63 at (126, 4229). |
| 9 | Newsletter | Panel 1056 x 222 at (112, 4446), corner radius 10. Text box 506 x 66 at (168, 4496). Button 350 x 42 at (775.5, 4508). |
| 10 | Footer | White panel 1280 x 276 at (0, 4612). Dark bar 1280 x 87 at (0, 4801). Logo 111 x 53 at (70, 4680). Link columns at x 321, 484, 673 and 1006, rows at y 4650, 4696, 4742. Bullets 4 x 4 at x 302, 465, 987. Copyright 560 x 27 at (70, 4832). Three social circles 40.8 x 40.8 at x 1082.6, 1130.9, 1179.2, y 4824. |

The white footer panel starts at 4612 while the newsletter panel runs to 4668, so the two bands overlap by 56 px. That
is how the file is built, not a measurement error.

## Corner radius

Only fourteen layers in the whole file carry a radius, and eight of those are in the two home frames. Everything else is
square.

| Layer | Size | Radius | Where |
| --- | --- | --- | --- |
| Newsletter panel (Rectangle 15) | 1056 x 222 | **10**, all four corners | Home section 9, one per frame |
| Google badge circle (Rectangle 12) | 43 x 43 | **21.5**, all four corners, which makes a circle | Testimonial cards, two per frame |
| Carousel active dot (Rectangle 13) | 37 x 11 | **5.5**, all four corners | Home section 7, one per frame |
| Star masters (Star 1, Star 2) | 56 x 56 | 2 | The internal canvas; the 15.4 x 15.4 rating stars in the cards are instances of these |
| Star container frame | 96 x 232 | 5 | The internal canvas |

Square in the file (no radius stored): the hero photo, the four strip cards, the why-choose-us photo, the three
service-area photos, both testimonial cards, the accordion rows, both buttons, the stat badge rectangles, the footer
panel and the footer bar. The strip cards are a "rounded rectangle" layer type, but their radius is 0, and the photo
assets have no rounded corners baked in either (every corner pixel is opaque), so the rendered cards are sharp.

## Shadows and effects

Three effects exist in the file, and one of them is switched off.

| Layer | Effect |
| --- | --- |
| Avatar in testimonial card 1 (Ellipse 2, 74.22 x 74.22) | DROP_SHADOW, x 0, y 7.42, blur 7.42, spread 0, #000000 at 8%, visible |
| Avatar in testimonial card 2 (Ellipse 4, 74.22 x 75) | DROP_SHADOW, x 0, y 8, blur 8, spread 0, #000000 at 8%, visible |
| Testimonial cards themselves (Frame 14, Frame 18) | DROP_SHADOW, x 18.56, y 7.42, blur 74.22, spread 0, #000000 at 16%, **visible: false** |

There is no shadow on the buttons, the nav, the accordion rows, the newsletter panel or the stat badge. There is no
inner shadow, no layer blur and no background blur anywhere.

## Image layers, exact size

Left column is the layer box in the frame; the right column is the pixel size of the asset stored in the file, which is
useful for export sizes.

| Slot | Layer size | Source asset | Status |
| --- | --- | --- | --- |
| Hero photo | **1280 x 785** | 2000 x 1121 | VERIFIED |
| Strip card photo (four) | **254 x 373** each | 2000 x 1121, 2000 x 2000, 2000 x 2000, 1333 x 2000 | VERIFIED |
| Why choose us photo | **471 x 438** | 1415 x 2000 | VERIFIED |
| Service area photo, centre | **663 x 467** | 1333 x 2000 | VERIFIED |
| Service area photo, right | **663 x 467** | 2000 x 1445 | VERIFIED |
| Service area photo, bleeding left | **451 x 317** | 2000 x 1445 | VERIFIED |
| Testimonial avatar | **74.22 x 74.22** (card 1) and **74.22 x 75** (card 2) | 200 x 200 | VERIFIED |
| Testimonial card background photo | **542 x 229**, painted at 8% opacity | 2000 x 2000 | VERIFIED |
| Amenity icon frame | **34 x 34** (one layer, "Layer_1", is 36 x 36) | vector | VERIFIED |
| Google badge and its logo | badge **43 x 43**, logo **22.4 x 22.4** | vector | VERIFIED |
| Rating star | **15.4 x 15.4** | symbol instance | VERIFIED |
| Footer social circle and glyph | circle **40.8 x 40.8**, glyph 16.4 x 16.4 or 20.1 x 20.1 | vector | VERIFIED |
| Nav chevron and hero chevron | frame **23 x 23**, glyph 15.1 x 8.6 | vector | VERIFIED |
| Carousel dot | **11 x 11**, active pill **37 x 11** | vector | VERIFIED |
| Award symbol, why choose us | **56.77 x 47.1** | vector | VERIFIED |
| Logo | **111 x 53** | a text layer in Playfair Display SC 40, not an image | VERIFIED |
| Class photo, class photo wide, page header band, coach portrait | NOT IN FILE | | the template has no Classes, Details, Manage or Bookings frame |

All photos use fill mode FILL (cover crop). The hero also carries a #000000 overlay at 58%. The four strip cards carry
#000000 at 20% (cards 1 and 2), 38% (card 3) and 35% (card 4), and card 2 adds a linear gradient at 20% on top.

## Shared components

| Component | Values |
| --- | --- |
| Nav link | EB Garamond Regular 22, line height 25.41, letter spacing -0.4419, #FFFFFF. Row of five, 52.06 apart, boxes 54, 63, 76, 89 and 73 wide. |
| "Book Now" button | 99 x 42, fill #FFFFFF, radius 0, no shadow, padding 16 horizontal and 8 vertical. Label Manrope SemiBold 15, line height 25.41, letter spacing -0.4419, #23262D. |
| Newsletter button | 350 x 42, fill #1D1D1D (light frame) or #FFFFFF with #000000 label in dark, radius 0, no shadow, padding 16 / 8. Label Manrope SemiBold 15, line height 25.41, letter spacing 0. |
| Accordion row | 622 x 52, fill #787878 at 9%, radius 0, stack padding 11 horizontal and 10 vertical, inner row 591 x 32 with 13 padding, label at the left, 23 x 23 chevron at the right. Rows are 72 apart. |
| Testimonial card | 542 x 229, fill #1D1D1D at 3% (light) or #FFFFFF at 24% (dark), radius 0, shadow switched off, background photo at 8%, avatar 74.22 circle with a 1.86 px #1D1D1D stroke and the 8% shadow above. |
| Newsletter panel | 1056 x 222, radius 10, fill #1D1D1D at 10% (light) or #FFFFFF at 10% (dark). |
| Footer | White panel 1280 x 276 with a #23262D bar 1280 x 87 under it, identical in both frames. Links Manrope Regular 16 on a 46 px pitch, copyright Manrope Regular 20 #CFCFCF, logo Playfair Display SC 40 #393C42. |
| Inputs, tags, prices | NOT IN FILE. There is no form field, chip or price layer in either frame. |

## Colours

### Light frame

| Token | Value | Where it was read |
| --- | --- | --- |
| Page background | **#F7F7F7** | frame fill |
| Panel / surface | **#FFFFFF** | footer panel, header button |
| Surface 2 (rows, hover) | **#787878 at 9%**, which is **#ECECEC** over the page | accordion row fill, four times |
| Card surface | **#1D1D1D at 3%**, which is **#F0F0F0** over the page | testimonial cards |
| Newsletter panel | **#1D1D1D at 10%**, which is **#E1E1E1** over the page | Rectangle 15 |
| Ink | **#1D1D1D** | headings, paragraphs, labels, accordion text, card text |
| Muted text | **#B6B6B6** | the open accordion answer, 13 px |
| Faint text | #1D1D1D at 56% | "Find your location" |
| Caption | **#9E9D9D** | the 48 px "Chuo-dori" caption |
| Accent | **#FEA500** | icon vectors, dots, badges |
| Eyebrow | **#FFA600** | five eyebrow text layers |
| Stat badge | **#FFC964** frame on a #F7F7F7 core, text #2C2C2C | the 35 years badge |
| Footer link text | **#393C42** | footer links, footer logo, bullets |
| Copyright | **#CFCFCF** | footer bar line |
| Hairline | #FFFFFF at 14% | the 1162 px line under the header |

### Dark frame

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

## Typography

Every row was read from the layer itself. Dark frame values are identical except where the colour is noted.

| Role | Font and weight | Size | Line height | Letter spacing | Case | Colour |
| --- | --- | --- | --- | --- | --- | --- |
| Hero headline | Roslindale Deck Narrow Bold | 42 | 30.03 | 1 | Title | #FFFFFF |
| Hero sub-line | Manrope Medium | 21 | 38.45 | 1 | Title | #FFFFFF at 92% |
| Nav link | EB Garamond Regular | 22 | 25.41 | -0.4419 | as typed | #FFFFFF |
| Button label | Manrope SemiBold | 15 | 25.41 | -0.4419 (header) / 0 (newsletter) | as typed | #23262D / #FFFFFF |
| Eyebrow | Raleway Regular | 17 (14.917 on the services eyebrow) | 31.37 (27.53) | 3 (2.632) | Title | #FFA600 |
| About heading | Roslindale Deck Narrow Bold | 28 | 42 | -0.5456 | Title | #1D1D1D, #F5F5F5 dark |
| Section heading, why choose us ("Unmatched quality, trust, and service") | Roslindale Deck Narrow Bold | 28 | 31.37 | 0 | Title | #1D1D1D, #FFFFFF dark |
| Section heading, amenities ("Experience comfort, convenience, and care") | Roslindale Deck Narrow Bold | 22.815 | 36.85 | -0.4787 | Title | #1D1D1D, #ECECEC dark |
| Section heading, service offerings ("Explore Our Extensive Service Offerings") | Roslindale Deck Narrow Bold | 26 | 31.37 | 0 | Title | #1D1D1D, #FFFFFF dark |
| Section heading, testimonials ("What our clients say") | Roslindale Deck Narrow Bold | 26 | 31.37 | 0 | Title | #1D1D1D, #FFFFFF dark |
| About paragraph | Raleway Regular | 16 | 31.37 | 0 | Lower | #1D1D1D, #F5F5F5 dark |
| Amenity label | Raleway Regular (the "Wi-Fi" layer is Roslindale Deck Narrow Bold) | 16 | 31.37 | 0 | Lower (Wi-Fi is Upper) | #1D1D1D, #ECECEC dark |
| Amenity description | Raleway Regular | 10 | 19 | 0 | Lower | #1D1D1D, #ECECEC dark |
| Strip card label | Old Standard TT Regular | 20 | 31.37 | 0 | Lower / Upper, per card | #FFFFFF |
| Accordion label | Raleway Regular | 15 | 31.37 | 0 | Lower | #1D1D1D, #FFFFFF dark |
| Accordion answer | Raleway Regular | 13 | 22 | 0 | Lower | #B6B6B6 |
| Testimonial name | Manrope Bold | 24.83 | 27.83 | 0 | as typed | #1D1D1D, #FFFFFF dark |
| Testimonial meta | Raleway Regular 13.916, "27 reviews" Raleway Bold 14.844 | 13.916 / 14.844 | 27.83 | 0 | as typed | #1D1D1D, #FFFFFF dark |
| Testimonial age | Manrope Regular | 11.133 | 27.83 | 0 | as typed | #1D1D1D, #FFFFFF dark |
| Testimonial body | Raleway Regular (card 1), Manrope Medium (card 2) | 14.41 | 30 | 0 | as typed | #1D1D1D, #FFFFFF dark |
| Service paragraph | Raleway Regular | 16 | 27 | 0 | Lower | #1D1D1D, #FFFFFF dark |
| Service areas paragraph | Raleway Regular | 16 | 33 | 0 | Lower | #1D1D1D, #FFFFFF dark |
| Newsletter text | Raleway Regular | 16 | 33 | 0 | Lower | #1D1D1D, #FFFFFF dark |
| "Find your location" | Roslindale Deck Narrow Bold | 26 | 31.37 | 0 | Title | #1D1D1D at 56%, #FFFFFF at 56% dark |
| "Chuo-dori" caption | Raleway Regular | 48 | 19 | 0 | Lower | #9E9D9D, #FFFFFF dark |
| Stat badge number | Raleway Bold | 43.909 | 27.39 | 0 | Upper | #2C2C2C, #FFFFFF dark |
| Stat badge caption | Old Standard TT Regular | 16.598 | 17.8 | -0.3095 | Lower | #2C2C2C, #FFFFFF dark |
| Footer link and footer text | Manrope Regular (headings Manrope Bold) | 16 | 100% | 0 | as typed | #393C42 |
| Copyright | Manrope Regular | 20 | 100% | 0 | as typed | #CFCFCF |
| Logo | Playfair Display SC Regular | 40 | 100% | 0 | as typed | #FFFFFF header, #393C42 footer |

Two families are new against the earlier notes: **EB Garamond** for the nav links and **Old Standard TT** for the strip
card labels and the stat badge caption. Both are on Google Fonts.

## What the file does not contain

* No search bar, no search fields, no form inputs of any kind. Below the hero sub-line the only layer is a 23 x 23
  chevron at (629, 728).
* No tag or chip layer, and no price layer.
* No border colour token. The only strokes in the file are the two avatars (1.86 px and 2 px) and the Google badge
  (0.67 px). Dividers are 1 px lines, #FFFFFF at 14% under the header, #1D1D1D in the service band.
* No success, error or focus colour.
* No frames for Classes, Class details, Manage or Bookings, so no class photo, wide class photo, page header band or
  coach portrait size exists to read.
* No real copy. The template body text is placeholder Latin.

## Corrections to the earlier panel and render notes

These are the places where the earlier notes in docs/design-tokens.md disagreed with the file. The file wins.

| Earlier note | What the file says |
| --- | --- |
| Rounded corners on the photos, the search bar and the cards | No radius on any photo, card or button. The only radii are 10 on the newsletter panel, 21.5 on the 43 px badge circle, 5.5 on the 37 x 11 dot and 2 on the stars. |
| A soft shadow under the search bar | No search bar exists, and no shadow on anything except the two avatars. |
| Border colour #E2E2E2 on search fields | No such fill or stroke in either frame. |
| About heading 26 px | 28 px. 26 px is the testimonials heading. |
| About paragraph Manrope 400 16 | Raleway Regular 16. |
| Amenity label Roslindale 700 16, uppercase | Raleway Regular 16, lower case, on ten of the eleven labels. Only the "Wi-Fi" layer is Roslindale. |
| Accordion label Manrope 500 15 | Raleway Regular 15. |
| Nav links only known as "link sizes" | EB Garamond Regular 22, letter spacing -0.4419, 52.06 apart. |
| Strip card labels unknown | Old Standard TT Regular 20, #FFFFFF. |
| Newsletter block background #FAF9F7 | A #1D1D1D panel at 10%, which is #E1E1E1 over the page. |
| Nine amenity items in a three-column grid | Rows of four items, 278 wide: eleven items in the light frame over three rows, seven in the dark frame over two. |
| Dark card surface #383B42 | The accordion row computes to #373A40; the testimonial card computes to #585A5F. |
| Dark ink, muted and line still open | Ink #FFFFFF and #F5F5F5, muted #ECECEC, answer #B6B6B6, badge stroke #EAEAEA. There is no line token. |
| Button label size and padding open | Manrope SemiBold 15, padding 16 horizontal and 8 vertical, height 42, radius 0, no shadow. |

## For the other members

* **Member 2 (the rest of the Home page, light mode):** the strip, amenities, why choose us, testimonials, service
  offerings, newsletter and footer values are all in the tables above.
* **Member 3 (dark theme and the toggle):** the verified dark values are in the Colours section of this page.
  design-tokens.md section 3.2 and the dark layer measurements already contain the verified reference. The dark CSS remains yours. The frame has no dedicated visible theme toggle. For the About block, set `--home-about-ink: #F5F5F5` and `--home-stat-ink: #FFFFFF` in the future dark override. The page background token already drives the badge core and masks.
* **Member 4, 5, 6 and 7 (Classes, Class details, Manage, Book a class):** the template has no frame for these pages, so
  use the shared tokens above and keep your own layouts from the brief.
* The file's own 24 PNG files, 13 of them referenced by layers in the file, are the template's stock photos. They are
  not in this repo: their licence belongs to the template, and they add 40 MB. Use the team's own asset list instead.
