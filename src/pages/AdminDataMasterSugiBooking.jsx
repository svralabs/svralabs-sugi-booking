import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

export default function AdminDataMasterSugiBooking() {
  const navigate = useNavigate();

  return (
    <div className="w-full min-h-screen">
      
{/*  SideNavBar  */}
<nav className="h-screen w-72 flex flex-col fixed left-0 top-0 border-r-0 bg-[#f6f3f2] dark:bg-[#1b1c1c] z-20 font-['Plus_Jakarta_Sans'] font-medium text-sm">
<div className="px-8 py-8 flex flex-col gap-2">
<span className="text-lg font-bold text-[#556347]">Sugi Admin</span>
<span className="text-on-surface-variant text-xs">Editorial Control</span>
</div>
<div className="flex flex-col gap-y-2 py-4 h-full overflow-y-auto">
<a className="bg-[#C9D9B6] text-[#556347] rounded-full mx-4 px-6 py-3 font-semibold flex items-center gap-3 transition-transform duration-150 scale-95" href="#">
<span className="material-symbols-outlined" style={{ "fontVariationSettings": "'FILL' 1" }}>dashboard</span>
                Dashboard
            </a>
<a className="text-[#454840] dark:text-[#c5c8ba] mx-4 px-6 py-3 hover:bg-[#f6f3f2] dark:hover:bg-[#252724] rounded-full transition-all flex items-center gap-3" href="#">
<span className="material-symbols-outlined">calendar_today</span>
                Bookings
            </a>
<a className="text-[#454840] dark:text-[#c5c8ba] mx-4 px-6 py-3 hover:bg-[#f6f3f2] dark:hover:bg-[#252724] rounded-full transition-all flex items-center gap-3" href="#">
<span className="material-symbols-outlined">local_offer</span>
                Promos
            </a>
<a className="text-[#454840] dark:text-[#c5c8ba] mx-4 px-6 py-3 hover:bg-[#f6f3f2] dark:hover:bg-[#252724] rounded-full transition-all flex items-center gap-3" href="#">
<span className="material-symbols-outlined">concierge</span>
                Services
            </a>
<a className="text-[#454840] dark:text-[#c5c8ba] mx-4 px-6 py-3 hover:bg-[#f6f3f2] dark:hover:bg-[#252724] rounded-full transition-all flex items-center gap-3" href="#">
<span className="material-symbols-outlined">group</span>
                Users
            </a>
<a className="text-[#454840] dark:text-[#c5c8ba] mx-4 px-6 py-3 hover:bg-[#f6f3f2] dark:hover:bg-[#252724] rounded-full transition-all flex items-center gap-3 mt-auto" href="#">
<span className="material-symbols-outlined">settings</span>
                Settings
            </a>
</div>
</nav>
{/*  Main Content Area  */}
<div className="ml-72 flex-1 flex flex-col min-h-screen">
{/*  TopNavBar  */}
<header className="bg-[#fbf9f8]/80 dark:bg-[#1b1c1c]/80 backdrop-blur-3xl docked full-width top-0 bg-[#f6f3f2] dark:bg-[#252724] no-border shadow-none shadow-[0_20px_40px_rgba(85,99,71,0.06)] sticky z-10">
<div className="flex justify-between items-center w-full px-8 py-4 h-20 font-['Plus_Jakarta_Sans'] tracking-tight text-sm">
<div className="flex items-center gap-4">
<span className="text-xl font-bold tracking-tighter text-[#556347] dark:text-[#C9D9B6]">Sugi Booking</span>
</div>
<div className="flex items-center gap-6">
<div className="relative">
<span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
<input className="pl-10 pr-4 py-2 bg-surface-container-low rounded-md border-transparent focus:bg-surface-container-lowest focus:border-outline-variant/15 focus:ring-0 text-body outline-none w-64 placeholder:text-on-surface-variant transition-colors" placeholder="Search data..." type="text"/>
</div>
<button className="text-[#556347] dark:text-[#C9D9B6] hover:bg-[#f6f3f2] dark:hover:bg-[#2a2c28] transition-all duration-300 p-2 rounded-full scale-102 transition-transform duration-200">
<span className="material-symbols-outlined">notifications</span>
</button>
<button className="text-[#556347] dark:text-[#C9D9B6] hover:bg-[#f6f3f2] dark:hover:bg-[#2a2c28] transition-all duration-300 p-2 rounded-full scale-102 transition-transform duration-200">
<span className="material-symbols-outlined">account_circle</span>
</button>
</div>
</div>
</header>
{/*  Canvas  */}
<main className="flex-1 p-12 bg-background">
<header className="mb-16 max-w-4xl">
<h1 className="font-headline text-5xl font-bold tracking-tight text-on-surface mb-4">Data Master</h1>
<p className="font-body text-lg text-on-surface-variant">Curated overview of system metrics, active reservations, and user engagement across the Sugi platform.</p>
</header>
{/*  Bento Grid Stats  */}
<section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
{/*  Stat Card 1  */}
<div className="bg-surface-container-lowest rounded-xl p-8 shadow-[0_8px_24px_rgba(85,99,71,0.04)] relative overflow-hidden group">
<div className="absolute top-0 right-0 w-32 h-32 bg-primary-container/20 rounded-full blur-2xl -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
<span className="material-symbols-outlined text-primary mb-4 text-3xl" style={{ "fontVariationSettings": "'FILL' 1" }}>calendar_month</span>
<h3 className="font-headline text-on-surface-variant text-sm font-semibold tracking-wider uppercase mb-1">Total Bookings</h3>
<div className="font-headline text-4xl font-bold text-on-surface">1,248</div>
<div className="mt-4 flex items-center text-sm font-body text-primary">
<span className="material-symbols-outlined text-sm mr-1">trending_up</span>
<span>+12% this month</span>
</div>
</div>
{/*  Stat Card 2  */}
<div className="bg-surface-container-lowest rounded-xl p-8 shadow-[0_8px_24px_rgba(85,99,71,0.04)] relative overflow-hidden group">
<div className="absolute top-0 right-0 w-32 h-32 bg-tertiary-container/20 rounded-full blur-2xl -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
<span className="material-symbols-outlined text-tertiary mb-4 text-3xl" style={{ "fontVariationSettings": "'FILL' 1" }}>group</span>
<h3 className="font-headline text-on-surface-variant text-sm font-semibold tracking-wider uppercase mb-1">Active Users</h3>
<div className="font-headline text-4xl font-bold text-on-surface">8,902</div>
<div className="mt-4 flex items-center text-sm font-body text-tertiary">
<span className="material-symbols-outlined text-sm mr-1">trending_up</span>
<span>+5% this week</span>
</div>
</div>
{/*  Stat Card 3  */}
<div className="bg-surface-container-lowest rounded-xl p-8 shadow-[0_8px_24px_rgba(85,99,71,0.04)] relative overflow-hidden group">
<div className="absolute top-0 right-0 w-32 h-32 bg-surface-dim/40 rounded-full blur-2xl -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
<span className="material-symbols-outlined text-secondary mb-4 text-3xl" style={{ "fontVariationSettings": "'FILL' 1" }}>local_offer</span>
<h3 className="font-headline text-on-surface-variant text-sm font-semibold tracking-wider uppercase mb-1">Active Promos</h3>
<div className="font-headline text-4xl font-bold text-on-surface">14</div>
<div className="mt-4 flex items-center text-sm font-body text-on-surface-variant">
<span>3 ending soon</span>
</div>
</div>
</section>
{/*  Editorial Table / List Section  */}
<section className="mb-16">
<div className="flex justify-between items-end mb-8">
<div>
<h2 className="font-headline text-2xl font-bold text-on-surface">Recent Activity</h2>
<p className="font-body text-sm text-on-surface-variant mt-1">Latest transactions and system events.</p>
</div>
<button className="bg-surface-container-highest text-on-surface px-6 py-2 rounded-full font-body text-sm font-medium hover:bg-surface-dim transition-colors">
                        View All Activity
                    </button>
</div>
<div className="bg-surface-container-lowest rounded-xl p-8 shadow-[0_8px_24px_rgba(85,99,71,0.04)]">
{/*  Table Header  */}
<div className="grid grid-cols-12 gap-4 pb-4 font-headline text-xs font-semibold text-on-surface-variant tracking-wider uppercase border-b border-surface-container-low mb-4">
<div className="col-span-4">User / Client</div>
<div className="col-span-3">Service</div>
<div className="col-span-3">Date</div>
<div className="col-span-2 text-right">Status</div>
</div>
{/*  List Items (Zero-Divider Rule)  */}
<div className="flex flex-col gap-4">
{/*  Item 1  */}
<div className="grid grid-cols-12 gap-4 items-center py-3 px-4 -mx-4 rounded-lg hover:bg-surface-container-high transition-colors group cursor-pointer">
<div className="col-span-4 flex items-center gap-4">
<div className="w-10 h-10 rounded-full bg-primary-container flex items-center justify-center text-primary font-headline font-bold">JD</div>
<div>
<div className="font-headline font-semibold text-on-surface text-sm">Jane Doe</div>
<div className="font-body text-xs text-on-surface-variant">jane.doe@example.com</div>
</div>
</div>
<div className="col-span-3 font-body text-sm text-on-surface">Premium Spa Package</div>
<div className="col-span-3 font-body text-sm text-on-surface-variant">Oct 24, 2023 - 2:00 PM</div>
<div className="col-span-2 flex justify-end">
<span className="bg-tertiary-container text-on-tertiary-container px-3 py-1 rounded-sm text-xs font-medium font-body">Confirmed</span>
</div>
</div>
{/*  Item 2  */}
<div className="grid grid-cols-12 gap-4 items-center py-3 px-4 -mx-4 rounded-lg hover:bg-surface-container-high transition-colors group cursor-pointer">
<div className="col-span-4 flex items-center gap-4">
<div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center text-on-surface-variant font-headline font-bold">MS</div>
<div>
<div className="font-headline font-semibold text-on-surface text-sm">Michael Smith</div>
<div className="font-body text-xs text-on-surface-variant">m.smith@example.com</div>
</div>
</div>
<div className="col-span-3 font-body text-sm text-on-surface">Standard Room Booking</div>
<div className="col-span-3 font-body text-sm text-on-surface-variant">Oct 25, 2023 - 11:00 AM</div>
<div className="col-span-2 flex justify-end">
<span className="bg-surface-container text-on-surface-variant px-3 py-1 rounded-sm text-xs font-medium font-body">Pending</span>
</div>
</div>
{/*  Item 3  */}
<div className="grid grid-cols-12 gap-4 items-center py-3 px-4 -mx-4 rounded-lg hover:bg-surface-container-high transition-colors group cursor-pointer">
<div className="col-span-4 flex items-center gap-4">
<img alt="Profile" className="w-10 h-10 rounded-full object-cover" data-alt="close up portrait of young woman with natural makeup in soft daylight" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAB7CTu9h4l9Amx2QDrRAyefQiThDlXzo_Y45wi8zEbooR7e3vqUno14GfPl84kxnpH7nUVNda2PxLv74NaIgD6QUxkjwdC8hERpRNN6_Elkt1s2u8EttLmqgOVqHbJ154bM7dkLA-2WK7F8ijEwprmbNnxED3WgvMWwH_7izrICMUaEcIxgzFvnlL2oxMr8ORlqxY9YCIWb-AHa6KMTfn21bDlBmVSmF_OsPdNoxhe5d6239TJGcAuq2W0ta3_lMRHHbs8ixQY_mc"/>
<div>
<div className="font-headline font-semibold text-on-surface text-sm">Elena Rodriguez</div>
<div className="font-body text-xs text-on-surface-variant">elena.r@example.com</div>
</div>
</div>
<div className="col-span-3 font-body text-sm text-on-surface">Yoga Retreat Pass</div>
<div className="col-span-3 font-body text-sm text-on-surface-variant">Oct 26, 2023 - 9:00 AM</div>
<div className="col-span-2 flex justify-end">
<span className="bg-primary-container text-on-primary-container px-3 py-1 rounded-sm text-xs font-medium font-body">Completed</span>
</div>
</div>
</div>
</div>
</section>
</main>
</div>

    </div>
  );
}
