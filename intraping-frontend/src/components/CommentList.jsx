import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function CommentList({ postId }) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadComments = async () => {
      try {
        const res = await api.get(`/comments/${postId}`);
        setComments(res.data);
      } catch {
        alert('Failed to load comments');
      } finally {
        setLoading(false);
      }
    };

    loadComments();
  }, [postId]);

  if (loading) return <p className="comment-loading">Loading comments…</p>;

  return (
    <div className="comment-list">
      {comments.map((c) => (
        <div key={c._id} className="comment">
          <span className="comment-author">
            {c.author?.role === 'teacher' ? 'Teacher' : 'Anonymous'}
          </span>
          <span className="comment-text">{c.content}</span>
        </div>
      ))}
    </div>
  );
}
