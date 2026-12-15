# Forge Fitness Club

A small-group gym in Alexandria with a full week of coached classes, four in each of eight
categories. The site shows the weekly
timetable, one page per class, a booking form that saves a spot in MongoDB, and a staff page for
adding, editing and deleting classes. The Home page is rebuilt from the Figma reference design in both its
light and dark themes; the other pages are the team's own design.

# Project structure

```
your-project/
|-- backend/              Express server and the MongoDB models
|   |-- server.js         the app, GET /api/health and the seven class and booking routes
|   |-- models/           Class.js (13 fields) and Booking.js (9 fields), with the validation rules
|   |-- data.js           the timetable seed: 32 classes, four in each of the eight categories
|   |-- seed.js           empties the classes collection and inserts data.js
|   |-- package.json      the four dependencies and the start, dev and seed scripts
|   |-- .env.example      the two environment variables, with the local defaults
|   `-- postman/          the API test collection and its environment
`-- frontend/             the pages, served by the same server at http://localhost:3000
    |-- index.html        Home, rebuilt from the Figma frame in light and dark
    |-- classes.html      the listing page with the category, level and search filters
    |-- class-details.html  one class, its coach and three related classes
    |-- manage.html       the staff page: add, edit and delete a class
    |-- bookings.html     the booking form for the second collection
    |-- assets/css/       base.css (tokens and shared components) plus one stylesheet per page
    |-- assets/js/        api.js (the only file that calls fetch) plus one script per page
    `-- assets/img/       local photos, WebP with a JPG fallback
```

# Team

| Name | Student ID | GitHub | Main contribution |
| --- | --- | --- | --- |
| Haidy&nbsp;Abdelkareem&nbsp;Mahmoud<br><br>Nouran&nbsp;Muhammad&nbsp;Ghopashy<br><br>Nada&nbsp;Mahrous&nbsp;Muhammad | 2406241868<br><br>2406247639<br><br>2406242455 | Haidy-Kareem<br><br>nouranghopashy08<br><br>nadaaamahrous | Worked on this together. **Phase 1:** repository, design tokens, the whole Home page (light mode), the dark theme and the theme toggle. **Phase 2:** backend skeleton and server, the two models, data.js and seed.js, the five class routes and the category filter. |
| Mohamed&nbsp;Adel&nbsp;Mohamed | 2406246774 | MohammedAdel21 | **Phase 1:** the Classes page. **Phase 2:** the two booking routes and the Postman collection. |
| Mohamed&nbsp;Ahmed&nbsp;Fathy | 2406242628 | moahed34534 | **Phase 1:** the Class details page. **Phase 2:** fetch on the Home and Classes pages. |
| Nour&nbsp;Eldin&nbsp;Ashraf&nbsp;Saleh | 2406242596 | NourAka780 | **Phase 1:** the Manage page. **Phase 2:** fetch on the Class details and Manage pages. |
| Mazen&nbsp;Mohamed&nbsp;Mamoun | 2406242070 | Mazen-gt | **Phase 1:** the Book a class page. **Phase 2:** the booking form, the README and the submission. |

# Tech stack

**Front end**

- HTML5, no framework and no page builder.
- CSS3: custom properties for the colour and type tokens, Grid and Flexbox for layout, one page
  stylesheet per page on top of `frontend/assets/css/base.css`.
- Vanilla JavaScript: `fetch` with `async`/`await` in `frontend/assets/js/api.js`, one page script per
  page. No library, no bundler.
- Google Fonts: Playfair Display, Playfair Display SC, Manrope, Raleway, EB Garamond, Old Standard TT.

**Back end**

- Node.js (tested on Node 22) with ES modules.
- Express 4 for the routes, `express.json` and `express.urlencoded` for request bodies, `cors` for
  cross-origin calls, and `express.static` so the same server serves the front end.
- MongoDB with Mongoose 8: the `Class` and `Booking` models, plus validation and the unique name index.
- `dotenv` for the two environment variables and `nodemon` for development restarts.

# How to run

**What to install**

1. Node.js 18 or newer.
2. MongoDB Community Server, running locally on the default port 27017.

**Environment variables**

Copy `backend/.env.example` to `backend/.env` and change a value only if your setup differs:

| Variable | Example | Meaning |
| --- | --- | --- |
| `PORT` | `3000` | The port the server listens on |
| `MONGO_URI` | `mongodb://127.0.0.1:27017/forge_gym` | The local database the server and `seed.js` use |

