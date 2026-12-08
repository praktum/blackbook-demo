# Blackbook Demo: Build Spec

**Owner:** Josh Kleyman, CTZN Group
**Purpose:** A clickable, working demo of the proposed Blackbook advisor app, to show Embark Beyond's partners what CTZN would build in Phase 1.
**Audience for the demo:** Embark founders and advisors. They will see it on a laptop (presented) and on their own phones (shared link).

Build this as a polished demo, not a production app. It must look and feel real, run with no setup on a phone, and never break during a live walkthrough.

---

## 1. What success looks like

1. A link anyone can open on an iPhone and use like a native app (add to home screen works).
2. On a laptop, the app shows inside a centered phone frame so it presents well on a screen share.
3. The five core moments work end to end with seeded data:
    1. Open the app to a ranked list of client moments.
    2. Open a client and see every signal in one place.
    3. Open an AI draft written in the advisor's voice and tap send.
    4. Build a proposal from the partner library and generate it in one tap.
    5. Open the client's view of that proposal and approve it.
4. Training, news feed, and advisor performance screens are populated and navigable.
5. The demo works fully offline from seed data. Live AI is an optional enhancement, never a dependency.

---

## 2. Reference mockups

Three mockup images come with this file. Match their layout, hierarchy, and feel closely:

1. `mockups/blackbook-clienteling.png`: Today list, client profile, AI draft
2. `mockups/blackbook-proposals.png`: proposal builder, generated proposal, client view
3. `mockups/blackbook-feed-training.png`: news feed, training, advisor performance

Put them in `/docs/mockups/` in the repo for reference. Do not ship them in the app.

---

## 3. Tech stack

1. **Next.js (App Router) + TypeScript + Tailwind CSS.**
2. **PWA:** web manifest, icons, `display: standalone`, theme color, iOS meta tags so "Add to Home Screen" opens full screen with no browser chrome.
3. **State:** seed data in typed JSON/TS files under `/data`. User actions (sent messages, built proposals, approvals, completed lessons) persist in `localStorage` with a **Reset demo** button that restores seed state.
4. **No database, no auth.** One hard-coded signed-in advisor, switchable in Settings (see section 7).
5. **Optional live AI:** one API route, `/api/draft`, that calls the Anthropic API to generate a draft in the advisor's voice. Read the key from `ANTHROPIC_API_KEY` and the model from `ANTHROPIC_MODEL` (default `claude-sonnet-5-5`). If the key is missing or the call fails or takes longer than 8 seconds, fall back silently to the pre-written draft. The demo must never show an error.
6. **Deploy target:** Vercel. Include a short README with run and deploy steps.
7. No external image URLs. Use CSS gradients as photo placeholders (as in the mockups) so nothing breaks or raises licensing questions. Structure the code so real photos can be dropped into `/public/images` later.

---

## 4. Design system

Match the mockups. Luxury, quiet, editorial. Nothing that looks like a generic SaaS template.

| Token | Value | Use |
|---|---|---|
| Background | `#F7F4EF` (warm ivory) | App background |
| Surface | `#FFFFFF` | Cards |
| Ink | `#141414` | Primary text, primary buttons |
| Muted | `#77716A` | Secondary text |
| Gold | `#A8834A` | Section labels, accents, ranks |
| Gold tint | `#F1EADF` | Pills, highlight cards |
| Gold light | `#D8B77E` | Labels on dark cards |
| Divider | `#ECE6DC` | Borders, tab bar top edge |
| Blue pill | bg `#E6EEF8`, text `#2D5B93` | Social signals |
| Green pill | bg `#E4F1E6`, text `#2F6B3B` | Email signals, success |
| Rose pill | bg `#F7E6E6`, text `#8E3B3B` | Lapsed clients, required items |

1. **Type:** serif for headings and the wordmark (Cormorant Garamond or Crimson Text, 600). Inter for UI text.
2. **Section labels:** 11px, bold, uppercase, letter-spacing 1px, gold.
3. **Cards:** white, 18px radius, very light shadow.
4. **Buttons:** black primary (14px radius), gold for "Generate proposal", outlined ghost for secondary.
5. **Tab bar:** five tabs: Today, Clients, Proposals, Learn, Feed. Active tab in ink, inactive in muted.
6. **Wordmark:** "Blackbook" in serif with "ADVISOR" in small gold caps beneath. Do not use Embark's logo.
7. **Motion:** subtle. Card press states, a short slide-up for sheets, a typing animation when an AI draft appears (about 1.5 seconds).
8. **Copy rule:** no em dashes anywhere in the UI. Use commas, colons, or periods.
9. Mobile-first at 390px wide. Respect iOS safe areas.

---

## 5. Screens

