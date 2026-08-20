import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navigation from './Navigation';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center">
          <img src="/logo.svg" alt="Sugi Booking" className="h-8" />
        </Link>

        <div className="hidden md:flex space-x-8">
          <Navigation />
        </div>

        <button
          className="md:hidden p-2 rounded-md focus:outline-none"
          onClick={toggleMenu}
        >
          <span className="material-symbols-outlined">
            {isMenuOpen ? 'close' : 'menu'}
          </span>
        </button>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-lg">
          <Navigation isMobile={true} onLinkClick={toggleMenu} />
        </div>
      )}
    </header>
  );
}
