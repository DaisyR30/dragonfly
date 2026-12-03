# Dragonfly website (GitHub Pages)

Safe, reliable, and affordable for your little ones.

## Files
| File | What it is |
|---|---|
| `index.html` | Home page with quick booking widget |
| `book.html` | Book a ride: Trip → Choose time → Rider & caregiver → Review & pay |
| `login.html` | Log in / create account |
| `trips.html` | My rides: view, track, cancel |
| `support.html` | Customer care: emergency line, manage booking, help topics, contact form, chat |
| `assets/style.css` | Colors and layout (Michigan blue `#00274C`, maize `#FFCB05`) |
| `assets/app.js` | **Your emails, phone number and school list are set at the top (CONFIG)** |
| `assets/logo.svg` | Placeholder logo: replace with your own |
| `assets/pod.svg` | Placeholder pod drawing (the one that drives on the home-page map): replace with your own |

## Publish
1. On GitHub: **New repository** → name it `dragonfly` → **Public** → Create.
2. **Add file → Upload files** → drag in everything from this folder, **including the `assets` folder** → Commit.
3. **Settings → Pages** → Deploy from a branch → `main` / `(root)` → Save.
4. Live in 1–2 minutes at `https://<your-username>.github.io/dragonfly/`.

## Add your emails
Open `assets/app.js`, edit the `CONFIG` block at the top (emails, phone, schools), commit. Every page updates.

## Add your own logo and pod
Upload your files into `assets/` with the **same names** (`logo.svg`, `pod.svg`). If yours are PNGs, name them `logo.png` / `pod.png` and replace `logo.svg` / `pod.svg` with the new names in the HTML files and in `assets/app.js`.

## Note
This is a demo front end. Logins and bookings are saved only in the visitor's own browser; no payment is taken and no ride is scheduled. A yellow banner on every page says so.
