import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import ThemeToggle from './ThemeToggle';

function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await axios.get('http://localhost:3000/posts');
        setPosts(res.data || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className="posts-page">
      <header className="navbar">
        <div className="navbar__inner">
          <Link to="/" className="logo">
            <span className="logo__badge" role="img" aria-label="SnapChat ghost">👻</span>
            SnapChat
          </Link>
          <div className="nav-actions">
            <Link to="/dashboard" className="btn btn--ghost">
              Dashboard
            </Link>
            <ThemeToggle />
            <Link to="/create" className="btn btn--primary">
              New post
            </Link>
          </div>
        </div>
      </header>

      <main className="posts-page__inner">
        <div className="page-heading">
          <div>
            <h2>Latest posts</h2>
            <p>Fresh stories from the SnapChat community, updated in real time.</p>
          </div>
          <Link to="/create" className="btn btn--primary">
            Write something new
          </Link>
        </div>

        {loading && <p>Loading posts...</p>}
        {!loading && posts.length === 0 && (
          <p className="posts-page__empty">No posts yet. Be the first to create one.</p>
        )}

        <div className="posts-grid">
          {!loading &&
            posts.map((p) => {
              const preview = p.body.length > 200 ? `${p.body.slice(0, 200)}...` : p.body;
              return (
                <article key={p._id} className="post-card">
                  <div className="post-card__header">
                    <Link to={`/profile/${p.author || 'unknown'}`} className="post-card__author-link" title="View author profile">
                      <span className="post-card__avatar">{p.profilePicture || "👤"}</span>
                      <div className="post-card__author-info">
                        <span className="post-card__author">{p.author || 'Anonymous'}</span>
                        <span className="post-card__date">{new Date(p.createdAt).toLocaleString()}</span>
                      </div>
                    </Link>
                  </div>
                  <h3>{p.title}</h3>
                  <p>{preview}</p>
                  <div className="post-card__cta">
                    <Link
                      to={`/post/${p._id || p.id}`}
                      className="btn btn--ghost"
                    >
                      Read post
                    </Link>
                  </div>
                </article>
              );
            })}
        </div>
      </main>
    </div>
  );
}

export default Posts;
