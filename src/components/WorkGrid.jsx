import React from 'react';

export default function WorkGrid({ items }) {
  return (
    <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <div key={item.id} className="liquid-glass relative overflow-hidden rounded-[1.75rem]">
          <img
            src={item.image}
            alt={item.title}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ filter: 'grayscale(1) contrast(1.05) brightness(0.7)' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"></div>
          <div className="glass-content absolute inset-0 flex flex-col justify-end p-6">
            <p className="text-lg font-medium text-white">{item.title}</p>
            <p className="mt-1 text-xs text-white/50">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
