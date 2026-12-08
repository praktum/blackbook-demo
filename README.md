# Blackbook demo

A clickable demo of the Blackbook advisor app, built by CTZN Group for Embark Beyond. Static site, no build step, hosted on GitHub Pages.

**Live demo:** https://praktum.github.io/blackbook-demo/

On a laptop the app shows inside a phone frame, with a **Screen notes** panel on the right explaining what each screen is and why it exists. On a phone it runs full screen, and the gold **i** button opens the same notes. On iPhone, Share > Add to Home Screen opens it like a native app.

## Demo script (under 5 minutes)

0. First visit opens the signup flow: Continue with Google, review permissions, then watch Blackbook learn the advisor's voice and build their client book (about 12 seconds, or tap Skip). Replay it any time from Settings or the presenter controls.
1. Open the app as Julia. Today shows 6 moments.
2. Tap Priya & Daniel Whitman. Show key dates, preferences, and signals.
3. Open the draft. Point out "Written in your voice" and "Why this message". Tap Send.
4. Back on the profile, tap Build proposal. Select Aman Kyoto, Gora Kadan, Kikunoi Honten (Dining), and the Private tea ceremony (Experiences). Generate.
5. Tap Send to clients, then Open client view, then Approve this trip.
6. Show the Proposals tab updated to Approved.
7. Switch to Marco (presenter controls on the right, or avatar > gear > Settings). Open the same Whitman draft and show the different voice.
8. Show Learn, Feed (tap "See matched clients"), and Performance (tap the avatar): ranking, revenue, top locations, top clients.
9. Reset the demo.

## Editing the screen notes

1. In the notes panel, click **Edit notes**, change the text, and click **Save**. This saves in your browser only.
2. Click **Export notes**. The full notes file is copied to your clipboard.
3. Paste it over the contents of `explanations.js` in this repo and commit. Everyone who opens the link now sees your notes.

You can also edit `explanations.js` directly on GitHub.

## Files

| File | What it is |
|---|---|
| `index.html` | Page shell, phone frame, PWA tags |
| `styles.css` | Design system and all screen styles |
| `app.js` | Router, screens, actions, screen notes |
| `data.js` | Seed data: advisors, 12 clients, 6 moments, drafts, 24 partner items, proposals, training, feed, performance |
| `explanations.js` | The screen notes |
| `sw.js`, `manifest.webmanifest`, `icons/` | Offline support and Add to Home Screen |
| `images/` | Drop real photos here later, then add `image: "images/name.jpg"` to any item in `data.js` |
| `docs/` | Original spec and mockups (not used by the app) |

## Run locally

```bash
python3 -m http.server 5199
```

Then open http://localhost:5199.

## Deploy

Every push to `main` redeploys GitHub Pages automatically (Settings, Pages, source: main, root).

## Notes

1. All data is fictional and saved in the browser's localStorage. **Reset demo** restores everything except your screen notes.
2. Nothing is ever sent anywhere. Send, Approve, and Message only update the demo.
3. Live AI drafting from the spec is left out, because GitHub Pages cannot run a server route. Every draft is pre-written in each advisor's voice, so the demo never depends on a connection.
4. The demo date is fixed to Tuesday, November 24, 2026, so countdowns always match the script.
