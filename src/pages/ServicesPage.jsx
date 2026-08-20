import ServiceCard from '../components/ServiceCard';

const services = [
  {
    number: '01',
    icon: 'boxes',
    title: 'Product engineering',
    description: 'Full-stack web apps built end to end, from data model to pixel.',
  },
  {
    number: '02',
    icon: 'component',
    title: 'Design systems',
    description: 'Component libraries and tokens teams actually keep using.',
  },
  {
    number: '03',
    icon: 'gauge',
    title: 'Performance audits',
    description: 'Find what\'s slow, fix it, and prove the win with numbers.',
  },
  {
    number: '04',
    icon: 'zap',
    title: 'Prototyping',
    description: 'Validate ideas fast with real, interactive code — not slides.',
  },
];

export default function ServicesPage() {
  return (
    <div className="relative z-10 mx-auto w-full max-w-6xl px-5 py-6 lg:px-8 lg:py-8">
      <main className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/50">What I do</p>
          <h1 className="mt-5 text-4xl leading-tight tracking-[-0.03em] text-white lg:text-5xl">Services built around <span className="font-mono italic text-white/70">shipping.</span></h1>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">Focused engagements, clear scope, and code your team can maintain long after I'm gone.</p>
        </div>
        <div className="flex flex-col gap-4 lg:col-span-8">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              number={service.number}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </main>
      <p className="mt-10 text-center font-mono text-[11px] text-white/40">© 2026 sugi.dev — built at 60fps.</p>
    </div>
  );
}
