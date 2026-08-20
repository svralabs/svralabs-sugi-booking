export default function ActionButton({ icon, onClick, variant = 'default' }) {
  const variants = {
    default: 'text-on-surface-variant hover:text-primary',
    danger: 'text-error hover:text-error-container',
    success: 'text-success hover:text-success-container'
  };

  return (
    <button
      className={`p-2 ${variants[variant]} transition-colors rounded-full hover:bg-surface-container-high`}
      onClick={onClick}
    >
      <span className="material-symbols-outlined">{icon}</span>
    </button>
  );
}
