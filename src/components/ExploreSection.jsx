import React from 'react';

export default function ExploreSection() {
  const projects = [
    {
      id: 1,
      title: 'The future of wealth management.',
      category: 'Aster',
      type: 'Fintech',
      description: 'Full-stack development and system architecture for a premium asset tracking platform.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAhKJ8GA6gUPX9De3pf9JGRq3MouDNMzRHH_eBp6X73ivb01-_G1c1XFFOfXmDqMimh5m2J4uObL5DnSn09dEQxaeyG8MqnWjhhCPGRQP4llhKDFvXWJzOaAkr63TXf-RTHWnHyrzCC3Sw4FEK_TK3L4Lax1gMtMOKby14aSi1smY_GAZ-uEIbmIJVn-CTPEyrwfLifMQjjISpTexS9h5MgTMdsPwM1cIkmqjUcgp09mVx72ix60LWn',
    },
    {
      id: 2,
      title: 'Brutalist Tokyo',
      category: 'Kettle',
      type: 'E-commerce',
      description: 'Minimalist architectural shot of a brutalist concrete building in Tokyo.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDXvvN6jtzliRL1g2pehGK-rzIBEisWSvyiPD1x_J4-As87fmXsrXlWn2gj34HEWW9tElDfW1Y5DTtDf3yRrZd8KuP67iVgYGtUUvrhxJpjKQMm-qBXVo_ruIFVpYxj1MQTMv4BAHIkEW3xZj11S8KHOY-8e6ddVIKLL0ia1GPXh0-NvtJ9CvEDfgfSNcwu7VuCxsQtlUinEpdfvKnjudtMKMQjEwm6wECLbERfB5uPopS4YqMcB-QW',
    },
  ];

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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
        {projects.map((project) => (
          <div key={project.id} className="group relative liquid-glass rounded-[1.75rem] overflow-hidden flex flex-col aspect-[4/5] md:aspect-auto">
            <div className="h-[400px] w-full overflow-hidden">
              <img className="w-full h-full object-cover monochrome-img" alt={project.title} src={project.image} />
            </div>
            <div className="p-8 flex flex-col justify-between flex-grow">
              <div>
                <div className="flex gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full liquid-glass-strong font-code-sm text-code-sm text-primary">{project.category}</span>
                  <span className="px-3 py-1 rounded-full bg-white/5 font-code-sm text-code-sm text-outline">{project.type}</span>
                </div>
                <h3 className="font-headline-md text-headline-md text-primary mb-2">{project.title}</h3>
              </div>
              <p className="font-body-sm text-body-sm text-on-surface-variant">{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
