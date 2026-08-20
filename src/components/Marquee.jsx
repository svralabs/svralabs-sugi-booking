import styles from '../styles/LandingPage.module.css';

const Marquee = () => {
  const items = [
    { text: 'UI/UX Design', icon: 'design_services' },
    { text: 'Frontend Development', icon: 'code' },
    { text: 'Backend Architecture', icon: 'architecture' },
    { text: 'System Design', icon: 'settings_system_daydream' },
    { text: 'Performance Optimization', icon: 'speed' },
  ];

  return (
    <div className="py-8 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {items.map((item, index) => (
          <div key={index} className="flex items-center mx-8">
            <span className="material-symbols-outlined text-primary mr-2">{item.icon}</span>
            <span className="font-code-label text-code-label text-outline uppercase">{item.text}</span>
          </div>
        ))}
        {items.map((item, index) => (
          <div key={`duplicate-${index}`} className="flex items-center mx-8">
            <span className="material-symbols-outlined text-primary mr-2">{item.icon}</span>
            <span className="font-code-label text-code-label text-outline uppercase">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;