Both have a default in the code, so the project also starts without a `.env` file. `.env` is listed in
`.gitignore` and is never uploaded; `.env.example` is the file that is uploaded.

**Commands**

```bash
cd backend
npm install
npm run seed
npm run dev
```

Then open <http://localhost:3000>. The server serves `frontend/` as static files, so the pages and the
API share one origin and one port. `npm run seed` empties the `classes` collection and inserts the
classes of `backend/data.js`; running it twice still leaves the same set. `npm start` runs the server
without `nodemon`.

Do not commit `node_modules/` or `.env`: both are in `.gitignore`.

The seed holds 32 classes, four in every one of the eight categories, so the related-classes row on
the Class details page always has three classes of the same category to show. `npm run seed` empties
the classes collection before it inserts, so running it again gives the same set rather than
duplicates. Bookings are not touched by the seed.

# API routes

Every answer is JSON. An error is `{ "error": "message", "field": "name" }`, where `field` names the
one field at fault, or `null` when no single field is.

| Method | Route | What it does | Success | Errors |
| --- | --- | --- | --- | --- |
| GET | `/api/health` | Reports whether the server is connected to MongoDB | 200 `{ ok: true, db: "connected" }` | 500 when the database is down |
| GET | `/api/classes` | All classes, sorted by day (Sat to Fri) then start time. Optional query: `category`, `level`, `day`, `q` (searches name and coach), `sort=price` (cheapest first) | 200, array of classes | 400 unknown filter or sort value |
| GET | `/api/classes/:id` | One class by its id | 200, one class | 400 malformed id, 404 not found |
| POST | `/api/classes` | Adds a class. Body: `name`, `category`, `level`, `coach`, `day`, `startTime`, `durationMinutes`, `price`, `capacity`, `room`, `description`; optional `image`, `isActive` | 201, the created class | 400 missing or invalid field, or a repeated name |
| PUT | `/api/classes/:id` | Edits a class. Body: any subset of the POST fields | 200, the updated class | 400 malformed id or invalid field, 404 not found |
| DELETE | `/api/classes/:id` | Deletes a class | 200 `{ message, id }` | 400 malformed id, 404 not found |
| GET | `/api/bookings` | All bookings, newest first, each with the class name copied in | 200, array of bookings | 500 |
| POST | `/api/bookings` | Creates a booking. Body: `fullName`, `email`, `phone` (Egyptian mobile, `01` and 8 digits), `classId`, `preferredDate` (today or later), `spots` (1 to 6), optional `notes` | 201, the created booking | 400 missing or invalid field, 404 classId not found |

Any other `/api` path answers a JSON 404, never an HTML page.

The Postman collection in `backend/postman/` runs the same routes by hand: one request per route with
a saved example of a success and a failure, and an environment file holding `baseUrl`. The status codes
it recorded are listed in `docs/api.md`.

# Screenshots

Home, light and dark. The page is built to the Figma frame, 1280 x 4888, in both themes.

![Home page, light theme](docs/screenshots/home-light.jpg)
![Home page, dark theme](docs/screenshots/home-dark.jpg)

Classes page, light and dark.

![Classes page, light theme](docs/screenshots/classes-light.jpg)
![Classes page, dark theme](docs/screenshots/classes-dark.jpg)

Class details page, light and dark.

![Class details page, light theme](docs/screenshots/class-details-light.jpg)
![Class details page, dark theme](docs/screenshots/class-details-dark.jpg)

Manage page, light and dark.

![Manage page, light theme](docs/screenshots/manage-light.jpg)
![Manage page, dark theme](docs/screenshots/manage-dark.jpg)

Book a class page, light and dark.

![Book a class page, light theme](docs/screenshots/bookings-light.jpg)
![Book a class page, dark theme](docs/screenshots/bookings-dark.jpg)
