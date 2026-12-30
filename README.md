# Thasleena & Favas — Wedding Invitation Website

A static, Warm Ivory & Gold editorial wedding invitation site built with pure HTML, CSS, and vanilla JavaScript — zero build tools required, ready for instant deployment on **GitHub Pages**.

## Event Details
- **Couple:** Thasleena & Favas
- **Date:** 07 • 01 • 2027 (Thursday · 10:30 AM IST)
- **Venue:** Gretna Green, Kozhikode, Kerala

## Quick Customization

Open [`config.js`](config.js) to update anything in one place:
- **WhatsApp RSVP number:** Set `rsvp.whatsappNumber` (with country code, digits only, e.g. `"919876543210"`).
- **Parents' names:** Set `families.show: true` and fill in `brideParents` / `groomParents`.
- **Exact Google Maps link:** Update `venue.mapsUrl` and `venue.mapsEmbedUrl` with the exact share link/embed for Gretna Green.
- **Schedule & Our Story:** Edit the `events` and `story` arrays freely.
- **Photos:** Drop your photos into `assets/` and update the `gallery` array in `config.js`.
- **WhatsApp preview image (`og:image`):** Once deployed, optionally change the `og:image` meta tag in `index.html` to the full HTTPS URL (e.g. `https://<username>.github.io/<repo>/assets/rings-flatlay.jpg`) for the best link preview in WhatsApp.

## Deploy to GitHub Pages

1. **Create a new repository** on GitHub (e.g. `thasleena-favas-wedding`).
2. **Initialize and push this folder:**
   ```bash
   cd "/Users/muhammedfairoos/projects/silu's wedding"
   git init
   git add .
   git commit -m "Add Thasleena & Favas wedding invitation"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. **Enable GitHub Pages:**
   - Open your repository on GitHub → **Settings** → **Pages**.
   - Under **Build and deployment → Source**, choose **Deploy from a branch**.
   - Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. Your site will be live within ~1 minute at:
   `https://<your-username>.github.io/<repo-name>/`

*(A `.nojekyll` file is already included so GitHub Pages serves all static files cleanly.)*
