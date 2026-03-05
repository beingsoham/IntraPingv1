import { useEffect, useState, useContext, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Megaphone } from 'lucide-react';
import api from '../../api/axios';
import AuthContext from '../../context/createContext';
import PostCard from '../../components/PostCard';
import '../../styles/feed.css';

export default function Announcements() {
  const [posts, setPosts]     = useState([]);
  const [loading, setLoading] = useState(true);
  const { token, logout }     = useContext(AuthContext);
  const navigate              = useNavigate();

  const loadPosts = useCallback(async () => {
    try {
      const res = await api.get('/posts', {
        headers: { Authorization: `Bearer ${token}` },
      });
      // filter only teacher posts
      const teacherPosts = res.data.filter(p => p.author?.role === 'teacher');
      setPosts(teacherPosts);
    } catch (err) {
      if (err.response?.status === 401) { logout(); navigate('/login/student'); }
    } finally {
      setLoading(false);
    }
  }, [token, logout, navigate]);

  useEffect(() => { loadPosts(); }, [loadPosts]);

  const handleDelete = useCallback((id) => {
    setPosts(prev => prev.filter(p => p._id !== id));
  }, []);

  return (
    <div className="feed-container">
      <div className="feed-header">
        <div>
          <span className="feed-header-label">// faculty only</span>
          <h2>Announcements</h2>
        </div>
      </div>

      {loading ? (
        <div className="feed-loading">
          <span className="feed-loading-text">// fetching announcements...</span>
        </div>
      ) : posts.length === 0 ? (
        <div className="feed-empty">
          <div className="feed-empty-icon">
            <Megaphone size={28} strokeWidth={1.5} />
          </div>
          <h3>No announcements yet</h3>
          <p>Teachers haven't posted any announcements. Check back later.</p>
        </div>
      ) : (
        posts.filter(p => p && p._id).map(post => (
          <PostCard
            key={post._id}
            post={post}
            onDelete={handleDelete}
            reloadPosts={loadPosts}
          />
        ))
      )}
    </div>
  );
}