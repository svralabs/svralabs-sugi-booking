import Tabs from '../components/Tabs';

const services = [
  {
    title: 'Frontend Development',
    description: 'Building production-grade interfaces with React, Next.js and TypeScript — component-driven, type-safe and maintainable at scale.'
  },
  {
    title: 'UI Engineering',
    description: 'Translating designs into pixel-perfect, responsive layouts with clean, semantic and accessible markup that holds up everywhere.'
  },
  {
    title: 'Performance',
    description: 'Optimizing load times, rendering and Core Web Vitals so every page feels instant and every interaction stays smooth.'
  },
  {
    title: 'Design Systems',
    description: 'Crafting scalable component libraries and design tokens that keep products consistent and teams shipping faster.'
  },
  {
    title: 'Motion & Interaction',
    description: 'Adding purposeful animation and micro-interactions with Framer Motion to bring interfaces to life without hurting performance.'
  }
];

const projects = [
  {
    title: 'Nextlevel Dashboard',
    year: '2025',
    tags: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    description: 'A comprehensive dashboard application built with modern web technologies to provide real-time data visualization and analytics.'
  },
  {
    title: 'EcoMarket',
    year: '2024',
    tags: ['React', 'Node.js', 'MongoDB', 'Express', 'Stripe'],
    description: 'An e-commerce platform focused on sustainable products with secure payment processing and user-friendly interface.'
  }
];

export default function ServicesProjects() {
  return (
    <main className="pt-32 pb-section-gap-lg max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
      <section className="mb-section-gap-sm md:mb-section-gap-lg">
        <div className="flex flex-col items-center justify-center text-center mb-16 md:mb-24">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-2 h-2 rounded-full bg-ember shadow-[0_0_15px_rgba(255,90,31,0.55)]"></span>
            <span className="font-overline text-overline uppercase text-mist/60">What I do</span>
          </div>
          <h1 className="font-display-hero-mobile md:font-display-hero text-display-hero-mobile md:text-display-hero uppercase tracking-tighter text-mist">SERVICES</h1>
        </div>
        <Tabs tabs={services} />
      </section>

      <section className="mt-section-gap-lg">
        <div className="flex flex-col items-center justify-center text-center mb-16 md:mb-24">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-2 h-2 rounded-full bg-ember shadow-[0_0_15px_rgba(255,90,31,0.55)]"></span>
            <span className="font-overline text-overline uppercase text-mist/60">Selected work</span>
          </div>
          <h2 className="font-display-hero-mobile md:font-display-hero text-display-hero-mobile md:text-display-hero uppercase tracking-tighter">PROJECTS</h2>
        </div>
        <div className="flex flex-col gap-32">
          {projects.map((project, index) => (
            <div
              key={index}
              className="sticky top-32 flex flex-col xl:flex-row gap-8 bg-ink-soft rounded-xl p-8 border border-mist/10 shadow-[0_0_40px_rgba(0,0,0,0.5)] origin-top"
              style={{ transform: 'scale(0.95)' }}
            >
              <div className="flex flex-col gap-6 xl:w-1/3">
                <span className="font-display-hero-mobile text-display-hero-mobile text-mist/20 leading-none">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <span className="font-overline text-overline text-ember uppercase tracking-widest block mb-2">
                    Client · {project.year}
                  </span>
                  <h3 className="font-h1 text-h1 uppercase text-mist">{project.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-4 py-1 rounded-full border border-mist/15 font-caption text-caption uppercase text-mist/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
