# Member 3 summary

Owner: Member 3. Empty on purpose.

Fill this with what you built, the files you touched and what you can explain in the viva. It feeds the README team table.

## What I built
- Dark theme: the `[data-theme="dark"]` block in `base.css`, `theme.js`, and the small script in the page head.
- The five class routes, the filters and price sorting (`?sort=price`) in `server.js`.
- `docs/api.md` and the colour table in `docs/design-tokens.md`.

## What I can explain in the viva
- The head script sets `data-theme` before the page is drawn, so there is no flash of the wrong theme.
- `theme.js` uses the saved choice first, then the system setting, and works if storage is blocked.
- CSS variables change with `data-theme`, so the layout does not change.
- `validateClass` uses the model's rules and returns the first failing field.
- A bad id is stopped by `mongoose.isValidObjectId` before it reaches MongoDB.
- Days are sorted by their place in `DAYS`, not alphabetically.
