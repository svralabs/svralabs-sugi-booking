import React from 'react'
import { Link } from 'react-router-dom'

const IMG = {
  pool: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBwi6pwARhcIoMaaztKASjgDXYum69WUAB6pUpt4Lp-Q-opxyDB701hH9wPqvDORHaKCQ8fGZXcRf_V_5xmy_VBk-LyVvX90gc5I-1w3V6Zkkt-LLiLAqdVVTVzBrz3uDT_oDCa4eidaOegboZrIdEuSU748R7DZP3FeTjQirBRInnXuZIKtn9YPoMsRMbMM9xOWZIv48myTogqHX0s0lwnGmuICVQ5BPxGjPanYPN62eX4q_KyrZxwYU-uRFevdWt3wsMuvUbFJnw',
  city: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbIeyW6cv35-xELfIWaY6GzLsDA9gQS4uchj-PeUHj_VsrGxF2wYJuT2v1OQQsnfQguCg26ytPrxQDGB05mqcX-JAlBsQ0UZH8R_ezNSCOdVvyoFR4RKnOVJT8bHkH7BaHhx1xkcGseO-Q9aUWAhVmbB7Ahok6Wg2myn4v43t-ixRUclqMZNyyjaUEuaV7-yKuRuLPmIbuzZyviDML1LjBbXid7x7CBWQNVPJKOQqcLed9vcPntOxyBIS2Wg9KfxH15ltvwhmSres',
}

const TABS = ['All Promos', 'Flights', 'Buses', 'Hotels']
const FOOTER_LINKS = ['About Us', 'Terms of Service', 'Privacy Policy', 'Customer Support']

