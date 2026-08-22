import React from 'react'
import { Link } from 'react-router-dom'

const ADMIN_IMG = {
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDK1Wubi74OJvDmfCN116NTTB-_vrCiU4kdIWLGa9KXJzdNY6UTtoKgUdUPGlsH-8UgikiC1Ry1fh21m3nWLsb338jGBkP8nIyKoO0I6PLLAMqICNgn1LJLSTgi6D0vzcPJ9puhQPW9XwCZ2C8kvSCI0d7mzH1tvszVI8-SXQ0MK9aVOrfYTfL7D2RqIgMBGBG9e-Rf8hLwO0KQbC-nmaUlpwiQPvXjGV-hJEcsvUlWEq5vsT8oM88E43FKVNBLlBlItpFeYTDb3jA',
}

const ITEMS = [
  { key: 'dashboard', icon: 'dashboard', label: 'Dashboard', to: '/admin/data-master' },
  { key: 'bookings', icon: 'calendar_today', label: 'Bookings', to: '/admin/bookings' },
  { key: 'promos', icon: 'local_offer', label: 'Promos', to: '/admin/promos' },
  { key: 'services', icon: 'concierge', label: 'Services', to: '/admin/services' },
  { key: 'users', icon: 'group', label: 'Users', to: '/admin/users' },
]

export default function AdminShell({ active, children, withProfile = false, headerSearch = false, searchPlaceholder = 'Search data...' }) {
  return (
    <div className="min-h-screen flex antialiased">
      <nav className="bg-[#f6f3f2] h-screen w-72 flex flex-col fixed left-0 top-0 z-40">
        <div className="px-8 py-8 flex flex-col gap-2">
          <h1 className="text-lg font-bold text-[#556347] font-headline tracking-tighter">Sugi Admin</h1>
          <p className="text-sm text-on-surface-variant font-body">Editorial Control</p>
        </div>
        <div className="flex flex-col gap-y-2 py-8 h-full font-headline font-medium text-sm">
          {ITEMS.map((item) =>
            item.key === active ? (
              <Link
                key={item.key}
                to={item.to}
                className="flex items-center gap-4 bg-[#C9D9B6] text-[#556347] rounded-full mx-4 px-6 py-3 font-semibold scale-95 duration-150 shadow-sm shadow-primary/5"
              >
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>{item.icon}</span>
                {item.label}
              </Link>
            ) : (
              <Link
                key={item.key}
                to={item.to}
                className="flex items-center gap-4 text-[#454840] mx-4 px-6 py-3 hover:bg-[#fbf9f8] rounded-full transition-all group"
              >
                <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">{item.icon}</span>
                {item.label}
              </Link>
            )
          )}
          <Link
            to="/admin/settings"
            className={`flex items-center gap-4 mx-4 px-6 py-3 rounded-full transition-all group ${active === 'settings' ? 'bg-[#C9D9B6] text-[#556347] font-semibold scale-95 duration-150' : 'text-[#454840] hover:bg-[#fbf9f8] mt-auto'}`}
          >
            <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">settings</span>
            Settings
          </Link>
          {withProfile && (
            <div className="p-8">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-surface-container-high overflow-hidden">
                  <img alt="Admin Profile" className="w-full h-full object-cover" src={ADMIN_IMG.avatar} />
                </div>
                <div>
                  <p className="font-medium text-sm text-on-surface">Admin User</p>
                  <p className="text-xs text-on-surface-variant">admin@sugi.com</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      <div className="flex-1 ml-72 flex flex-col min-h-screen">
        <header className="bg-[#fbf9f8]/80 backdrop-blur-3xl sticky top-0 z-30 shadow-[0_20px_40px_rgba(85,99,71,0.06)] bg-[#f6f3f2]">
          <div className="flex justify-between items-center w-full px-8 py-4 h-20 font-headline tracking-tight text-sm">
            <div className="flex items-center gap-4">
              <span className="text-xl font-bold tracking-tighter text-[#556347]">Sugi Booking</span>
            </div>
            <div className="flex items-center gap-6">
              {headerSearch && (
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
                  <input className="pl-10 pr-4 py-2 bg-surface-container-low rounded-md border-transparent focus:bg-surface-container-lowest focus:border-outline-variant/15 focus:ring-0 font-body outline-none w-64 placeholder:text-on-surface-variant transition-colors" placeholder={searchPlaceholder} type="text" />
                </div>
              )}
              <button className="text-[#556347] hover:bg-[#f6f3f2] transition-all duration-300 p-2 rounded-full">
                <span className="material-symbols-outlined">notifications</span>
              </button>
              <button className="text-[#556347] hover:bg-[#f6f3f2] transition-all duration-300 p-2 rounded-full">
                <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>account_circle</span>
              </button>
            </div>
          </div>
        </header>
        {children}
      </div>
    </div>
  )
}
