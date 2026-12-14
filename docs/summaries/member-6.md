# Member 6 Summary

**Owner:** Nour EL-Din Ashraf Saleh
**Responsibility:** The Manage page, and fetch on Class details and Manage.

## 1. What I Built

- Built the Manage page: header band, classes table, side panel with one form for Add and Edit, delete confirmation dialog, toast area and empty state. The form has the 13 fields of the Class model, and Category, Level and Day are selects with the same options as the model enums.
- Wrote `manage.js`: loads classes with GET, adds with POST, edits with PUT (the panel is pre-filled), deletes with DELETE, and refreshes the table after each action with one toast per outcome.
- Field errors from a 400 answer appear next to the field (`{ error, field }`), never in an alert. The Save button is disabled while a request is running, so a double click cannot create two classes.
- Wrote `class-details.js`: reads `?id=`, checks it, fetches the class, fills every `data-field`, updates the page title, fetches three related classes (same category first, topped up from other categories because the seed data has at most two classes per category), and shows "We could not find that class" with a link back for a 404 or a bad id. The Book this class button goes to `bookings.html?class=<id>`.
- Removed the static rows from Manage and the static class content from Class details.

## 2. Files Worked On

- `frontend/manage.html`
- `frontend/assets/css/manage.css`
- `frontend/assets/js/manage.js`
- `frontend/assets/js/class-details.js`
- `frontend/class-details.html` (static content removed, scripts added)
- `frontend/assets/css/details.css` (loading and not-found states added)
- `docs/pages/manage.md`
- `docs/summaries/member-6.md`

## 3. What I Can Explain in the Viva

- How `manage.js` reads the form with one loop because every input `name` equals a model field.
- How one form and one side panel serve both Add (POST) and Edit (PUT), using `data-mode` and `data-id`.
- How event delegation handles every Edit and Delete button with one listener on the table body.
- How the 400 error `{ error, field }` is matched to the error slot `err-<field>`.
- How the `saving` flag and the disabled button stop a double submit.
- How `class-details.js` validates the id (24 hex characters), handles 404 and bad ids, and builds the related classes (same category first, then other classes to reach three).
- Why text from the server goes through `escapeHTML`.

## 4. Testing

Run with `npm run seed` then `npm run dev`, open `http://localhost:3000/manage.html`.

- [ ] Open Manage: all seeded classes appear.
- [ ] Add a class: it appears and a success toast shows.
- [ ] Edit a class: the panel is pre-filled and the table updates.
- [ ] Delete a class: the dialog appears and the row disappears.
- [ ] Delete every class (or empty database): the empty state shows.
- [ ] Save an empty form or a repeated name: the error shows next to the field.
- [ ] Double click Save: only one class is created.
- [ ] Open `class-details.html?id=<id>`: the data, the title and three related classes show.
- [ ] Open `class-details.html?id=abc` and a valid but unknown id: the not-found message shows.
- [ ] Book this class opens `bookings.html?class=<id>`.
- [ ] Light and Dark theme on both pages.
