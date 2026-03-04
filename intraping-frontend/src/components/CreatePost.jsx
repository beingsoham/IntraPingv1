import { useState, useContext } from 'react';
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
      const res = await api.post(
        '/posts',
        { content },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // 🔥 NORMALIZE RESPONSE (THIS IS THE FIX)
      const createdPost =
        res.data.post || res.data; // supports both API shapes

      if (!createdPost || !createdPost._id) {
        console.error('Invalid post returned from API:', res.data);
        return;
      }

      onPostCreated({
        ...createdPost,
        likes: createdPost.likes || [],
      });

      setContent('');
    } catch (error) {
      const message =
        error.response?.data?.message ||
        'Failed to post. Please try again.';
      alert(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-post">
      <textarea
        placeholder="Write an announcement…"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        disabled={loading}
      />
      <button onClick={submitPost} disabled={loading}>
        {loading ? 'Posting...' : 'Post'}
      </button>
    </div>
  );
}
