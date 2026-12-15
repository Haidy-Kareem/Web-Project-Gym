# Member 3 summary

Owner: Member 3.

## What I built

### Phase 1: the dark theme
- The `[data-theme="dark"]` block in `frontend/assets/css/base.css`: every token the light theme
  declares gets its dark value there, read from the Figma "Dark Theme" frame (page `#23262D`, rows
  `#373A40`, cards `#585A5F`, panel `#393C42`, ink `#FFFFFF`, body `#F5F5F5`, muted `#ECECEC`).
- The `--home-*` variables the Home page reads, so `home.css` needs no dark rules of its own, plus the
  two Home differences no variable covers: the testimonial badge and the amenity row the dark frame
  does not have.
- Dark values for the tokens the frame does not contain (`--brand-soft`, `--success`, `--danger`,
  `--focus`, `--shadow`). Their light values are unreadable on the dark background: a toast in
  `#1f7a4d` on `#393c42` is about 2:1, and white text on the light pink tag is under 1.5:1.
- `frontend/assets/js/theme.js` and the three-line script in the head of every page: the head script
  sets `data-theme` before the first paint, `theme.js` keeps the button in step, saves the choice in
  `localStorage` and follows the system setting while no choice is saved. The button is fixed to the
  bottom left on every page, including Home, and its label names the action it performs ("Light
  theme" while the dark theme is on).
- `docs/api.md` and the light/dark colour table in `docs/design-tokens.md` (sections 3.2 and 11).

### Phase 2: the five class routes in `backend/server.js`
- `GET /api/classes` with `category`, `level`, `day`, `q` (searches name and coach) and `sort=price`.
  An unknown value for any of them answers `400` with the field that is wrong. Sorting is by
  `DAYS.indexOf(day)` then `startTime`, so the week order is Sat to Fri rather than alphabetical.
- `GET /api/classes/:id`, `POST /api/classes`, `PUT /api/classes/:id` and `DELETE /api/classes/:id`.
- `validateClass` builds a `Class` from the body and returns the first failing field through Mongoose's
  own rules, so the route and the model cannot disagree. `checkId` stops a malformed id with `400`
  before it reaches MongoDB. A repeated name is a `11000` from MongoDB, answered as `400` on `name`.
  `PUT` validates the merged document, so a partial body cannot leave a class invalid.

## Files I touched
- `frontend/assets/css/base.css` (the dark block, the theme toggle, the dark token values)
- `frontend/assets/js/theme.js`
- the head script in `index.html`, `classes.html`, `class-details.html`, `manage.html`, `bookings.html`
- `backend/server.js` (the class routes)
- `docs/api.md`, `docs/design-tokens.md`, `docs/summaries/member-3.md`

## What I can explain in the viva
- Why the head script runs before the page is drawn: the theme attribute is set before first paint, so
  there is no flash of the wrong theme.
- Why `theme.js` reads the saved choice first, then the system setting, and why it still works when
  `localStorage` throws (private mode).
- Why CSS variables mean the dark theme changes no layout: the same box model, only different values.
- Why the dark tokens the frame does not contain had to be chosen rather than copied, and how the
  contrast of a toast, a danger button and a tag drove those values.
- How `validateClass` turns a Mongoose `ValidationError` into `{ error, field }` by walking the same
  field list the routes copy from the body.
- Why a bad id is rejected with `mongoose.isValidObjectId` before a query, and why that is a `400` and
  not a `404`.
- Why the day sort uses `DAYS.indexOf` and not `localeCompare`.
