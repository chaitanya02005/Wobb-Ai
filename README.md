# Wobb — Influencer Discovery Platform

An influencer search and curation app built with React, TypeScript, Vite, Tailwind CSS v4, and Zustand.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view the app.

## Scripts

| Command            | Description                    |
| ------------------ | ------------------------------ |
| `npm run dev`      | Start development server       |
| `npm run build`    | Type-check + production build  |
| `npm run lint`     | Run ESLint                     |
| `npm run test`     | Run all tests once             |
| `npm run test:watch` | Run tests in watch mode      |
| `npm run preview`  | Preview production build       |

## Architecture

```
src/
  components/
    layout/           Layout, NotFoundPage
    ui/               VerifiedBadge
  features/
    search/           SearchPage, ProfileCard, ProfileList, PlatformFilter
    profile/          ProfileDetailPage
    list/             MyListPage
  store/              Zustand stores (useSearchStore, useListStore)
  lib/                formatters, dataHelpers, profileLoader
  types/              Shared TypeScript interfaces
  assets/data/        Static JSON datasets
```

**Design decisions:**

- **Feature-based structure** — components, pages, and logic grouped by domain (search, profile, list) rather than by type.
- **Zustand over Context** — two domain stores: `useSearchStore` (ephemeral search/filter state) and `useListStore` (persisted list with localStorage via `zustand/middleware/persist`).
- **CSS custom properties** — all design tokens (colors, shadows, radius) defined as CSS variables with automatic dark mode via `prefers-color-scheme`.
- **No `any` types** — the entire codebase is strictly typed. `UserProfileSummary.username` is optional to match real data (YouTube profiles sometimes lack it).

## What Was Done

### 1. Audit (`AUDIT.md`)
Documented 12 functional bugs, 5 type issues, 6 performance issues, 8 accessibility issues, and 11 UX issues before making any changes.

### 2. Bug Fixes
- Case-sensitive search → lowercased both sides
- Engagement rate `× 10000` → `× 100` (correct percentage)
- Engagements card showing rate instead of count
- Stale closure in click counter + leftover `console.log`
- YouTube profiles with missing `username` → fallback chain (`username → handle → custom_name → user_id`)
- Missing error handling on profile loader
- Duplicate formatter functions consolidated

### 3. Zustand State Management
- `useSearchStore` — platform + searchQuery with derived selectors
- `useListStore` — `Record<username, ListItem>` for O(1) dedup, persisted to localStorage

### 4. "Add to List" Feature
- Toggle add/remove from search cards and detail page
- Toast notifications on add/remove (via Sonner)
- My List page with remove-per-item and clear-all (with confirmation)
- Styled empty state
- List badge count in header nav
- Persists across hard refresh

### 5. UI/UX Redesign
- Design system with CSS custom properties + dark mode
- Inter font, consistent spacing/radius/shadow tokens
- Card-based responsive grid (1→2→3 columns)
- Pill-style platform filter with icons
- Shimmer skeleton loaders
- Staggered fade-in animations
- 404 page, empty states, "profile not found" states
- Sticky header with blur backdrop

### 6. Accessibility
- Semantic `role="button"` with keyboard navigation on cards
- `alt` text on all images
- `aria-label` on icon buttons and verified badge
- `aria-pressed` on platform filter
- Focus-visible outlines on all interactive elements
- `rel="noopener noreferrer"` on external links

### 7. Performance
- `useMemo` for filtered/sorted profile lists
- `React.memo` on ProfileCard
- `useCallback` for event handlers
- `React.lazy` + `Suspense` for route-level code splitting
- Lazy-loaded images
- Stable `key` props (user_id)

### 8. Testing (21 tests, all passing)
- `useListStore` — add, remove, dedup, clear, multi-platform (7 tests)
- `dataHelpers` — extract all platforms, filter case-insensitive, handle missing usernames (8 tests)
- `formatters` — follower formatting, engagement rate conversion (6 tests)

### 9. Cleanup
- Removed unused `@hello-pangea/dnd` dependency
- Removed dead `SearchBar` component
- Zero `console.log`, zero `: any`, zero `createContext`
- `npm run build` passes with zero errors

## Trade-offs & Assumptions

- **Data coverage**: Only 6 of 30 search profiles have detail JSON files. Profiles without data show a clean "Profile not found" state rather than crashing.
- **Debouncing**: Not implemented for search — with only 10 profiles per platform, synchronous filtering is instantaneous. Would add for API-backed search.
- **Dark mode**: Fully supported via CSS custom properties and `prefers-color-scheme`. No manual toggle — follows system preference.
- **Tailwind v4**: Uses CSS-first configuration (`@theme` not needed — design tokens are CSS variables consumed directly). No `tailwind.config.js`.
