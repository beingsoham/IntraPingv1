import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/navbar.css';

export default function Navbar() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="navbar">

      <div className="nav-left" onClick={() => navigate('/')}>
        <span className="nav-logo-dot" />
        IntraPing
      </div>

      <div className="mobile-menu-icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
        {isMenuOpen ? '✕' : '☰'}
      </div>

      <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
        <li onClick={() => navigate('/')}>Home</li>
        <li onClick={() => navigate('/about')}>About Us</li>
        <li onClick={() => navigate('/contact')}>Contact Us</li>
      </ul>

      <button className="nav-cta" onClick={() => navigate('/login/student')}>
        Sign In →
      </button>

    </nav>
  );
}