### 5.1 Today (home)
1. Greeting: "Good morning, {firstName}" in serif, date and count of moments below.
2. Stat strip: moments today, drafts ready, open proposal value.
3. Ranked list of client moment cards (#1, #2, #3...). Each card shows avatar initials, client name, a signal pill (Anniversary in 18 days, Instagram, Email, No trip in 7 months), a one-to-two-line reason, a gold "Suggest:" line, and "AI draft ready in your voice · Review ›".
4. Tapping a card opens the AI draft (5.3). Tapping the name opens the client profile (5.2).
5. A sent draft moves its card to a "Done today" section with a check.

### 5.2 Client profile
1. Header: initials avatar, name, "Client since 2019 · 9 trips · $412K lifetime".
2. **Key dates** card: anniversary, birthdays, with days remaining for the next one.
3. **Preferences** card: pills (brands, room preferences, dietary, travel style).
4. **Signals** card: dated timeline with source pills (Today/AI, Call, Instagram, Email).
5. **Past trips** list (collapsed by default).
6. **Recommended next step** dark card with buttons: "Open draft" and "Build proposal" (opens 5.5 prefilled for this client).

### 5.3 AI draft in the advisor's voice
1. Header: Cancel, "Draft to {client}", Edit.
2. **Written in your voice** card: style pills (for example Warm, Short, First names, Signs "x, Julia") and "Learned from 1,240 of your sent messages".
3. Channel selector: iMessage, Email, WhatsApp. Email shows a subject line.
4. The draft in a message bubble, with the typing animation on first open.
5. **Why this message** card: each fact used, with its source (client profile, call date, Instagram date, past bookings).
6. Buttons: Regenerate (ghost), Send to {client} (primary). "Nothing sends until you tap Send."
7. Edit makes the bubble editable inline.
8. Send shows a confirmation toast ("Sent to Priya by iMessage") and returns to Today. Nothing is actually sent anywhere.
9. Regenerate: with live AI, calls `/api/draft`; without it, cycles through 2 to 3 pre-written variants per client.

### 5.4 Clients
1. Searchable list of all clients with initials, name, last trip, next key date, and lifetime value.
2. Filter chips: All, Upcoming dates, Lapsed, Top clients.

### 5.5 Proposal builder
1. Header with client and trip name ("Whitman anniversary, Japan"), dates, travelers.
2. Category tabs with counts: Hotels, Dining, Experiences, Air.
3. **Matched to profile** banner explaining why items are suggested.
4. Partner cards: gradient thumbnail, name, location and nights, Virtuoso amenities in gold, price "from $X / night", select checkbox. Selected cards get a black border.
5. Sticky footer: "N items selected", estimated total (computed from selections), gold **Generate proposal** button.
6. Generate shows a 2-second "Building your proposal" state, then opens 5.6.

### 5.6 Generated proposal (advisor preview)
1. Cover: gradient hero, "A PROPOSAL FOR {CLIENTS}", serif title (for example "Ten years, Kyoto in bloom"), dates, "prepared by {advisor}".
2. Personal note in serif italic.
3. Day-by-day itinerary built from the selected items (DAYS 1-4 format, hyphens not dashes).
4. Estimated total.
5. Buttons: Edit (returns to builder), **Send to clients** (creates a share link and shows a sheet with "Copy link" and "Open client view").

### 5.7 Client view of the proposal (public route `/p/[id]`)
1. No tab bar. Top line: lock icon and "Secure proposal link".
2. "{Advisor} sent you a proposal", hero, photo strip, **Your exclusive amenities** card, total and deposit.
3. Buttons: **Approve this trip**, Request changes, Message {advisor}.
4. Approve shows a confirmation screen and updates the advisor's Proposals tab status to "Approved" (shared via localStorage on the same device).
5. Must look good on its own when opened from a text message link.

### 5.8 Proposals tab
1. List of proposals with status pills: Draft, Sent, Viewed, Approved.
2. Seed 4 to 5 proposals in different states so the list is not empty.

### 5.9 Learn
1. Dark progress card: "7 of 10 modules" with a ring chart.
2. **Continue** and **New this week** sections with module cards: gradient thumbnail, category pill (Destination, Required, Events, Partner), title, lesson count and minutes, progress bar.
3. Tapping a module opens a simple lesson page: title, 3 to 4 short text sections, and a 3-question quiz. Completing it updates progress.

### 5.10 Feed
1. Filter chips: All, Company, Partner offers, Wins.
2. Posts: Company announcement with image and Register/Details buttons; Partner offer with "See matched clients ›" (opens a filtered client list); Win/recognition post.
3. 8 to 10 seeded posts.

### 5.11 My business (opened from the avatar, top right)
1. Sales booked and commission earned YTD with year-over-year change.
2. Monthly sales bar chart, current month in gold.
3. Pipeline card: proposals out, proposal-to-booking rate, commissions due from suppliers.
4. Tip card linking back to Today.

### 5.12 Settings (opened from My business)
1. Advisor switcher (section 7).
2. Live AI on/off toggle (shown only if the API key is present).
3. **Reset demo** button.

---

## 6. Seed data

All client data is fictional. Supplier names can be real luxury brands.

1. **Advisors (2):**
    1. Julia Ross: hosted advisor, New York. Voice: warm, short, first names, signs "x, Julia". Texts more than she emails.
    2. Marco Bellini: employed advisor, Miami. Voice: polished, more detail, full sentences, signs "Warm regards, Marco". Emails more than he texts.
2. **Clients (12 per advisor):** name, initials, color, client since, trips, lifetime value, key dates, preferences, travel companions, past trips (2 to 4 each), and 2 to 5 dated signals each (call summary, email, Instagram, AI-detected date). Include these for Julia, matching the mockups:
    1. Priya & Daniel Whitman: 10th anniversary December 12; Priya mentioned Japan for cherry blossoms on a November 18 call; prefer Aman and Rosewood; Daniel pescatarian.
    2. Sofia Marchetti: posted from Lake Como; asked about Puglia for summer on an October 30 email.
    3. The Okafor family: asked about spring break, kids 9 and 12, villas with staff, Costa Rica.
    4. Michael Chen: no trip in 7 months, usually books Q4 ski, Aspen 2025.
3. **Pre-written drafts:** 2 to 3 per client per advisor, written in that advisor's voice. The Whitman draft from the mockup is the hero:
    > Hi Priya! Ten years on December 12, that's a big one. You mentioned Japan for the cherry blossoms, so I sketched an idea: 4 nights at Aman Kyoto, then Gora Kadan in Hakone with a private onsen. Late March is peak bloom. Want me to send it over?
    >
    > x, Julia
4. **Partner library (24 items):** hotels (Aman Kyoto, Hoshinoya Kyoto, Four Seasons Kyoto, Gora Kadan, Belmond Villa San Michele, Masseria San Domenico, Rosewood Mayakoba, Four Seasons Bora Bora, others), dining (Kikunoi Honten and others), experiences (private tea ceremony, private guide days, helicopter transfers), and air (business class placeholders). Each with location, Virtuoso-style amenities, from-price, and a gradient.
5. **Proposals (5):** across statuses, including the Whitman Kyoto proposal.
6. **Training modules (8)** and **feed posts (10)** matching the mockups' tone.
7. **Performance data** for each advisor: monthly sales, YTD totals, pipeline figures.

---

## 7. The advisor voice demo moment

This is the most important feature to show. The switcher in Settings changes the signed-in advisor between Julia and Marco. The same client moment then produces a visibly different draft in each advisor's style. Build this so a presenter can switch advisors in under 5 seconds and show the difference side by side.

If live AI is on, `/api/draft` sends the advisor's style profile (tone, length, greeting, sign-off, sample messages), the client's facts and signals, and the recommended trip, and asks for one message in that voice. Keep the system prompt in `/lib/prompts.ts` so it is easy to tune.

---

## 8. Demo script (build to support this exact flow)

1. Open the app as Julia. Today shows 6 moments.
2. Tap Priya & Daniel Whitman. Show key dates, preferences, and signals.
3. Open the draft. Point out "Written in your voice" and "Why this message". Tap Send.
4. Back on the profile, tap Build proposal. Select Aman Kyoto, Gora Kadan, Kikunoi, and the tea ceremony. Generate.
5. Show the proposal, tap Send to clients, open the client view, tap Approve.
6. Show the Proposals tab updated to Approved.
7. Switch to Marco in Settings. Open a draft and show the different voice.
8. Show Learn, Feed (tap "See matched clients"), and My business.
9. Reset the demo.

The full script should take under 5 minutes with no loading states longer than 2 seconds (except optional live AI).

---

## 9. Acceptance checklist

1. Every screen in section 5 is reachable and populated.
2. The demo script in section 8 runs end to end with no errors, on iPhone Safari and desktop Chrome.
3. Works offline from seed data with live AI off.
4. Add to Home Screen opens full screen on iPhone.
5. Desktop shows the phone frame, centered, with a subtle "Blackbook demo" label beneath it.
6. Reset demo restores every screen to seed state.
7. No em dashes or en dashes anywhere in UI copy or seed data.
8. No real client names or personal data.
9. Lighthouse mobile performance 90 or above.
10. README covers local run, environment variables, and Vercel deploy.

---

## 10. Out of scope

1. Real authentication, accounts, or roles.
2. Real integrations (email, phone, Instagram, booking tools, Virtuoso).
3. Sending any real message or email.
4. A database or backend beyond the single optional AI route.
5. Admin or leadership dashboards.
6. Native iOS or Android builds.

---

## 11. Build order

1. Scaffold the Next.js app, Tailwind tokens, fonts, PWA manifest, and phone frame for desktop.
2. Seed data and types.
3. Today, Client profile, AI draft (with typing animation and send flow).
4. Proposal builder, generated proposal, client view, Proposals tab.
5. Learn, Feed, My business, Settings with advisor switcher and reset.
6. Optional live AI route with fallback.
7. Polish pass against the mockups, then run the demo script on a real iPhone.
