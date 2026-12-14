# Class details page (Member 5)

Shows: wide class photo, breadcrumb, name, category and level tags, facts grid, description, what to bring, coach block, Book button (`bookings.html?class=<id>`) and three related classes.

API fields: `_id`, `name`, `category`, `level`, `coach`, `day`, `startTime`, `durationMinutes`, `price`, `capacity`, `room`, `description`, `image`.

- The wide photo is the `image` path with `.webp` replaced by `-wide.webp`.
- The coach photo is `assets/img/coaches/coach-<full-name-with-hyphens>.webp`.
- The "what to bring" list is fixed text; the model has no field for it.
