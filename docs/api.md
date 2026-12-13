# API reference

Owner: Member 3 for the class routes, Member 4 for the booking routes. Empty on purpose.

Fill this with the seven-route table: method, path, request body or query, success code and body, error codes. Then add
two curl examples. Member 4 appends the verified status codes after the Postman run. Section 12.9 of the team
distribution document has the table to start from.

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

Errors from the class routes are JSON: `{ "error": "message", "field": "fieldName" }`. On a 500, `field` is null.

## Two curl examples

In Windows PowerShell type `curl.exe` instead of `curl`.

Success:

```
curl -i "http://localhost:3000/api/classes?category=Yoga"
```

`200 OK` with two classes: Sunrise Yoga Flow, then Power Vinyasa.

Failure:

```
curl -i http://localhost:3000/api/classes/123
```

`400 Bad Request` with `{"error":"Invalid class id","field":"id"}`
