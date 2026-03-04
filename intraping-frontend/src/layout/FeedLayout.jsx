import Sidebar from './Sidebar';
import Topbar from './Topbar';
import { Outlet } from 'react-router-dom';
import '../styles/layout.css';

export default function FeedLayout() {
  return (
    <div className="feed-layout">
      <Sidebar />
      <div className="feed-main">
        <Topbar />
        <div className="feed-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
