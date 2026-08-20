const flights = [
  {
    id: 'flight-1',
    airline: 'Garuda Indonesia',
    departureTime: '08:30',
    arrivalTime: '10:45',
    duration: '2h 15m',
    price: 325,
    stops: 0,
    departureAirport: 'CGK',
    arrivalAirport: 'DPS',
    rating: 4.5,
    reviews: 124,
    isFavorite: false,
    isPromo: true,
    promoText: 'Early Bird Deal'
  },
  {
    id: 'flight-2',
    airline: 'Batik Air',
    departureTime: '09:15',
    arrivalTime: '11:30',
    duration: '2h 15m',
    price: 285,
    stops: 0,
    departureAirport: 'CGK',
    arrivalAirport: 'DPS',
    rating: 4.2,
    reviews: 89,
    isFavorite: true,
    isPromo: false
  },
  {
    id: 'flight-3',
    airline: 'Citilink',
    departureTime: '10:00',
    arrivalTime: '12:15',
    duration: '2h 15m',
    price: 250,
    stops: 0,
    departureAirport: 'CGK',
    arrivalAirport: 'DPS',
    rating: 4.0,
    reviews: 67,
    isFavorite: false,
    isPromo: false
  },
  {
    id: 'flight-4',
    airline: 'Garuda Indonesia',
    departureTime: '11:30',
    arrivalTime: '13:45',
    duration: '2h 15m',
    price: 325,
    stops: 0,
    departureAirport: 'CGK',
    arrivalAirport: 'DPS',
    rating: 4.5,
    reviews: 124,
    isFavorite: false,
    isPromo: false
  },
  {
    id: 'flight-5',
    airline: 'Batik Air',
    departureTime: '12:15',
    arrivalTime: '14:30',
    duration: '2h 15m',
    price: 285,
    stops: 0,
    departureAirport: 'CGK',
    arrivalAirport: 'DPS',
    rating: 4.2,
    reviews: 89,
    isFavorite: false,
    isPromo: false
  },
  {
    id: 'flight-6',
    airline: 'Citilink',
    departureTime: '13:00',
    arrivalTime: '15:15',
    duration: '2h 15m',
    price: 250,
    stops: 0,
    departureAirport: 'CGK',
    arrivalAirport: 'DPS',
    rating: 4.0,
    reviews: 67,
    isFavorite: false,
    isPromo: false
  }
];

const getFlights = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(flights);
    }, 500);
  });
};

const getFlightById = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const flight = flights.find(flight => flight.id === id);
      resolve(flight);
    }, 500);
  });
};

export { getFlights, getFlightById };
