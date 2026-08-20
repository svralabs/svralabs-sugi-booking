import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function AdminDashboard() {
  const [searchTerm, setSearchTerm] = useState('');

  const recentActivity = [
    { id: 1, user: 'John Doe', action: 'Booking created', date: '2023-05-15', time: '10:30 AM' },
    { id: 2, user: 'Jane Smith', action: 'Promo applied', date: '2023-05-14', time: '2:45 PM' },
    { id: 3, user: 'Mike Johnson', action: 'User registered', date: '2023-05-13', time: '11:20 AM' },
    { id: 4, user: 'Sarah Williams', action: 'Booking cancelled', date: '2023-05-12', time: '3:15 PM' },
    { id: 5, user: 'David Brown', action: 'Service added', date: '2023-05-11', time: '9:45 AM' },
  ];

  const filteredActivity = recentActivity.filter(activity =>
    activity.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
    activity.action.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="ml-72 flex-1 flex flex-col min-h-screen">
      <header className="bg-[#fbf9f8]/80 dark:bg-[#1b1c1c]/80 backdrop-blur-3xl docked full-width top-0 bg-[#f6f3f2] dark:bg-[#252724] no-border shadow-none shadow-[0_20px_40px_rgba(85,99,71,0.06)] sticky z-10">
        <div className="flex justify-between items-center w-full px-8 py-4 h-20 font-['Plus_Jakarta_Sans'] tracking-tight text-sm">
          <div className="flex items-center gap-4">
            <span className="text-xl font-bold tracking-tighter text-[#556347] dark:text-[#C9D9B6]">Sugi Booking</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">search</span>
              <input
                className="pl-10 pr-4 py-2 bg-surface-container-low rounded-md border-transparent focus:bg-surface-container-lowest focus:border-outline-variant/15 focus:ring-0 text-body outline-none w-64 placeholder:text-on-surface-variant transition-colors"
                placeholder="Search data..."
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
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
      <main className="flex-1 p-12 bg-background">
        <header className="mb-16 max-w-4xl">
          <h1 className="font-headline text-5xl font-bold tracking-tight text-on-surface mb-4">Data Master</h1>
          <p className="font-body text-lg text-on-surface-variant">Curated overview of system metrics, active reservations, and user engagement across the Sugi platform.</p>
        </header>
        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-surface-container-lowest rounded-xl p-8 shadow-[0_8px_24px_rgba(85,99,71,0.04)] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-container/20 rounded-full blur-2xl -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
            <span className="material-symbols-outlined text-primary mb-4 text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>calendar_month</span>
            <h3 className="font-headline text-on-surface-variant text-sm font-semibold tracking-wider uppercase mb-1">Total Bookings</h3>
            <div className="font-headline text-4xl font-bold text-on-surface">1,248</div>
            <div className="mt-4 flex items-center text-sm font-body text-primary">
              <span className="material-symbols-outlined text-sm mr-1">trending_up</span>
              <span>+12% this month</span>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-xl p-8 shadow-[0_8px_24px_rgba(85,99,71,0.04)] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-tertiary-container/20 rounded-full blur-2xl -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
            <span className="material-symbols-outlined text-tertiary mb-4 text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>group</span>
            <h3 className="font-headline text-on-surface-variant text-sm font-semibold tracking-wider uppercase mb-1">Active Users</h3>
            <div className="font-headline text-4xl font-bold text-on-surface">8,902</div>
            <div className="mt-4 flex items-center text-sm font-body text-tertiary">
              <span className="material-symbols-outlined text-sm mr-1">trending_up</span>
              <span>+5% this week</span>
            </div>
          </div>
          <div className="bg-surface-container-lowest rounded-xl p-8 shadow-[0_8px_24px_rgba(85,99,71,0.04)] relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-surface-dim/40 rounded-full blur-2xl -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
            <span className="material-symbols-outlined text-secondary mb-4 text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>local_offer</span>
            <h3 className="font-headline text-on-surface-variant text-sm font-semibold tracking-wider uppercase mb-1">Active Promos</h3>
            <div className="font-headline text-4xl font-bold text-on-surface">14</div>
            <div className="mt-4 flex items-center text-sm font-body text-on-surface-variant">
              <span>3 ending soon</span>
            </div>
          </div>
        </section>
        <section className="mb-16">
          <div className="flex justify-between items-end mb-8">
            <div>
              <h2 className="font-headline text-2xl font-bold text-on-surface">Recent Activity</h2>
              <p className="font-body text-sm text-on-surface-variant mt-1">Latest transactions and system events.</p>
            </div>
            <Link to="/activity" className="bg-surface-container-highest text-on-surface px-6 py-2 rounded-full font-body text-sm font-medium hover:bg-surface-dim transition-colors">
              View All Activity
            </Link>
          </div>
          <div className="overflow-x-auto bg-surface-container-lowest rounded-xl shadow-[0_8px_24px_rgba(85,99,71,0.04)]">
            <table className="min-w-full divide-y divide-outline-variant/15">
              <thead>
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-on-surface-variant uppercase tracking-wider">User</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-on-surface-variant uppercase tracking-wider">Action</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-on-surface-variant uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-on-surface-variant uppercase tracking-wider">Time</th>
                </tr>
              </thead>
              <tbody className="bg-surface-container-lowest divide-y divide-outline-variant/15">
                {filteredActivity.map((activity) => (
                  <tr key={activity.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-on-surface">{activity.user}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-on-surface-variant">{activity.action}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-on-surface-variant">{activity.date}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-on-surface-variant">{activity.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
