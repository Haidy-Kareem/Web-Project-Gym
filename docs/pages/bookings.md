# Book a class page

Owner: Member 7. Files: `frontend/bookings.html`, `assets/css/bookings.css`, `assets/js/bookings.js`.
Head, header and footer are copied from `classes.html`; fields, buttons, tags and the empty state come from `base.css`.

## What the page shows

| Section | What it is | API fields it needs |
| --- | --- | --- |
| A. Header band | Title and one line of text | none |
| B. Success panel | Shown after a booking is saved, with a link back to Classes | `fullName`, `className`, `preferredDate`, `spots`, `status` of the new booking |
| C. Booking form | fullName, email, phone, class, preferredDate, spots (1 to 6), notes | sends `fullName`, `email`, `phone`, `classId`, `preferredDate`, `spots`, `notes` |
| D. Your booking summary | Fills as the form is filled: class, coach, day and time, room, chosen date, spots, total price | class `name`, `coach`, `day`, `startTime`, `room`, `price` |
| E. Bookings already made | A card per booking, newest first, with a loading message, an error message and an empty state | `className`, `fullName`, `spots`, `preferredDate`, `status` (email and phone are not shown) |

## How it talks to the server

1. `GET /api/classes` fills the class select (the option value is the class `_id`). `bookings.html?class=<id>` preselects that class.
2. `POST /api/bookings` sends the form. A 201 shows the success panel, clears the form and reloads the list.
3. A 400 or 404 answers `{ error, field }`; the message appears under that field. Any other failure appears in the general error slot at the top of the form.
4. `GET /api/bookings` fills the list.

The submit button is disabled while a request is in flight, so a double click cannot create two bookings.
No data is written in the HTML or JavaScript: classes and bookings come only from the API.
