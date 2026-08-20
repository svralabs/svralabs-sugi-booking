import { useState } from 'react';
import DataTable from '../../components/DataTable';

export default function UsersManagement() {
  const [users, setUsers] = useState([
    { id: 1, name: 'Eleanor Astor', email: 'eleanor@sugibooking.com', role: 'Administrator', joined: 'Oct 12, 2023', lastActive: '2 hours ago' },
    { id: 2, name: 'Marcus Aurelius', email: 'marcus@sugibooking.com', role: 'Member', joined: 'Sep 28, 2023', lastActive: '1 day ago' },
    { id: 3, name: 'Cleopatra', email: 'cleopatra@sugibooking.com', role: 'Member', joined: 'Aug 15, 2023', lastActive: '3 days ago' }
  ]);

  const columns = [
    { header: 'Member Profile', span: 4, key: 'name', render: (user) => (
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-primary-container text-primary flex items-center justify-center font-bold text-lg font-headline shadow-inner">
          {user.name.split(' ').map(n => n[0]).join('')}
        </div>
        <div>
          <div className="font-semibold text-on-surface text-base font-headline">{user.name}</div>
          <div className="text-sm text-on-surface-variant font-body">{user.email}</div>
        </div>
      </div>
    )},
    { header: 'Role', span: 2, key: 'role', render: (user) => (
      <span className={`inline-flex items-center px-3 py-1 rounded-sm ${user.role === 'Administrator' ? 'bg-tertiary-container text-on-tertiary-container' : 'bg-surface-container text-on-surface'} text-xs font-semibold tracking-wide font-label uppercase`}>
        {user.role}
      </span>
    )},
    { header: 'Joined', span: 2, key: 'joined' },
    { header: 'Last Active', span: 2, key: 'lastActive' },
    { header: 'Actions', span: 2 }
  ];

  const actions = [
    { icon: 'edit', onClick: (user) => console.log('Edit', user) },
    { icon: 'delete', onClick: (user) => console.log('Delete', user), variant: 'danger' }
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
            <h1 className="text-5xl font-extrabold tracking-tight text-on-surface mb-4 font-headline">User Community</h1>
            <p className="text-lg text-on-surface-variant font-body leading-relaxed">Curate and oversee your registered members and administrative team. Maintain the standard of the sanctuary.</p>
          </div>
          <button className="bg-gradient-to-br from-primary to-primary-container text-on-primary rounded-full px-8 py-4 font-semibold hover:scale-[1.02] transition-transform duration-300 shadow-[0_10px_20px_rgba(85,99,71,0.15)] flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">person_add</span>
            Invite User
          </button>
        </div>

        <div className="flex gap-6 mb-12">
          <div className="flex-1 max-w-md bg-surface-container-low rounded-xl px-5 py-4 flex items-center gap-3 focus-within:bg-surface-container-lowest focus-within:ring-1 focus-within:ring-outline-variant/30 transition-all duration-300">
            <span className="material-symbols-outlined text-on-surface-variant">search</span>
            <input className="bg-transparent border-none outline-none w-full text-on-surface placeholder:text-on-surface-variant/60 font-body text-base" placeholder="Search by name or email..." type="text" />
          </div>
          <div className="flex bg-surface-container-low rounded-xl p-1">
            <button className="px-6 py-3 rounded-lg bg-surface-container-lowest text-on-surface font-medium text-sm shadow-sm transition-all">All Users</button>
            <button className="px-6 py-3 rounded-lg text-on-surface-variant hover:text-on-surface font-medium text-sm transition-all">Admins</button>
            <button className="px-6 py-3 rounded-lg text-on-surface-variant hover:text-on-surface font-medium text-sm transition-all">Members</button>
          </div>
        </div>

        <DataTable columns={columns} data={users} actions={actions} />
      </main>
    </div>
  );
}
