import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background py-12 px-margin-desktop border-t border-mist/10">
      <div className="max-w-container-max mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <h2 className="font-h1 text-h1 tracking-tighter text-on-background mb-6">BUTTON_LABS</h2>
            <p className="text-on-surface-variant text-body-lg max-w-md">
              Crafting intuitive interfaces with precision and elegance. Our component library is built for developers who demand both beauty and functionality.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="text-on-surface font-nav-link uppercase mb-6">Resources</h3>
              <ul className="space-y-4">
                <li><a href="#" className="text-on-surface-variant hover:text-on-surface transition-colors">Documentation</a></li>
                <li><a href="#" className="text-on-surface-variant hover:text-on-surface transition-colors">Storybook</a></li>
                <li><a href="#" className="text-on-surface-variant hover:text-on-surface transition-colors">Guides</a></li>
                <li><a href="#" className="text-on-surface-variant hover:text-on-surface transition-colors">API Reference</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-on-surface font-nav-link uppercase mb-6">Company</h3>
              <ul className="space-y-4">
                <li><a href="#" className="text-on-surface-variant hover:text-on-surface transition-colors">About</a></li>
                <li><a href="#" className="text-on-surface-variant hover:text-on-surface transition-colors">Blog</a></li>
                <li><a href="#" className="text-on-surface-variant hover:text-on-surface transition-colors">Careers</a></li>
                <li><a href="#" className="text-on-surface-variant hover:text-on-surface transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-mist/10 flex flex-col md:flex-row justify-between items-center">
          <p className="text-on-surface-variant text-body-sm mb-4 md:mb-0">
            © {currentYear} BUTTON_LABS. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-on-surface-variant hover:text-on-surface transition-colors">
              <span className="material-symbols-outlined">facebook</span>
            </a>
            <a href="#" className="text-on-surface-variant hover:text-on-surface transition-colors">
              <span className="material-symbols-outlined">twitter</span>
            </a>
            <a href="#" className="text-on-surface-variant hover:text-on-surface transition-colors">
              <span className="material-symbols-outlined">github</span>
            </a>
            <a href="#" className="text-on-surface-variant hover:text-on-surface transition-colors">
              <span className="material-symbols-outlined">linkedin</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
