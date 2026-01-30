import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import ThemeToggle from "./ThemeToggle";

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = window.localStorage.getItem("snapchatUser");
    if (!storedUser) {
      navigate("/signin");
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, [navigate]);

  return (
    <div className="dashboard">
      <header className="navbar">
        <div className="navbar__inner">
          <Link to="/" className="logo">
            <span className="logo__badge" role="img" aria-label="SnapChat ghost">👻</span>
            SnapChat
          </Link>
          <div className="nav-actions">
            <Link to="/posts" className="btn btn--ghost">
              Community Feed
            </Link>
            <ThemeToggle />
            <Link to="/create" className="btn btn--primary">
              New post
            </Link>
          </div>
          <div className="nav-user">
            <Link to="/profile" className="user-profile-nav" title="View your profile">
              <span className="user-avatar">{user?.profilePicture || "👤"}</span>
              <span className="user-name">{user?.username || "User"}</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="dashboard__inner">
        <div className="dashboard__header">
          <span className="eyebrow">Creator overview</span>
          <h1 className="dashboard__title">Welcome back, storyteller</h1>
          <p className="dashboard__lead">
            Launch a new post, revisit the community feed, and keep your SnapChat blog full of fresh inspiration.
          </p>
        </div>

        <div className="dashboard__grid">
          <div className="dashboard-card">
            <div className="dashboard-card__icon icon--indigo">✏️</div>
            <h3>Draft a story</h3>
            <p>Capture your latest travel memories while they are vivid and publish when you are ready.</p>
            <div className="dashboard-card__action">
              <Link to="/create" className="btn btn--primary btn--block">
                Create post
              </Link>
            </div>
          </div>

          <div className="dashboard-card">
            <div className="dashboard-card__icon icon--green">👀</div>
            <h3>Check the feed</h3>
            <p>See what your friends are sharing, leave feedback, and stay inspired by their journeys.</p>
            <div className="dashboard-card__action">
              <Link to="/posts" className="btn btn--secondary btn--block">
                Browse posts
              </Link>
            </div>
          </div>

          <div className="dashboard-card dashboard-card--image">
            <h3>Need a creative boost?</h3>
            <p>Revisit our curated prompts and photo collections to spark your next article.</p>
            <div className="dashboard-card__action">
              <a
                href="https://unsplash.com/collections/158086/travel"
                target="_blank"
                rel="noreferrer"
                className="btn btn--muted btn--block"
              >
                Explore inspiration
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;