import { useNavigate } from 'react-router-dom';
import '../styles/layout.css';

export default function Topbar() {
  const navigate = useNavigate();

  return (
    <header className="topbar">
      <input
        type="text"
        className="topbar-search"
        placeholder="Search announcements..."
        onFocus={() => navigate('/feed/search')}
      />
    </header>
  );
}
