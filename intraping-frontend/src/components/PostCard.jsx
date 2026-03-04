import { useContext, useState } from 'react';
import { Heart, MessageCircle } from 'lucide-react';
import api from '../api/axios';
import AuthContext from '../context/createContext';
import CommentList from './CommentList';
import CommentInput from './CommentInput';
import '../styles/post.css';

export default function PostCard({ post, onDelete, reloadPosts }) {
  const { token, user } = useContext(AuthContext);

  // ======================
  // STATE
  // ======================
  const [likes, setLikes] = useState(post?.likes?.length || 0);
  const [liked, setLiked] = useState(
    post?.likes?.includes(user?.id) || false
  );
  const [showComments, setShowComments] = useState(false);

  if (!post) return null;

  // ======================
  // DETERMINE AUTHOR NAME
  // ======================
  const authorName =
    post.displayName || post.author?.realName || "Anonymous";

  // ======================
  // LIKE / UNLIKE
  // ======================
  const likePost = async () => {
    try {
      const res = await api.put(
        `/posts/${post._id}/like`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setLikes(res.data.likes);
      setLiked(res.data.likedByUser);
    } catch {
      console.error('Like failed');
    }
  };

  // ======================
  // DELETE POST
  // ======================
  const deletePost = async () => {
    if (!window.confirm('Delete this post?')) return;

    try {
      await api.delete(`/posts/${post._id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      onDelete(post._id);
    } catch {
      console.error('Delete failed');
    }
  };

  return (
    <div className="post-card">

      {/* AUTHOR */}
      <p className="post-author">{authorName}</p>

      {/* CONTENT */}
      <p className="post-content">{post.content}</p>

      {/* ACTIONS */}
      <div className="post-actions">

        {/* LIKE */}
        <button
          className={`like-btn ${liked ? 'liked' : ''}`}
          onClick={likePost}
        >
          <Heart
            size={18}
            className="heart-icon"
            fill={liked ? '#e11d48' : 'none'}
          />
          <span>{likes}</span>
        </button>

        {/* COMMENT BUTTON */}
        <button
          className="comment-btn"
          onClick={() => setShowComments(!showComments)}
        >
          <MessageCircle size={18} />
          <span>{post.commentsCount || 0}</span>
        </button>

        {/* DELETE */}
        <button
          className="delete-btn"
          onClick={deletePost}
        >
          Delete
        </button>

      </div>

      {/* COMMENTS */}
      {showComments && (
        <>
          <CommentList postId={post._id} />
          <CommentInput
            postId={post._id}
            onCommentAdded={reloadPosts}
          />
        </>
      )}

    </div>
  );
}