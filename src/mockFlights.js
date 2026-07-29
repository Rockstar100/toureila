// Sample flight data used when no REACT_APP_RAPIDAPI_KEY is configured (e.g. local
// demos, the deployed GitHub Pages build). Shaped to match the TripAdvisor Flights
// API response so FlightResult renders identically to a real search.
const mockFlights = [
  {
    segments: [
      {
        legs: [
          {
            marketingCarrier: {
              code: 'AI',
              displayName: 'Air India',
              logoUrl: 'https://logos.skyscnr.com/images/airlines/favicon/AI.png',
            },
            departureDateTime: '2026-08-15T06:30:00',
            arrivalDateTime: '2026-08-15T08:40:00',
            originStationCode: 'BOM',
            destinationStationCode: 'DEL',
          },
        ],
      },
    ],
    purchaseLinks: [{ totalPrice: 82, url: '#' }],
  },
  {
    segments: [
      {
        legs: [
          {
            marketingCarrier: {
              code: '6E',
              displayName: 'IndiGo',
              logoUrl: 'https://logos.skyscnr.com/images/airlines/favicon/6E.png',
            },
            departureDateTime: '2026-08-15T11:15:00',
            arrivalDateTime: '2026-08-15T13:00:00',
            originStationCode: 'BOM',
            destinationStationCode: 'BLR',
          },
          {
            marketingCarrier: {
              code: '6E',
              displayName: 'IndiGo',
              logoUrl: 'https://logos.skyscnr.com/images/airlines/favicon/6E.png',
            },
            departureDateTime: '2026-08-15T14:30:00',
            arrivalDateTime: '2026-08-15T16:20:00',
            originStationCode: 'BLR',
            destinationStationCode: 'DEL',
          },
        ],
      },
    ],
    purchaseLinks: [{ totalPrice: 68, url: '#' }],
  },
];

export default mockFlights;
