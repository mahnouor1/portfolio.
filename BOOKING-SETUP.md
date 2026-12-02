# Booking setup ("Book a call" form)

The "Book a call" buttons open a form on the site. When someone sends it, the serverless function
`api/book.js` (runs on Vercel):

1. creates an event in your Google Calendar with a Google Meet link and invites the visitor,
2. emails you the request (with a WhatsApp link to the visitor),
3. emails the visitor a confirmation with the Meet link.

It needs 8 settings (environment variables). Their names are in `.env.example`.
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

1. Open **developers.google.com/oauthplayground**.
2. Click the gear (top right) → tick **Use your own OAuth credentials** → paste the Client ID and Client secret.
3. In the left box, type `https://www.googleapis.com/auth/calendar.events` → **Authorize APIs** → sign in with your Gmail → **Allow**
   (if it says "Google hasn't verified this app", click **Advanced** → **Go to Portfolio booking**).
4. Click **Exchange authorization code for tokens** → copy the **Refresh token**. This is `GOOGLE_REFRESH_TOKEN`.

## D. Put the values in Vercel

1. **vercel.com** → your portfolio project → **Settings → Environment Variables**.
2. Add each of the 8 names from `.env.example` with its value (Environments: **Production** + **Preview**) → **Save**.
3. Redeploy once (**Deployments** → latest → **⋯** → **Redeploy**) so the function sees them.

## E. Test locally (optional)

1. Copy `.env.example` to `.env.local` and fill the values (this file is never committed).
2. Run `npx vercel dev`, open the local URL, book a test call, check that both emails arrive and a Meet event appears in your Google Calendar.

---

### Notes

- Call times: 30-minute slots from 11:00 to 20:00 Pakistan time (last start 19:30), Monday to Saturday.
  The form shows them in the visitor's own timezone. To change them, edit `BOOK_SLOTS` in `main.js`
  **and** `SLOTS` in `api/book.js` (they must match).
- Limits: 5 requests per IP per hour; a hidden "website" field silently drops bots.
- If something fails, the visitor sees "Something went wrong. Email me directly at …" and the details
  are in Vercel → your project → **Logs** (lines starting with `[book]`).
- `vercel.json` sets the output directory to the project root, so the static site is served as before
  even though there is now a `package.json` and a `public/` folder.
