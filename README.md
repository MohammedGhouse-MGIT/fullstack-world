# Atlas — find your next somewhere ✳

Atlas is a polished, responsive travel discovery experience for curious people. Browse a small, thoughtful edit of destinations, narrow the guide by region or travel mood, save favorites, and explore a field note from the road.

## A quick look

- A warm editorial visual direction: soft limestone colors, botanical green, expressive serif details, and generous photography.
- Six destination cards with ratings, suggested trip length, starting budget, and accessible image descriptions.
- Live search, region and category filters, and favorites saved in the browser.
- A responsive layout, mobile navigation, and newsletter interaction.
- A Node.js and Express API serving destination data, plus static frontend assets.

- <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjjcDXfI5weX9v5aiQ5st4EEouMRXDEAS1-DQ1jGmyqg&s=10"
     alt="Image"
     width="400">

## Run it locally

**Requirements:** Node.js 18 or newer and npm.

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000). For automatic server restarts while editing, use `npm run dev`.

## How the app is put together

```text
atlas-world/
├── public/
│   ├── images/        # Included destination and editorial photography
│   ├── app.js         # Search, filtering, favorites, and page interactions
│   ├── index.html     # Semantic page structure
│   └── styles.css     # Responsive editorial design system
├── server.js          # Express server and JSON API
└── package.json


```
The browser loads the page and asks `GET /api/destinations` for the destination catalog. Express filters the catalog through `?region=` and `?q=` query parameters, and also provides `GET /api/destinations/:id` and `GET /api/health`. The frontend applies category and saved-place views, while `localStorage` keeps favorites between visits. This keeps the demo simple to run while preserving a clear seam for a database or external travel service later.

## API examples

```text
GET /api/health
GET /api/destinations
GET /api/destinations?region=Asia
GET /api/destinations?q=coast
GET /api/destinations/1
```

The catalog currently lives in `server.js`, so it can be edited without setting up a database. The app uses no frontend framework or build step.

## Included imagery

The `public/images` folder contains the destination and editorial images used by the site. They are credited in `IMAGE_CREDITS.md` and served locally with the app, so the visual experience does not depend on a remote image host.

## Next steps for a production build

A natural next iteration would add a database-backed destination catalog, server-side newsletter signup, authentication and synced favorites, richer destination guide pages, and image optimization. The included newsletter form is a front-end interaction and does not transmit or store email addresses.

## License

The app code is provided for adaptation. See `IMAGE_CREDITS.md` for the image license and attribution details.
## Included imagery

The `public/images` folder contains eight locally bundled, original vector illustrations used across the site. They render without a remote image service and can be replaced with photography while keeping the same filenames. See `IMAGE_CREDITS.md`.
