import React from 'react'
import AdminShell from '../../components/AdminShell.jsx'

const IMG = {
  elena: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAB7CTu9h4l9Amx2QDrRAyefQiThDlXzo_Y45wi8zEbooR7e3vqUno14GfPl84kxnpH7nUVNda2PxLv74NaIgD6QUxkjwdC8hERpRNN6_Elkt1s2u8EttLmqgOVqHbJ154bM7dkLA-2WK7F8ijEwprmbNnxED3WgvMWwH_7izrICMUaEcIxgzFvnlL2oxMr8ORlqxY9YCIWb-AHa6KMTfn21bDlBmVSmF_OsPdNoxhe5d6239TJGcAuq2W0ta3_lMRHHbs8ixQY_mc',
}

const STATS = [
  { icon: 'calendar_month', cls: 'text-primary', blob: 'bg-primary-container/20', label: 'Total Bookings', value: '1,248', trend: '+12% this month', trendCls: 'text-primary' },
  { icon: 'group', cls: 'text-tertiary', blob: 'bg-tertiary-container/20', label: 'Active Users', value: '8,902', trend: '+5% this week', trendCls: 'text-tertiary' },
  { icon: 'local_offer', cls: 'text-secondary', blob: 'bg-surface-dim/40', label: 'Active Promos', value: '14', trend: '3 ending soon', trendCls: 'text-on-surface-variant' },
]

const ACTIVITY = [
  { abbr: 'JD', abbrCls: 'bg-primary-container text-primary', name: 'Jane Doe', email: 'jane.doe@example.com', service: 'Premium Spa Package', date: 'Oct 24, 2023 - 2:00 PM', status: 'Confirmed', statusCls: 'bg-tertiary-container text-on-tertiary-container' },
  { abbr: 'MS', abbrCls: 'bg-surface-variant text-on-surface-variant', name: 'Michael Smith', email: 'm.smith@example.com', service: 'Standard Room Booking', date: 'Oct 25, 2023 - 11:00 AM', status: 'Pending', statusCls: 'bg-surface-container text-on-surface-variant' },
  { abbr: null, img: IMG.elena, abbrCls: '', name: 'Elena Rodriguez', email: 'elena.r@example.com', service: 'Yoga Retreat Pass', date: 'Oct 26, 2023 - 9:00 AM', status: 'Completed', statusCls: 'bg-primary-container text-on-primary-container' },
]

export default function DataMaster() {
  React.useEffect(() => { document.title = 'Sugi Booking - Data Master' }, [])
  return (
    <AdminShell active="dashboard" headerSearch searchPlaceholder="Search data...">
      <main className="flex-1 p-12 bg-background">
        <header className="mb-16 max-w-4xl">
          <h1 className="font-headline text-5xl font-bold tracking-tight text-on-surface mb-4">Data Master</h1>
          <p className="font-body text-lg text-on-surface-variant">
            Curated overview of system metrics, active reservations, and user engagement across the Sugi platform.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {STATS.map((s) => (
            <div key={s.label} className="bg-surface-container-lowest rounded-xl p-8 shadow-[0_8px_24px_rgba(85,99,71,0.04)] relative overflow-hidden group">
              <div className={`absolute top-0 right-0 w-32 h-32 ${s.blob} rounded-full blur-2xl -mr-16 -mt-16 transition-transform group-hover:scale-110`} />
              <span className={`material-symbols-outlined ${s.cls} mb-4 text-3xl`} style={{ fontVariationSettings: "'FILL' 1" }}>{s.icon}</span>
              <h3 className="font-headline text-on-surface-variant text-sm font-semibold tracking-wider uppercase mb-1">{s.label}</h3>
              <div className="font-headline text-4xl font-bold text-on-surface">{s.value}</div>
              <div className={`mt-4 flex items-center text-sm font-body ${s.trendCls}`}>
                <span className="material-symbols-outlined text-sm mr-1">trending_up</span>
                <span>{s.trend}</span>
              </div>
            </div>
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
          <div className="bg-surface-container-lowest rounded-xl p-8 shadow-[0_8px_24px_rgba(85,99,71,0.04)]">
            <div className="grid grid-cols-12 gap-4 pb-4 font-headline text-xs font-semibold text-on-surface-variant tracking-wider uppercase border-b border-surface-container-low mb-4">
              <div className="col-span-4">User / Client</div>
              <div className="col-span-3">Service</div>
              <div className="col-span-3">Date</div>
              <div className="col-span-2 text-right">Status</div>
            </div>
            <div className="flex flex-col gap-4">
              {ACTIVITY.map((a) => (
                <div key={a.email} className="grid grid-cols-12 gap-4 items-center py-3 px-4 -mx-4 rounded-lg hover:bg-surface-container-high transition-colors group cursor-pointer">
                  <div className="col-span-4 flex items-center gap-4">
                    {a.abbr ? (
                      <div className={`w-10 h-10 rounded-full ${a.abbrCls} flex items-center justify-center font-headline font-bold`}>{a.abbr}</div>
                    ) : (
                      <img alt="Profile" className="w-10 h-10 rounded-full object-cover" src={a.img} />
                    )}
                    <div>
                      <div className="font-headline font-semibold text-on-surface text-sm">{a.name}</div>
                      <div className="font-body text-xs text-on-surface-variant">{a.email}</div>
                    </div>
                  </div>
                  <div className="col-span-3 font-body text-sm text-on-surface">{a.service}</div>
                  <div className="col-span-3 font-body text-sm text-on-surface-variant">{a.date}</div>
                  <div className="col-span-2 flex justify-end">
                    <span className={`${a.statusCls} px-3 py-1 rounded-sm text-xs font-medium font-body`}>{a.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </AdminShell>
  )
}
