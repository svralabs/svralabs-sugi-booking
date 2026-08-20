import React from 'react';
import Sidebar from '../components/Sidebar';
import StatsCard from '../components/StatsCard';
import DataTable from '../components/DataTable';
import styles from '../styles/AdminDashboard.module.css';

const AdminDashboard = () => {
  const statsData = [
    {
      icon: 'calendar_month',
      title: 'Total Bookings',
      value: '1,248',
      trend: 'trending_up',
      trendText: '+12% this month',
      color: 'primary',
    },
    {
      icon: 'group',
      title: 'Active Users',
      value: '8,902',
      trend: 'trending_up',
      trendText: '+5% this week',
      color: 'tertiary',
    },
    {
      icon: 'local_offer',
      title: 'Active Promos',
      value: '14',
      trendText: '3 ending soon',
      color: 'secondary',
    },
  ];

  const tableData = [
    { id: 1, date: '2023-05-15', user: 'John Doe', service: 'Haircut', status: 'Completed' },
    { id: 2, date: '2023-05-16', user: 'Jane Smith', service: 'Manicure', status: 'Pending' },
    { id: 3, date: '2023-05-17', user: 'Bob Johnson', service: 'Facial', status: 'Completed' },
    { id: 4, date: '2023-05-18', user: 'Alice Brown', service: 'Massage', status: 'Cancelled' },
    { id: 5, date: '2023-05-19', user: 'Charlie Wilson', service: 'Haircut', status: 'Completed' },
  ];

  const tableColumns = [
    { key: 'id', label: 'ID' },
    { key: 'date', label: 'Date' },
    { key: 'user', label: 'User' },
    { key: 'service', label: 'Service' },
    { key: 'status', label: 'Status' },
  ];

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <div className="ml-72 flex-1 flex flex-col">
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
            {statsData.map((stat, index) => (
              <StatsCard
                key={index}
                icon={stat.icon}
                title={stat.title}
                value={stat.value}
                trend={stat.trend}
                trendText={stat.trendText}
                color={stat.color}
              />
            ))}
          </section>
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
            <DataTable data={tableData} columns={tableColumns} />
          </section>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
