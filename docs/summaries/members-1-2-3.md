# Shared summary: Haidy, Nouran and Nada

**Members:** Haidy Abdelkareem Mahmoud, Nouran Muhammad Ghopashy, Nada Mahrous Muhammad

We worked on these parts together.

## Phase 1

**Repository and design system**
- Repository starter, folder tree, `.gitignore` and README skeleton.
- `docs/design-tokens.md`: the Figma frame size (1280 x 4888), section heights, colours, type, spacing, radius, shadows and image sizes.
- `frontend/assets/css/base.css`: reset, `:root` tokens, container widths, type scale and shared components (button, card, tag, form field, table, dialog, toast, empty state).

**Home page, light mode**
- `frontend/index.html` and `home.css`: header, hero, About band, photo strip, card row, Amenities, Why choose us, Testimonials, Service offerings, Newsletter band and Footer.
- Local photos from Unsplash, in WebP with a JPG fallback.

**Dark theme**
- The `[data-theme="dark"]` block in `base.css`, using the values of the Figma dark frame.
- Dark values for tokens the frame does not contain, chosen so text stays readable.
- `frontend/assets/js/theme.js` and the head script on every page.

## Phase 2

**Backend**
- `backend/package.json`, `.env.example` and `server.js`: Express app, JSON and form parsers, cors, static front end, `GET /api/health`, JSON 404 for unknown `/api` paths, one error handler, and the MongoDB connection before listen.
- `backend/models/Class.js` and `Booking.js`, `backend/data.js` (32 classes) and `backend/seed.js`.

**Class routes**
- `GET /api/classes` with `category`, `level`, `day`, `q` and `sort=price`.
- `GET /api/classes/:id`, `POST /api/classes`, `PUT /api/classes/:id`, `DELETE /api/classes/:id`.
- `validateClass` and `checkId` for validation and error responses.

**Documentation:** `docs/api.md`, `docs/api-skeleton.md`, `docs/models.md`.

## What we can explain in the viva

**Layout and theme**
- Each Home section has a fixed height, and its children are placed at the Figma coordinates with `position: absolute`. This is also why `body` is `position: relative`.
- An empty CSS custom property is not the same as 0.
- `<details name="faq">` gives an accordion with one open row and no JavaScript.
- The head script sets the theme before the first paint, so there is no flash of the wrong theme.
- `theme.js` uses the saved choice first, then the system setting, and still works if `localStorage` throws.
- CSS variables let the dark theme change colours without changing the layout.

**Database**
- `required`, `enum`, `min`, `max` and `match` are checked by Mongoose before saving. `unique` is an index checked by MongoDB.
- `classId` is an ObjectId with `ref: 'Class'`. `className` is copied so the bookings list needs no join.
- `seed.js` runs `deleteMany` before `insertMany`, so running it twice does not create duplicates.

**Server and routes**
- MongoDB connects before `app.listen`, and the error handler is registered last.
- A malformed id gets `400` before any query. A valid id that does not exist gets `404`.
- A repeated class name gives MongoDB error `11000`, returned as `400` on `name`.
- `PUT` validates the merged document, so a partial update cannot leave a class invalid.
- Days are sorted with `DAYS.indexOf`, so the week runs Saturday to Friday, not alphabetically.
