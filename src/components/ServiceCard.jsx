import styles from '../styles/LandingPage.module.css';

const ServiceCard = ({ title, description, icon }) => {
  return (
    <div className="liquid-glass rounded-[1.75rem] p-8 flex flex-col items-center text-center">
      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6">
        <span className="material-symbols-outlined text-primary text-[2rem]">{icon}</span>
      </div>
      <h3 className="font-headline-md text-headline-md text-primary mb-4">{title}</h3>
      <p className="font-body-sm text-body-sm text-on-surface-variant">{description}</p>
    </div>
  );
};

export default ServiceCard;
