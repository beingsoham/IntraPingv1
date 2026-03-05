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

        <main className="feed-content">
          <Outlet />
        </main>
      </div>

    </div>
  );
}