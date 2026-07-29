# Toureila — Flight Search

A React app that searches and displays one-way flight results using the TripAdvisor Flights API (via RapidAPI).

## Overview

Toureila fetches flight results for a fixed route (Mumbai → Delhi) on page load and renders them as flight cards, converting USD prices to INR using a live exchange rate.

## Features

- Flight search results rendered as cards (airline, times, duration, stops, price)
- Handles non-stop, one-stop, and two-stop itineraries
- Live USD → INR price conversion via exchangerate-api.com

## Screenshots

| Full results page |
|---|
| ![Flight cards showing a non-stop and a one-stop itinerary, rendered with sample data](docs/images/home.png) |

| Non-stop itinerary | One-stop itinerary |
|---|---|
| ![Close-up of a non-stop flight card with airline, times, duration, and price](docs/images/flight-card-detail.png) | ![Close-up of a one-stop flight card showing the connecting airport](docs/images/one-stop-flight.png) |

Without a `REACT_APP_RAPIDAPI_KEY`, or if the live API call fails, the app falls back to bundled sample flight data (clearly labeled with the banner shown above) instead of showing an empty screen — see [Known Limitations](#known-limitations).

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
- Without a valid `REACT_APP_RAPIDAPI_KEY` (or if the live API call errors), the app shows bundled sample data (`src/mockFlights.js`) instead of real search results, with a visible banner noting this.
- No loading UI while the flight search request is in flight.

## Future Improvements

- Add a search form for origin, destination, and date instead of the hardcoded route.
- Add loading and error states.
- Move the RapidAPI key usage server-side so it isn't exposed in client-side network requests (currently a browser-side call, which exposes the key to anyone inspecting network traffic even when read from an env var).

## License

MIT — see [LICENSE](LICENSE).

## Author

**Parveen Jaiswal**
GitHub: [@Rockstar100](https://github.com/Rockstar100)
