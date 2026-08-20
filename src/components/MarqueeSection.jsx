import React from 'react';

export default function MarqueeSection() {
  return (
    <section className="py-section-gap" id="work">
      <div className="flex justify-between items-end mb-16">
        <div>
          <span className="font-code-label text-code-label text-outline uppercase tracking-widest mb-4 block">Archive 01</span>
          <h2 className="font-headline-md text-headline-md text-primary">Selected Work</h2>
        </div>
        <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary flex items-center gap-2 transition-colors" href="#">
          View all projects <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
        </a>
      </div>
    </section>
  );
}
