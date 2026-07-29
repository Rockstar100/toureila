# Toureila — Flight Search

A React app that searches and displays one-way flight results using the TripAdvisor Flights API (via RapidAPI).

## Overview

Toureila lets you search a one-way flight by origin, destination, and departure date, then renders the results as flight cards, converting USD prices to INR using a live exchange rate.

## Features

- Search form for origin, destination, and departure date
- Flight search results rendered as cards (airline, times, duration, stops, price)
- Handles non-stop, one-stop, and two-stop itineraries
- Live USD → INR price conversion via exchangerate-api.com
- Loading state while a search is in flight

## Screenshots

| Search form + results |
|---|
| ![Search form with From/To/date fields, plus flight cards showing a non-stop and a one-stop itinerary](docs/images/search-form.png) |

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

Open [http://localhost:3000](http://localhost:3000), fill in the From/To/date fields, and click "Search flights".

## Available Commands

| Command | Description |
|---|---|
| `npm start` | Run in development mode |
| `npm run build` | Build for production |
| `npm test` | Run tests |

## Deployment

This is a static frontend and can be deployed to GitHub Pages, Vercel, or Netlify. Set `REACT_APP_RAPIDAPI_KEY` as a build-time environment variable on whichever platform you use — no backend or database required.

## Known Limitations

- Without a valid `REACT_APP_RAPIDAPI_KEY` (or if the live API call errors), the app shows bundled sample data (`src/mockFlights.js`) regardless of the search form's values, with a visible banner noting this — the mock dataset doesn't respond to the entered origin/destination.
- The RapidAPI key is used directly from the browser, which exposes it to anyone inspecting network requests even when read from an env var.

## Future Improvements

- Move the RapidAPI key usage server-side so it isn't exposed in client-side network requests.
- Add error messaging in the UI (currently only logged to the console) when a live search fails outright.

## License

MIT — see [LICENSE](LICENSE).

## Author

**Parveen Jaiswal**
GitHub: [@Rockstar100](https://github.com/Rockstar100)
