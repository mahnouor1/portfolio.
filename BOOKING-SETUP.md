# Booking setup ("Book a call" form)

The "Book a call" buttons open a form on the site. When someone sends it, the serverless function
`api/book.js` (runs on Vercel):

1. creates an event in your Google Calendar with a Google Meet link, in the visitor's timezone, and invites the visitor,
2. emails you the booking (their time and Pakistan time, e.g. `Thu 5 Dec, 10:00 AM New York (8:00 PM Karachi)`),
3. emails the visitor a confirmation with the Meet link, in their own timezone.

The form asks for: full name, work email, timezone, date, time, and "What do you want to build?" (optional).

It uses up to 8 settings (environment variables). Their names are in `.env.example`.

**Email-only mode (no Google Calendar):** only `GMAIL_USER`, `GMAIL_APP_PASSWORD` and `OWNER_EMAIL`
are required (`OWNER_TIMEZONE` defaults to `Asia/Karachi`). If the three `GOOGLE_*` keys are missing, no
calendar event is made: you get an email with the booking (their time and your Karachi time), the visitor gets
a confirmation saying you'll send the Meet link shortly, and the site says the same. Add the Calendar keys
later (steps B and C) to switch on automatic Meet links.

Until the three Gmail settings are set, the function answers
`503 { ok: false, reason: "not_configured" }` and the form says
"Booking isn't switched on yet. Email me at … and I'll send a Meet link."
**Never put the real values in any file that gets committed.** They only go into Vercel
(and optionally `.env.local` on your own computer, which git ignores).

| Name | What it is |
|---|---|
| `GOOGLE_CLIENT_ID` | from step B4 |
| `GOOGLE_CLIENT_SECRET` | from step B4 |
| `GOOGLE_REFRESH_TOKEN` | from step C4 |
| `GOOGLE_CALENDAR_ID` | `primary` (your main calendar) |
| `GMAIL_USER` | your Gmail address |
| `GMAIL_APP_PASSWORD` | from step A2 |
| `OWNER_EMAIL` | the address that receives booking requests (your Gmail) |
| `OWNER_TIMEZONE` | `Asia/Karachi` |

---

## A. Gmail App Password (5 min)

1. Go to **myaccount.google.com** → **Security** → turn on **2-Step Verification** if it's off.
2. Go to **myaccount.google.com/apppasswords** → name it `portfolio` → **Create** → copy the 16-letter password.
   This is `GMAIL_APP_PASSWORD`. Your Gmail address is `GMAIL_USER` and `OWNER_EMAIL`.

## B. Google Cloud project + Calendar API (10 min)

1. Go to **console.cloud.google.com** → top bar project picker → **New project** → name `portfolio-booking` → **Create**, then select it.
2. Menu → **APIs & Services → Library** → search **Google Calendar API** → **Enable**.
3. **APIs & Services → OAuth consent screen** (may be called **Google Auth Platform**) → User type **External** →
   app name `Portfolio booking`, your email as support and developer email → **Save**.
   Under **Audience / Test users**, add your own Gmail. Then click **Publish app** (so the token doesn't expire after 7 days).
4. **APIs & Services → Credentials → Create credentials → OAuth client ID** → type **Web application** →
   under **Authorized redirect URIs** add `https://developers.google.com/oauthplayground` → **Create**.
   Copy the **Client ID** (`GOOGLE_CLIENT_ID`) and **Client secret** (`GOOGLE_CLIENT_SECRET`).

## C. Refresh token (5 min)

**Easiest:** add `http://localhost:5174/oauth2callback` as an Authorized redirect URI on the OAuth client,
put `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` in `.env.local`, then run `npm run google-auth`.
It opens the Google login and writes `GOOGLE_REFRESH_TOKEN` straight into `.env.local` (never printed).
Then copy that value into Vercel. The OAuth Playground steps below also work.


1. Open **developers.google.com/oauthplayground**.
2. Click the gear (top right) → tick **Use your own OAuth credentials** → paste the Client ID and Client secret.
3. In the left box, type `https://www.googleapis.com/auth/calendar.events` → **Authorize APIs** → sign in with your Gmail → **Allow**
   (if it says "Google hasn't verified this app", click **Advanced** → **Go to Portfolio booking**).
4. Click **Exchange authorization code for tokens** → copy the **Refresh token**. This is `GOOGLE_REFRESH_TOKEN`.

## D. Put the values in Vercel

1. **vercel.com** → your portfolio project → **Settings → Environment Variables**.
2. Add each of the 8 names from `.env.example` with its value (Environments: **Production** + **Preview**) → **Save**.
3. Redeploy once (**Deployments** → latest → **⋯** → **Redeploy**) so the function sees them.

## E. Test locally with `npm run dev`

1. Run `npm install` once, then `npm run dev` and open http://localhost:3000.
   `dev-server.mjs` serves the site and runs `/api/book` the same way Vercel does.
2. Without `.env.local`, submitting the form shows "Booking isn't switched on yet" (that's expected).
3. To test real bookings: copy `.env.example` to `.env.local`, fill the values (this file is never committed),
   restart `npm run dev`, book a test call, and check that both emails arrive and a Meet event appears in your Google Calendar.

---

### Notes

- Call times: the visitor picks a timezone (defaults to their browser's). Slots are every 30 minutes from
  09:00 to 21:00 in that timezone (last start 20:30), any day, minus slots in the past and slots that touch
  01:00-08:00 Pakistan time. The server re-checks all of this. To change the hours, edit
  `BOOK_DAY_START` / `BOOK_DAY_END` / `BOOK_SLEEP` in `main.js` **and** `DAY_START` / `DAY_END` / `SLEEP_*`
  in `api/book.js` (they must match).
- Limits: 5 requests per IP per hour; a hidden "website" field silently drops bots.
- If something fails, the visitor sees "Something went wrong. Email me directly at …" and the details
  are in Vercel → your project → **Logs** (lines starting with `[book]`).
- `vercel.json` sets the output directory to the project root, so the static site is served as before
  even though there is now a `package.json` and a `public/` folder.
