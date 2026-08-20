import { Link } from 'react-router-dom';

export default function LandingPage() {
  const projects = [
    {
      id: 1,
      title: 'The future of wealth management.',
      category: 'Fintech',
      description: 'Full-stack development and system architecture for a premium asset tracking platform.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAhKJ8GA6gUPX9De3pf9JGRq3MouDNMzRHH_eBp6X73ivb01-_G1c1XFFOfXmDqMimh5m2J4uObL5DnSn09dEQxaeyG8MqnWjhhCPGRQP4llhKDFvXWJzOaAkr63TXf-RTHWnHyrzCC3Sw4FEK_TK3L4Lax1gMtMOKby14aSi1smY_GAZ-uEIbmIJVn-CTPEyrwfLifMQjjISpTexS9h5MgTMdsPwM1cIkmqjUcgp09mVx72ix60LWn',
      tags: ['Aster']
    },
    {
      id: 2,
      title: 'Brutalist Tokyo',
      category: 'Architecture',
      description: 'Minimalist architectural shot of a brutalist concrete building in Tokyo.',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDXvvN6jtzliRL1g2pehGK-rzIBEisWSvyiPD1x_J4-As87fmXsrXlWn2gj34HEWW9tElDfW1Y5DTtDf3yRrZd8KuP67iVgYGtUUvrhxJpjKQMm-qBXVo_ruIFVpYxj1MQTMv4BAHIkEW3xZj11S8KHOY-8e6ddVIKLL0ia1GPXh0-NvtJ9CvEDfgfSNcwu7VuCxsQtlUinEpdfvKnjudtMKMQjEwm6wECLbERfB5uPopS4YqMcB-QW',
      tags: ['Kettle']
    }
  ];

  return (
    <div className="relative min-h-screen">
      <div className="ambient-drift"></div>
      <div className="fixed inset-0 pointer-events-none mesh-gradient"></div>

      <header className="fixed top-6 left-1/2 -translate-x-1/2 w-fit rounded-full backdrop-blur-xl bg-white/5 border border-white/15 flex items-center gap-8 px-6 py-3 z-50">
        <div className="font-code-label text-code-label font-bold tracking-tighter text-primary">SUGI</div>
        <nav className="hidden md:flex items-center gap-8">
          <Link to="#work" className="font-body-sm text-body-sm text-primary font-bold transition-all duration-300 hover:bg-white/10 px-3 py-1 rounded-full">Work</Link>
          <Link to="#tech" className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors hover:bg-white/10 px-3 py-1 rounded-full">Tech</Link>
          <Link to="#lab" className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors hover:bg-white/10 px-3 py-1 rounded-full">Lab</Link>
          <Link to="#about" className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors hover:bg-white/10 px-3 py-1 rounded-full">About</Link>
        </nav>
        <button className="font-body-sm text-body-sm px-4 py-1.5 rounded-full bg-primary text-on-primary font-medium active:scale-95 transition-transform">Get in touch</button>
      </header>

      <main className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <section className="min-h-screen flex flex-col items-center justify-center pt-32 text-center">
          <div className="mb-6 py-1 px-3 rounded-full border border-white/10 bg-white/5 inline-block">
            <span className="font-code-sm text-code-sm uppercase tracking-widest text-outline">Available for Select Engagements</span>
          </div>
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg mb-8 max-w-4xl mx-auto">
            Design-minded <br/>
            <span className="text-on-surface-variant">engineer.</span>
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto mb-12">
            Specializing in high-performance digital interfaces that bridge the gap between human intuition and technical excellence.
          </p>
          <div className="flex gap-4">
            <Link to="#work" className="px-8 py-4 rounded-full bg-primary text-on-primary font-medium hover:opacity-90 transition-opacity">View Portfolio</Link>
            <Link to="#about" className="px-8 py-4 rounded-full liquid-glass text-primary font-medium hover:bg-white/10 transition-all">My Philosophy</Link>
          </div>

          <div className="mt-24 w-full max-w-4xl grid grid-cols-2 md:grid-cols-3 gap-8 py-10 liquid-glass rounded-[1.75rem]">
            <div className="flex flex-col items-center">
              <span className="font-code-label text-code-label text-outline uppercase mb-2">Experience</span>
              <span className="font-headline-md text-headline-md text-primary">6+ Years</span>
              <span className="font-code-sm text-code-sm text-on-surface-variant mt-1">Shipping Excellence</span>
            </div>
            <div className="flex flex-col items-center border-x border-white/10">
              <span className="font-code-label text-code-label text-outline uppercase mb-2">Output</span>
              <span className="font-headline-md text-headline-md text-primary">40+ Projects</span>
              <span className="font-code-sm text-code-sm text-on-surface-variant mt-1">Concept to Scale</span>
            </div>
            <div className="flex flex-col items-center col-span-2 md:col-span-1">
              <span className="font-code-label text-code-label text-outline uppercase mb-2">Base</span>
              <span className="font-headline-md text-headline-md text-primary">Tokyo</span>
              <span className="font-code-sm text-code-sm text-on-surface-variant mt-1">GMT+9</span>
            </div>
          </div>
        </section>

        <section className="py-section-gap" id="work">
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="font-code-label text-code-label text-outline uppercase tracking-widest mb-4 block">Archive 01</span>
              <h2 className="font-headline-md text-headline-md text-primary">Selected Work</h2>
            </div>
            <Link to="#" className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary flex items-center gap-2 transition-colors">
              View all projects <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            {projects.map((project) => (
              <div key={project.id} className="group relative liquid-glass rounded-[1.75rem] overflow-hidden flex flex-col aspect-[4/5] md:aspect-auto">
                <div className="h-[400px] w-full overflow-hidden">
                  <img className="w-full h-full object-cover monochrome-img" alt={project.description} src={project.image} />
                </div>
                <div className="p-8 flex flex-col justify-between flex-grow">
                  <div>
                    <div className="flex gap-2 mb-4">
                      {project.tags.map((tag, index) => (
                        <span key={index} className="px-3 py-1 rounded-full liquid-glass-strong font-code-sm text-code-sm text-primary">{tag}</span>
                      ))}
                      <span className="px-3 py-1 rounded-full bg-white/5 font-code-sm text-code-sm text-outline">{project.category}</span>
                    </div>
                    <h3 className="font-headline-md text-headline-md text-primary mb-2">{project.title}</h3>
                  </div>
                  <p className="font-body-sm text-body-sm text-on-surface-variant">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
