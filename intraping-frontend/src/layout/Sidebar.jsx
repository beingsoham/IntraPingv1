import { NavLink } from 'react-router-dom';
import '../styles/sidebar.css';

export default function Sidebar() {
  return (
    <aside className="sidebar">

      <h2 className="logo">IntraPing</h2>

      <nav className="sidebar-nav">

        <NavLink to="/feed/home">
          🏠 Home
        </NavLink>

        <NavLink to="/feed/announcements">
          📢 Announcements
        </NavLink>

        <NavLink to="/feed/profile">
          👤 Profile
        </NavLink>

        <NavLink to="/feed/settings">
          ⚙️ Settings
        </NavLink>

      </nav>

    </aside>
  );
}