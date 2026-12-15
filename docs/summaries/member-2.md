# Member 2 summary

Owner: Member 2.

## Phase 1: the rest of the Home page, light mode
- Amenities (11 items), Why choose us, Testimonials, Service offerings, Newsletter band and Footer in `frontend/index.html` and `home.css`, at the frame's section heights (page total 1280 x 4888).
- Photos are local files in `frontend/assets/img/`, from Unsplash (free licence). Reviewer avatars are plain initial badges. Every photo ships as WebP with a JPG fallback.

## Phase 2: the two models, data.js and seed.js
- `backend/models/Class.js` and `Booking.js`, `backend/data.js`, `backend/seed.js`, `docs/models.md`.

## Still open
- `data.js` holds the 12 classes of section 12.8 plus 20 more, so every one of the eight categories has four classes and the related-classes row on the details page can show three from the same category. The 12 class photos (`class-*.webp` 480x320 and `class-*-wide.webp` 1200x560, each with a .jpg fallback) and `class-placeholder.webp` are included so every path in `data.js` resolves; a class added later reuses its category's photo. Member 3 can replace them with better class-specific shots under the same names.
- Testimonial card 1 is the section 12.5 quote (Yara). Card 2 shows the 12.5 CTA line as a gym note, not a member review. The team must supply a second approved quote if one is wanted.
- Amenities, why-choose-us and services text is not in the copy sheet. It now uses only facts from the copy sheet, the 12.8 class table and the footer (rooms, class names, hours, beginner levels). No facilities such as showers, lockers, Wi-Fi or parking are claimed. The team can still supply marketing text.
- Footer uses the 12.5 address, hours and email; the phone number is the sheet's placeholder.
- `seed.js` has not been run against MongoDB (checked with Mongoose validation only).

## What I can explain in the viva
- A section has a fixed height and its children are `position: absolute` at the frame coordinates, so changing text does not move other sections.
- `<details name="faq">` gives an accordion with one open row and no JavaScript.
- `required`, `enum`, `min`, `max` and `match` are checked by Mongoose before saving; `unique` is an index checked by MongoDB.
- `classId` is an ObjectId with `ref: 'Class'`; `className` is copied so the bookings list needs no join.
- `seed.js` runs `deleteMany` before `insertMany`, so running it twice should still leave 12; it disconnects so the process ends.
