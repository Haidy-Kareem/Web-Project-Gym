# Member 7 summary

## What I built

- **Phase 1:** the Book a class page: header band, booking form, "Your booking" summary panel, success panel, list of bookings already made with a loading, error and empty state, and a link back to Classes. Light and dark themes come from the shared `base.css` tokens.
- **Phase 2:** `bookings.js` (fill the class select, preselect `?class=`, POST the form, per-field errors, success panel, refresh the list), the README and the submission record.

## Files I touched

`frontend/bookings.html`, `frontend/assets/css/bookings.css`, `frontend/assets/js/bookings.js`, `docs/pages/bookings.md`, `docs/summaries/member-7.md`, `docs/submission.md`, `README.md`, `docs/screenshots/bookings-*`.

## What I can explain in the viva

- Why `bookings.js` reads the form with `FormData` and why `spots` is turned into a number (the server rejects a text "2").
- How an error `{ error, field }` from the server finds the matching `data-error-for` slot.
- Why the list uses `textContent` and not `innerHTML` (typed text can never run as code), and why it hides email and phone.
- Why the date is built from local time for `min` but read as UTC for the weekday.
- Why the submit button is disabled during the request.

