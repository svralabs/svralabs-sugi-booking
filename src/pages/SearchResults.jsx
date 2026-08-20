import { useState } from 'react';
import FilterPanel from '../components/FilterPanel';
import BookingCard from '../components/BookingCard';

export default function SearchResults() {
  const [flights, setFlights] = useState([
    {
      id: 1,
      airline: 'Garuda Indonesia',
      airlineLogo: '/garuda-logo.png',
      flightNumber: 'GA-123',
      departureTime: '08:30',
      departureAirport: 'CGK',
      arrivalTime: '10:45',
      arrivalAirport: 'DPS',
      duration: '2h 15m',
      rating: 4,
      reviews: 124,
      price: 245
    },
    {
      id: 2,
      airline: 'Batik Air',
      airlineLogo: '/batik-logo.png',
      flightNumber: 'ID-456',
      departureTime: '09:15',
      departureAirport: 'CGK',
      arrivalTime: '11:30',
      arrivalAirport: 'DPS',
      duration: '2h 15m',
      rating: 5,
      reviews: 89,
      price: 210
    },
    {
      id: 3,
      airline: 'Citilink',
      airlineLogo: '/citilink-logo.png',
      flightNumber: 'QG-789',
      departureTime: '10:00',
      departureAirport: 'CGK',
      arrivalTime: '12:15',
      arrivalAirport: 'DPS',
      duration: '2h 15m',
      rating: 3,
      reviews: 56,
      price: 185
    }
  ]);

  return (
    <div className="min-h-screen bg-surface">
      <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-xl dark:bg-stone-900/80 shadow-[0_20px_40px_rgba(85,99,71,0.06)] no-border tonal-nesting">
        <div className="w-full flex justify-between items-center px-12 py-5 max-w-full mx-auto">
          <div className="flex items-center gap-12">
            <a className="text-xl font-extrabold text-[#556347] dark:text-[#C9D9B6] tracking-tighter font-headline" href="#">Sugi Booking</a>
            <div className="hidden md:flex gap-8 items-center font-headline text-sm tracking-tight">
              <a className="text-[#556347] dark:text-[#C9D9B6] font-semibold border-b-2 border-[#556347] pb-1 hover:scale-[1.02] transition-all duration-300 ease-out active:scale-95" href="#">Flights</a>
              <a className="text-[#454840] dark:text-stone-400 hover:text-[#556347] hover:scale-[1.02] transition-all duration-300 ease-out active:scale-95" href="#">Buses</a>
              <a className="text-[#454840] dark:text-stone-400 hover:text-[#556347] hover:scale-[1.02] transition-all duration-300 ease-out active:scale-95" href="#">Hotels</a>
              <a className="text-[#454840] dark:text-stone-400 hover:text-[#556347] hover:scale-[1.02] transition-all duration-300 ease-out active:scale-95" href="#">Promos</a>
            </div>
          </div>
          <div className="flex items-center gap-4 font-headline text-sm tracking-tight">
            <button className="text-[#454840] dark:text-stone-400 hover:text-[#556347] px-4 py-2 hover:scale-[1.02] transition-all duration-300 ease-out active:scale-95">Login</button>
            <button className="bg-gradient-to-br from-primary to-primary-container text-on-primary px-6 py-2 rounded-full font-semibold hover:scale-[1.02] transition-all duration-300 ease-out shadow-[0_4px_14px_rgba(85,99,71,0.2)] active:scale-95">Sign Up</button>
          </div>
        </div>
      </nav>

      <header className="pt-32 pb-12 px-6 md:px-12 bg-surface-container-low">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <p className="text-sm font-label text-on-surface-variant uppercase tracking-widest mb-2">Search Results</p>
            <h1 className="text-4xl md:text-5xl font-headline font-bold text-on-surface tracking-tight -ml-1">Jakarta to Bali</h1>
            <p className="text-on-surface-variant mt-2 flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">calendar_today</span> Oct 15, 2024
              <span className="mx-2">•</span>
              <span className="material-symbols-outlined text-sm">person</span> 1 Adult
              <span className="mx-2">•</span>
              <span className="material-symbols-outlined text-sm">chair</span> Economy
            </p>
          </div>
          <button className="bg-surface-container-highest text-on-surface px-6 py-3 rounded-full font-headline font-semibold text-sm hover:bg-surface-variant transition-colors flex items-center gap-2">
            <span className="material-symbols-outlined text-lg">edit</span>
            Modify Search
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 md:px-12 py-12 flex flex-col lg:flex-row gap-12">
        <aside className="w-full lg:w-1/4 flex-shrink-0">
          <FilterPanel />
        </aside>

        <div className="w-full lg:w-3/4 space-y-6">
          {flights.map(flight => (
            <BookingCard key={flight.id} flight={flight} />
          ))}
        </div>
      </main>
    </div>
  );
}
