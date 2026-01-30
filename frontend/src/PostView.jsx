import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import ThemeToggle from './ThemeToggle';

function PostView() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [reactions, setReactions] = useState({});
  const [userReaction, setUserReaction] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        console.log('Loading post with ID:', id);
        const res = await axios.get(`http://localhost:3000/posts/${id}`);
        console.log('Post loaded:', res.data);
        setPost(res.data);
        setError(null);
        setReactions({ like: 0, love: 0, haha: 0, wow: 0, sad: 0, angry: 0 });
        setUserReaction(null);
      } catch (e) {
        console.error('Error loading post:', e);
        setError('Failed to load post');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    
    const newComment = {
      text: commentText,
      author: 'Anonymous',
      createdAt: new Date().toISOString(),
      reactions: { like: 0, love: 0 }
    };
    setComments([...comments, newComment]);
    setCommentText('');
  };

  const handleReaction = (reactionType) => {
    // If user already reacted with this type, don't add another
    if (userReaction === reactionType) {
      return;
    }
    
    // If user already reacted with a different type, replace it
    if (userReaction !== null && userReaction !== reactionType) {
      setReactions(prev => ({
        ...prev,
        [userReaction]: Math.max(0, (prev[userReaction] || 1) - 1),
        [reactionType]: (prev[reactionType] || 0) + 1
      }));
    } else {
      // First reaction
      setReactions(prev => ({
        ...prev,
        [reactionType]: (prev[reactionType] || 0) + 1
      }));
    }
    
    setUserReaction(reactionType);
  };

  const reactionEmojis = {
    like: '👍',
    love: '❤️',
    haha: '😂',
    wow: '😮',
    sad: '😢',
    angry: '😠'
  };

  return (
    <div className="post-view">
      <header className="navbar">
        <div className="navbar__inner">
          <Link to="/" className="logo">
            <span className="logo__badge" role="img" aria-label="SnapChat ghost">👻</span>
            SnapChat
          </Link>
          <div className="nav-actions">
            <Link to="/posts" className="btn btn--ghost">
              Back to posts
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <article className="post-view__inner">
        {error && <p className="post-view__error">{error}</p>}
        {loading && <p className="post-view__loading">Loading post...</p>}
        {post && !loading && (
          <>
            <Link to="/posts" className="back-link">
              <span aria-hidden="true">←</span>
              Back to posts
            </Link>
            <div className="post-creator-info">
              <Link to={`/profile/${post.author || 'unknown'}`} className="creator-profile-link">
                <span className="creator-avatar">{post.profilePicture || "👤"}</span>
                <div className="creator-details">
                  <h4>{post.author || 'Anonymous'}</h4>
                  <p className="creator-date">{new Date(post.createdAt).toLocaleString()}</p>
                </div>
              </Link>
            </div>
            <h1>{post.title}</h1>
            <p className="post-view__meta">
              by {post.author || 'Anonymous'}
            </p>
            <div className="post-view__body">{post.body}</div>

            {/* Reactions Section */}
            <div className="post-view__reactions">
              <div className="reactions-container">
                {Object.entries(reactionEmojis).map(([type, emoji]) => (
                  <button
                    key={type}
                    className={`reaction-btn ${userReaction === type ? 'reaction-btn--active' : ''}`}
                    onClick={() => handleReaction(type)}
                    title={userReaction === type ? `You reacted with ${type}` : `React with ${type}`}
                    disabled={userReaction !== null && userReaction !== type}
                  >
                    {emoji} <span className="reaction-count">{reactions[type] || 0}</span>
                  </button>
                ))}
              </div>
              {userReaction && (
                <p className="reaction-hint">You reacted with {userReaction}. Click again to change your reaction.</p>
              )}
            </div>

            {/* Comments Section */}
            <div className="post-view__comments">
              <h3>Comments ({comments.length})</h3>
              
              <form onSubmit={handleAddComment} className="comment-form">
                <input
                  type="text"
                  placeholder="Add a comment..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  className="comment-input"
                />
                <button type="submit" className="btn btn--primary">
                  Post comment
                </button>
              </form>

              <div className="comments-list">
                {comments.length === 0 ? (
                  <p className="no-comments">No comments yet. Be the first to comment!</p>
                ) : (
                  comments.map((comment, idx) => (
                    <div key={idx} className="comment">
                      <div className="comment__header">
                        <strong>{comment.author}</strong>
                        <span className="comment__time">
                          {new Date(comment.createdAt).toLocaleString()}
                        </span>
                      </div>
                      <p className="comment__text">{comment.text}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </>
        )}
      </article>
    </div>
  );
}

export default PostView;
