import React from 'react';

export default function FooterSection() {
  return (
    <footer className="py-section-gap">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          <div>
            <h3 className="font-headline-md text-headline-md text-primary mb-4">SUGI</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant">Design-minded engineer specializing in high-performance digital interfaces.</p>
          </div>
          <div>
            <h4 className="font-code-label text-code-label text-outline uppercase mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors" href="#work">Work</a></li>
              <li><a className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors" href="#tech">Tech</a></li>
              <li><a className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors" href="#lab">Lab</a></li>
              <li><a className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors" href="#about">About</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-code-label text-code-label text-outline uppercase mb-4">Contact</h4>
            <p className="font-body-sm text-body-sm text-on-surface-variant">hello@sugi.com</p>
            <p className="font-body-sm text-body-sm text-on-surface-variant">+81 3-1234-5678</p>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center">
          <p className="font-body-sm text-body-sm text-on-surface-variant mb-4 md:mb-0">© 2023 SUGI. All rights reserved.</p>
          <div className="flex gap-4">
            <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Privacy Policy</a>
            <a className="font-body-sm text-body-sm text-on-surface-variant hover:text-primary transition-colors" href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
