# API reference

Owner: Member 3 for the class routes, Member 4 for the booking routes.

This document describes the seven API routes, their request parameters, successful responses, and possible error codes.

## The seven routes

| # | Method and path | Owner | Query or body | Success | Errors |
| --- | --- | --- | --- | --- | --- |
| 1 | GET /api/classes | Member 3 | query, all optional: category, level, day, q (searches name and coach), sort=price | 200, array sorted by day (Sat to Fri) then startTime; with sort=price, cheapest first | 400 unknown filter or sort value, 500 |
| 2 | GET /api/classes/:id | Member 3 | id in the path | 200, one class | 400 malformed id, 404 not found, 500 |
| 3 | POST /api/classes | Member 3 | name, category, level, coach, day, startTime, durationMinutes, price, capacity, room, description; optional image, isActive | 201, the new class | 400 missing or invalid field or repeated name, 500 |
| 4 | PUT /api/classes/:id | Member 3 | any of the POST fields | 200, the updated class | 400 malformed id or invalid field, 404 not found, 500 |
| 5 | DELETE /api/classes/:id | Member 3 | id in the path | 200, {message, id} | 400 malformed id, 404 not found, 500 |
| 6 | GET /api/bookings | Member 4 | none | 200, array with className | 500 |
| 7 | POST /api/bookings | Member 4 | fullName, email, phone, classId, preferredDate, spots, notes | 201, the new booking | 400 missing or invalid field, 404 classId not found |

Errors from the class routes are JSON:

`{ "error": "message", "field": "fieldName" }`

On a 500, `field` is null.

## Two curl examples

In Windows PowerShell type `curl.exe` instead of `curl`.

### Success

```bash
curl -i "http://localhost:3000/api/classes?category=Yoga"
```

Expected response: `200 OK` with two classes: Sunrise Yoga Flow, then Power Vinyasa.

### Failure

```bash
curl -i http://localhost:3000/api/classes/123
```

Expected response:

`400 Bad Request`

```json
{
  "error": "Invalid class id",
  "field": "id"
}
```

## Verified Status Codes (Postman)

The following status codes were verified using Postman:

| Request | Actual Status |
|---|---:|
| GET /api/bookings | 200 |
| POST /api/bookings – Success | 201 |
| POST /api/bookings – Invalid Email | 400 |
| POST /api/bookings – Invalid Phone | 400 |
| POST /api/bookings – Class Not Found | 404 |
| GET /api/classes | 200 |
| GET /api/classes – Invalid Category | 400 |
| GET /api/classes/:id – Success | 200 |
| GET /api/classes/:id – Invalid ID | 400 |
| POST /api/classes – Success | 201 |
| POST /api/classes – Invalid Category | 400 |
| PUT /api/classes/:id – Success | 200 |
| PUT /api/classes/:id – Invalid Price | 400 |
| DELETE /api/classes/:id – Success | 200 |
| DELETE /api/classes/:id – Invalid ID | 400 |
