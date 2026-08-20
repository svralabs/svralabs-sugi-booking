import { Link, useLocation } from 'react-router-dom';

export default function Navigation({ isMobile = false, onLinkClick }) {
  const location = useLocation();
  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/bookings', label: 'Bookings' },
    { path: '/services', label: 'Services' },
    { path: '/about', label: 'About' },
    { path: '/contact', label: 'Contact' },
  ];

  const handleClick = () => {
    if (onLinkClick) onLinkClick();
  };

  return (
    <nav>
      <ul className={`flex ${isMobile ? 'flex-col py-2' : 'flex-row space-x-8'}`}>
        {navLinks.map((link) => (
          <li key={link.path}>
            <Link
              to={link.path}
              className={`block px-3 py-2 rounded-md text-sm font-medium ${
                location.pathname === link.path
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-gray-700 hover:text-blue-600 hover:bg-blue-50'
              }`}
              onClick={handleClick}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
