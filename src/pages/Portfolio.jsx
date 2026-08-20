import React from 'react';
import WorkGrid from '../components/WorkGrid';
import FilterButtons from '../components/FilterButtons';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = React.useState('all');

  const workItems = [
    {
      id: 1,
      title: 'Aster',
      description: 'Design system & component library',
      category: 'design',
      image: '/portfolio/aster.jpg',
    },
    {
      id: 2,
      title: 'Sugi.dev',
      description: 'Personal portfolio website',
      category: 'development',
      image: '/portfolio/sugi-dev.jpg',
    },
    {
      id: 3,
      title: 'Liquid UI',
      description: 'Interactive design system',
      category: 'design',
      image: '/portfolio/liquid-ui.jpg',
    },
    {
      id: 4,
      title: 'DataFlow',
      description: 'Data visualization platform',
      category: 'development',
      image: '/portfolio/dataflow.jpg',
    },
    {
      id: 5,
      title: 'Neon',
      description: 'UI component library',
      category: 'design',
      image: '/portfolio/neon.jpg',
    },
    {
      id: 6,
      title: 'Pixel',
      description: 'Design toolkit',
      category: 'development',
      image: '/portfolio/pixel.jpg',
    },
  ];

  const filteredItems = activeFilter === 'all'
    ? workItems
    : workItems.filter(item => item.category === activeFilter);

  return (
    <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl flex-col px-5 py-6 lg:px-8 lg:py-8">
      <div className="liquid-glass rounded-[1.75rem] p-6 md:col-span-2 lg:col-span-2 lg:col-start-1 lg:row-start-3" id="work">
        <div className="glass-content">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-white/70">folder</span>
              <p className="font-mono text-xs uppercase tracking-widest text-white/60">Selected work</p>
            </div>
            <FilterButtons
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
            />
          </div>
          <WorkGrid items={filteredItems} />
        </div>
      </div>
    </div>
  );
}
