# PoIlePiwko — Warsaw Beer Price Map (PWA)

An interactive, crowdsourced **Progressive Web App (PWA)** tracking beer prices across **349+ bars, pubs, and craft multitaps in Warsaw**, built with **Leaflet.js**, **Supabase**, **Vercel Serverless Functions**, and **OpenStreetMap** data.

**Live App:** [https://ile-kosztuje-piwo.vercel.app/](https://ile-kosztuje-piwo.vercel.app/)

---

## Key Features

- **Interactive Dark Map (Leaflet + CartoDB Dark Matter):** Centered on Warsaw with dynamic price badges:
  - **Green (≤ 12 PLN):** Budget / student spots
  - **Amber (13–18 PLN):** Standard pubs & tap lagers
  - **Red (19+ PLN):** Craft beer multitaps
- **Filtering & Live Search:** Filter by district (*Śródmieście, Praga, Pawilony, Bulwary*, etc.), price tier, craft beer, or Happy Hour; search by venue name, street, or beer brand.
- **Crowdsourced Price Updates & Moderation:** Users can report price updates or suggest new venues, backed by **Supabase** with a dedicated admin moderation panel (`admin.html` / `api/admin.js`).
- **PWA Support:** Installable web app (`manifest.json`, `sw.js`) with offline-friendly caching and responsive mobile UI.
- **OpenStreetMap Data Pipeline:** Python scripts (`scripts/`) for scraping, checking districts, verifying, and seeding Warsaw venues into Supabase.

---

## Tech Stack

- **Frontend:** HTML5, CSS3, Vanilla JavaScript, **Leaflet.js**, PWA (`manifest.json`, Service Worker)
- **Backend & Database:** **Supabase** (PostgreSQL + Realtime), **Vercel Serverless Functions** (`api/`)
- **Data Pipeline:** **Python** (OpenStreetMap scraping, validation & Supabase seeding)
- **Hosting:** **Vercel**

---

## Project Structure

```text
ile-kosztuje-piwo/
├── index.html          # Main PWA layout & UI
├── styles.css          # Dark theme styling & Leaflet badge styles
├── app.js              # Map engine, filters, rankings & crowdsourcing logic
├── admin.html / .js    # Admin moderation dashboard
├── moderation.js       # Client-side moderation helpers
├── api/                # Vercel serverless API endpoints
├── data/
│   └── venues.json     # Seed dataset of 349 Warsaw venues
├── scripts/            # Python OSM scraper, district checks & Supabase seeder
├── supabase/           # SQL schemas (schema.sql, social_schema.sql)
├── vendor/             # Local Leaflet & Supabase client bundles
├── manifest.json       # PWA manifest
├── sw.js               # Service Worker
├── server.py           # Local development server
└── vercel.json         # Vercel deployment config
```

---

## Local Development

```bash
git clone https://github.com/jaszczombRB10/ile-kosztuje-piwo.git
cd ile-kosztuje-piwo
python3 server.py
```

Open **[http://localhost:8080](http://localhost:8080)** in your browser.

For serverless endpoints / production deployment, copy `.env.example` and configure the environment variables in Vercel (`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `ADMIN_PASSWORD`, etc.).

---

## Author

**Krystian Jastrzębski** — B.Sc. Geoinformatics, Warsaw University of Technology · Erasmus+ Exchange, KTH Royal Institute of Technology

## License

MIT
