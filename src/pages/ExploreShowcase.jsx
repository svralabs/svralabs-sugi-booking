import React from 'react';
import Card from '../components/Card';

const projects = [
  {
    id: 1,
    title: 'Nextlevel Dashboard',
    description: 'A comprehensive dashboard solution for modern web applications.',
    image: '/assets/dashboard.png',
    tags: ['React', 'TypeScript', 'Dashboard']
  },
  {
    id: 2,
    title: 'E-commerce Platform',
    description: 'Complete online store with payment integration and analytics.',
    image: '/assets/ecommerce.png',
    tags: ['React', 'Node.js', 'E-commerce']
  },
  {
    id: 3,
    title: 'Portfolio Website',
    description: 'Showcase your work with this sleek, responsive portfolio template.',
    image: '/assets/portfolio.png',
    tags: ['React', 'Portfolio', 'Web Design']
  },
  {
    id: 4,
    title: 'Task Management App',
    description: 'Organize your workflow with this intuitive task management tool.',
    image: '/assets/tasks.png',
    tags: ['React', 'Productivity', 'Management']
  },
  {
    id: 5,
    title: 'Weather Dashboard',
    description: 'Check real-time weather data with this interactive dashboard.',
    image: '/assets/weather.png',
    tags: ['React', 'API', 'Weather']
  },
  {
    id: 6,
    title: 'Music Player',
    description: 'Stream your favorite tunes with this modern music player.',
    image: '/assets/music.png',
    tags: ['React', 'Audio', 'Player']
  }
];

export default function ExploreShowcase() {
  return (
    <section className="relative w-full min-h-[75vh] md:min-h-screen bg-paper text-paper-ink flex flex-col items-center pt-24 md:pt-32 pb-0 z-20 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px]" id="explore">
      <div className="w-full flex flex-col items-center max-w-7xl mx-auto">
        <p className="text-[10px] md:text-[11px] tracking-[0.2em] mb-12" data-reveal="" data-y="20">
          <span className="text-paper-ink/50">[ 02 ]</span> <span className="text-paper-ink font-bold uppercase">What I Do</span>
        </p>
        <h2 className="px-6 text-center text-[2.2rem] md:text-[3.5rem] lg:text-[4.2rem] leading-[1.1] font-medium tracking-tight text-paper-ink max-w-[1000px]" data-reveal="" data-y="40">
          Turning bold ideas into fast, accessible web<br className="hidden md:block"/> interfaces that refuse to blend in.
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 mb-10 md:mb-24 px-6" data-reveal="" data-y="60">
          {projects.map(project => (
            <Card
              key={project.id}
              title={project.title}
              description={project.description}
              image={project.image}
              tags={project.tags}
            />
          ))}
        </div>

        <div className="min-h-[60px] md:min-h-[120px]"></div>
      </div>

      <footer className="hidden md:flex absolute bottom-0 inset-x-0 justify-between px-8 md:px-16 pb-8 md:pb-12 pointer-events-none text-[10px] tracking-widest uppercase text-paper-ink/50 font-medium">
        <span>We don't just write code.</span>
        <span>Sugidev © 2026</span>
      </footer>
    </section>
  );
}
