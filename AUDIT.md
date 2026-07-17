# Codebase Audit

Systematic review of every file in the starter codebase, conducted before any fixes.

---

## Functional Bugs

| # | File | Line(s) | Issue | Impact |
|---|------|---------|-------|--------|
| F1 | `dataHelpers.ts` | 27 | Username search is **case-sensitive** — `p.username.includes(query)` doesn't lowercase the username side, while fullname comparison does. Searching "Cristiano" won't match username "cristiano". | Search misses valid results |
| F2 | `ProfileDetailPage.tsx` | 99 | Engagement rate multiplied by **10,000** instead of 100. `(user.engagement_rate * 10000).toFixed(2) + "%"` displays rates ~100× too large (e.g., 1.2% shown as 125.51%). | Incorrect data display |
| F3 | `ProfileDetailPage.tsx` | 131–138 | "Engagements" stat card displays `formatEngagementRate(user.engagement_rate)` — shows the **rate** (a percentage) under a label that says "Engagements" (a count). | Misleading data |
| F4 | `ProfileCard.tsx` | 48–53 | "Add to List" button is permanently `disabled` with a TODO comment. The `onClick={e => e.stopPropagation()}` is unreachable on a disabled button. | Core feature missing |
| F5 | `SearchPage.tsx` | 17 | Stale closure: `setClickCount(clickCount + 1)` captures the `clickCount` value from the render closure. Should use `prev => prev + 1`. | Incorrect count under rapid clicks |
| F6 | `SearchPage.tsx` | 18 | `console.log("Clicked profile:", ...)` left in production code — debug artifact. | Console noise |
| F7 | `youtube.json` (search) | — | Three YouTube accounts are **missing the `username` field**: Vlad and Niki (line 82), Kids Diana Show (line 101), Like Nastya (line 119). The `UserProfileSummary` type declares `username: string` (required). | Runtime `undefined` access |
| F8 | `ProfileCard.tsx` | 28 | Navigates to `` `/profile/${profile.username}` `` — for profiles with `undefined` username (F7), this produces `/profile/undefined`, which will never match a profile JSON file. | Broken navigation |
| F9 | `profileLoader.ts` | 3–5 | `import.meta.glob("../assets/data/profiles/*.json")` — only 6 profile JSONs exist but 30 usernames appear in search data. Most profile-detail navigations land on null (no data). This is a data coverage issue, not a code bug, but the UX shows no meaningful "not found" state. | Poor UX for missing profiles |
| F10 | `ProfileDetailPage.tsx` | 27–30 | `loadProfileByUsername(username).then(...)` has **no `.catch()`** — if the loader throws, the promise is unhandled. | Silent failure / crash |
| F11 | `formatters.ts` + `ProfileDetailPage.tsx` | 11–13 / 99 | Two competing engagement-rate formatters: `formatEngagementRate` (× 100, correct) and inline `* 10000` (wrong). The correct utility exists but isn't used on the detail page. | Inconsistency |
| F12 | `ProfileCard.tsx` | 12–16 | `formatFollowersLocal` duplicates `formatFollowers` from `formatters.ts`. One says "M followers" / "K followers", the other just "M" / "K". | Dead code, inconsistency |

---

## Type Issues

| # | File | Issue |
|---|------|-------|
| T1 | `dataHelpers.ts:7–9` | JSON imports cast with `as SearchData` — no runtime validation. Malformed data silently passes. |
| T2 | `profileLoader.ts:18–20` | Double unsafe cast: `(result as { default?: ProfileDetailResponse }).default ?? result` then `as ProfileDetailResponse`. |
| T3 | `types/index.ts` | `UserProfileSummary.username` is `string` (required) but YouTube data has entries without `username`. Type doesn't match reality. Missing fields like `handle`, `custom_name`, `sec_uid` also present in data. |
| T4 | `tsconfig.app.json` | `strict: true` is **not enabled**. No strict null checks, no strict function types. |
| T5 | `ProfileDetailPage.tsx:18` | `platform` defaults to `"unknown"` which is not a valid `Platform` type value — passes as untyped string. |

---

## Performance Issues

| # | File | Issue |
|---|------|-------|
| P1 | `SearchPage.tsx:13–14` | `extractProfiles(platform)` and `filterProfiles(allProfiles, searchQuery)` called on **every render** — no `useMemo`. Re-parses and re-filters the full dataset on each keystroke. |
| P2 | `ProfileCard.tsx:34` | Receives `searchQuery` prop but only uses it as a `data-search` attribute — forces re-render on every keystroke for no functional benefit. |
| P3 | `SearchPage.tsx:29–31` | Inline arrow function `(p) => { setPlatform(p); setSearchQuery("") }` creates a new reference each render, preventing child memoization. |
| P4 | `App.tsx` | No code splitting — `ProfileDetailPage` is eagerly imported, not lazy-loaded. |
| P5 | `PlatformFilter.tsx:33–38` / `SearchBar.tsx` | No debounce on search input — filters synchronously on every keystroke. |
| P6 | `ProfileCard.tsx` | Uses `useNavigate()` hook internally — makes the component impure and incompatible with `React.memo`. |

---

## Accessibility Issues

| # | File | Issue |
|---|------|-------|
| A1 | `ProfileCard.tsx:32–34` | Clickable `<div onClick>` — no keyboard navigation, no focus states, no `role="button"`, no `tabIndex`. |
| A2 | `ProfileCard.tsx:37`, `ProfileDetailPage.tsx:73` | `<img>` elements have **no `alt` attribute**. |
| A3 | `PlatformFilter.tsx:33`, `SearchBar.tsx:8` | Search `<input>` has no associated `<label>` element. |
| A4 | `VerifiedBadge.tsx:7` | Displays `✓` emoji with no `aria-label` — screen readers see meaningless text. |
| A5 | `Layout.tsx:16` | Multiple `<h1>` possible (title prop) but link text "Influencer Search" is not a heading — heading hierarchy unclear. |
| A6 | `ProfileDetailPage.tsx:142–148` | `<a target="_blank">` missing `rel="noopener noreferrer"`. |
| A7 | `PlatformFilter.tsx:21–31` | Platform toggle buttons have no `aria-pressed` attribute. |
| A8 | All interactive elements | No `focus-visible` outline styles defined anywhere. |

---

## UX Issues

| # | File | Issue |
|---|------|-------|
| U1 | `App.tsx` | No catch-all `<Route path="*">` — unmatched URLs show blank screen. |
| U2 | `App.tsx` | No `<ErrorBoundary>` — any component exception whites out the app. |
| U3 | `ProfileDetailPage.tsx:43–47` | Loading state is bare `<p>Loading...</p>` — no skeleton, no spinner. |
| U4 | `ProfileCard.tsx:48–53` | "Add to List" is a non-functional disabled button (stub). |
| U5 | — | No "My List" view or route exists. |
| U6 | `ProfileList.tsx:19` | Empty state is unstyled `<p>No profiles found</p>`. |
| U7 | `ProfileCard.tsx:34` | Fixed `w-[700px]` width — breaks on mobile (overflows viewport). |
| U8 | `index.css` + components | CSS custom properties define dark mode colors, but Tailwind classes use hardcoded light-mode colors (`bg-gray-800`, `text-gray-900`). Dark mode is visually broken for all interactive elements. |
| U9 | `package.json` | `@hello-pangea/dnd` listed as dependency but **never imported anywhere** — dead weight. |
| U10 | `Layout.tsx` | Header has only a home link — no navigation to a list view. |
| U11 | `index.html:7` | `<title>assignment</title>` — non-descriptive title. |
