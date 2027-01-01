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

- **Sign-in check** — shown before the app. Enter your first name, pass step 1 (face check: is she a girl student) and step 2 (say “Hi <name>, I’m ready to join Skep”). Then the app opens. Sign out from the menu.
- **Home** — a story row of your circles with a Live badge, then photo-first posts from other students. Tap a story to open its circle. Tap the sparkles button in the header to open Ask, the helper that answers campus questions. Double-tap a post photo to like it, or use the three-dot button for save, copy link and report.
- **Circles** — your joined circles, circles on live and popular circles. Open a circle to join it and see its posts.
- **Chats** — a “Pets on campus” row at the top, then campus chats with filters, search and message threads. Each person who has a pet shows that pet as their DM picture. When that person types, the pet walks in the chat, and their new message arrives with the pet beside it. A + button in the bottom bar opens a new post for a photo or a video.
- **Companions** — companions are cute pets, not AI. Pick a dog, cat, bunny, bird, hamster or fox, give it a name and colour, and choose if it is your DM picture. Your pets and friends’ pets show on the profile, in Chats and on the “Your Companions” page. A friend’s pet opens that friend’s DM. Your own pet opens a small playroom: Feed, Play, Walk or Cuddle, and it reacts with pet sounds and movement. Pets and their chats are saved on this device.
- **Alerts** — grouped notifications, mark all as read.
- **Profile** — full-photo cover with close and options buttons, name, handle, Edit profile, Following / Followers / Creations, bio card, your pets row, verified card and a two-column Creations grid for photos and videos. The + button in the bottom bar makes a new post: pick a photo or a video from the device, add a caption and a category, then post it to your profile and Home. Edit profile changes your display name and bio. The options menu shares your profile, opens companions and Safety & privacy.
- **Menu** — night mode, Safety & privacy sheet.
- **Navigation bar** — a floating frosted-glass pill dock. Hold it and move your finger along the bar to switch tabs. The active tab opens into a pill with its label.

## Files

- `index.html` — app shell and phone frame.
- `styles.css` — SKEP theme colours and all screen styles.
- `app.js` — data, routing and all interactions.
- `manifest.webmanifest` — install details (name, icons, standalone display).
- `sw.js` — service worker for offline use.
- `assets/` — app icons, the exact SKEP logo (`skep-logo.png`) and photos.
- `store-listing.md` — Play Store and App Store listing text, plus a pre-publish checklist.

## Notes before a store release

- Demo data and stock photos are samples. Replace them with real content.
- The sign-in checks run on the device in demo mode: the camera takes a selfie and the app checks for a face, and the voice step matches your spoken words. The “girl student” result and the voice pass are not a real identity check. A real release needs a face and liveness service, a gender check you are allowed to use by law, and a server that stores the result. Add that with the backend.
- The store apps need native builds, a privacy policy page and developer accounts.
