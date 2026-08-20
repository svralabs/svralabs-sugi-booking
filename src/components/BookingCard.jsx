import { useState } from 'react';

export default function BookingCard({ flight }) {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="bg-surface-container-low rounded-2xl p-6 shadow-[0_4px_20px_rgba(85,99,71,0.1)] hover:shadow-[0_6px_24px_rgba(85,99,71,0.15)] transition-shadow duration-300">
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-4">
          <img
            src={flight.airlineLogo}
            alt={flight.airline}
            className="w-12 h-12 object-contain"
          />
          <div>
            <h3 className="font-headline font-bold text-lg text-on-surface">{flight.airline}</h3>
            <p className="text-sm text-on-surface-variant">{flight.flightNumber}</p>
          </div>
        </div>
        <button
          className="text-on-surface-variant hover:text-primary transition-colors"
          onClick={() => setIsFavorite(!isFavorite)}
        >
          <span className="material-symbols-outlined">
            {isFavorite ? 'favorite' : 'favorite_border'}
          </span>
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="text-center">
          <p className="text-sm text-on-surface-variant">Departure</p>
          <p className="font-headline font-bold text-on-surface">{flight.departureTime}</p>
          <p className="text-sm text-on-surface-variant">{flight.departureAirport}</p>
        </div>
        <div className="flex flex-col items-center justify-center">
          <span className="material-symbols-outlined text-primary">flight</span>
          <p className="text-sm text-on-surface-variant">{flight.duration}</p>
        </div>
        <div className="text-center">
          <p className="text-sm text-on-surface-variant">Arrival</p>
          <p className="font-headline font-bold text-on-surface">{flight.arrivalTime}</p>
          <p className="text-sm text-on-surface-variant">{flight.arrivalAirport}</p>
        </div>
      </div>

      <div className="flex justify-between items-center">
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <span
              key={i}
              className={`material-symbols-outlined text-sm ${
                i < flight.rating ? 'text-primary' : 'text-on-surface-variant/30'
              }`}
            >
              star
            </span>
          ))}
          <span className="text-sm text-on-surface-variant ml-1">({flight.reviews})</span>
        </div>
        <div className="text-right">
          <p className="text-sm text-on-surface-variant">from</p>
          <p className="font-headline font-bold text-2xl text-primary">${flight.price}</p>
        </div>
      </div>
    </div>
  );
}
