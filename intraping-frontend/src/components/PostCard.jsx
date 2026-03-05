import { useContext, useState } from 'react';
import { Heart, MessageCircle } from 'lucide-react';
import api from '../api/axios';
import AuthContext from '../context/createContext';
import CommentList from './CommentList';
import CommentInput from './CommentInput';
import '../styles/post.css';

export default function PostCard({ post, onDelete, reloadPosts }) {

  const { token, user } = useContext(AuthContext);

  const [likes, setLikes] = useState(post?.likes?.length || 0);

  const [liked, setLiked] = useState(
    post?.likes?.includes(user?.id) || false
  );

  const [showComments, setShowComments] = useState(false);

  if (!post) return null;


  const authorName =
    post.displayName ||
    post.author?.realName ||
    "Anonymous";


  /* ======================
     LIKE
  ====================== */
  const likePost = async () => {
    try {

      const res = await api.put(
        `/posts/${post._id}/like`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setLikes(res.data.likes);
      setLiked(res.data.likedByUser);

    } catch {
      console.error("Like failed");
    }
  };


  /* ======================
     DELETE
  ====================== */
  const deletePost = async () => {

    if (!window.confirm("Delete this post?")) return;

    try {

      await api.delete(`/posts/${post._id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      onDelete(post._id);

    } catch {
      console.error("Delete failed");
    }
  };


  return (
    <div className="post-card">

      <div className="post-header">
        <span className="post-author">
          🕶 {authorName}
        </span>
      </div>


      <p className="post-content">
        {post.content}
      </p>


      <div className="post-actions">

        <button
          className={`like-btn ${liked ? 'liked' : ''}`}
          onClick={likePost}
        >
          <Heart
            size={18}
            fill={liked ? '#e11d48' : 'none'}
          />
          {likes}
        </button>


        <button
          className="comment-btn"
          onClick={() => setShowComments(!showComments)}
        >
          <MessageCircle size={18} />
          {post.commentsCount || 0}
        </button>


        <button
          className="delete-btn"
          onClick={deletePost}
        >
          Delete
        </button>

      </div>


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