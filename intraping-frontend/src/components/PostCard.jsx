import { useContext, useState } from 'react';
import { Heart, MessageCircle, Trash2, User } from 'lucide-react';
import api from '../api/axios';
import AuthContext from '../context/createContext';
import CommentList from './CommentList';
import CommentInput from './CommentInput';
import '../styles/post.css';

export default function PostCard({ post, onDelete, reloadPosts }) {
  const { token, user } = useContext(AuthContext);
  const [likes, setLikes] = useState(post?.likes?.length || 0);
  const [liked, setLiked] = useState(post?.likes?.includes(user?.id) || false);
  const [showComments, setShowComments] = useState(false);

  if (!post) return null;

  const authorName = post.displayName || post.author?.realName || 'Anonymous';
  const isTeacher  = post.author?.role === 'teacher';

  const timeAgo = (dateStr) => {
    const diff = Math.floor((Date.now() - new Date(dateStr)) / 1000);
    if (diff < 60)   return `${diff}s ago`;
    if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
    if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
    return `${Math.floor(diff / 86400)}d ago`;
  };

  const likePost = async () => {
    try {
      const res = await api.put(`/posts/${post._id}/like`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setLikes(res.data.likes);
      setLiked(res.data.likedByUser);
    } catch { console.error('Like failed'); }
  };

  const deletePost = async () => {
    if (!window.confirm('Delete this post?')) return;
    try {
      await api.delete(`/posts/${post._id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      onDelete(post._id);
    } catch { console.error('Delete failed'); }
  };

  return (
    <div className="post-card">

      {/* ── HEADER ── */}
      <div className="post-header">
        <div className="post-author">
          <div className="post-author-avatar">
            <User size={16} strokeWidth={1.5} />
          </div>
          <div className="post-author-info">
            <span className="post-author-name">{authorName}</span>
            <span className="post-author-role">
              {isTeacher ? '// faculty' : '// student'}
            </span>
          </div>
        </div>
        {post.createdAt && (
          <span className="post-time">{timeAgo(post.createdAt)}</span>
        )}
      </div>

      {/* ── CONTENT ── */}
      <p className="post-content">{post.content}</p>

      {/* ── ACTIONS ── */}
      <div className="post-actions">
        <button className={`like-btn ${liked ? 'liked' : ''}`} onClick={likePost}>
          <Heart size={15} strokeWidth={2} fill={liked ? '#b91c1c' : 'none'} />
          {likes}
        </button>

        <button className="comment-btn" onClick={() => setShowComments(!showComments)}>
          <MessageCircle size={15} strokeWidth={2} />
          {post.commentsCount || 0}
        </button>

        <button className="delete-btn" onClick={deletePost}>
          <Trash2 size={13} strokeWidth={2} />
          Delete
        </button>
      </div>

      {/* ── COMMENTS ── */}
      {showComments && (
        <>
          <CommentList postId={post._id} />
          <CommentInput postId={post._id} onCommentAdded={reloadPosts} />
        </>
      )}

    </div>
  );
}