import { useState } from 'react';

export default function Search() {
  const [tripType, setTripType] = useState('roundtrip');
  const [departure, setDeparture] = useState('');
  const [destination, setDestination] = useState('');
  const [departureDate, setDepartureDate] = useState('');
  const [returnDate, setReturnDate] = useState('');
  const [passengers, setPassengers] = useState(1);
  const [cabinClass, setCabinClass] = useState('economy');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({
      tripType,
      departure,
      destination,
      departureDate,
      returnDate,
      passengers,
      cabinClass
    });
  };

  return (
    <div className="min-h-screen bg-surface-container-low">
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
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-on-surface tracking-tight mb-8">Search Flights</h1>

          <form onSubmit={handleSubmit} className="bg-surface-container-highest rounded-2xl p-6 md:p-8 shadow-lg">
            <div className="flex gap-4 mb-6">
              <label className={`flex-1 p-3 rounded-lg border ${tripType === 'oneway' ? 'border-primary bg-primary-container/10' : 'border-outline-variant/20'} cursor-pointer`}>
                <input
                  type="radio"
                  name="tripType"
                  value="oneway"
                  checked={tripType === 'oneway'}
                  onChange={() => setTripType('oneway')}
                  className="hidden"
                />
                <div className="flex items-center gap-2">
                  <span className={`material-symbols-outlined ${tripType === 'oneway' ? 'text-primary' : 'text-on-surface-variant'}`}>flight_takeoff</span>
                  <span className={`font-medium ${tripType === 'oneway' ? 'text-primary' : 'text-on-surface-variant'}`}>One Way</span>
                </div>
              </label>
              <label className={`flex-1 p-3 rounded-lg border ${tripType === 'roundtrip' ? 'border-primary bg-primary-container/10' : 'border-outline-variant/20'} cursor-pointer`}>
                <input
                  type="radio"
                  name="tripType"
                  value="roundtrip"
                  checked={tripType === 'roundtrip'}
                  onChange={() => setTripType('roundtrip')}
                  className="hidden"
                />
                <div className="flex items-center gap-2">
                  <span className={`material-symbols-outlined ${tripType === 'roundtrip' ? 'text-primary' : 'text-on-surface-variant'}`}>sync_alt</span>
                  <span className={`font-medium ${tripType === 'roundtrip' ? 'text-primary' : 'text-on-surface-variant'}`}>Round Trip</span>
                </div>
              </label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-on-surface-variant mb-2">Departure</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">flight_takeoff</span>
                  <input
                    type="text"
                    value={departure}
                    onChange={(e) => setDeparture(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-outline-variant/20 bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Jakarta (CGK)"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-on-surface-variant mb-2">Destination</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">flight_land</span>
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-outline-variant/20 bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Bali (DPS)"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div>
                <label className="block text-sm font-medium text-on-surface-variant mb-2">Departure Date</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">calendar_today</span>
                  <input
                    type="date"
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-outline-variant/20 bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  />
                </div>
              </div>
              {tripType === 'roundtrip' && (
                <div>
                  <label className="block text-sm font-medium text-on-surface-variant mb-2">Return Date</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">calendar_today</span>
                    <input
                      type="date"
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-lg border border-outline-variant/20 bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    />
                  </div>
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-on-surface-variant mb-2">Passengers</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">person</span>
                  <select
                    value={passengers}
                    onChange={(e) => setPassengers(parseInt(e.target.value))}
                    className="w-full pl-10 pr-4 py-3 rounded-lg border border-outline-variant/20 bg-surface-container-lowest focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent appearance-none"
                  >
                    {[1, 2, 3, 4, 5].map(num => (
                      <option key={num} value={num}>{num} {num === 1 ? 'Adult' : 'Adults'}</option>
                    ))}
                  </select>
                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">expand_more</span>
                </div>
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-sm font-medium text-on-surface-variant mb-2">Cabin Class</label>
              <div className="flex gap-4">
                {['economy', 'premium', 'business', 'first'].map(cls => (
                  <label key={cls} className={`flex-1 p-3 rounded-lg border ${cabinClass === cls ? 'border-primary bg-primary-container/10' : 'border-outline-variant/20'} cursor-pointer`}>
                    <input
                      type="radio"
                      name="cabinClass"
                      value={cls}
                      checked={cabinClass === cls}
                      onChange={() => setCabinClass(cls)}
                      className="hidden"
                    />
                    <div className="flex items-center gap-2">
                      <span className={`material-symbols-outlined ${cabinClass === cls ? 'text-primary' : 'text-on-surface-variant'}`}>
                        {cls === 'economy' && 'airline_seat_recline_normal'}
                        {cls === 'premium' && 'airline_seat_recline_extra'}
                        {cls === 'business' && 'airline_seat_flat_angled'}
                        {cls === 'first' && 'airline_seat_flat'}
                      </span>
                      <span className={`text-sm font-medium ${cabinClass === cls ? 'text-primary' : 'text-on-surface-variant'}`}>
                        {cls.charAt(0).toUpperCase() + cls.slice(1)}
                      </span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-br from-primary to-primary-container text-on-primary px-6 py-4 rounded-full font-semibold text-lg hover:scale-[1.02] transition-all duration-300 ease-out shadow-[0_4px_14px_rgba(85,99,71,0.2)] active:scale-95"
            >
              Search Flights
            </button>
          </form>
        </div>
      </header>
    </div>
  );
}
