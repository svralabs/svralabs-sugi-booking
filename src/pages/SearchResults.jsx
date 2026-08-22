import React from 'react'
import { Link } from 'react-router-dom'

const IMG = {
  batik: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzTefqRZlDfu6-FvAfmonrmS7eL0AMnJdORgDE63lNN3SUcnRFUMVzqw2gysn3-64C4YLeMwEC8WKfSXW4KxLrLUH7QyHM4OnY9Nfp6LnzlWhL3Rjw-4-7cTJpsKTbOlxYJSv822Rlu7ZrpcbRUQAC7owGgYVSqcRa_X30rAkiaRxoNmBfZk1Z2JsP1OIWng9RaHR2TQCZSJmEnkdWKlu0WKJvRfreetVQRZKMr-mHnFMv0K5dfPMJ-aGeN269EERLzrgQ3BemCdk',
  garuda: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4HltVTztKY1RV0CIl_92kQYdcTu570UPPNwyAs6XQ6lZ9qr8NHYTWS9NtVHCNWXdCqCj1tlHXPvIaiEeDGjEzD8_hMxrPnCK5xLnVJrXGMYOJRdP5hXykEX0J6XGMI5hlO7lshXpQo74cSAInld1YwZLfbQxwLTvQWIrJS9AxoY0bAVtbxaEWOei-pSTJDLyHMo0R-lBsGBfuUmOvAZZOuBrz4BwTi813wDvVVugRqM7GV3espJGR2Wc30Par4AV8bxExGEJlnSE',
}

const NAV = ['Flights', 'Buses', 'Hotels', 'Promos']
const TIME_SLOTS = [
  { icon: 'wb_twilight', label: '00:00 - 06:00', active: false },
  { icon: 'light_mode', label: '06:00 - 12:00', active: true },
  { icon: 'wb_sunny', label: '12:00 - 18:00', active: false },
  { icon: 'dark_mode', label: '18:00 - 24:00', active: false },
]
const AIRLINES = [
  { name: 'Garuda Indonesia', checked: false },
  { name: 'Batik Air', checked: true },
  { name: 'Citilink', checked: false },
  { name: 'Lion Air', checked: false },
]

const RESULTS = [
  {
    logo: IMG.batik, name: 'Batik Air', sub: 'ID-6502 • Airbus A320',
    dep: { t: '08:30', p: 'CGK' }, dur: '1h 50m', arr: { t: '11:20', p: 'DPS' },
    mode: 'flight', stop: 'Direct', stopColor: 'text-tertiary',
    price: '$125', selectStyle: 'primary',
    extras: [
      { icon: 'luggage', label: '20kg Baggage', cls: 'bg-tertiary-container/30 text-on-tertiary-container' },
      { icon: 'restaurant', label: 'Meal included', cls: 'bg-surface-container text-on-surface-variant' },
    ],
    dim: false,
  },
  {
    logo: IMG.garuda, name: 'Garuda Indonesia', sub: 'GA-402 • Boeing 737',
    dep: { t: '10:15', p: 'CGK' }, dur: '1h 55m', arr: { t: '13:10', p: 'DPS' },
    mode: 'flight', stop: 'Direct', stopColor: 'text-tertiary',
    price: '$160', selectStyle: 'primary',
    extras: [
      { icon: 'star', label: 'Premium Service', cls: 'bg-tertiary-container/30 text-on-tertiary-container' },
      { icon: 'luggage', label: '20kg Baggage', cls: 'bg-surface-container text-on-surface-variant' },
      { icon: 'wifi', label: 'Wi-Fi', cls: 'bg-surface-container text-on-surface-variant' },
    ],
    dim: false,
  },
  {
    icon: 'directions_bus', name: 'Pahala Kencana', sub: 'Executive Class',
    dep: { t: '14:00', p: 'Terminal Pulo Gebang' }, dur: '22h 30m',
    arr: { t: '12:30', p: 'Terminal Mengwi', plus: '+1d' },
    mode: 'directions_bus', stop: '1 Stop (Ferry)', stopColor: 'text-on-surface-variant',
    price: '$45', selectStyle: 'muted',
    extras: [], dim: true,
  },
]

