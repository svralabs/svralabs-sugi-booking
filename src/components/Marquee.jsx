import { useEffect, useRef } from 'react';

const LOGOS = [
  'react', 'typescript', 'javascript', 'nextdotjs', 'tailwindcss',
  'vuedotjs', 'nodedotjs', 'graphql', 'redux', 'vite', 'sass',
  'html5', 'css3', 'figma', 'git', 'storybook', 'jest', 'framer',
  'vercel', 'webpack', 'reactrouter'
];

const brand = (slug, color = 'd7e2ea') =>
  `https://cdn.simpleicons.org/${slug}/${color}`;

const tile = (src) => (
  <div
    key={src}
    className="shrink-0 flex items-center justify-center rounded-2xl border border-mist/10 bg-ink-soft transition-colors hover:border-ember/50 hover:bg-ember/10"
    style={{ width: '200px', height: '120px' }}
  >
    <img
      src={src}
      alt="Tech Logo"
      loading="lazy"
      className="h-10 w-10 md:h-14 md:w-14 object-contain opacity-70 hover:opacity-100 transition-opacity"
    />
  </div>
);

export default function Marquee() {
  const row1Ref = useRef(null);
  const row2Ref = useRef(null);

  useEffect(() => {
    const row1 = [...LOGOS.slice(0, 11), ...LOGOS.slice(0, 11), ...LOGOS.slice(0, 11)];
    const row2 = [...LOGOS.slice(11), ...LOGOS.slice(11), ...LOGOS.slice(11)];

    const animateRow = (rowRef, direction) => {
      const row = rowRef.current;
      if (!row) return;

      const scrollWidth = row.scrollWidth;
      const clientWidth = row.clientWidth;
      let position = 0;

      const animate = () => {
        position += direction === 'left' ? -1 : 1;
        if (position <= -scrollWidth / 2) position = 0;
        if (position >= 0) position = -scrollWidth / 2;
        row.style.transform = `translateX(${position}px)`;
        requestAnimationFrame(animate);
      };

      animate();

      row.addEventListener('mouseenter', () => {
        cancelAnimationFrame(animate);
      });

      row.addEventListener('mouseleave', () => {
        animate();
      });
    };

    animateRow(row1Ref, 'left');
    animateRow(row2Ref, 'right');
  }, []);

  return (
    <section className="relative z-10 pt-16 sm:pt-24 pb-10 overflow-hidden">
      <div className="flex items-center justify-between gap-4 px-6 md:px-12 mb-10 sm:mb-14">
        <span className="text-mist/50 text-xs sm:text-sm font-medium uppercase tracking-[0.3em]">Tech Stack</span>
        <span className="text-mist/50 text-xs sm:text-sm font-medium uppercase tracking-[0.3em]">Tools & Tech</span>
      </div>
      <div className="edge-fade flex flex-col gap-3 overflow-hidden">
        <div
          ref={row1Ref}
          className="marquee-row anim-left flex gap-3"
          style={{ whiteSpace: 'nowrap' }}
        >
          {[...LOGOS.slice(0, 11), ...LOGOS.slice(0, 11), ...LOGOS.slice(0, 11)].map((logo, index) => (
            tile(brand(logo))
          ))}
        </div>
        <div
          ref={row2Ref}
          className="marquee-row anim-right flex gap-3"
          style={{ whiteSpace: 'nowrap' }}
        >
          {[...LOGOS.slice(11), ...LOGOS.slice(11), ...LOGOS.slice(11)].map((logo, index) => (
            tile(brand(logo))
          ))}
        </div>
      </div>
    </section>
  );
}
