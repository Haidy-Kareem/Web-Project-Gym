# Manage page (Member 6)

**Page:** `frontend/manage.html` · **Styles:** `frontend/assets/css/manage.css` · **Script:** `frontend/assets/js/manage.js`

The admin page for the class timetable. Every change is saved in MongoDB through the class API, so it stays after a server restart.

## What the page shows

1. **Header band.** Title "Manage Classes", a short description and the `+ Add Class` button.
2. **Classes table.** One row per class: thumbnail, name, category, coach, day, time, price, and Edit / Delete buttons. Filled by `GET /api/classes`.
3. **Side panel.** Opens from the right. One form is used for both Add and Edit; the title and the button text change with the mode. It has all 13 fields of the Class model.
4. **Delete dialog.** "Are you sure you want to delete this class?" with Cancel and Confirm Delete.
5. **Toasts.** One message per outcome: added, updated, deleted, or "Something went wrong."
6. **Empty state.** Shown instead of the table when the database has no classes.

## Form fields (same as `docs/models.md`)

| Field (`name`) | Control | Rule |
| --- | --- | --- |
| name | text | required, 3 to 80 characters, unique |
| category | select | Yoga, Strength, Cardio, Cycling, Boxing, Pilates, CrossFit, Dance |
| level | select | Beginner, Intermediate, Advanced, All levels |
| coach | text | required, 2 to 60 characters |
| day | select | Sat to Fri (shown as full day names, sent as `Sat`, `Sun`...) |
| startTime | time | required, `HH:MM` |
| durationMinutes | number | required, 15 to 180 |
| capacity | number | required, 1 to 40 |
| price | number | required, 0 or more (EGP) |
| room | text | required |
| description | textarea | required, 20 to 400 characters |
| image | text | optional, empty means the default photo |
| isActive | checkbox | default checked |

Each field has a label, an `id` (`f-<name>`), a `name`, a required mark and an error slot (`err-<name>`).

## API used

| Action | Request | After success |
| --- | --- | --- |
| Load table | `GET /api/classes` | rows or empty state |
| Add | `POST /api/classes` | close panel, refresh, toast |
| Edit | `PUT /api/classes/:id` | close panel, refresh, toast |
| Delete | `DELETE /api/classes/:id` | close dialog, refresh, toast |

## Errors and safety

- A `400` answer is `{ "error": "...", "field": "name" }`. The message is written in the error slot of that field, the field gets `aria-invalid`, and it receives focus. No `alert()` is used.
- An error with no field (server down, 500) appears at the top of the form and as an error toast.
- The Save button is disabled while a request is running, and `saving` blocks a second submit, so a double click creates one class only.
- All text from the server is escaped before it goes into the table (`escapeHTML`).

## Hooks used by `manage.js`

`#classes-tbody`, `#table-wrap`, `#table-status`, `#empty-state`, `#add-class-btn`, `#class-panel`, `#panel-backdrop`, `#panel-title`, `#class-form`, `#form-error`, `#form-submit`, `#delete-dialog`, `#delete-name`, `#delete-confirm`, `#toast-area`. Table buttons use `data-action="edit"` and `data-action="delete"`; each row has `data-id`.
