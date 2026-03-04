import { useState } from 'react';
import api from '../api/axios';

export default function CommentInput({ postId, onCommentAdded }) {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);

  const submitComment = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    try {
      setLoading(true);
      const res = await api.post(`/comments/${postId}`, {
        content
      });

      setContent('');
      onCommentAdded(res.data);
    } catch {
      alert('Failed to add comment');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submitComment} className="comment-input">
      <input
        type="text"
        placeholder="Write a comment…"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        disabled={loading}
      />
      <button type="submit" disabled={loading}>
        Post
      </button>
    </form>
  );
}
