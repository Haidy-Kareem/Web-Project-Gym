# API skeleton

Owner: Member 1. Member 3 fills the class routes, Member 4 the booking routes, and both append to docs/api.md.
This file is only what a member needs to run the server before any route exists.

## How to install and run

1. Install Node.js and MongoDB, and start MongoDB locally.
2. From `backend/`, copy `.env.example` to `.env` and check the two values:

   | Variable | Example | Meaning |
   | --- | --- | --- |
   | PORT | 3000 | The port Express listens on |
   | MONGO_URI | mongodb://127.0.0.1:27017/forge_gym | The local database name |

3. `npm install`
4. `npm run seed` (once Member 2 has written data.js and seed.js)
5. `npm run dev`

The server serves the front end from `frontend/`, so the site opens at http://localhost:3000, not as a file.

## The two models

| Model | File | Collection | Holds |
| --- | --- | --- | --- |
| Class | backend/models/Class.js | classes | The gym classes the site shows (13 fields) |
| Booking | backend/models/Booking.js | bookings | The bookings a visitor creates (10 fields) |

## The seven routes

None of these are implemented yet. The two `server.js` route banners mark where each one goes.

| # | Method and path | Built by | Body or query | Success | Errors |
| --- | --- | --- | --- | --- | --- |
| 1 | GET /api/classes | Member 3 | ?category= &level= &day= &q= &sort= | 200, array of classes | 400 unknown filter value |
| 2 | GET /api/classes/:id | Member 3 | id in the path | 200, one class | 400 malformed id, 404 not found |
| 3 | POST /api/classes | Member 3 | name, category, level, coach, day, startTime, durationMinutes, price, capacity, room, description | 201, the created class | 400 missing or invalid field |
| 4 | PUT /api/classes/:id | Member 3 | any subset of the POST fields | 200, the updated class | 400 invalid field, 404 not found |
| 5 | DELETE /api/classes/:id | Member 3 | id in the path | 200, {message, id} | 400 malformed id, 404 not found |
| 6 | GET /api/bookings | Member 4 | none | 200, array with className | 500 only |
| 7 | POST /api/bookings | Member 4 | fullName, email, phone, classId, preferredDate, spots, notes | 201, the created booking | 400 missing or invalid field, 404 classId not found |

Implemented and working already:

| Method and path | Built by | Success | Errors |
| --- | --- | --- | --- |
| GET /api/health | Member 1 | 200, {ok:true, db:'connected'} | 500 when the database is down |

Errors always answer JSON in the shape `{error: "message", field: "name"}`, with `field` present only when one field is at fault.
