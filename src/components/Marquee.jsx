import React from 'react';

export default function Marquee() {
  const items = [
    { id: 1, text: 'React' },
    { id: 2, text: 'Next.js' },
    { id: 3, text: 'Tailwind CSS' },
    { id: 4, text: 'Framer Motion' },
    { id: 5, text: 'Palette' },
    { id: 6, text: 'TypeScript' },
  ];

  return (
    <div className="py-16 overflow-hidden">
      <div className="flex gap-16 animate-marquee whitespace-nowrap">
        {items.map((item) => (
          <span key={item.id} className="font-code-label text-code-label text-outline uppercase tracking-widest">
            {item.text}
          </span>
        ))}
      </div>
    </div>
  );
}
