import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import TeamGrid from '../components/TeamGrid';
import StatsSection from '../components/StatsSection';

export default function About() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-black">
      {/* Background */}
      <div className="fixed inset-0 z-0 bg-black">
        <img
          alt=""
          className="h-full w-full object-cover"
          src="https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 py-6 lg:px-8 lg:py-8">
        {/* Navigation */}
        <nav className="flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/10">
              <span className="font-mono text-sm font-bold tracking-tighter text-white">s/</span>
            </span>
            <span className="font-mono text-lg font-medium tracking-tight text-white">
              sugi<span className="text-white/50">.dev</span>
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-1 rounded-full bg-white/10 px-2 py-1.5 sm:flex">
              <span className="flex items-center gap-1">
                <Link to="/" className="rounded-full px-3 py-1 text-sm text-white/70 transition-colors hover:text-white">
                  Home
                </Link>
                <Link to="/services" className="rounded-full px-3 py-1 text-sm text-white/70 transition-colors hover:text-white">
                  Services
                </Link>
                <Link to="/work" className="rounded-full px-3 py-1 text-sm text-white/70 transition-colors hover:text-white">
                  Work
                </Link>
                <Link to="/about" className="rounded-full px-3 py-1 text-sm text-white transition-colors hover:text-white">
                  About
                </Link>
              </span>
            </div>
            <Link
              to="/contact"
              className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-white transition-transform hover:scale-105 active:scale-95"
            >
              <Mail className="h-4 w-4" />
              Get in touch
            </Link>
          </div>
        </nav>

        {/* Main Content */}
        <main className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Image Column */}
          <div className="relative overflow-hidden rounded-[2rem] bg-white/10 lg:col-span-5 lg:row-span-2 min-h-[320px]">
            <img
              alt="Workspace"
              className="absolute inset-0 h-full w-full object-cover"
              src="https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"></div>
            <div className="absolute inset-0 flex flex-col justify-end p-7">
              <p className="font-mono text-xs uppercase tracking-widest text-white/60">Based in</p>
              <p className="mt-1 text-2xl font-medium text-white">Tokyo, Japan</p>
              <p className="mt-1 text-xs text-white/50">Working across timezones</p>
            </div>
          </div>

          {/* About Column */}
          <div className="rounded-[2rem] bg-white/10 p-8 lg:col-span-7">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/50">About</p>
              <h1 className="mt-4 text-3xl leading-snug tracking-[-0.03em] text-white lg:text-4xl">
                I build software that feels <span className="font-mono italic text-white/70">calm and quick.</span>
              </h1>
              <p className="mt-5 text-sm leading-relaxed text-white/60">
                I've spent the last six years shipping products across startups and studios — equally at home in a design file and a terminal. I care about the details users never notice: the frame that never drops, the state that never gets stuck, the API that just makes sense.
              </p>
              {/* Skills Tags */}
              <div className="mt-6 flex flex-wrap gap-2">
                {['TypeScript', 'React', 'Node', 'Go', 'Rust', 'Postgres', 'Palette'].map((skill) => (
                  <span key={skill} className="rounded-full bg-white/10 px-2.5 py-1 font-mono text-[11px] text-white/80">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Timeline Column */}
          <div className="rounded-[2rem] bg-white/10 p-8 lg:col-span-7">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-white/60">Timeline</p>
              <div className="mt-5 flex flex-col divide-y divide-white/10">
                {[
                  { year: '2026', text: 'Independent — product & platform engineering' },
                  { year: '2023', text: 'Senior engineer, realtime collaboration team' },
                  { year: '2020', text: 'Frontend engineer, design systems' },
                  { year: '2018', text: 'First commit, first startup' }
                ].map((item) => (
                  <div key={item.year} className="flex items-baseline gap-5 py-3">
                    <span className="font-mono text-sm text-white/40">{item.year}</span>
                    <span className="text-sm text-white/85">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <StatsSection />

          {/* Team Grid */}
          <TeamGrid />
        </main>

        {/* Footer */}
        <p className="mt-10 text-center font-mono text-[11px] text-white/40">© 2026 sugi.dev — built at 60fps.</p>
      </div>
    </div>
  );
}
