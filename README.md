# Padmavathiamma Hostels — demo website (proposal)

A one-page website prepared to pitch to **Padmavathiamma Hostels**, Saravanampatti, Coimbatore: a women's hostel
(branches W1–W5) and a men's hostel (M1–M2) in separate buildings — not a co-living PG. A switch at the top of the
page changes the branches, parents' section, rules and WhatsApp messages between the two.
It is in English and Tamil, and is built for students, working men and their parents.

> **Demo status.** The phone number and the addresses of W1, W2, W3 and M1 come from public Google listings.
> W4, W5 and M2 have placeholder addresses (marked "address to be updated"). Everything
> else (rent, weekly menu, timings, rules, facilities, photos) is **sample content** to confirm with the owner.
> While `DEMO = true` in `src/data/site.js`, the site shows a "demo" ribbon and "sample" tags.

## Run it

```bash
npm install
npm run dev        # http://localhost:5194
npm run build
```

Deploys to GitHub Pages with the included workflow (`.github/workflows/deploy.yml`). In the repository, set
**Settings → Pages → Source** to **GitHub Actions**.

## Before going live (with the owner)

| Confirm | Where |
| --- | --- |
| Branch addresses for W4, W5, M2 (and check W1–W3, M1) | `BRANCHES` in `src/data/site.js` |
| Rent for 2 / 3 / 4 sharing, advance amount | `ROOMS`, `ADVANCE_MONTHS` in `src/data/site.js` |
| Weekly menu and non-veg days | `MENU` in `src/data/site.js` |
| Facilities they really have | `FACILITIES` in `src/data/site.js` |
| Meal times, visiting time, gate time, rules, FAQ answers | `src/data/i18n.js` (both languages) |
| Real photos (building, rooms, dining, food) | put files in `public/photos/` and change `PHOTOS` in `src/data/site.js` |
| Then switch off demo mode | `DEMO = false` |

## Pitch points

- **One site for all seven branches.** Today each branch is a separate Google listing, some with different
  spellings (Padmavathiamma / Padhmavathiamma). One site ties them together with one number.
- **People search on their phones before they visit.** Today the hostel only has Google listings. This gives
  them a page to send on WhatsApp, with rent, food and location in one place.
- **It leads with their strength.** W1 is rated 4.4★ from 250 Google reviews. It also answers what the men's
  hostel reviews complain about (food, how people are treated). A clear weekly menu, fixed rent and house rules show what to expect up front.
- **Parents decide too.** A section just for parents changes for daughters (women-only building, lady warden) and sons.
- **Two languages.** Tamil for local families and English for students and IT staff from other states.
- **Enquiries land on WhatsApp.** The "Book a visit" form sends a ready-made message with the name, room type
  and joining month. There is no backend to run and no monthly cost apart from hosting, which is free on GitHub Pages.

Photos are Unsplash stock images (free licence), used only as placeholders until the owner's photos are added.

## Design

- **Look:** lotus-leaf green (`#1E5245`) is the brand. The page takes a second colour from the hostel being viewed:
  lotus rose (`#9B3B5E`) for women, indigo (`#2D4B78`) for men. It tints the switch, branch codes, map label and
  room icons, so you can always see which hostel you are reading about.
- **Type:** Noto Serif Tamil for headings (one calm, established voice in English and Tamil), Mukta Malar for
  reading text. Base size 18px.
- **UX laws applied:**
  - *Hick's law:* the first decision is one binary choice (women's / men's), shown as two large cards with branch
    codes, branch count and starting rent.
  - *Fitts's law:* all tap targets are at least 48px, and the main ones are 56px or more. Branch Call/Directions
    buttons are full-width on phones. The Call / WhatsApp bar sits on the bottom screen edge.
  - *Visual hierarchy (one primary per area):* Call is a filled green button. WhatsApp is filled only where it is
    the main action (the visit form, the most-chosen room) and outlined everywhere else.
  - *Proximity / common region:* rent, what is included and the ask button share one card. The day's three meals
    share one panel. Each branch is one card with its own actions.
