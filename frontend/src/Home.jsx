import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

function Home() {
  return (
    <div className="home">
      <header className="navbar">
        <div className="navbar__inner">
          <Link to="/" className="logo">
            <span className="logo__badge" role="img" aria-label="SnapChat ghost">👻</span>
            SnapChat
          </Link>
          <div className="nav-actions">
            <Link to="/posts" className="btn btn--ghost">
              Browse Stories
            </Link>
            <ThemeToggle />
            <Link to="/signin" className="btn btn--primary">
              Sign In
            </Link>
            <Link to="/signup" className="btn btn--secondary">
              Create account
            </Link>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="hero__inner">
          <div>
            <span className="eyebrow">Travel blog hub</span>
            <h1 className="hero__title">Share every stay, inspire the next journey</h1>
            <p className="hero__subtitle">
              SnapChat keeps your travel journal polished and ready to share. Capture highlights, publish in seconds, and
              discover vibrant stories from explorers worldwide.
            </p>
            <div className="hero__actions">
              <Link to="/signup" className="btn btn--primary">
                Start writing
              </Link>
              <Link to="/posts" className="btn btn--secondary">
                Explore posts
              </Link>
            </div>
          </div>

          <div className="feature-grid">
            <div className="feature-card">
              <div className="feature-card__icon">📝</div>
              <h3>Publish effortlessly</h3>
              <p>Compose, preview, and share beautifully formatted posts with ease.</p>
            </div>
            <div className="feature-card">
              <div className="feature-card__icon">🤝</div>
              <h3>Engage your circle</h3>
              <p>Invite friends, follow fellow travellers, and build a trusted feed.</p>
            </div>
            <div className="feature-card">
              <div className="feature-card__icon">📊</div>
              <h3>Track momentum</h3>
              <p>See what resonates, revisit your best posts, and plan the next story.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
