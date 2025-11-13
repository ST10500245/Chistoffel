# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased] - 2025-11-13

### Added
- New screen-based navigation with three separate screens:
  - Home: shows the complete menu.
  - Filter by Course: lets guests filter the menu by course/category and search.
  - Chef Management: dedicated screen for chefs to add, edit, and remove menu items.
- `screens/` folder with `HomeScreen.tsx`, `FilterScreen.tsx`, `ChefScreen.tsx` for clearer separation of concerns.
- Centralized menu seed data in `data/initialMenuItems.ts` for reuse across the app.
- Humanized copy and improved UX for add/edit flow in `AddItemDialog` using the shared UI kit; added a category dropdown for both add and edit.
- Subtle background hint behind search inputs that reads "Search Menu" on guest and chef screens to improve discoverability.
- Branding: added a chef logo and display in the header; wired to use the local image asset `components/img/chef.png` in web builds.
- Native parity: header now uses local `components/img/chef.png` on iOS/Android and the guest and chef views include a subtle "Search Menu" background watermark where search is present.

### Changed
- Refactored `App.web.tsx` and `App.tsx` to remove the inline management toggle and use separate screens instead.
- Wired `ChefScreen` to persist changes to menu items in a state array at the app level (add, edit, remove).
- Reused `MenuDisplay` on both Home and Filter screens to show the full menu and allow guest filtering by course.
- Switched logo source from an external URL to the local `components/img/chef.png` and adjusted imports so it bundles correctly.
- Native Chef Management gained a search bar with the same "Search Menu" hint and list filtering as the web version.

### Notes
- Existing components `MenuDisplay` and `MenuManagement` were retained and reused; only the app shell and routing structure changed to meet the separation requirement.
- No backend persistence is introduced in this change; menu changes are stored in-memory in a React state array as requested.
