# Christoffel — Menu app (Web + Native)

Christoffel is a simple menu app that works on the web and on mobile (via Expo). Guests can browse and filter dishes; chefs get a dedicated space to add, edit, and remove items.

## What I added 

- Separated screens for clarity and focus:
	- Home: see the full menu.
	- Filter by Course: quickly find dishes by course and search.
	- Chef Management: add, edit, and remove items in a focused workspace.
polished forms: clearer labels, friendlier placeholders.
fields (web and native) so it’s obvious where to type.
- Branding: a chef logo appears in the header (local asset), for a touch of personality.
- Categories on cards: each dish now shows its course at-a-glance.
- Shared data utilities: categories and seed items are centralized for consistency.
- Native polish: a minimal guest/chef experience in `App.native.tsx` with search, categories, and local logo.

## Screens and flows

- Home
	- Shows the complete menu with tasteful sections and cards.
- Filter by Course (Guests)
	- Tabs and search help guests browse by course (“Appetizers”, “Main Courses”, “Desserts”, “Beverages”).
- Chef Management
	- Add new dishes or edit existing ones using a friendly form (name, description, price, course, optional image, dietary tags).
	- Remove items you no longer serve. Changes persist in app state.

## Key components and modules

- `screens/` — `HomeScreen.tsx`, `FilterScreen.tsx`, `ChefScreen.tsx`
- `data/initialMenuItems.ts` — seed menu items used by the app shell
- `data/categories.ts` — single source of truth for the course list
- `AddItemDialog.tsx` — add/edit dish dialog with humanized copy and course dropdown
- `MenuDisplay.tsx` — guest-facing menu with tabs and search (now with “Search Menu” hint)
- `MenuManagement.tsx` — chef-facing management view (add/edit/delete, search, tabs)
- `MenuItemCard.tsx` — shows dish info with a course badge and optional edit/delete controls
- `components/img/ImageWithFallback.tsx` — resilient image with a fallback placeholder
- `components/img/chef.png` — the local logo used in headers
- `types/images.d.ts` — allows importing image modules in TypeScript


## Native experience 

- Header uses the local chef logo: `require('./components/img/chef.png')`.
- Toggle between Guest and Chef modes.
- Chef view includes search with the same watermark and a list you can edit or prune.

## Changelog (latest)

- New screen-based navigation with separate screens (Home, Filter by Course, Chef Management).
- Centralized menu seed data in `data/initialMenuItems.ts` and a shared course list in `data/categories.ts`.
- add/edit flow in `AddItemDialog` with a friendly “Course” dropdown.
- Branding: local chef logo in headers
- Native parity: guest and chef views show the same search hints; header uses the local logo.

Changed

- Refactored app shells (`App.web.tsx` and `App.tsx`) to use separate screens and keep items in app-level state.
- Reused `MenuDisplay` on Home and Filter flows; tabs mirror the shared course list.
- Switched the web logo source to the local `components/img/chef.png` and added image module types.
- Chef Management (native) gained a search bar with the same “Search Menu” hint and filtering.


