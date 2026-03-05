import { useContext } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Home, Megaphone, User, Settings, LogOut, EyeOff } from 'lucide-react';
import AuthContext from '../context/createContext';
import '../styles/sidebar.css';

const navItems = [
  { to: '/feed/home',          icon: Home,      label: 'Home'          },
  { to: '/feed/announcements', icon: Megaphone, label: 'Announcements' },
  { to: '/feed/profile',       icon: User,      label: 'Profile'       },
  { to: '/feed/settings',      icon: Settings,  label: 'Settings'      },
];

export default function Sidebar() {
  const { logout, user } = useContext(AuthContext);
  const navigate         = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isTeacher  = user?.role === 'teacher';
  const name       = user?.name || user?.realName || 'Anonymous';
  const initial    = name.charAt(0).toUpperCase();

  return (
    <aside className="sidebar">

      {/* ── LOGO ── */}
      <div className="sidebar-logo" onClick={() => navigate('/')}>
        <span className="sidebar-logo-dot" />
        <span className="sidebar-logo-text">IntraPing</span>
      </div>

      {/* ── NAV ── */}
      <nav className="sidebar-nav">
        <span className="sidebar-nav-label">// navigate</span>
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) => isActive ? 'active' : ''}
          >
            <Icon size={17} strokeWidth={1.75} />
            {label}
          </NavLink>
        ))}
      </nav>

      {/* ── FOOTER ── */}
      <div className="sidebar-footer">

        {/* user card */}
        <div className="sidebar-user-card">
          <div className="sidebar-user-avatar">{initial}</div>
          <div className="sidebar-user-info">
            <span className="sidebar-user-name">{name}</span>
            <span className="sidebar-user-role">
              {isTeacher ? '// faculty' : '// student'}
            </span>
          </div>
          <EyeOff size={13} strokeWidth={1.5} className="sidebar-user-anon" />
        </div>

        {/* version + status */}
        <div className="sidebar-meta">
          <div className="sidebar-status">
            <span className="sidebar-status-dot" />
            <span className="sidebar-status-text">online</span>
          </div>
          <span className="sidebar-version">// v1.0</span>
        </div>

        <button className="sidebar-logout" onClick={handleLogout}>
          <LogOut size={17} strokeWidth={1.75} />
          Log out
        </button>
      </div>

    </aside>
  );
}