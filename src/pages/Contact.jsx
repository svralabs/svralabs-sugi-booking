import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    if (!formData.subject) newErrors.subject = 'Subject is required';
    if (!formData.message) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      // ponytail: mock API call, replace with real fetch when backend ready
      await new Promise(resolve => setTimeout(resolve, 1000));
      alert('Form submitted successfully!');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      console.error('Submission error:', error);
      alert('Failed to submit form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="pt-32 pb-section-gap-lg px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
      <header className="mb-section-gap-sm">
        <div className="reveal-up">
          <span className="font-overline text-overline text-ember uppercase mb-stack-xs block">Availability: Q4 2024</span>
          <h1 className="kanit-black text-[15vw] md:text-[10vw] leading-[0.9] tracking-tighter text-on-surface uppercase italic">
            Let's<br/>Talk
          </h1>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
        <aside className="lg:col-span-5 space-y-16 reveal-up" style={{ animationDelay: '0.2s' }}>
          <div>
            <h3 className="font-label-sm text-label-sm text-on-surface-variant uppercase mb-stack-md">Direct Link</h3>
            <a href="mailto:hello@svralabs.com" className="group flex items-center text-[2rem] md:text-[2.5rem] font-kanit italic text-on-surface hover:text-ember transition-colors duration-300">
              hello@svralabs.com
              <span className="material-symbols-outlined ml-2 group-hover:translate-x-1 transition-transform duration-300">arrow_forward</span>
            </a>
          </div>
          <div>
            <h3 className="font-label-sm text-label-sm text-on-surface-variant uppercase mb-stack-md">Socials</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-on-surface hover:text-ember transition-colors duration-300">
                <span className="material-symbols-outlined">link</span>
              </a>
              <a href="#" className="text-on-surface hover:text-ember transition-colors duration-300">
                <span className="material-symbols-outlined">link</span>
              </a>
            </div>
          </div>
        </aside>

        <form onSubmit={handleSubmit} className="lg:col-span-7 reveal-up" style={{ animationDelay: '0.4s' }}>
          <div className="space-y-8">
            <div>
              <label htmlFor="name" className="block font-label-sm text-label-sm text-on-surface-variant uppercase mb-2">Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full p-4 bg-surface-container text-on-surface border ${errors.name ? 'border-error' : 'border-outline'} rounded-lg focus:outline-none focus:ring-2 focus:ring-ember`}
              />
              {errors.name && <p className="mt-1 text-error text-body-xs">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="email" className="block font-label-sm text-label-sm text-on-surface-variant uppercase mb-2">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full p-4 bg-surface-container text-on-surface border ${errors.email ? 'border-error' : 'border-outline'} rounded-lg focus:outline-none focus:ring-2 focus:ring-ember`}
              />
              {errors.email && <p className="mt-1 text-error text-body-xs">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="subject" className="block font-label-sm text-label-sm text-on-surface-variant uppercase mb-2">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                className={`w-full p-4 bg-surface-container text-on-surface border ${errors.subject ? 'border-error' : 'border-outline'} rounded-lg focus:outline-none focus:ring-2 focus:ring-ember`}
              />
              {errors.subject && <p className="mt-1 text-error text-body-xs">{errors.subject}</p>}
            </div>

            <div>
              <label htmlFor="message" className="block font-label-sm text-label-sm text-on-surface-variant uppercase mb-2">Message</label>
              <textarea
                id="message"
                name="message"
                rows="6"
                value={formData.message}
                onChange={handleChange}
                className={`w-full p-4 bg-surface-container text-on-surface border ${errors.message ? 'border-error' : 'border-outline'} rounded-lg focus:outline-none focus:ring-2 focus:ring-ember`}
              />
              {errors.message && <p className="mt-1 text-error text-body-xs">{errors.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="px-8 py-4 bg-ember text-on-ember font-label-sm uppercase tracking-wider rounded-lg hover:bg-ember-hover transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
