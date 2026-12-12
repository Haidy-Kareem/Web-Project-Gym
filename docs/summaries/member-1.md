# Member 1 summary

Owner: Member 1 (Haidy Abdelkareem Mahmoud).

## Phase 1: repository, design tokens and the top half of the Home page
- Repository starter `web-project-gym`. Check GitHub visibility, branch protection, and collaborator access separately.
- Folder tree with a `.gitkeep` in every empty folder, `.gitignore` (node_modules/, .env, .DS_Store, *.log) and the README skeleton with the six headings.
- `docs/design-tokens.md`: the Figma frame's size (1280 x 4888), section heights, colours, type, spacing, radius, shadows and image sizes, read from the file's own layers.
- `frontend/assets/css/base.css`: the reset, the `:root` tokens, the empty `[data-theme="dark"]` block for Member 3, container widths, the type scale, and the shared components (button, card, tag, form field, table, dialog, toast, empty state).
- `frontend/index.html` and `home.css` down to the first card row: header with the logo, the five page links and the Book Now button, the hero with its chevron, the About band and the four-photo strip, placed at the Figma coordinates.

## Phase 2: backend skeleton and server
- `backend/package.json`, `backend/.env.example` and `backend/server.js`: Express app, JSON and form parsers, cors, static front end, `GET /api/health`, the JSON 404 for unknown `/api` paths, one JSON error handler, and the Mongo connection before listen.
- `docs/api-skeleton.md`: how to install and run, the two model names and the seven routes.

## What I can explain in the viva
- Why the page is placed by frame coordinates and why `body` is `position: relative`.
- Why an empty CSS custom property is not the same as 0.
- Why Mongo connects before `app.listen`, and why the error handler is registered last.
