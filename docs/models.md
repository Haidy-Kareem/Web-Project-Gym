# Models

Owner: Member 2. Matches `backend/models/`. Both models also get `createdAt` and `updatedAt` from timestamps.

## Class (13 fields)

| Field | Type | Required | Rule |
| --- | --- | --- | --- |
| name | String | yes | unique, trimmed, 3 to 80 characters |
| category | String | yes | Yoga, Strength, Cardio, Cycling, Boxing, Pilates, CrossFit, Dance |
| level | String | yes | Beginner, Intermediate, Advanced, All levels |
| coach | String | yes | trimmed, 2 to 60 characters |
| day | String | yes | Sat, Sun, Mon, Tue, Wed, Thu, Fri |
| startTime | String | yes | HH:MM, 24 hour |
| durationMinutes | Number | yes | 15 to 180 |
| price | Number | yes | 0 or more (EGP) |
| capacity | Number | yes | 1 to 40 |
| room | String | yes | trimmed |
| description | String | yes | trimmed, 20 to 400 characters |
| image | String | no | local path; default /assets/img/classes/class-placeholder.webp |
| isActive | Boolean | no | default true |

## Booking (9 fields plus timestamps)

| Field | Type | Required | Rule |
| --- | --- | --- | --- |
| fullName | String | yes | trimmed, 2 to 60 characters |
| email | String | yes | trimmed, lowercased, email pattern |
| phone | String | yes | local mobile only: 010, 011, 012 or 015 plus 8 digits, no +20 |
| classId | ObjectId (ref Class) | yes | the route checks that the class exists |
| className | String | yes | copied from the class by the POST route |
| preferredDate | Date | yes | today or later |
| spots | Number | yes | whole number, 1 to 6; default 1 (send null to see the required error) |
| notes | String | no | up to 200 characters |
| status | String | no | pending (default), confirmed, cancelled |

## Notes for the routes

- Member 3: `import Class, { CATEGORIES, LEVELS, DAYS } from './models/Class.js'`. Sort by `DAYS.indexOf(day)`, then `startTime`; a plain sort on `day` is alphabetical.
- Member 3: a repeated `name` is not a validation error. MongoDB rejects it with `error.code === 11000`; answer 400 with `field: 'name'`.
- Member 3 and 4: for updates pass `{ runValidators: true }`, otherwise Mongoose skips these rules.
- Member 4: look up the class by `classId` and set `className` **before** validating or creating the booking, because it is now required.
- Member 4: "newest first" is `.sort({ createdAt: -1 })`.
