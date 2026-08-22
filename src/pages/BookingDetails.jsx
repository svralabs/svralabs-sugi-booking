import React from 'react'
import { Link } from 'react-router-dom'

const IMG = {
  resort: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDGdWfCilo-f7BclF0wrVu6Ll_iGQkKmyK4L8C4bX6aXQJfNKDZIHpQRu-votddw4gd7UBS4TSVCXX4KenfKfciJmnfFM3Bpyb-arO33449X12CLaZU0Asu84O-iKDzhEE6nJMsGGNC8bauxyRgPUoIYj-JLGz3rsajUkLVFStmvzuUeo_FsZLYvYM7vXHU7C5ltamItU-R1ExCKJeguWX7jYeNeaT-ubWXVQxwoHL2IqOvUpaOQkRe_8JLWOLV7UeZrFLpo8Z2yZM',
}

const NAV = ['Flights', 'Buses', 'Hotels', 'Promos']
const FOOTER_LINKS = ['About Us', 'Terms of Service', 'Privacy Policy', 'Customer Support']

export default function BookingDetails() {
  React.useEffect(() => { document.title = 'Sugi Booking - Booking Details Form' }, [])
  return (
    <div className="bg-surface font-body text-on-surface antialiased min-h-screen flex flex-col">
      <nav className="bg-[#f6f3f2] fixed top-0 left-0 w-full flex justify-between items-center px-12 py-5 max-w-full mx-auto z-50 shadow-[0_20px_40px_rgba(85,99,71,0.06)] font-headline text-sm tracking-tight">
        <Link to="/" className="text-xl font-extrabold text-[#556347] tracking-tighter">Sugi Booking</Link>
        <div className="hidden md:flex gap-8 items-center">
          {NAV.map((n) => (
            <Link key={n} to={n === 'Promos' ? '/promos' : '/'} className="text-[#454840] hover:text-[#556347] hover:scale-[1.02] transition-all duration-300 ease-out active:scale-95">{n}</Link>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <button className="text-[#556347] font-medium hover:scale-[1.02] transition-all duration-300 ease-out">Login</button>
          <button className="bg-gradient-to-br from-primary to-primary-container text-on-primary px-6 py-2 rounded-full font-semibold hover:scale-[1.02] transition-all duration-300 ease-out active:scale-95">Sign Up</button>
        </div>
      </nav>

      <main className="flex-grow pt-32 pb-24 px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto w-full">
        <div className="mb-12">
          <h1 className="font-headline text-4xl lg:text-5xl font-bold tracking-tight text-on-surface mb-2">Complete Your Booking</h1>
          <p className="text-on-surface-variant font-body text-lg">Almost there. Please review your details and finalize your journey.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-8 flex flex-col gap-12">
            <div className="bg-tertiary-container text-on-tertiary-container p-6 rounded-lg flex items-start gap-4">
              <span className="material-symbols-outlined mt-1" style={{ fontVariationSettings: "'FILL' 1" }}>info</span>
              <div>
                <h4 className="font-headline font-semibold text-lg mb-1">Important Notice</h4>
                <p className="font-body text-sm opacity-90">Please ensure all names match your government-issued ID exactly. Changes after booking may incur additional fees.</p>
              </div>
            </div>

            <section className="bg-surface-container-lowest rounded-xl p-8 shadow-[0_20px_40px_rgba(85,99,71,0.03)] border border-outline-variant/15">
              <div className="flex items-center gap-3 mb-8 pb-6 border-b border-surface-container">
                <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>contacts</span>
                <h2 className="font-headline text-2xl font-semibold text-on-surface">Contact Details</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="font-label text-sm text-on-surface-variant font-medium">First Name</label>
                  <input className="bg-surface-container-low border-none rounded-md px-4 py-3 focus:bg-surface-container-lowest focus:ring-1 focus:ring-primary/20 transition-colors outline-none" placeholder="e.g. Jane" type="text" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-label text-sm text-on-surface-variant font-medium">Last Name</label>
                  <input className="bg-surface-container-low border-none rounded-md px-4 py-3 focus:bg-surface-container-lowest focus:ring-1 focus:ring-primary/20 transition-colors outline-none" placeholder="e.g. Doe" type="text" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-label text-sm text-on-surface-variant font-medium">Email Address</label>
                  <input className="bg-surface-container-low border-none rounded-md px-4 py-3 focus:bg-surface-container-lowest focus:ring-1 focus:ring-primary/20 transition-colors outline-none" placeholder="jane.doe@example.com" type="email" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="font-label text-sm text-on-surface-variant font-medium">Phone Number</label>
                  <div className="flex gap-2">
                    <select className="bg-surface-container-low border-none rounded-md px-4 py-3 w-1/3 focus:bg-surface-container-lowest focus:ring-1 focus:ring-primary/20 transition-colors outline-none">
                      <option>+1 (US)</option>
                      <option>+44 (UK)</option>
                    </select>
                    <input className="bg-surface-container-low border-none rounded-md px-4 py-3 w-2/3 focus:bg-surface-container-lowest focus:ring-1 focus:ring-primary/20 transition-colors outline-none" placeholder="(555) 000-0000" type="tel" />
                  </div>
                </div>
              </div>
            </section>

            <section className="bg-surface-container-lowest rounded-xl p-8 shadow-[0_20px_40px_rgba(85,99,71,0.03)] border border-outline-variant/15">
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-surface-container">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-primary text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>person</span>
                  <h2 className="font-headline text-2xl font-semibold text-on-surface">Passenger Details</h2>
                </div>
                <span className="bg-surface-container px-3 py-1 rounded-full text-xs font-medium text-on-surface-variant">Adult 1</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="flex flex-col gap-2 md:col-span-3">
                  <label className="font-label text-sm text-on-surface-variant font-medium">Title</label>
                  <select className="bg-surface-container-low border-none rounded-md px-4 py-3 focus:bg-surface-container-lowest focus:ring-1 focus:ring-primary/20 transition-colors outline-none">
                    <option>Mr.</option><option>Ms.</option><option>Mrs.</option><option>Dr.</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2 md:col-span-4">
                  <label className="font-label text-sm text-on-surface-variant font-medium">First Name</label>
                  <input className="bg-surface-container-low border-none rounded-md px-4 py-3 focus:bg-surface-container-lowest focus:ring-1 focus:ring-primary/20 transition-colors outline-none" placeholder="As on ID" type="text" />
                </div>
                <div className="flex flex-col gap-2 md:col-span-5">
                  <label className="font-label text-sm text-on-surface-variant font-medium">Last Name</label>
                  <input className="bg-surface-container-low border-none rounded-md px-4 py-3 focus:bg-surface-container-lowest focus:ring-1 focus:ring-primary/20 transition-colors outline-none" placeholder="As on ID" type="text" />
                </div>
                <div className="flex flex-col gap-2 md:col-span-6">
                  <label className="font-label text-sm text-on-surface-variant font-medium">ID Type</label>
                  <select className="bg-surface-container-low border-none rounded-md px-4 py-3 focus:bg-surface-container-lowest focus:ring-1 focus:ring-primary/20 transition-colors outline-none">
                    <option>Passport</option><option>National ID</option><option>Driver's License</option>
                  </select>
                </div>
                <div className="flex flex-col gap-2 md:col-span-6">
                  <label className="font-label text-sm text-on-surface-variant font-medium">ID Number</label>
                  <input className="bg-surface-container-low border-none rounded-md px-4 py-3 focus:bg-surface-container-lowest focus:ring-1 focus:ring-primary/20 transition-colors outline-none" placeholder="Enter ID number" type="text" />
                </div>
              </div>
            </section>
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-32 flex flex-col gap-8">
              <div className="bg-surface-container-lowest rounded-xl shadow-[0_20px_40px_rgba(85,99,71,0.06)] overflow-hidden border border-outline-variant/15">
                <div className="h-32 bg-surface-container relative">
                  <img alt="Destination" className="w-full h-full object-cover" src={IMG.resort} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="font-headline font-bold text-lg">Bali Serenity Retreat</h3>
                    <p className="text-sm opacity-90 flex items-center gap-1">
                      <span className="material-symbols-outlined text-[16px]">location_on</span>
                      Ubud, Indonesia
                    </p>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="font-headline font-semibold text-lg text-on-surface mb-4 border-b border-surface-container pb-4">Booking Summary</h4>
                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between items-start">
                      <div className="text-on-surface-variant text-sm">
                        <div className="font-medium mb-1">Check-in</div>
                        <div>Oct 15, 2024</div>
                        <div className="opacity-70">From 14:00</div>
                      </div>
                      <div className="text-on-surface-variant text-sm text-right">
                        <div className="font-medium mb-1">Check-out</div>
                        <div>Oct 20, 2024</div>
                        <div className="opacity-70">Until 11:00</div>
                      </div>
                    </div>
                    <div className="bg-surface-container-low p-4 rounded-lg flex items-center gap-4">
                      <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>bed</span>
                      <div>
                        <div className="font-medium text-sm text-on-surface">1x Deluxe Garden View</div>
                        <div className="text-xs text-on-surface-variant">2 Adults • 5 Nights</div>
                      </div>
                    </div>
                  </div>
                  <hr className="border-surface-container mb-6" />
                  <div className="mb-6">
                    <label className="font-label text-sm text-on-surface-variant font-medium mb-2 block">Promo Code</label>
                    <div className="flex gap-2">
                      <input className="flex-grow bg-surface-container-low border-none rounded-md px-4 py-2 text-sm focus:bg-surface-container-lowest focus:ring-1 focus:ring-primary/20 transition-colors uppercase outline-none" placeholder="ENTER CODE" type="text" />
                      <button className="bg-surface-container-highest text-on-surface px-4 py-2 rounded-md text-sm font-medium hover:bg-surface-dim transition-colors">Apply</button>
                    </div>
                  </div>
                  <hr className="border-surface-container mb-6" />
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-sm text-on-surface-variant">
                      <span>Room Rate (5 Nights)</span>
                      <span>$1,250.00</span>
                    </div>
                    <div className="flex justify-between text-sm text-on-surface-variant">
                      <span>Taxes &amp; Fees</span>
                      <span>$125.00</span>
                    </div>
                    <div className="flex justify-between text-tertiary text-sm font-medium">
                      <span>Special Discount</span>
                      <span>-$50.00</span>
                    </div>
                  </div>
                  <div className="flex justify-between items-end mb-8 pt-4 border-t border-surface-container">
                    <div>
                      <div className="text-sm text-on-surface-variant font-medium">Total Price</div>
                      <div className="text-xs text-on-surface-variant opacity-70">Includes all taxes</div>
                    </div>
                    <div className="font-headline text-3xl font-bold text-primary">$1,325.00</div>
                  </div>
                  <button className="w-full bg-gradient-to-br from-primary to-primary-container text-on-primary py-4 rounded-full font-semibold text-lg shadow-[0_8px_20px_rgba(85,99,71,0.2)] hover:scale-[1.02] active:scale-95 transition-all duration-300">
                    Continue to Payment
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-[#f6f3f2] font-headline text-xs uppercase tracking-widest w-full flex flex-col md:flex-row justify-between items-center px-12 py-12 gap-8 mt-auto">
        <Link to="/" className="text-lg font-bold text-[#556347]">Sugi Booking</Link>
        <div className="flex flex-wrap justify-center gap-6">
          <Link to="/admin/data-master" className="text-[#454840] hover:text-[#755a20] transition-colors duration-200">Admin</Link>
          {FOOTER_LINKS.map((l) => (
            <a key={l} className="text-[#454840] hover:text-[#755a20] transition-colors duration-200" href="#">{l}</a>
          ))}
        </div>
        <div className="text-[#556347]">© 2024 Sugi Booking. Crafted for the Editorial Sanctuary.</div>
      </footer>
    </div>
  )
}
