import React from 'react';

export default function ServicesSection() {
  return (
    <section className="py-section-gap" id="tech">
      <div className="flex justify-between items-end mb-16">
        <div>
          <span className="font-code-label text-code-label text-outline uppercase tracking-widest mb-4 block">Archive 02</span>
          <h2 className="font-headline-md text-headline-md text-primary">Technical Expertise</h2>
        </div>
        <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary flex items-center gap-2 transition-colors" href="#">
          View all technologies <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
        </a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
        <div className="liquid-glass rounded-[1.75rem] p-8">
          <div className="flex gap-2 mb-4">
            <span className="px-3 py-1 rounded-full liquid-glass-strong font-code-sm text-code-sm text-primary">Frontend</span>
          </div>
          <h3 className="font-headline-md text-headline-md text-primary mb-2">React.js</h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant">Building dynamic, responsive interfaces with modern React patterns and hooks.</p>
        </div>
        <div className="liquid-glass rounded-[1.75rem] p-8">
          <div className="flex gap-2 mb-4">
            <span className="px-3 py-1 rounded-full liquid-glass-strong font-code-sm text-code-sm text-primary">Backend</span>
          </div>
          <h3 className="font-headline-md text-headline-md text-primary mb-2">Node.js</h3>
          <p className="font-body-sm text-body-sm text-on-surface-variant">Scalable server-side applications with Express and NestJS frameworks.</p>
        </div>
      </div>
    </section>
  );
}
