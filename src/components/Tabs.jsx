import { useState } from 'react';

export default function Tabs({ tabs }) {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="flex flex-col gap-0 max-w-5xl mx-auto">
      {tabs.map((tab, index) => (
        <div
          key={index}
          className={`group flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-12 py-10 border-t border-mist/10 ${index === tabs.length - 1 ? 'border-b' : ''}`}
        >
          <span className="font-display-hero-mobile md:font-display-hero text-display-hero-mobile md:text-display-hero text-mist/10 group-hover:text-ember transition-colors duration-500 leading-none">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div className="flex-1">
            <h3 className="font-h1 text-h1 uppercase text-mist mb-2 md:mb-4 group-hover:translate-x-2 transition-transform duration-300">
              {tab.title}
            </h3>
            <p className="font-body-lg text-body-lg text-mist/60 max-w-2xl">
              {tab.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
