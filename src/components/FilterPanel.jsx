import { useState } from 'react';

export default function FilterPanel() {
  const [priceRange, setPriceRange] = useState([45, 350]);
  const [selectedTimes, setSelectedTimes] = useState(['06:00 - 12:00']);
  const [selectedAirlines, setSelectedAirlines] = useState(['Batik Air']);

  const handlePriceChange = (e, index) => {
    const newRange = [...priceRange];
    newRange[index] = parseInt(e.target.value);
    setPriceRange(newRange);
  };

  const toggleTime = (time) => {
    setSelectedTimes(prev =>
      prev.includes(time) ? prev.filter(t => t !== time) : [...prev, time]
    );
  };

  const toggleAirline = (airline) => {
    setSelectedAirlines(prev =>
      prev.includes(airline) ? prev.filter(a => a !== airline) : [...prev, airline]
    );
  };

  return (
    <div className="sticky top-32 space-y-10">
      <div className="flex items-center justify-between">
        <h2 className="font-headline font-bold text-xl text-on-surface">Filters</h2>
        <button
          className="text-sm text-primary hover:text-primary-container transition-colors font-medium"
          onClick={() => {
            setPriceRange([45, 350]);
            setSelectedTimes(['06:00 - 12:00']);
            setSelectedAirlines(['Batik Air']);
          }}
        >
          Reset
        </button>
      </div>

      <div className="space-y-4">
        <h3 className="font-headline font-semibold text-on-surface">Price Range</h3>
        <div className="px-2">
          <div className="h-1 bg-surface-container-highest rounded-full relative mb-6">
            <div
              className="absolute left-[20%] right-[30%] h-full bg-primary rounded-full"
              style={{
                left: `${(priceRange[0] - 45) / 305 * 100}%`,
                right: `${100 - (priceRange[1] - 45) / 305 * 100}%`
              }}
            />
            <div
              className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-surface rounded-full border-2 border-primary shadow-sm"
              style={{ left: `${(priceRange[0] - 45) / 305 * 100}%` }}
            />
            <div
              className="absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-surface rounded-full border-2 border-primary shadow-sm"
              style={{ left: `${(priceRange[1] - 45) / 305 * 100}%` }}
            />
          </div>
          <div className="flex justify-between text-sm text-on-surface-variant font-medium">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-headline font-semibold text-on-surface">Departure Time</h3>
        <div className="grid grid-cols-2 gap-3">
          {['00:00 - 06:00', '06:00 - 12:00', '12:00 - 18:00', '18:00 - 24:00'].map(time => (
            <label
              key={time}
              className={`flex flex-col items-center justify-center p-3 rounded-lg border ${
                selectedTimes.includes(time)
                  ? 'border-primary bg-primary-container/10'
                  : 'border-outline-variant/20 bg-surface-container-lowest hover:border-primary/50'
              } cursor-pointer transition-colors`}
              onClick={() => toggleTime(time)}
            >
              <span className={`material-symbols-outlined mb-1 ${
                selectedTimes.includes(time) ? 'text-primary' : 'text-on-surface-variant'
              }`}>
                {time === '00:00 - 06:00' ? 'wb_twilight' :
                 time === '06:00 - 12:00' ? 'light_mode' :
                 time === '12:00 - 18:00' ? 'wb_sunny' : 'dark_mode'}
              </span>
              <span className={`text-xs font-medium ${
                selectedTimes.includes(time) ? 'text-primary' : 'text-on-surface'
              }`}>
                {time}
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="font-headline font-semibold text-on-surface">Airlines</h3>
        <div className="space-y-3">
          {['Garuda Indonesia', 'Batik Air', 'Citilink', 'Lion Air'].map(airline => (
            <label
              key={airline}
              className="flex items-center gap-3 cursor-pointer group"
              onClick={() => toggleAirline(airline)}
            >
              <div className={`w-5 h-5 rounded ${
                selectedAirlines.includes(airline)
                  ? 'bg-primary border-primary'
                  : 'border border-outline-variant group-hover:border-primary'
              } flex items-center justify-center transition-colors`}>
                <span className={`material-symbols-outlined text-[16px] ${
                  selectedAirlines.includes(airline)
                    ? 'text-on-primary'
                    : 'text-surface opacity-0 group-hover:opacity-20'
                } transition-opacity`}>
                  check
                </span>
              </div>
              <span className={`text-sm ${
                selectedAirlines.includes(airline)
                  ? 'text-on-surface font-medium'
                  : 'text-on-surface-variant'
              }`}>
                {airline}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
