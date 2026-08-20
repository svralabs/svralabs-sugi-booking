import { useState, useEffect } from 'react';

export default function TeamGrid() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const teamMembers = [
    { name: 'Alex Johnson', role: 'Lead Developer', image: 'https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg' },
    { name: 'Sarah Williams', role: 'UX Designer', image: 'https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg' },
    { name: 'Michael Brown', role: 'Product Manager', image: 'https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg' },
    { name: 'Emily Davis', role: 'Backend Engineer', image: 'https://www.gstatic.com/labs-code/stitch/stitch-placeholder-300x300.svg' }
  ];

  return (
    <div className="lg:col-span-12 mt-10">
      <h2 className="text-2xl font-medium text-white mb-6">Our Team</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {teamMembers.map((member, index) => (
          <div key={index} className="rounded-[2rem] bg-white/10 overflow-hidden">
            <img
              src={member.image}
              alt={member.name}
              className="w-full h-64 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-medium text-white">{member.name}</h3>
              <p className="text-sm text-white/60">{member.role}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
