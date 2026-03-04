import { useEffect, useState, useContext, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import AuthContext from '../context/createContext';
import PostCard from '../components/PostCard';
import CreatePost from '../components/CreatePost';
import GuidelinesCard from '../components/GuidelinesCard';
import '../styles/feed.css';

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [agreed, setAgreed] = useState(
    localStorage.getItem('guidelinesAccepted') === 'true'
  );

  const { token, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  /* =========================
     LOAD POSTS (PURE FUNCTION)
     ========================= */
  const loadPosts = useCallback(async () => {
    const res = await api.get('/posts', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    setPosts(res.data);
  }, [token]);

  /* =========================
     EFFECT (CONTROL FLOW)
     ========================= */
  useEffect(() => {
  if (!token) {
    navigate('/login/student');
    return;
  }

  if (!agreed) return;

  let isMounted = true;

  const fetchPosts = async () => {
    try {
      const res = await api.get('/posts', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (isMounted) {
        setPosts(res.data);
      }
    } catch (err) {
      if (err.response?.status === 401) {
        logout();
        navigate('/login/student');
      }
    }
  };

  fetchPosts();

  return () => {
    isMounted = false;
  };
}, [token, agreed, navigate, logout]);


  /* =========================
     HANDLERS
     ========================= */
  const handleDelete = useCallback((id) => {
    setPosts((prev) => prev.filter((p) => p._id !== id));
  }, []);

  const handlePostCreated = useCallback((newPost) => {
    if (!newPost || !newPost._id) return;
    setPosts((prev) => [newPost, ...prev]);
  }, []);

  const handleAgree = () => {
    localStorage.setItem('guidelinesAccepted', 'true');
    setAgreed(true);
  };

  /* =========================
     RENDER
     ========================= */
  return (
    <div className="feed-container">
      {!agreed ? (
        <GuidelinesCard onAgree={handleAgree} />
      ) : (
        <>
          <CreatePost onPostCreated={handlePostCreated} />

          {posts.length === 0 ? (
            <div className="feed-empty">
              <h3>No announcements yet</h3>
              <p>Please check back later.</p>
            </div>
          ) : (
            posts
              .filter((post) => post && post._id)
              .map((post) => (
                <PostCard
                  key={post._id}
                  post={post}
                  onDelete={handleDelete}
                  reloadPosts={loadPosts}
                />
              ))
          )}
        </>
      )}
    </div>
  );
}
