# Skep — Your campus circle

A mobile-first community app for DU women's colleges, in the SKEP theme.
Built as an installable web app with plain HTML, CSS and JavaScript. No build step.

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 3000
```

Then open `http://localhost:3000`.

## Screens

- **Ask** — AI helper home with suggestion chips and answers.
- **Discover** — feed with category chips, search, likes, comments and save-to-wishlist.
- **Chats** — chat list with filters, search and message threads.
- **Group buys** — open pools, pool detail, join and invite, "Just missed" section.
- **Alerts** — grouped notifications, mark all as read.
- **Profile** — stats and tabs for posts, asks and saved items.
- **Menu** — night mode, Safety & privacy sheet.

## Files

- `index.html` — app shell and phone frame.
- `styles.css` — SKEP theme colours and all screen styles.
- `app.js` — data, routing and all interactions.
- `manifest.webmanifest` — install details (name, icons, standalone display).
- `sw.js` — service worker for offline use.
- `assets/` — app icons and photos.
- `store-listing.md` — Play Store and App Store listing text, plus a pre-publish checklist.

## Notes before a store release

- Demo data and stock photos are samples. Replace them with real content.
- Add a real sign-in and backend.
- The store apps need native builds, a privacy policy page and developer accounts.
