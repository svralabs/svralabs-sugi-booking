import { useState, useEffect, useRef } from 'react';

export default function StatsSection() {
  const [stats, setStats] = useState([
    { value: 0, target: 120, label: 'Projects Completed' },
    { value: 0, target: 45, label: 'Happy Clients' },
    { value: 0, target: 15, label: 'Awards Won' },
    { value: 0, target: 8, label: 'Years Experience' }
  ]);

  const ref = useRef();
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => {
      if (ref.current) observer.unobserve(ref.current);
    };
  }, []);

  useEffect(() => {
    if (inView) {
      const interval = setInterval(() => {
        setStats(prevStats =>
          prevStats.map(stat => ({
            ...stat,
            value: stat.value < stat.target ? stat.value + 1 : stat.target
          }))
        );
      }, 20);

      return () => clearInterval(interval);
    }
  }, [inView]);

  return (
    <div ref={ref} className="lg:col-span-12 mt-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="rounded-[2rem] bg-white/10 p-6 text-center">
            <div className="text-4xl font-bold text-white">{stat.value}+</div>
            <div className="mt-2 text-sm text-white/60">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
