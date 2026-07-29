# Toureila — Travel Booking Platform

A React travel booking site — flight search, hotel search, and train lookup, backed by a real Express/MongoDB auth API — with placeholders for buses, cabs, visa, and charter flights on the roadmap.

**Live demo:** https://toureila.onrender.com (frontend + API, same deployment)

## Overview

Toureila is a multi-service travel booking front end. The flight search, hotel search, and Indian train status lookup are functional and wired to real third-party APIs (TripAdvisor Flights via RapidAPI, and an Indian Railway API through the bundled proxy backend). User accounts (register/login) are backed by a real Express + MongoDB API with JWT auth and bcrypt-hashed passwords. Buses, Cabs, Visa, and Charter Flights appear in the navigation as planned sections but aren't implemented yet.

## Features

- **Flight search** — one-way/round-trip toggle, traveller count, fare-type selection (Regular, Armed Forces, Student, Senior Citizen, Doctor & Nurse, Double Seat), results as flight cards with live USD→INR conversion
- **Hotel search** — location-based search with filters for amenities (Wi-Fi, pool, gym, spa, restaurant), property type, and star rating
- **Sample-data fallback** — flight and hotel search always render populated results, even with no API key configured or a failed live call, by falling back to bundled mock data shaped like the real API responses (`src/mockData.js`); a banner discloses when sample data is being shown
- **Train status lookup** — search by route and date, proxied through the backend to an Indian Railway API
- **Authentication** — register/login with bcrypt-hashed passwords and JWT-based sessions (backend: `backend/`)

## Screenshots

The flight and hotel flows below are shown end-to-end: search form → populated results. If no `REACT_APP_RAPIDAPI_KEY` is configured (or the live call fails), the app automatically falls back to bundled sample data — shaped like the real API response — so the results view is never empty, with a banner disclosing that the data shown is sample data.

| Flight search form | Flight results (sample data) |
|---|---|
| ![Flight search form with fare type options](docs/images/home.png) | ![Populated flight search results with sample-data banner](docs/images/flight-results.png) |

| Hotel search results (sample data) |
|---|
| ![Populated hotel search results with amenity/rating filters and sample-data banner](docs/images/hotels.png) |

| Train search | Login |
|---|---|
| ![Train search form with category selection](docs/images/trains.png) | ![Login modal](docs/images/login.png) |

| Sign up |
|---|
| ![Sign up form with live field validation](docs/images/signup-modal.png) |

## Technology Stack

**Frontend:** React 18, React Router 6, Redux Toolkit, Ant Design, Material UI, Tailwind CSS, Axios
**Backend:** Node.js, Express, MongoDB (Mongoose), JWT, bcryptjs

## Local Installation

Requires Node.js 18+ and a MongoDB instance (local or [Atlas](https://www.mongodb.com/atlas)) if you want to run auth locally instead of against the live API.

```bash
git clone https://github.com/Rockstar100/toureila.git
cd toureila
npm install
cp .env.example .env
```

### Backend (optional — auth works against the live API by default)

```bash
cd backend
npm install
cp .env.example .env   # fill in MONGO_URI and JWT_SECRET
npm start
```

### Frontend

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

**Root `.env`**

| Variable | Description | Default |
|---|---|---|
| `REACT_APP_RAPIDAPI_KEY` | RapidAPI key for the TripAdvisor Flights/Hotels API. Get one at [rapidapi.com](https://rapidapi.com/DataCrawler/api/tripadvisor16). | — |
| `REACT_APP_API_URL` | Base URL of the auth backend | `https://toureila.onrender.com` (the live deployment) |

**`backend/.env`**

| Variable | Description | Default |
|---|---|---|
| `PORT` | Port the API listens on | `3001` |
| `MONGO_URI` | MongoDB connection string | — (required) |
| `JWT_SECRET` | Secret used to sign auth tokens | — (required) |

## Available Commands

**Frontend**

| Command | Description |
|---|---|
| `npm start` | Run in development mode |
| `npm run build` | Build for production |
| `npm test` | Run tests |

**Backend** (`/backend`)

| Command | Description |
|---|---|
| `npm start` | Run the API |

## Project Structure

```
toureila/
├── src/
│   ├── components/
│   │   ├── Flights/         # FlightSearch, FlightResult, Filter
│   │   ├── Train/             # TrainList
│   │   └── Navbar.js
│   ├── Pages/
│   │   ├── Home/               # Hotel search (Home.js)
│   │   └── List/                # Hotel result cards, filters, ratings
│   ├── Forms/LoginPage.js       # Login/signup modal
│   ├── Footer/
│   └── Redux/
└── backend/
    ├── config/db.js             # Mongoose connection
    ├── controllers/userCtrl.js  # register/login/getUserData
    ├── middlewares/authMiddleware.js
    ├── models/userModels.js
    ├── routes/userRoutes.js
    └── proxy.js                  # Express entry point
```

## API Reference (backend)

| Method | Route | Auth | Description |
|---|---|---|---|
| `POST` | `/api/v1/users/register` | — | Register an account |
| `POST` | `/api/v1/users/login` | — | Log in, returns a JWT |
| `POST` | `/api/v1/users/getUserData` | user | Get your own profile (password excluded) |
| `GET` | `/trains/gettrainon` | — | Proxies to an Indian Railway API for train status |

## Deployment

The frontend is a static build; the backend needs a persistent Node process and MongoDB, so the pair is currently deployed together as a single Render web service — not GitHub Pages material as a combined deployment. If you want to split them, the frontend alone (with `REACT_APP_API_URL` pointed at a separately hosted backend) can go to GitHub Pages, Vercel, or Netlify.

## Known Limitations

- The navbar doesn't reflect logged-in state — after logging in, the header still shows "Login" rather than a user menu or logout option, even though a valid session token is stored.
- Buses, Cabs, Visa, and Charter Flights are listed in the navigation but have no implementation behind them yet.
- The RapidAPI key is used directly from the browser, which exposes it to anyone inspecting network requests even when read from an env var.
- Without a configured `REACT_APP_RAPIDAPI_KEY`, flight and hotel searches show bundled sample data rather than live results — clearly labelled with a banner, but not a substitute for a real search.
- No automated tests beyond the default CRA smoke test.

## Future Improvements

- Add logged-in state to the navbar (user menu, logout).
- Implement Buses, Cabs, Visa, and Charter Flights, or remove them from navigation until they exist.
- Move the RapidAPI key usage server-side so it isn't exposed in client-side network requests.

## License

MIT — see [LICENSE](LICENSE).

## Author

**Parveen Jaiswal**
GitHub: [@Rockstar100](https://github.com/Rockstar100)
