import React from 'react';

export default function FilterButtons({ activeFilter, onFilterChange }) {
  const filters = [
    { id: 'all', label: 'All' },
    { id: 'design', label: 'Design' },
    { id: 'development', label: 'Development' },
  ];

  return (
    <div className="flex gap-2">
      {filters.map((filter) => (
        <button
          key={filter.id}
          onClick={() => onFilterChange(filter.id)}
          className={`rounded-full px-3 py-1 text-sm transition-colors ${
            activeFilter === filter.id
              ? 'bg-white/15 text-white'
              : 'text-white/50 hover:text-white'
          }`}
        >
          {filter.label}
        </button>
      ))}
    </div>
  );
}
