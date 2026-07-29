// Sample data used when no REACT_APP_RAPIDAPI_KEY is configured (e.g. local
// demos, the deployed build without keys set). Shaped to match the real
// TripAdvisor Flights/Hotels API responses so the UI renders identically to a
// live search.

export const mockFlights = [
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

function mockPhoto(seed) {
  return {
    _typename: 'Photo',
    sizes: {
      maxHeight: seed,
      urlTemplate: `https://picsum.photos/seed/${seed}/{width}/{height}`,
    },
  };
}

export const mockHotels = {
  data: {
    data: [
      {
        id: 'mock-1',
        title: 'Taj Lands End',
        provider: 'Sample Data',
        bubbleRating: { rating: 4.5, count: '3,214' },
        priceForDisplay: '₹12,500',
        cardPhotos: [mockPhoto('hotel1'), mockPhoto('hotel1b'), mockPhoto('hotel1c')],
      },
      {
        id: 'mock-2',
        title: 'The Leela Palace',
        provider: 'Sample Data',
        bubbleRating: { rating: 5, count: '1,872' },
        priceForDisplay: '₹18,900',
        cardPhotos: [mockPhoto('hotel2'), mockPhoto('hotel2b'), mockPhoto('hotel2c')],
      },
      {
        id: 'mock-3',
        title: 'ITC Gardenia',
        provider: 'Sample Data',
        bubbleRating: { rating: 4, count: '2,530' },
        priceForDisplay: '₹9,800',
        cardPhotos: [mockPhoto('hotel3'), mockPhoto('hotel3b'), mockPhoto('hotel3c')],
      },
    ],
  },
};
