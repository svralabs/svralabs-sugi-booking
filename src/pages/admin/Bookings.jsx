import React from 'react';

const bookings = [
  {
    id: 1,
    service: 'Massage Therapy',
    client: 'Marcus Aurelius',
    date: 'Oct 15, 2023',
    time: '10:00 AM',
    status: 'Confirmed',
    initials: 'MA',
  },
  {
    id: 2,
    service: 'Yoga Session',
    client: 'Cleopatra VII',
    date: 'Oct 16, 2023',
    time: '2:00 PM',
    status: 'Pending',
    initials: 'CV',
  },
  {
    id: 3,
    service: 'Meditation Class',
    client: 'Genghis Khan',
    date: 'Oct 17, 2023',
    time: '11:00 AM',
    status: 'Cancelled',
    initials: 'GK',
  },
  {
    id: 4,
    service: 'Aromatherapy',
    client: 'Joan of Arc',
    date: 'Oct 18, 2023',
    time: '3:00 PM',
    status: 'Confirmed',
    initials: 'JA',
  },
  {
    id: 5,
    service: 'Reflexology',
    client: 'Eleanor Astor',
    date: 'Oct 19, 2023',
    time: '1:00 PM',
    status: 'Pending',
    initials: 'EA',
  },
];

export default function Bookings() {
  return (
    <div className="flex-1 ml-72 flex flex-col min-h-screen">
      <header className="bg-[#fbf9f8]/80 backdrop-blur-3xl sticky top-0 z-40 shadow-[0_20px_40px_rgba(85,99,71,0.06)] bg-[#f6f3f2] no-border">
        <div className="flex justify-between items-center w-full px-8 py-4 h-20">
          <div className="text-xl font-bold tracking-tighter text-[#556347] font-['Plus_Jakarta_Sans']">
            Sugi Booking
          </div>
          <div className="flex items-center gap-6">
            <button className="text-[#556347] hover:bg-[#f6f3f2] p-2 rounded-full transition-all duration-300 hover:scale-105">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <button className="text-[#556347] hover:bg-[#f6f3f2] p-2 rounded-full transition-all duration-300 hover:scale-105 flex items-center gap-2">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>account_circle</span>
            </button>
          </div>
        </div>
      </header>
      <main className="p-12 flex-1 max-w-7xl mx-auto w-full">
        <div className="flex justify-between items-end mb-16">
          <div className="max-w-2xl">
            <h1 className="text-5xl font-extrabold tracking-tight text-on-surface mb-4 font-headline">Bookings</h1>
            <p className="text-lg text-on-surface-variant font-body leading-relaxed">Manage and oversee all service bookings. Ensure smooth operations and client satisfaction.</p>
          </div>
          <button className="bg-gradient-to-br from-primary to-primary-container text-on-primary rounded-full px-8 py-4 font-semibold hover:scale-[1.02] transition-transform duration-300 shadow-[0_10px_20px_rgba(85,99,71,0.15)] flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">event</span>
            New Booking
          </button>
        </div>
        <div className="flex gap-6 mb-12">
          <div className="flex-1 max-w-md bg-surface-container-low rounded-xl px-5 py-4 flex items-center gap-3 focus-within:bg-surface-container-lowest focus-within:ring-1 focus-within:ring-outline-variant/30 transition-all duration-300">
            <span className="material-symbols-outlined text-on-surface-variant">search</span>
            <input className="bg-transparent border-none outline-none w-full text-on-surface placeholder:text-on-surface-variant/60 font-body text-base" placeholder="Search by service or client..." type="text" />
          </div>
          <div className="flex bg-surface-container-low rounded-xl p-1">
            <button className="px-6 py-3 rounded-lg bg-surface-container-lowest text-on-surface font-medium text-sm shadow-sm transition-all">All Bookings</button>
            <button className="px-6 py-3 rounded-lg text-on-surface-variant hover:text-on-surface font-medium text-sm transition-all">Confirmed</button>
            <button className="px-6 py-3 rounded-lg text-on-surface-variant hover:text-on-surface font-medium text-sm transition-all">Pending</button>
            <button className="px-6 py-3 rounded-lg text-on-surface-variant hover:text-on-surface font-medium text-sm transition-all">Cancelled</button>
          </div>
        </div>
        <div className="bg-surface-container-lowest rounded-2xl shadow-[0_30px_60px_rgba(85,99,71,0.03)] overflow-hidden">
          <div className="grid grid-cols-12 gap-6 p-6 bg-surface-container-low/40 border-b-0 text-xs font-semibold text-on-surface-variant uppercase tracking-widest font-label">
            <div className="col-span-3 pl-4">Service</div>
            <div className="col-span-3">Client</div>
            <div className="col-span-2">Date</div>
            <div className="col-span-2">Time</div>
            <div className="col-span-2">Status</div>
          </div>
          <div className="flex flex-col">
            {bookings.map((booking) => (
              <div key={booking.id} className="grid grid-cols-12 gap-6 p-6 items-center hover:bg-surface-container-low/50 transition-colors duration-300 group">
                <div className="col-span-3 pl-4 flex items-center gap-4">
                  <div className="font-semibold text-on-surface text-base font-headline">{booking.service}</div>
                </div>
                <div className="col-span-3 flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full bg-primary-container text-primary flex items-center justify-center font-bold text-sm font-headline shadow-inner">
                    {booking.initials}
                  </div>
                  <div className="font-semibold text-on-surface text-base font-headline">{booking.client}</div>
                </div>
                <div className="col-span-2 text-sm text-on-surface-variant font-body">{booking.date}</div>
                <div className="col-span-2 text-sm text-on-surface-variant font-body">{booking.time}</div>
                <div className="col-span-2">
                  <span className={`inline-flex items-center px-3 py-1 rounded-sm ${booking.status === 'Confirmed' ? 'bg-tertiary-container text-on-tertiary-container' : booking.status === 'Pending' ? 'bg-surface-container-high text-on-surface' : 'bg-error-container text-on-error-container'} text-xs font-semibold tracking-wide font-label uppercase`}>
                    {booking.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