export default function SearchResults() {
  React.useEffect(() => { document.title = 'Sugi Booking - Search Results' }, [])
  return (
    <div className="bg-surface text-on-surface font-body antialiased selection:bg-primary-container selection:text-on-primary-container">
      <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-xl shadow-[0_20px_40px_rgba(85,99,71,0.06)]">
        <div className="w-full flex justify-between items-center px-12 py-5 max-w-full mx-auto">
          <div className="flex items-center gap-12">
            <a className="text-xl font-extrabold text-[#556347] tracking-tighter font-headline" href="#">Sugi Booking</a>
            <div className="hidden md:flex gap-8 items-center font-headline text-sm tracking-tight">
              {NAV.map((n, i) => (
                <Link
                  key={n}
                  to={n === 'Promos' ? '/promos' : '/'}
                  className={
                    i === 0
                      ? 'text-[#556347] font-semibold border-b-2 border-[#556347] pb-1 hover:scale-[1.02] transition-all duration-300 ease-out active:scale-95'
                      : 'text-[#454840] hover:text-[#556347] hover:scale-[1.02] transition-all duration-300 ease-out active:scale-95'
                  }
                >
                  {n}
                </Link>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-4 font-headline text-sm tracking-tight">
            <button className="text-[#454840] hover:text-[#556347] px-4 py-2 hover:scale-[1.02] transition-all duration-300 ease-out active:scale-95">Login</button>
            <button className="bg-gradient-to-br from-primary to-primary-container text-on-primary px-6 py-2 rounded-full font-semibold hover:scale-[1.02] transition-all duration-300 ease-out shadow-[0_4px_14px_rgba(85,99,71,0.2)] active:scale-95">Sign Up</button>
          </div>
        </div>
      </nav>

      <header className="pt-32 pb-12 px-6 md:px-12 bg-surface-container-low">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <p className="text-sm font-label text-on-surface-variant uppercase tracking-widest mb-2">Search Results</p>
            <h1 className="text-4xl md:text-5xl font-headline font-bold text-on-surface tracking-tight -ml-1">Jakarta to Bali</h1>
            <p className="text-on-surface-variant mt-2 flex items-center gap-2 flex-wrap">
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
          <div className="sticky top-32 space-y-10">
            <div className="flex items-center justify-between">
              <h2 className="font-headline font-bold text-xl text-on-surface">Filters</h2>
              <button className="text-sm text-primary hover:text-primary-container transition-colors font-medium">Reset</button>
            </div>
            <div className="space-y-4">
              <h3 className="font-headline font-semibold text-on-surface">Price Range</h3>
              <div className="px-2">
                <div className="h-1 bg-surface-container-highest rounded-full relative mb-6">
                  <div className="absolute left-[20%] right-[30%] h-full bg-primary rounded-full" />
                  <div className="absolute left-[20%] top-1/2 -translate-y-1/2 w-4 h-4 bg-surface rounded-full border-2 border-primary shadow-sm" />
                  <div className="absolute right-[30%] top-1/2 -translate-y-1/2 w-4 h-4 bg-surface rounded-full border-2 border-primary shadow-sm" />
                </div>
                <div className="flex justify-between text-sm text-on-surface-variant font-medium">
                  <span>$45</span>
                  <span>$350</span>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="font-headline font-semibold text-on-surface">Departure Time</h3>
              <div className="grid grid-cols-2 gap-3">
                {TIME_SLOTS.map((s) => (
                  <label
                    key={s.label}
                    className={`flex flex-col items-center justify-center p-3 rounded-lg border cursor-pointer transition-colors ${
                      s.active ? 'border-primary bg-primary-container/10' : 'border-outline-variant/20 bg-surface-container-lowest hover:border-primary/50'
                    }`}
                  >
                    <span className={`material-symbols-outlined mb-1 ${s.active ? 'text-primary' : 'text-on-surface-variant'}`}>{s.icon}</span>
                    <span className={`text-xs font-medium ${s.active ? 'text-primary' : 'text-on-surface'}`}>{s.label}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="font-headline font-semibold text-on-surface">Airlines</h3>
              <div className="space-y-3">
                {AIRLINES.map((a) => (
                  <label key={a.name} className="flex items-center gap-3 cursor-pointer group">
                    <div className={`w-5 h-5 rounded flex items-center justify-center ${a.checked ? 'bg-primary border-primary' : 'border border-outline-variant group-hover:border-primary transition-colors'}`}>
                      <span className={`material-symbols-outlined text-[16px] ${a.checked ? 'text-on-primary' : 'text-surface opacity-0 group-hover:opacity-20 transition-opacity'}`}>check</span>
                    </div>
                    <span className={`text-sm ${a.checked ? 'text-on-surface font-medium' : 'text-on-surface-variant'}`}>{a.name}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </aside>

        <div className="flex-1 space-y-6">
          <div className="flex justify-between items-center mb-4">
            <p className="text-on-surface-variant text-sm">Showing <span className="font-semibold text-on-surface">12</span> results</p>
            <div className="flex items-center gap-2 text-sm text-on-surface-variant">
              Sort by:
              <button className="font-medium text-primary flex items-center gap-1 hover:text-primary-container">
                Recommended <span className="material-symbols-outlined text-[18px]">keyboard_arrow_down</span>
              </button>
            </div>
          </div>

          {RESULTS.map((r) => (
            <div key={r.name} className={`bg-surface-container-lowest rounded-xl p-6 hover:bg-surface-container-low transition-colors duration-300 group ${r.dim ? 'opacity-80' : ''}`}>
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex items-center gap-4 min-w-[150px]">
                  <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center overflow-hidden">
                    {r.logo ? (
                      <img alt={`${r.name} Logo`} className="w-8 h-8 object-contain mix-blend-multiply" src={r.logo} />
                    ) : (
                      <span className="material-symbols-outlined text-outline text-2xl">{r.icon}</span>
                    )}
                  </div>
                  <div>
                    <p className="font-headline font-semibold text-on-surface">{r.name}</p>
                    <p className="text-xs text-on-surface-variant">{r.sub}</p>
                  </div>
                </div>
                <div className="flex-1 flex items-center justify-center gap-8 w-full md:w-auto">
                  <div className="text-right">
                    <p className="font-headline font-bold text-xl text-on-surface">{r.dep.t}</p>
                    <p className="text-sm text-on-surface-variant">{r.dep.p}</p>
                  </div>
                  <div className="flex flex-col items-center flex-1 max-w-[200px]">
                    <p className="text-xs text-on-surface-variant mb-1">{r.dur}</p>
                    <div className="w-full flex items-center">
                      <div className="w-2 h-2 rounded-full border-2 border-outline-variant" />
                      <div className="flex-1 border-t-2 border-dashed border-outline-variant/50 relative">
                        <span className="material-symbols-outlined text-outline-variant absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20px] bg-surface-container-lowest group-hover:bg-surface-container-low px-1 transition-colors">
                          {r.mode}
                        </span>
                      </div>
                      <div className={`w-2 h-2 rounded-full border-2 ${r.dim ? 'border-outline-variant bg-surface' : 'border-primary bg-primary'}`} />
                    </div>
                    <p className={`text-xs text-on-surface-variant mt-1 ${r.stopColor}`}>{r.stop}</p>
                  </div>
                  <div className="text-left">
                    <p className="font-headline font-bold text-xl text-on-surface">
                      {r.arr.t} {r.arr.plus && <span className="text-xs font-normal">{r.arr.plus}</span>}
                    </p>
                    <p className="text-sm text-on-surface-variant">{r.arr.p}</p>
                  </div>
                </div>
                <div className="flex flex-row md:flex-col items-center md:items-end justify-between w-full md:w-auto md:min-w-[120px] gap-4">
                  <div className="text-left md:text-right">
                    <p className="text-xs text-on-surface-variant mb-1">per adult</p>
                    <p className="font-headline font-bold text-2xl text-on-surface">{r.price}</p>
                  </div>
                  <Link
                    to="/booking-details"
                    className={`px-6 py-2.5 rounded-full font-headline font-semibold text-sm transition-all duration-300 w-full md:w-auto text-center ${
                      r.selectStyle === 'primary'
                        ? 'bg-primary-container text-on-primary-container hover:bg-primary hover:text-on-primary'
                        : 'bg-surface-container-highest text-on-surface hover:bg-surface-variant'
                    }`}
                  >
                    Select
                  </Link>
                </div>
              </div>
              {r.extras.length > 0 && (
                <div className="mt-6 pt-4 border-t border-outline-variant/10 flex gap-3 flex-wrap">
                  {r.extras.map((e) => (
                    <span key={e.label} className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-sm text-xs font-medium ${e.cls}`}>
                      <span className="material-symbols-outlined text-[14px]">{e.icon}</span> {e.label}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div className="pt-8 pb-4 flex justify-center">
            <button className="text-primary font-headline font-semibold text-sm hover:text-primary-container transition-colors flex items-center gap-2">
              Load more results
              <span className="material-symbols-outlined text-[18px]">expand_more</span>
            </button>
          </div>
        </div>
      </main>

      <footer className="w-full flex flex-col md:flex-row justify-between items-center px-12 py-12 gap-8 bg-[#f6f3f2] mt-20">
        <Link to="/" className="text-lg font-bold text-[#556347] font-headline">Sugi Booking</Link>
        <div className="flex flex-wrap justify-center gap-6 text-xs uppercase tracking-widest text-[#454840]">
          <Link to="/admin/data-master" className="hover:text-[#755a20] transition-colors duration-200">Admin</Link>
          {['About Us', 'Terms of Service', 'Privacy Policy', 'Customer Support'].map((l) => (
            <a key={l} className="hover:text-[#755a20] transition-colors duration-200 opacity-100 hover:opacity-80" href="#">{l}</a>
          ))}
        </div>
        <div className="text-xs uppercase tracking-widest text-[#556347]">© 2024 Sugi Booking. Crafted for the Editorial Sanctuary.</div>
      </footer>
    </div>
  )
}
