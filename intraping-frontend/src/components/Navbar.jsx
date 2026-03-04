import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/navbar.css';

export default function Navbar() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-left" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>IntraPing</div>

      <div className="mobile-menu-icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
        {isMenuOpen ? '✕' : '☰'}
      </div>

      <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
        <li onClick={() => navigate('/')}>Home</li>
        <li onClick={() => navigate('/about')}>About Us</li>
        <li>Contact Us</li>
      </ul>

      <style>{`
        @media (max-width: 768px) {
          .navbar {
            position: relative;
            flex-direction: column;
            align-items: flex-start;
            padding: 1rem;
          }
          .mobile-menu-icon {
            display: block;
            position: absolute;
            top: 1rem;
            right: 1rem;
            font-size: 1.5rem;
            cursor: pointer;
            user-select: none;
          }
          .nav-links {
            display: none;
            width: 100%;
            flex-direction: column;
            margin-top: 1rem;
            padding: 0;
            list-style: none;
          }
          .nav-links.active {
            display: flex;
          }
          .nav-links li {
            padding: 10px 0;
            text-align: center;
            width: 100%;
            border-top: 1px solid rgba(128,128,128,0.2);
          }
        }
        @media (min-width: 769px) {
          .mobile-menu-icon {
            display: none;
          }
        }
      `}</style>
    </nav>
  );
}
