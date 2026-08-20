import React from 'react';

const Sidebar = () => {
  const navItems = [
    { icon: 'dashboard', label: 'Dashboard', active: true },
    { icon: 'calendar_today', label: 'Bookings' },
    { icon: 'local_offer', label: 'Promos' },
    { icon: 'concierge', label: 'Services' },
    { icon: 'group', label: 'Users' },
    { icon: 'settings', label: 'Settings', bottom: true },
  ];

  return (
    <nav className="h-screen w-72 flex flex-col fixed left-0 top-0 border-r-0 bg-[#f6f3f2] dark:bg-[#1b1c1c] z-20 font-['Plus_Jakarta_Sans'] font-medium text-sm">
      <div className="px-8 py-8 flex flex-col gap-2">
        <span className="text-lg font-bold text-[#556347]">Sugi Admin</span>
        <span className="text-on-surface-variant text-xs">Editorial Control</span>
      </div>
      <div className="flex flex-col gap-y-2 py-4 h-full overflow-y-auto">
        {navItems.map((item, index) => (
          <a
            key={index}
            className={`${
              item.active
                ? 'bg-[#C9D9B6] text-[#556347]'
                : 'text-[#454840] dark:text-[#c5c8ba]'
            } ${
              item.bottom ? 'mt-auto' : ''
            } mx-4 px-6 py-3 hover:bg-[#f6f3f2] dark:hover:bg-[#252724] rounded-full transition-all flex items-center gap-3`}
            href="#"
          >
            <span className="material-symbols-outlined" style={item.active ? { fontVariationSettings: "'FILL' 1" } : {}}>
              {item.icon}
            </span>
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Sidebar;
