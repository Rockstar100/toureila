# Toureila — Flight Search

A React app that searches and displays one-way flight results using the TripAdvisor Flights API (via RapidAPI).

## Overview

Toureila fetches flight results for a fixed route (Mumbai → Delhi) on page load and renders them as flight cards, converting USD prices to INR using a live exchange rate.

## Features

- Flight search results rendered as cards (airline, times, duration, stops, price)
- Handles non-stop, one-stop, and two-stop itineraries
- Live USD → INR price conversion via exchangerate-api.com

## Screenshots

| App (no API key configured) |
|---|
| ![App with no results, since no RapidAPI key is configured](docs/images/home.png) |

See [Known Limitations](#known-limitations) — a valid RapidAPI key is required to see actual flight results.

## Technology Stack

- React 18, react-app-rewired (for Node polyfills needed by dependencies like `amadeus` and `crypto-browserify`)
- Axios, Moment.js, currency.js
- [TripAdvisor Flights API](https://rapidapi.com/DataCrawler/api/tripadvisor16) via RapidAPI

## Local Installation

```bash
git clone https://github.com/Rockstar100/toureila.git
cd toureila
npm install
cp .env.example .env
```

### Environment variables

| Variable | Description |
|---|---|
| `REACT_APP_RAPIDAPI_KEY` | RapidAPI key for the TripAdvisor Flights API. Get one at [rapidapi.com](https://rapidapi.com/DataCrawler/api/tripadvisor16). |

### Run it

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000).

## Available Commands

| Command | Description |
|---|---|
| `npm start` | Run in development mode |
| `npm run build` | Build for production |
| `npm test` | Run tests |

## Deployment

This is a static frontend and can be deployed to GitHub Pages, Vercel, or Netlify. Set `REACT_APP_RAPIDAPI_KEY` as a build-time environment variable on whichever platform you use — no backend or database required.

## Known Limitations

- The route (Mumbai → Delhi) and date are hardcoded in `App.js`; there's no search form to change them.
- Without a valid `REACT_APP_RAPIDAPI_KEY`, the app shows "0 results" and nothing else.
- No loading or error UI while the flight search request is in flight or fails.

## Future Improvements

- Add a search form for origin, destination, and date instead of the hardcoded route.
- Add loading and error states.
- Move the RapidAPI key usage server-side so it isn't exposed in client-side network requests (currently a browser-side call, which exposes the key to anyone inspecting network traffic even when read from an env var).

## License

MIT — see [LICENSE](LICENSE).

## Author

**Parveen Jaiswal**
GitHub: [@Rockstar100](https://github.com/Rockstar100)
