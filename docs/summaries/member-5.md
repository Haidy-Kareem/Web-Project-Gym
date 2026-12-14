# Member 5 Summary

**Owner:** Member 5 (Mohamed Ahmed Fathy)
**Responsibility:** Class Details page, and fetch on Home and Classes.

## 1. What I Built

- Built the Class Details page: wide class photo, breadcrumb, category and level tags, facts grid, description, what to bring list, coach block, Book button and three related classes. It shows static content, ready for Member 6 to connect.
- Added seven coach portraits (320 x 320) and updated the coach names in the seed data.
- Created `api.js`, one place for all API requests, with JSON parsing, a timeout and one error shape.
- Created `home.js`, which fills the Home page card row from `GET /api/classes`.
- Reworked `classes.js` so the category, level and search filters use the API, and the filters stay in the URL after a reload.
- Added loading, empty and error messages.

## 2. Files Worked On

- `frontend/class-details.html`
- `frontend/assets/css/details.css`
- `frontend/assets/js/api.js`
- `frontend/assets/js/home.js`
- `frontend/assets/js/classes.js`
- `frontend/index.html`
- `frontend/classes.html`
- `frontend/assets/css/home.css`
- `frontend/assets/img/coaches/`
- `backend/data.js`
- `docs/pages/details.md`
- `docs/summaries/member-5.md`

## 3. What I Can Explain in the Viva

- How `fetch`, `async` and `await` work in `api.js`.
- How errors and the request timeout are handled.
- How the Home cards are filled without changing the layout.
- How the filters become query parameters such as `?category=Yoga`.
- How the class cards are built from the API response.
- How the Class Details page is structured.

## 4. Testing

Checked in a browser with the Express server and a seeded MongoDB, in light and dark themes:

- The Home, Classes and Class Details pages loaded without script errors or broken images.
- The category and level filters, search, Clear and reload worked.
- With the API unreachable, the Home page showed an error message.
