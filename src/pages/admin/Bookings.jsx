import React from 'react'
import AdminShell from '../../components/AdminShell.jsx'

const ROWS = [
  { id: '#BKG-8839', abbr: 'EW', abbrCls: 'bg-primary-container text-on-primary-container', name: 'Eleanor Vance', email: 'eleanor@example.com', icon: 'flight', service: 'Flight to CDG', date: 'Oct 12, 2023', amount: '$1,240', status: 'Confirmed', statusCls: 'bg-primary-container/30 text-on-primary-container' },
  { id: '#BKG-8840', abbr: 'MD', abbrCls: 'bg-tertiary-container text-on-tertiary-container', name: 'Marcus Davis', email: 'marcus.d@example.com', icon: 'hotel', service: 'Grand Plaza Suite', date: 'Oct 14, 2023', amount: '$850', status: 'Pending', statusCls: 'bg-surface-variant text-on-surface-variant' },
  { id: '#BKG-8841', abbr: 'SJ', abbrCls: 'bg-secondary-container text-on-secondary-container', name: 'Sarah Jenkins', email: 'sarah.j@example.com', icon: 'directions_bus', service: 'Intercity Express', date: 'Oct 15, 2023', amount: '$45', status: 'Cancelled', statusCls: 'bg-error-container/50 text-on-error-container' },
  { id: '#BKG-8842', abbr: 'TR', abbrCls: 'bg-primary-container text-on-primary-container', name: 'Thomas Reed', email: 'treed@example.com', icon: 'flight', service: 'Flight to JFK', date: 'Oct 18, 2023', amount: '$890', status: 'Confirmed', statusCls: 'bg-primary-container/30 text-on-primary-container' },
]

export default function Bookings() {
  React.useEffect(() => { document.title = 'Sugi Admin - Bookings' }, [])
  return (
    <AdminShell active="bookings" withProfile>
      <main className="flex-1 flex flex-col min-h-screen bg-surface">
        <div className="p-8 lg:p-12 max-w-7xl mx-auto w-full flex-1">
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-headline font-bold text-on-surface tracking-tight mb-2">Bookings Ledger</h2>
              <p className="text-on-surface-variant font-body text-lg">Manage and review all customer reservations.</p>
            </div>
            <button className="bg-gradient-to-br from-primary to-primary-container text-on-primary font-medium py-4 px-8 rounded-full hover:scale-[1.02] transition-transform duration-300 flex items-center gap-2 shadow-[0_20px_40px_rgba(85,99,71,0.2)]">
              <span className="material-symbols-outlined">add</span>
              New Booking
            </button>
          </div>

          <div className="p-6 rounded-xl mb-12 flex flex-col lg:flex-row gap-6 items-center shadow-[0_20px_40px_rgba(85,99,71,0.04)] border border-outline-variant/15" style={{ background: 'rgba(251,249,248,0.8)', backdropFilter: 'blur(24px)' }}>
            <div className="w-full lg:w-1/3 relative">
              <label className="block text-xs font-label text-on-surface-variant mb-1 uppercase tracking-wider">Search</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
                <input className="w-full bg-surface-container-lowest border-0 rounded-lg py-3 pl-12 pr-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all text-on-surface outline-none" placeholder="Booking ID, Name..." type="text" />
              </div>
            </div>
            <div className="w-full lg:w-1/4">
              <label className="block text-xs font-label text-on-surface-variant mb-1 uppercase tracking-wider">Status</label>
              <select className="w-full bg-surface-container-lowest border-0 rounded-lg py-3 px-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all text-on-surface appearance-none outline-none">
                <option>All Statuses</option>
                <option>Confirmed</option>
                <option>Pending</option>
                <option>Cancelled</option>
              </select>
            </div>
            <div className="w-full lg:w-1/4">
              <label className="block text-xs font-label text-on-surface-variant mb-1 uppercase tracking-wider">Date Range</label>
              <div className="relative">
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant">calendar_month</span>
                <input className="w-full bg-surface-container-lowest border-0 rounded-lg py-3 pl-12 pr-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all text-on-surface outline-none" placeholder="Last 30 Days" type="text" />
              </div>
            </div>
            <div className="w-full lg:w-auto flex-1 flex justify-end mt-4 lg:mt-0">
              <button className="text-primary font-medium hover:bg-surface-container-high px-6 py-3 rounded-full transition-colors flex items-center gap-2">
                <span className="material-symbols-outlined">filter_list</span>
                More Filters
              </button>
            </div>
          </div>

          <div className="bg-surface-container-low rounded-xl p-8 shadow-sm">
            <div className="hidden md:grid grid-cols-12 gap-4 pb-4 mb-4 text-xs font-label text-on-surface-variant uppercase tracking-wider">
              <div className="col-span-2">Booking ID</div>
              <div className="col-span-3">Customer</div>
              <div className="col-span-2">Service</div>
              <div className="col-span-2">Date</div>
              <div className="col-span-1 text-right">Amount</div>
              <div className="col-span-2 text-right">Status</div>
            </div>
            <div className="flex flex-col gap-4">
              {ROWS.map((r) => (
                <div key={r.id} className="bg-surface-container-lowest rounded-lg p-4 md:p-6 hover:bg-surface-container-high transition-colors group cursor-pointer shadow-[0_4px_12px_rgba(0,0,0,0.02)]">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                    <div className="col-span-2 font-medium text-on-surface font-headline">{r.id}</div>
                    <div className="col-span-3 flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full ${r.abbrCls} flex items-center justify-center font-bold text-xs`}>{r.abbr}</div>
                      <div>
                        <p className="text-sm font-medium text-on-surface">{r.name}</p>
                        <p className="text-xs text-on-surface-variant">{r.email}</p>
                      </div>
                    </div>
                    <div className="col-span-2 flex items-center gap-2 text-sm text-on-surface-variant">
                      <span className="material-symbols-outlined text-[18px]">{r.icon}</span>
                      {r.service}
                    </div>
                    <div className="col-span-2 text-sm text-on-surface-variant">{r.date}</div>
                    <div className="col-span-1 text-right font-medium text-on-surface">{r.amount}</div>
                    <div className="col-span-2 flex justify-end">
                      <span className={`${r.statusCls} px-3 py-1 rounded-sm text-xs font-medium`}>{r.status}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 flex items-center justify-between">
              <p className="text-sm text-on-surface-variant">Showing 1 to 4 of 24 entries</p>
              <div className="flex gap-2">
                <button className="w-10 h-10 rounded-full flex items-center justify-center bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-high transition-colors opacity-50" disabled>
                  <span className="material-symbols-outlined">chevron_left</span>
                </button>
                <button className="w-10 h-10 rounded-full flex items-center justify-center bg-primary-container text-on-primary-container font-medium">1</button>
                <button className="w-10 h-10 rounded-full flex items-center justify-center bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-high transition-colors">2</button>
                <button className="w-10 h-10 rounded-full flex items-center justify-center bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-high transition-colors">3</button>
                <button className="w-10 h-10 rounded-full flex items-center justify-center bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-high transition-colors">
                  <span className="material-symbols-outlined">chevron_right</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </AdminShell>
  )
}
