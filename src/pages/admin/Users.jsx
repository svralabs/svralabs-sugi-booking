import React from 'react';

const users = [
  {
    id: 1,
    name: 'Eleanor Astor',
    email: 'eleanor@sugibooking.com',
    role: 'Administrator',
    joined: 'Oct 12, 2023',
    lastActive: '2 hours ago',
    initials: 'EA',
  },
  {
    id: 2,
    name: 'Marcus Aurelius',
    email: 'marcus@sugibooking.com',
    role: 'Member',
    joined: 'Sep 28, 2023',
    lastActive: '1 day ago',
    initials: 'MA',
  },
  {
    id: 3,
    name: 'Cleopatra VII',
    email: 'cleo@sugibooking.com',
    role: 'Member',
    joined: 'Aug 15, 2023',
    lastActive: '3 days ago',
    initials: 'CV',
  },
  {
    id: 4,
    name: 'Genghis Khan',
    email: 'genghis@sugibooking.com',
    role: 'Member',
    joined: 'Jul 30, 2023',
    lastActive: '1 week ago',
    initials: 'GK',
  },
  {
    id: 5,
    name: 'Joan of Arc',
    email: 'joan@sugibooking.com',
    role: 'Member',
    joined: 'Jun 18, 2023',
    lastActive: '2 weeks ago',
    initials: 'JA',
  },
];

export default function Users() {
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
        <div className="bg-surface-container-lowest rounded-2xl shadow-[0_30px_60px_rgba(85,99,71,0.03)] overflow-hidden">
          <div className="grid grid-cols-12 gap-6 p-6 bg-surface-container-low/40 border-b-0 text-xs font-semibold text-on-surface-variant uppercase tracking-widest font-label">
            <div className="col-span-4 pl-4">Member Profile</div>
            <div className="col-span-2">Role</div>
            <div className="col-span-2">Joined</div>
            <div className="col-span-2">Last Active</div>
            <div className="col-span-2 text-right pr-4">Actions</div>
          </div>
          <div className="flex flex-col">
            {users.map((user) => (
              <div key={user.id} className="grid grid-cols-12 gap-6 p-6 items-center hover:bg-surface-container-low/50 transition-colors duration-300 group">
                <div className="col-span-4 pl-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary-container text-primary flex items-center justify-center font-bold text-lg font-headline shadow-inner">
                    {user.initials}
                  </div>
                  <div>
                    <div className="font-semibold text-on-surface text-base font-headline">{user.name}</div>
                    <div className="text-sm text-on-surface-variant font-body">{user.email}</div>
                  </div>
                </div>
                <div className="col-span-2">
                  <span className={`inline-flex items-center px-3 py-1 rounded-sm ${user.role === 'Administrator' ? 'bg-tertiary-container text-on-tertiary-container' : 'bg-surface-container-high text-on-surface'} text-xs font-semibold tracking-wide font-label uppercase`}>
                    {user.role}
                  </span>
                </div>
                <div className="col-span-2 text-sm text-on-surface-variant font-body">{user.joined}</div>
                <div className="col-span-2 text-sm text-on-surface-variant font-body">{user.lastActive}</div>
                <div className="col-span-2 flex justify-end gap-2 pr-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button className="p-2 text-on-surface-variant hover:text-primary transition-colors rounded-full hover:bg-surface-container-high">
                    <span className="material-symbols-outlined">edit</span>
                  </button>
                  <button className="p-2 text-on-surface-variant hover:text-error transition-colors rounded-full hover:bg-error-container">
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
