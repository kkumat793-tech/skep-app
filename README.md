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
- **Her Chat** — the DM section. A “Her Pets” card shows your pet, then a “Pets on campus” row, then campus chats with filters, search and message threads. Each person who has a pet shows that pet as their DM picture. When you type in a private chat, your pet sits on a small shelf above the message box and moves with its saved typing motion; when you stop, it eases back to its idle pose. When the other person types, their pet moves in the chat, then arrives with their new message. A + button in the bottom bar opens a new post for a photo or a video.
- **Her Pets** — your personal digital companion, not AI. Create one pet: pick a dog, cat, bunny, bird, hamster or fox, give it a name and colour, pick a typing motion (Slow walk, Gentle bounce, Float, Subtle dance or Tail sway), preview it live and save. You can edit or replace it at any time. Your pet is saved on this device. Friends’ pets show on the same page; a friend’s pet opens that friend’s DM. Your own pet opens a small playroom (Feed, Play, Walk, Cuddle).
- **Alerts** — grouped notifications, mark all as read.
- **Profile** — full-photo cover with close and options buttons, name, handle, Edit profile, Following / Followers / Creations, bio card, a Her Pet card, verified card and a two-column Creations grid for photos and videos. The Her Pet card shows the same pet as Her Chat, with its saved name and idle animation. Use its switch to show or hide the pet on your profile, or tap the pencil to edit it. The + button in the bottom bar makes a new post: pick a photo or a video from the device, add a caption and a category, then post it to your profile and Home. Edit profile changes your display name and bio. The options menu shares your profile, opens Her Pets and Safety & privacy.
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
- The pet is a Phase 1 companion with saved appearance and motion. Pets on the device do not sync between phones, and friends’ pets use sample motions. Real delivery of a friend’s typing state needs a chat server.
- The sign-in checks run on the device in demo mode: the camera takes a selfie and the app checks for a face, and the voice step matches your spoken words. The “girl student” result and the voice pass are not a real identity check. A real release needs a face and liveness service, a gender check you are allowed to use by law, and a server that stores the result. Add that with the backend.
- The store apps need native builds, a privacy policy page and developer accounts.
