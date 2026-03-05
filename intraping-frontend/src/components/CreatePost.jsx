import { useState, useContext } from 'react';
import { Send } from 'lucide-react';
import api from '../api/axios';
import AuthContext from '../context/createContext';
import '../styles/post.css';

export default function CreatePost({ onPostCreated }) {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const { token } = useContext(AuthContext);

  const submitPost = async () => {
    if (!content.trim()) return;
    setLoading(true);
    try {
      const res = await api.post('/posts', { content }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const createdPost = res.data.post || res.data;
      if (!createdPost || !createdPost._id) return;
      onPostCreated({ ...createdPost, likes: createdPost.likes || [] });
      setContent('');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to post. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-post">
      <span className="create-post-label">// new post</span>
      <textarea
        placeholder="What's on your mind? Share anonymously..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && e.ctrlKey) submitPost();
        }}
        disabled={loading}
      />
      <div className="create-post-footer">
        <span className="create-post-hint">ctrl + enter to post</span>
        <button onClick={submitPost} disabled={loading}>
          {loading ? 'Posting...' : <><Send size={14} strokeWidth={2} /> Post</>}
        </button>
      </div>
    </div>
  );
}