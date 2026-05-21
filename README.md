# Evnts

Evnts is a curated, auto-updating events catalog for conferences, workshops, meetups, festivals, hackathons, and expos. It blends a magazine-like grid with a calendar view so you can browse by vibe or by date.

## Highlights
- Auto-updating event feed that stays current as the month changes
- Search and filters for type and region
- Grid and calendar views for two ways to scan the lineup
- Local bookmarks (stored in your browser)
- Simple event submission flow (front-end only)

## Tech stack
- React + TypeScript + Vite
- date-fns for calendar math
- Tailwind CSS for styling

## Local setup
```bash
npm install
npm run dev
```

## How the data works
Event data is generated in src/data/events.ts with a deterministic monthly seed. That means everyone sees the same events for a given month, and the list updates automatically as time moves forward.

## Customize events and categories
- Add or tweak templates in src/data/events.ts
- Update event categories in src/types.ts and the filter UI

## Notes
- Submissions are logged to the console for now (no backend wired up).
- Bookmarks live in local storage per browser.