export default function PromosDeals() {
  React.useEffect(() => { document.title = 'Sugi Booking - Promos & Deals' }, [])
  return (
    <div className="bg-surface text-on-surface antialiased min-h-screen flex flex-col">
      <nav className="fixed top-0 left-0 w-full flex justify-between items-center px-12 py-5 max-w-full mx-auto glass-nav z-50 shadow-[0_20px_40px_rgba(85,99,71,0.06)]">
        <div className="flex items-center gap-8">
          <Link to="/" className="text-xl font-extrabold text-[#556347] tracking-tighter font-headline">Sugi Booking</Link>
          <div className="hidden md:flex items-center bg-surface-container-low rounded-md px-4 py-2 border border-outline-variant/15 focus-within:bg-surface-container-lowest focus-within:border-primary/20 transition-all">
            <span className="material-symbols-outlined text-on-surface-variant mr-2">search</span>
            <input className="bg-transparent border-none focus:ring-0 text-sm font-body text-on-surface placeholder:text-on-surface-variant/70 w-48 outline-none" placeholder="Search..." type="text" />
          </div>
        </div>
        <div className="hidden md:flex items-center gap-8 font-headline text-sm tracking-tight">
          <Link to="/" className="text-[#454840] hover:text-[#556347] hover:scale-[1.02] transition-all duration-300 ease-out">Flights</Link>
          <Link to="/" className="text-[#454840] hover:text-[#556347] hover:scale-[1.02] transition-all duration-300 ease-out">Buses</Link>
          <Link to="/" className="text-[#454840] hover:text-[#556347] hover:scale-[1.02] transition-all duration-300 ease-out">Hotels</Link>
          <Link to="/promos" className="text-[#556347] font-semibold border-b-2 border-[#556347] pb-1 hover:scale-[1.02] transition-all duration-300 ease-out">Promos</Link>
        </div>
        <div className="flex items-center gap-4">
          <a className="text-sm font-headline font-semibold text-primary hover:text-primary-container transition-colors" href="#">Login</a>
          <button className="btn-primary-gradient px-6 py-2 rounded-full text-sm font-headline font-semibold active:scale-95 duration-200">Sign Up</button>
        </div>
      </nav>

      <main className="flex-grow pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto w-full">
        <header className="mb-16 max-w-2xl">
          <h1 className="text-5xl md:text-6xl font-headline font-bold text-on-surface tracking-tight mb-4 leading-tight">
            Curated Escapes, <br /><span className="text-tertiary">Exceptional Value.</span>
          </h1>
          <p className="text-lg font-body text-on-surface-variant leading-relaxed">
            Discover handpicked promotions designed to elevate your journey without compromising on luxury.
          </p>
        </header>

        <div className="flex overflow-x-auto pb-4 mb-12 gap-3 no-scrollbar scroll-smooth">
          {TABS.map((t, i) => (
            <button
              key={t}
              className={`whitespace-nowrap px-6 py-2 rounded-full font-label text-sm font-medium transition-colors ${
                i === 0 ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-on-surface hover:bg-surface-container-highest'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Hero promo */}
          <div className="lg:col-span-2 rounded-xl overflow-hidden relative group h-[400px] flex flex-col justify-end bg-surface-container-lowest shadow-[0_10px_30px_rgba(85,99,71,0.04)] hover:shadow-[0_20px_40px_rgba(85,99,71,0.08)] transition-shadow duration-300">
            <img alt="luxury resort pool" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src={IMG.pool} />
            <div className="absolute inset-0 bg-gradient-to-t from-on-background/80 via-on-background/20 to-transparent" />
            <div className="relative z-10 p-8 flex flex-col sm:flex-row items-end sm:items-center justify-between gap-6">
              <div className="text-white">
                <div className="inline-block px-3 py-1 bg-tertiary-container text-on-tertiary-container rounded-sm font-label text-xs font-semibold mb-3 uppercase tracking-wider">Premium Hotels</div>
                <h2 className="text-3xl font-headline font-bold mb-2">40% Off Coastal Retreats</h2>
                <p className="font-body text-white/90 text-sm max-w-md">Valid for stays 3 nights or more at selected Sugi partner properties.</p>
              </div>
              <div className="bg-surface/90 backdrop-blur-md rounded-lg p-4 flex flex-col items-center min-w-[140px] shadow-lg border border-white/20">
                <span className="font-label text-xs text-on-surface-variant mb-1 uppercase tracking-widest">Code</span>
                <span className="font-headline font-bold text-lg text-primary mb-3">COAST40</span>
                <button className="w-full py-2 bg-surface-container-highest text-on-surface rounded-full font-label text-xs font-semibold hover:bg-primary hover:text-on-primary transition-colors flex items-center justify-center gap-1">
                  <span className="material-symbols-outlined text-[16px]">content_copy</span> Copy
                </button>
              </div>
            </div>
          </div>

          {/* Promo 1 */}
          <div className="rounded-xl overflow-hidden bg-primary-container relative group h-[400px] flex flex-col p-6 shadow-[0_10px_30px_rgba(85,99,71,0.04)]">
            <div className="flex justify-between items-start mb-auto relative z-10">
              <div className="w-12 h-12 rounded-full bg-white/40 flex items-center justify-center backdrop-blur-sm">
                <span className="material-symbols-outlined text-on-primary-container" style={{ fontVariationSettings: "'FILL' 1" }}>flight_takeoff</span>
              </div>
              <span className="px-3 py-1 bg-white/40 text-on-primary-container rounded-full font-label text-xs font-semibold backdrop-blur-sm">Ends Soon</span>
            </div>
            <div className="relative z-10 mt-auto">
              <h3 className="text-2xl font-headline font-bold text-on-primary-container mb-2">30% Off International Flights</h3>
              <p className="font-body text-on-primary-container/80 text-sm mb-6">Book your next overseas adventure with Sugi Air partners.</p>
              <div className="bg-white/60 backdrop-blur-sm rounded-lg p-3 flex items-center justify-between border border-white/40">
                <span className="font-headline font-bold text-on-primary-container tracking-wider">FLYAWAY30</span>
                <button aria-label="Copy Code" className="p-2 bg-white rounded-full text-primary hover:bg-primary hover:text-white transition-colors flex items-center justify-center">
                  <span className="material-symbols-outlined text-[18px]">content_copy</span>
                </button>
              </div>
            </div>
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-white/20 rounded-full blur-2xl pointer-events-none" />
          </div>

          {/* Promo 2 */}
          <div className="rounded-xl overflow-hidden bg-surface-container-low relative group h-[400px] flex flex-col p-6 shadow-[0_10px_30px_rgba(85,99,71,0.04)] border border-outline-variant/10">
            <div className="flex justify-between items-start mb-auto relative z-10">
              <div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center">
                <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>directions_bus</span>
              </div>
            </div>
            <div className="relative z-10 mt-auto">
              <div className="inline-block px-2 py-1 bg-secondary-container text-on-secondary-container rounded-sm font-label text-[10px] font-semibold mb-2 uppercase tracking-wider">Flash Deal</div>
              <h3 className="text-2xl font-headline font-bold text-on-surface mb-2">Buy 1 Get 1 Free: Intercity Buses</h3>
              <p className="font-body text-on-surface-variant text-sm mb-6">Weekend routes only. Selected operators.</p>
              <div className="bg-surface rounded-lg p-3 flex items-center justify-between border border-outline-variant/20">
                <span className="font-headline font-bold text-on-surface tracking-wider">TWOGO</span>
                <button aria-label="Copy Code" className="p-2 bg-surface-container-highest rounded-full text-on-surface hover:bg-primary hover:text-white transition-colors flex items-center justify-center">
                  <span className="material-symbols-outlined text-[18px]">content_copy</span>
                </button>
              </div>
            </div>
          </div>

          {/* Promo 3 with image */}
          <div className="rounded-xl overflow-hidden relative group h-[400px] flex flex-col justify-end bg-surface-container-lowest shadow-[0_10px_30px_rgba(85,99,71,0.04)] hover:shadow-[0_20px_40px_rgba(85,99,71,0.08)] transition-shadow duration-300">
            <img alt="cityscape aesthetic" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src={IMG.city} />
            <div className="absolute inset-0 bg-gradient-to-t from-on-background/90 via-on-background/40 to-transparent" />
            <div className="relative z-10 p-6 mt-auto">
              <h3 className="text-2xl font-headline font-bold text-white mb-2">Early Bird: City Breaks</h3>
              <p className="font-body text-white/80 text-sm mb-6">Save 15% on flight + hotel bundles booked 60 days in advance.</p>
              <div className="bg-surface/10 backdrop-blur-md rounded-lg p-3 flex items-center justify-between border border-white/20">
                <span className="font-headline font-bold text-white tracking-wider">CITY15</span>
                <button aria-label="Copy Code" className="p-2 bg-white/20 rounded-full text-white hover:bg-white hover:text-primary transition-colors flex items-center justify-center">
                  <span className="material-symbols-outlined text-[18px]">content_copy</span>
                </button>
              </div>
            </div>
          </div>

          {/* Member exclusive */}
          <div className="lg:col-span-2 rounded-xl overflow-hidden bg-tertiary-container relative group h-[400px] flex flex-col sm:flex-row items-center p-8 shadow-[0_10px_30px_rgba(85,99,71,0.04)]">
            <div className="flex-1 relative z-10">
              <h3 className="text-3xl font-headline font-bold text-on-tertiary-container mb-4">Sugi Member Exclusive</h3>
              <p className="font-body text-on-tertiary-container/90 text-lg mb-8 max-w-md">
                Unlock secret rates and complimentary upgrades when you book while logged in.
              </p>
              <div className="inline-flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="bg-white/40 backdrop-blur-sm rounded-lg px-6 py-3 border border-white/30 flex items-center gap-4">
                  <span className="font-label text-sm text-on-tertiary-container uppercase tracking-widest">Code:</span>
                  <span className="font-headline font-bold text-xl text-on-tertiary-container">SUGIVIP</span>
                </div>
                <button className="px-6 py-3 bg-on-tertiary-container text-tertiary-container rounded-full font-label text-sm font-semibold hover:bg-white hover:text-tertiary transition-colors flex items-center gap-2">
                  <span className="material-symbols-outlined text-[18px]">content_copy</span> Copy Code
                </button>
              </div>
            </div>
            <div className="hidden sm:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/4 opacity-20 pointer-events-none">
              <span className="material-symbols-outlined" style={{ fontSize: 300, fontVariationSettings: "'FILL' 1" }}>stars</span>
            </div>
          </div>
        </div>
      </main>

      <footer className="w-full flex flex-col md:flex-row justify-between items-center px-12 py-12 gap-8 bg-[#f6f3f2] mt-auto">
        <Link to="/" className="text-lg font-bold text-[#556347] font-headline">Sugi Booking</Link>
        <div className="flex flex-wrap justify-center gap-6 font-headline text-xs uppercase tracking-widest">
          <Link to="/admin/data-master" className="text-[#454840] hover:text-[#755a20] transition-colors duration-200">Admin</Link>
          {FOOTER_LINKS.map((l) => (
            <a key={l} className="text-[#454840] hover:text-[#755a20] transition-colors duration-200" href="#">{l}</a>
          ))}
        </div>
        <div className="font-headline text-xs uppercase tracking-widest text-[#556347]">© 2024 Sugi Booking. Crafted for the Editorial Sanctuary.</div>
      </footer>
    </div>
  )
}
