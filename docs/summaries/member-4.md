# Member 4 Summary

**Owner:** Member 4  
**Responsibility:** Classes Page and Booking API.

## 1. What I Built

- Created the Classes page for Forge Fitness Club.
- Added class category filters, level filtering, and search functionality.
- Added a Clear Filters button to reset all filters.
- Displayed class cards containing images, names, categories, coaches, schedules, durations, descriptions, and prices.
- Integrated the Classes page with the backend API.
- Added loading, empty, and error states.
- Implemented responsive layouts for desktop, tablet, and mobile screens.
- Implemented and tested the booking API endpoints:
  - `GET /api/bookings`
  - `POST /api/bookings`
- Added booking validation for required fields, email, Egyptian phone numbers, spots, and preferred dates.
- Tested API endpoints using Postman and documented verified responses.

## 2. Files Worked On

- `frontend/classes.html`
- `frontend/assets/css/classes.css`
- `frontend/assets/js/classes.js`
- `backend/server.js`
- `backend/postman/Gym Website API Tests.postman_collection.json`
- `backend/postman/New Environment.postman_environment.json`
- `docs/api.md`
- `docs/pages/classes.md`
- `docs/summaries/member-4.md`

## 3. What I Can Explain in the Viva

- How the Classes page is structured using HTML.
- How CSS Grid makes the class cards responsive.
- How JavaScript fetches classes from the backend.
- How class cards are generated dynamically.
- How category, level, and search filters work.
- How Clear Filters resets the selected filters.
- How loading, empty, and error states are handled.
- How the booking endpoints receive and validate requests.
- How Postman is used to test successful and failed API requests.
- The difference between HTTP status codes 200, 201, 400, and 404.

## 4. Testing

The Classes page was tested in the browser:
- Classes were displayed successfully.
- Level filtering worked.
- Searching for unavailable classes displayed the empty state.
- Clear Filters restored the class results.

API tests were performed using Postman.
