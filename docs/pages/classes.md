# Classes Page

**Owner:** Member 4  
**Page:** `frontend/classes.html`

## 1. Page Header and Navigation

The page includes the Forge Fitness Club logo and navigation links to:
- Home
- Classes
- Class details
- Book a class
- Manage

The Classes link is marked as the active page.

## 2. Page Introduction

A header section introduces the available fitness classes and encourages users to explore the weekly schedule.

## 3. Class Filters

Users can filter the available classes using:

- **Category filter:** Eight categories: Yoga, Strength, Cardio, Cycling, Boxing, Pilates, CrossFit, and Dance.
- **Level filter:** Beginner, Intermediate, Advanced, and All levels.
- **Search:** Searches class names, coaches, and categories.
- **Clear Filters:** Resets all filters and displays the available classes again.

## 4. Results Count

The page displays the number of classes matching the current filters.

## 5. Class Cards

The classes grid displays class information in individual cards.

Each card includes:
- Class image
- Category
- Difficulty level
- Class name
- Coach name
- Day and start time
- Duration in minutes
- Description
- Price in EGP
- View Class link

The View Class link opens the class details page using the class ID.

## 6. Empty, Loading, and Error States

The page supports three additional states:

- **Loading:** Displayed while classes are being fetched from the API.
- **Empty state:** Displayed when no classes match the selected filters.
- **Error state:** Displayed when the API request fails.

The empty state also provides a button to clear the filters.

## 7. API Integration

The page fetches class data from:

`GET /api/classes`

The frontend uses the following API fields:

| API Field | Used For |
|---|---|
| `_id` | Opening the correct class details page |
| `name` | Class name and image alt text |
| `category` | Category label and filtering |
| `level` | Difficulty label and level filtering |
| `coach` | Coach information and search |
| `day` | Class schedule |
| `startTime` | Class schedule |
| `durationMinutes` | Class duration |
| `price` | Class price |
| `description` | Class description |
| `image` | Class image |
| `isActive` | Excluding inactive classes |

## 8. Responsive Design

The classes grid adjusts to different screen sizes:

- Desktop: 3 columns.
- Tablet: 2 columns.
- Mobile: 1 column.

## 9. Main Files

- `frontend/classes.html` — Page structure.
- `frontend/assets/css/classes.css` — Page styling and responsive layout.
- `frontend/assets/js/classes.js` — API fetching, rendering, searching, and filtering.
