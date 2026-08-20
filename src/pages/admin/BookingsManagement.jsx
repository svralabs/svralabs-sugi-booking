import { useState } from 'react';
import DataTable from '../../components/DataTable';

export default function BookingsManagement() {
  const [bookings, setBookings] = useState([
    { id: 1, customer: 'Marcus Aurelius', service: 'Massage Therapy', date: 'Oct 15, 2023', time: '10:00 AM', status: 'Confirmed' },
    { id: 2, customer: 'Cleopatra', service: 'Aromatherapy', date: 'Oct 16, 2023', time: '2:00 PM', status: 'Pending' },
    { id: 3, customer: 'Eleanor Astor', service: 'Yoga Session', date: 'Oct 17, 2023', time: '4:00 PM', status: 'Completed' }
  ]);

  const columns = [
    { header: 'Customer', span: 3, key: 'customer' },
    { header: 'Service', span: 3, key: 'service' },
    { header: 'Date', span: 2, key: 'date' },
    { header: 'Time', span: 2, key: 'time' },
    { header: 'Status', span: 2, key: 'status', render: (booking) => (
      <span className={`inline-flex items-center px-3 py-1 rounded-sm ${booking.status === 'Confirmed' ? 'bg-success-container text-on-success-container' : booking.status === 'Pending' ? 'bg-warning-container text-on-warning-container' : 'bg-surface-container text-on-surface'} text-xs font-semibold tracking-wide font-label uppercase`}>
        {booking.status}
      </span>
    )},
    { header: 'Actions', span: 2 }
  ];

  const actions = [
    { icon: 'edit', onClick: (booking) => console.log('Edit', booking) },
    { icon: 'delete', onClick: (booking) => console.log('Delete', booking), variant: 'danger' }
  ];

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
            <p className="text-lg text-on-surface-variant font-body leading-relaxed">Manage and oversee all service bookings. Ensure smooth operations of the sanctuary.</p>
          </div>
          <button className="bg-gradient-to-br from-primary to-primary-container text-on-primary rounded-full px-8 py-4 font-semibold hover:scale-[1.02] transition-transform duration-300 shadow-[0_10px_20px_rgba(85,99,71,0.15)] flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">add</span>
            New Booking
          </button>
        </div>

        <div className="flex gap-6 mb-12">
          <div className="flex-1 max-w-md bg-surface-container-low rounded-xl px-5 py-4 flex items-center gap-3 focus-within:bg-surface-container-lowest focus-within:ring-1 focus-within:ring-outline-variant/30 transition-all duration-300">
            <span className="material-symbols-outlined text-on-surface-variant">search</span>
            <input className="bg-transparent border-none outline-none w-full text-on-surface placeholder:text-on-surface-variant/60 font-body text-base" placeholder="Search by customer or service..." type="text" />
          </div>
          <div className="flex bg-surface-container-low rounded-xl p-1">
            <button className="px-6 py-3 rounded-lg bg-surface-container-lowest text-on-surface font-medium text-sm shadow-sm transition-all">All Bookings</button>
            <button className="px-6 py-3 rounded-lg text-on-surface-variant hover:text-on-surface font-medium text-sm transition-all">Confirmed</button>
            <button className="px-6 py-3 rounded-lg text-on-surface-variant hover:text-on-surface font-medium text-sm transition-all">Pending</button>
            <button className="px-6 py-3 rounded-lg text-on-surface-variant hover:text-on-surface font-medium text-sm transition-all">Completed</button>
          </div>
        </div>

        <DataTable columns={columns} data={bookings} actions={actions} />
      </main>
    </div>
  );
}
