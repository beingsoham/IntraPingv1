import { useEffect, useState, useContext, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Hash, ShieldCheck, FileText, Calendar } from 'lucide-react';
import api from '../../api/axios';
import AuthContext from '../../context/createContext';
import PostCard from '../../components/PostCard';
import '../../styles/profile.css';
import '../../styles/feed.css';

export default function Profile() {
  const { token, user, logout } = useContext(AuthContext);
  const [posts, setPosts]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const navigate                = useNavigate();

  const loadPosts = useCallback(async () => {
    try {
      const res = await api.get('/posts', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const myPosts = res.data.filter(p =>
        p.author?._id === user?.id || p.author === user?.id
      );
      setPosts(myPosts);
    } catch (err) {
      if (err.response?.status === 401) { logout(); navigate('/login/student'); }
    } finally {
      setLoading(false);
    }
  }, [token, user, logout, navigate]);

  useEffect(() => { loadPosts(); }, [loadPosts]);

  const handleDelete = useCallback((id) => {
    setPosts(prev => prev.filter(p => p._id !== id));
  }, []);

  const joinedDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    : 'N/A';

  const isTeacher = user?.role === 'teacher';

  return (
    <div className="profile-page">

      {/* ── PROFILE CARD ── */}
      <div className="profile-card">
        <div className="profile-card-top">
          <div className="profile-avatar">
            <User size={28} strokeWidth={1.5} />
          </div>
          <div className="profile-identity">
            <span className="profile-card-label">// your profile</span>
            <h1 className="profile-name">{user?.name || user?.realName || 'Anonymous'}</h1>
            <span className="profile-role-badge">
              {isTeacher ? '// faculty' : '// student'}
            </span>
          </div>
        </div>

        {/* ── INFO GRID ── */}
        <div className="profile-info-grid">
          {(user?.email) && (
            <div className="profile-info-item">
              <Mail size={14} strokeWidth={1.5} className="profile-info-icon" />
              <div>
                <span className="profile-info-label">Email</span>
                <span className="profile-info-value">{user.email}</span>
              </div>
            </div>
          )}

          {user?.enrollmentNo && (
            <div className="profile-info-item">
              <Hash size={14} strokeWidth={1.5} className="profile-info-icon" />
              <div>
                <span className="profile-info-label">Enrollment</span>
                <span className="profile-info-value">{user.enrollmentNo}</span>
              </div>
            </div>
          )}

          <div className="profile-info-item">
            <ShieldCheck size={14} strokeWidth={1.5} className="profile-info-icon" />
            <div>
              <span className="profile-info-label">Identity</span>
              <span className="profile-info-value">Anonymous to others</span>
            </div>
          </div>

          <div className="profile-info-item">
            <FileText size={14} strokeWidth={1.5} className="profile-info-icon" />
            <div>
              <span className="profile-info-label">Posts</span>
              <span className="profile-info-value">{loading ? '...' : posts.length}</span>
            </div>
          </div>

          <div className="profile-info-item">
            <Calendar size={14} strokeWidth={1.5} className="profile-info-icon" />
            <div>
              <span className="profile-info-label">Joined</span>
              <span className="profile-info-value">{joinedDate}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── MY POSTS ── */}
      <div className="profile-posts">
        <div className="feed-header">
          <div>
            <span className="feed-header-label">// your activity</span>
            <h2>Your Posts</h2>
          </div>
        </div>

        {loading ? (
          <div className="feed-loading">
            <span className="feed-loading-text">// loading posts...</span>
          </div>
        ) : posts.length === 0 ? (
          <div className="feed-empty">
            <div className="feed-empty-icon">
              <FileText size={28} strokeWidth={1.5} />
            </div>
            <h3>No posts yet</h3>
            <p>You haven't posted anything. Head to Home to share something.</p>
          </div>
        ) : (
          <div className="feed-container">
            {posts.filter(p => p && p._id).map(post => (
              <PostCard
                key={post._id}
                post={post}
                onDelete={handleDelete}
                reloadPosts={loadPosts}
              />
            ))}
          </div>
        )}
      </div>

    </div>
  );
}