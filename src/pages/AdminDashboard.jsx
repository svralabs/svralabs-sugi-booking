import { useState } from 'react';
import { fetchBookings, fetchUsers, fetchServices } from '../mocks/adminApi';
import DataTable from '../components/DataTable';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('bookings');

  const tabs = [
    { id: 'bookings', label: 'Bookings' },
    { id: 'users', label: 'Users' },
    { id: 'services', label: 'Services' },
  ];

  const bookingColumns = [
    { key: 'id', title: 'ID' },
    { key: 'user', title: 'User' },
    { key: 'service', title: 'Service' },
    { key: 'date', title: 'Date' },
    { key: 'time', title: 'Time' },
    { key: 'status', title: 'Status' },
  ];

  const userColumns = [
    { key: 'id', title: 'ID' },
    { key: 'name', title: 'Name' },
    { key: 'email', title: 'Email' },
    { key: 'phone', title: 'Phone' },
    { key: 'status', title: 'Status' },
  ];

  const serviceColumns = [
    { key: 'id', title: 'ID' },
    { key: 'name', title: 'Name' },
    { key: 'duration', title: 'Duration' },
    { key: 'price', title: 'Price' },
    { key: 'status', title: 'Status' },
  ];

  return (
    <div className="flex h-screen bg-surface">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 hidden md:flex flex-col h-screen w-64 border-r border-outline-variant/20 bg-surface z-50 py-4">
        <div className="px-6 mb-10">
          <h1 className="font-h1 text-h1 text-on-surface tracking-tighter">Sugi Booking</h1>
          <p className="font-caption text-caption text-tertiary uppercase mt-1">Admin Dashboard</p>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-4 px-4 py-3 w-full text-left ${
                activeTab === tab.id
                  ? 'text-ember font-bold border-r-2 border-ember bg-surface-container-high/40'
                  : 'text-tertiary hover:bg-surface-container-high hover:text-on-surface'
              } transition-all duration-300 ease-in-out font-nav-link text-nav-link`}
            >
              <span className="material-symbols-outlined">
                {tab.id === 'bookings' && 'calendar_month'}
                {tab.id === 'users' && 'group'}
                {tab.id === 'services' && 'handyman'}
              </span>
              {tab.label}
            </button>
          ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="md:ml-64 min-h-screen flex flex-col w-full">
        {/* Top Navigation */}
        <header className="flex justify-between items-center w-full px-6 md:px-8 h-16 sticky top-0 z-40 bg-surface/80 backdrop-blur-md border-b border-outline-variant/10">
          <div className="flex items-center gap-8 flex-1">
            <span className="font-h1 text-h1-mobile md:text-h1 text-on-surface whitespace-nowrap">
              {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button className="relative text-tertiary hover:text-ember transition-colors active:scale-90">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-0 right-0 w-2 h-2 bg-ember rounded-full"></span>
            </button>
            <div className="w-10 h-10 rounded-full border border-outline-variant/30 overflow-hidden cursor-pointer hover:border-ember transition-colors">
              <img
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCclfEpe9NtdHADfLOppWqgvQ9APUVwgIOrN8ccCE2IS-VbTijut93014aoXYK4F34PszGTlJHO2zvkWJsGMWjyapkoQ_v_svcywa8jkX43AzQTEoYnMonKv5Sm2kJB9LbHLqiV0_CY650OZmBzQhkw6Ny5RvH1W_LdcgOdmp6i3iVWS6Hu9oMzdFh-PfKTMMpAJRR2fuJ4S7P1pF1tLpm4OXxpd4plaqTnnGELfPJpdlvBlp7cm2q6"
                alt="Admin Avatar"
              />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 p-6 md:p-8 max-w-container-max mx-auto w-full">
          <div className="bg-surface-container-low rounded-lg p-6 shadow-sm">
            {activeTab === 'bookings' && (
              <DataTable fetchData={fetchBookings} columns={bookingColumns} />
            )}
            {activeTab === 'users' && (
              <DataTable fetchData={fetchUsers} columns={userColumns} />
            )}
            {activeTab === 'services' && (
              <DataTable fetchData={fetchServices} columns={serviceColumns} />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
