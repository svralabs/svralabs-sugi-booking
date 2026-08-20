import React from 'react';

const StatsCard = ({ icon, title, value, trend, trendText, color }) => {
  const colorClasses = {
    primary: 'text-primary bg-primary-container/20',
    tertiary: 'text-tertiary bg-tertiary-container/20',
    secondary: 'text-secondary bg-surface-dim/40',
  };

  return (
    <div className="bg-surface-container-lowest rounded-xl p-8 shadow-[0_8px_24px_rgba(85,99,71,0.04)] relative overflow-hidden group">
      <div className={`absolute top-0 right-0 w-32 h-32 ${colorClasses[color]} rounded-full blur-2xl -mr-16 -mt-16 transition-transform group-hover:scale-110`}></div>
      <span className={`material-symbols-outlined ${colorClasses[color]} mb-4 text-3xl`} style={{ fontVariationSettings: "'FILL' 1" }}>
        {icon}
      </span>
      <h3 className="font-headline text-on-surface-variant text-sm font-semibold tracking-wider uppercase mb-1">{title}</h3>
      <div className="font-headline text-4xl font-bold text-on-surface">{value}</div>
      <div className="mt-4 flex items-center text-sm font-body text-primary">
        {trend && <span className="material-symbols-outlined text-sm mr-1">{trend}</span>}
        <span>{trendText}</span>
      </div>
    </div>
  );
};

export default StatsCard;
