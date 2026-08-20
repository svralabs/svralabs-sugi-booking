import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function SearchResultsSugiBooking() {
  const navigate = useNavigate();

  return (
    <div className="w-full min-h-screen">
      
{/*  TopNavBar  */}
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
{/*  Search Header Area  */}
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
{/*  Main Content Area  */}
<main className="max-w-7xl mx-auto px-6 md:px-12 py-12 flex flex-col lg:flex-row gap-12">
{/*  Filters Sidebar  */}
<aside className="w-full lg:w-1/4 flex-shrink-0">
<div className="sticky top-32 space-y-10">
<div className="flex items-center justify-between">
<h2 className="font-headline font-bold text-xl text-on-surface">Filters</h2>
<button className="text-sm text-primary hover:text-primary-container transition-colors font-medium">Reset</button>
</div>
{/*  Price Range  */}
<div className="space-y-4">
<h3 className="font-headline font-semibold text-on-surface">Price Range</h3>
<div className="px-2">
{/*  Simulated Range Slider  */}
<div className="h-1 bg-surface-container-highest rounded-full relative mb-6">
<div className="absolute left-[20%] right-[30%] h-full bg-primary rounded-full"></div>
<div className="absolute left-[20%] top-1/2 -translate-y-1/2 w-4 h-4 bg-surface rounded-full border-2 border-primary shadow-sm"></div>
<div className="absolute right-[30%] top-1/2 -translate-y-1/2 w-4 h-4 bg-surface rounded-full border-2 border-primary shadow-sm"></div>
</div>
<div className="flex justify-between text-sm text-on-surface-variant font-medium">
<span>$45</span>
<span>$350</span>
</div>
</div>
</div>
{/*  Departure Time  */}
<div className="space-y-4">
<h3 className="font-headline font-semibold text-on-surface">Departure Time</h3>
<div className="grid grid-cols-2 gap-3">
<label className="flex flex-col items-center justify-center p-3 rounded-lg border border-outline-variant/20 bg-surface-container-lowest cursor-pointer hover:border-primary/50 transition-colors">
<span className="material-symbols-outlined text-on-surface-variant mb-1">wb_twilight</span>
<span className="text-xs font-medium text-on-surface">00:00 - 06:00</span>
</label>
<label className="flex flex-col items-center justify-center p-3 rounded-lg border border-primary bg-primary-container/10 cursor-pointer">
<span className="material-symbols-outlined text-primary mb-1">light_mode</span>
<span className="text-xs font-medium text-primary">06:00 - 12:00</span>
</label>
<label className="flex flex-col items-center justify-center p-3 rounded-lg border border-outline-variant/20 bg-surface-container-lowest cursor-pointer hover:border-primary/50 transition-colors">
<span className="material-symbols-outlined text-on-surface-variant mb-1">wb_sunny</span>
<span className="text-xs font-medium text-on-surface">12:00 - 18:00</span>
</label>
<label className="flex flex-col items-center justify-center p-3 rounded-lg border border-outline-variant/20 bg-surface-container-lowest cursor-pointer hover:border-primary/50 transition-colors">
<span className="material-symbols-outlined text-on-surface-variant mb-1">dark_mode</span>
<span className="text-xs font-medium text-on-surface">18:00 - 24:00</span>
</label>
</div>
</div>
{/*  Airlines  */}
<div className="space-y-4">
<h3 className="font-headline font-semibold text-on-surface">Airlines</h3>
<div className="space-y-3">
<label className="flex items-center gap-3 cursor-pointer group">
<div className="w-5 h-5 rounded border border-outline-variant flex items-center justify-center group-hover:border-primary transition-colors">
<span className="material-symbols-outlined text-[16px] text-surface opacity-0 group-hover:opacity-20 transition-opacity">check</span>
</div>
<span className="text-sm text-on-surface-variant">Garuda Indonesia</span>
</label>
<label className="flex items-center gap-3 cursor-pointer">
<div className="w-5 h-5 rounded bg-primary border-primary flex items-center justify-center">
<span className="material-symbols-outlined text-[16px] text-on-primary">check</span>
</div>
<span className="text-sm text-on-surface font-medium">Batik Air</span>
</label>
<label className="flex items-center gap-3 cursor-pointer group">
<div className="w-5 h-5 rounded border border-outline-variant flex items-center justify-center group-hover:border-primary transition-colors">
<span className="material-symbols-outlined text-[16px] text-surface opacity-0 group-hover:opacity-20 transition-opacity">check</span>
</div>
<span className="text-sm text-on-surface-variant">Citilink</span>
</label>
<label className="flex items-center gap-3 cursor-pointer group">
<div className="w-5 h-5 rounded border border-outline-variant flex items-center justify-center group-hover:border-primary transition-colors">
<span className="material-symbols-outlined text-[16px] text-surface opacity-0 group-hover:opacity-20 transition-opacity">check</span>
</div>
<span className="text-sm text-on-surface-variant">Lion Air</span>
</label>
</div>
</div>
</div>
</aside>
{/*  Results List  */}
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
{/*  Card 1  */}
<div className="bg-surface-container-lowest rounded-xl p-6 hover:bg-surface-container-low transition-colors duration-300 group">
<div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
{/*  Airline Info  */}
<div className="flex items-center gap-4 min-w-[150px]">
<div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center overflow-hidden">
<img alt="Batik Air Logo" className="w-8 h-8 object-contain mix-blend-multiply" data-alt="minimalist modern airline logo with abstract geometric bird shape in deep red and warm gold on clean white background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzTefqRZlDfu6-FvAfmonrmS7eL0AMnJdORgDE63lNN3SUcnRFUMVzqw2gysn3-64C4YLeMwEC8WKfSXW4KxLrLUH7QyHM4OnY9Nfp6LnzlWhL3Rjw-4-7cTJpsKTbOlxYJSv822Rlu7ZrpcbRUQAC7owGgYVSqcRa_X30rAkiaRxoNmBfZk1Z2JsP1OIWng9RaHR2TQCZSJmEnkdWKlu0WKJvRfreetVQRZKMr-mHnFMv0K5dfPMJ-aGeN269EERLzrgQ3BemCdk"/>
</div>
<div>
<p className="font-headline font-semibold text-on-surface">Batik Air</p>
<p className="text-xs text-on-surface-variant">ID-6502 • Airbus A320</p>
</div>
</div>
{/*  Flight Timing  */}
<div className="flex-1 flex items-center justify-center gap-8 w-full md:w-auto">
<div className="text-right">
<p className="font-headline font-bold text-xl text-on-surface">08:30</p>
<p className="text-sm text-on-surface-variant">CGK</p>
</div>
<div className="flex flex-col items-center flex-1 max-w-[200px]">
<p className="text-xs text-on-surface-variant mb-1">1h 50m</p>
<div className="w-full flex items-center">
<div className="w-2 h-2 rounded-full border-2 border-outline-variant"></div>
<div className="flex-1 border-t-2 border-dashed border-outline-variant/50 relative">
<span className="material-symbols-outlined text-outline-variant absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20px] bg-surface-container-lowest group-hover:bg-surface-container-low px-1 transition-colors">flight</span>
</div>
<div className="w-2 h-2 rounded-full border-2 border-primary bg-primary"></div>
</div>
<p className="text-xs text-on-surface-variant mt-1 text-tertiary">Direct</p>
</div>
<div className="text-left">
<p className="font-headline font-bold text-xl text-on-surface">11:20</p>
<p className="text-sm text-on-surface-variant">DPS</p>
</div>
</div>
{/*  Price & Action  */}
<div className="flex flex-row md:flex-col items-center md:items-end justify-between w-full md:w-auto md:min-w-[120px] gap-4">
<div className="text-left md:text-right">
<p className="text-xs text-on-surface-variant mb-1">per adult</p>
<p className="font-headline font-bold text-2xl text-on-surface">$125</p>
</div>
<button className="bg-primary-container text-on-primary-container px-6 py-2.5 rounded-full font-headline font-semibold text-sm hover:bg-primary hover:text-on-primary transition-all duration-300 w-full md:w-auto text-center">
                            Select
                        </button>
</div>
</div>
{/*  Highlights / Extras  */}
<div className="mt-6 pt-4 border-t border-outline-variant/10 flex gap-3 flex-wrap">
<span className="inline-flex items-center gap-1.5 px-3 py-1 bg-tertiary-container/30 text-on-tertiary-container rounded-sm text-xs font-medium">
<span className="material-symbols-outlined text-[14px]">luggage</span> 20kg Baggage
                    </span>
<span className="inline-flex items-center gap-1.5 px-3 py-1 bg-surface-container text-on-surface-variant rounded-sm text-xs font-medium">
<span className="material-symbols-outlined text-[14px]">restaurant</span> Meal included
                    </span>
</div>
</div>
{/*  Card 2  */}
<div className="bg-surface-container-lowest rounded-xl p-6 hover:bg-surface-container-low transition-colors duration-300 group">
<div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
<div className="flex items-center gap-4 min-w-[150px]">
<div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center overflow-hidden">
<img alt="Garuda Indonesia Logo" className="w-8 h-8 object-contain mix-blend-multiply hue-rotate-180" data-alt="elegant premium airline logo featuring a stylized blue and green mythical bird emblem on a pure white background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4HltVTztKY1RV0CIl_92kQYdcTu570UPPNwyAs6XQ6lZ9qr8NHYTWS9NtVHCNWXdCqCj1tlHXPvIaiEeDGjEzD8_hMxrPnCK5xLnVJrXGMYOJRdP5hXykEX0J6XGMI5hlO7lshXpQo74cSAInld1YwZLfbQxwLTvQWIrJS9AxoY0bAVtbxaEWOei-pSTJDLyHMo0R-lBsGBfuUmOvAZZOuBrz4BwTi813wDvVVugRqM7GV3espJGR2Wc30Par4AV8bxExGEJlnSE"/>
</div>
<div>
<p className="font-headline font-semibold text-on-surface">Garuda Indonesia</p>
<p className="text-xs text-on-surface-variant">GA-402 • Boeing 737</p>
</div>
</div>
<div className="flex-1 flex items-center justify-center gap-8 w-full md:w-auto">
<div className="text-right">
<p className="font-headline font-bold text-xl text-on-surface">10:15</p>
<p className="text-sm text-on-surface-variant">CGK</p>
</div>
<div className="flex flex-col items-center flex-1 max-w-[200px]">
<p className="text-xs text-on-surface-variant mb-1">1h 55m</p>
<div className="w-full flex items-center">
<div className="w-2 h-2 rounded-full border-2 border-outline-variant"></div>
<div className="flex-1 border-t-2 border-dashed border-outline-variant/50 relative">
<span className="material-symbols-outlined text-outline-variant absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20px] bg-surface-container-lowest group-hover:bg-surface-container-low px-1 transition-colors">flight</span>
</div>
<div className="w-2 h-2 rounded-full border-2 border-primary bg-primary"></div>
</div>
<p className="text-xs text-on-surface-variant mt-1 text-tertiary">Direct</p>
</div>
<div className="text-left">
<p className="font-headline font-bold text-xl text-on-surface">13:10</p>
<p className="text-sm text-on-surface-variant">DPS</p>
</div>
</div>
<div className="flex flex-row md:flex-col items-center md:items-end justify-between w-full md:w-auto md:min-w-[120px] gap-4">
<div className="text-left md:text-right">
<p className="text-xs text-on-surface-variant mb-1">per adult</p>
<p className="font-headline font-bold text-2xl text-on-surface">$160</p>
</div>
<button className="bg-primary-container text-on-primary-container px-6 py-2.5 rounded-full font-headline font-semibold text-sm hover:bg-primary hover:text-on-primary transition-all duration-300 w-full md:w-auto text-center">
                            Select
                        </button>
</div>
</div>
<div className="mt-6 pt-4 border-t border-outline-variant/10 flex gap-3 flex-wrap">
<span className="inline-flex items-center gap-1.5 px-3 py-1 bg-tertiary-container/30 text-on-tertiary-container rounded-sm text-xs font-medium">
<span className="material-symbols-outlined text-[14px]">star</span> Premium Service
                    </span>
<span className="inline-flex items-center gap-1.5 px-3 py-1 bg-surface-container text-on-surface-variant rounded-sm text-xs font-medium">
<span className="material-symbols-outlined text-[14px]">luggage</span> 20kg Baggage
                    </span>
<span className="inline-flex items-center gap-1.5 px-3 py-1 bg-surface-container text-on-surface-variant rounded-sm text-xs font-medium">
<span className="material-symbols-outlined text-[14px]">wifi</span> Wi-Fi
                    </span>
</div>
</div>
{/*  Card 3 (Bus alternative style)  */}
<div className="bg-surface-container-lowest rounded-xl p-6 hover:bg-surface-container-low transition-colors duration-300 group opacity-80">
<div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
<div className="flex items-center gap-4 min-w-[150px]">
<div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center overflow-hidden">
<span className="material-symbols-outlined text-outline text-2xl">directions_bus</span>
</div>
<div>
<p className="font-headline font-semibold text-on-surface">Pahala Kencana</p>
<p className="text-xs text-on-surface-variant">Executive Class</p>
</div>
</div>
<div className="flex-1 flex items-center justify-center gap-8 w-full md:w-auto">
<div className="text-right">
<p className="font-headline font-bold text-xl text-on-surface">14:00</p>
<p className="text-sm text-on-surface-variant">Terminal Pulo Gebang</p>
</div>
<div className="flex flex-col items-center flex-1 max-w-[200px]">
<p className="text-xs text-on-surface-variant mb-1">22h 30m</p>
<div className="w-full flex items-center">
<div className="w-2 h-2 rounded-full border-2 border-outline-variant"></div>
<div className="flex-1 border-t-2 border-dashed border-outline-variant/50 relative">
<span className="material-symbols-outlined text-outline-variant absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20px] bg-surface-container-lowest group-hover:bg-surface-container-low px-1 transition-colors">directions_bus</span>
</div>
<div className="w-2 h-2 rounded-full border-2 border-outline-variant bg-surface"></div>
</div>
<p className="text-xs text-on-surface-variant mt-1 text-on-surface-variant">1 Stop (Ferry)</p>
</div>
<div className="text-left">
<p className="font-headline font-bold text-xl text-on-surface">12:30 <span className="text-xs font-normal">+1d</span></p>
<p className="text-sm text-on-surface-variant">Terminal Mengwi</p>
</div>
</div>
<div className="flex flex-row md:flex-col items-center md:items-end justify-between w-full md:w-auto md:min-w-[120px] gap-4">
<div className="text-left md:text-right">
<p className="text-xs text-on-surface-variant mb-1">per adult</p>
<p className="font-headline font-bold text-2xl text-on-surface">$45</p>
</div>
<button className="bg-surface-container-highest text-on-surface px-6 py-2.5 rounded-full font-headline font-semibold text-sm hover:bg-surface-variant transition-all duration-300 w-full md:w-auto text-center">
                            Select
                        </button>
</div>
</div>
</div>
{/*  Load More  */}
<div className="pt-8 pb-4 flex justify-center">
<button className="text-primary font-headline font-semibold text-sm hover:text-primary-container transition-colors flex items-center gap-2">
                    Load more results
                    <span className="material-symbols-outlined text-[18px]">expand_more</span>
</button>
</div>
</div>
</main>
{/*  Footer  */}
<footer className="w-full flex flex-col md:flex-row justify-between items-center px-12 py-12 gap-8 bg-[#f6f3f2] dark:bg-stone-950 mt-20 tonal-shift from surface to surface-dim flat no-shadows">
<div className="text-lg font-bold text-[#556347] font-headline">Sugi Booking</div>
<div className="flex flex-wrap justify-center gap-6 font-['Plus_Jakarta_Sans'] text-xs uppercase tracking-widest text-[#454840] dark:text-stone-500">
<a className="hover:text-[#755a20] transition-colors duration-200 opacity-100 hover:opacity-80" href="#">About Us</a>
<a className="hover:text-[#755a20] transition-colors duration-200 opacity-100 hover:opacity-80" href="#">Terms of Service</a>
<a className="hover:text-[#755a20] transition-colors duration-200 opacity-100 hover:opacity-80" href="#">Privacy Policy</a>
<a className="hover:text-[#755a20] transition-colors duration-200 opacity-100 hover:opacity-80" href="#">Customer Support</a>
</div>
<div className="font-['Plus_Jakarta_Sans'] text-xs uppercase tracking-widest text-[#556347] dark:text-[#C9D9B6]">
            © 2024 Sugi Booking. Crafted for the Editorial Sanctuary.
        </div>
</footer>

    </div>
  );
}
