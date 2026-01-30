import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import ThemeToggle from './ThemeToggle';

function CreatePost() {
  const [form, setForm] = useState({ title: '', body: '', author: '' });
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = window.localStorage.getItem('snapchatUser');
    if (storedUser) {
      const userData = JSON.parse(storedUser);
      setUser(userData);
      setForm(prev => ({ ...prev, author: userData.username }));
    }
  }, []);

  const handleChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const postData = {
        ...form,
        profilePicture: user?.profilePicture || '👤'
      };
      await axios.post('http://localhost:3000/posts', postData);
      navigate('/posts');
    } catch (err) {
      alert('Error creating post');
      console.error(err);
    }
  };

  return (
    <div className="create-post">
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

      <div className="form-card">
        <h2>Share a new story</h2>
        <p>Bring your latest adventure to life. Add a catchy title, tell your tale, and let the community explore.</p>
        <form className="form-fields" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="title">Title</label>
            <input
              id="title"
              name="title"
              className="input-control"
              placeholder="Weekend escape to the hills"
              required
              value={form.title}
              onChange={handleChange}
            />
          </div>
          <div className="form-field">
            <label htmlFor="author">Author</label>
            <input
              id="author"
              name="author"
              className="input-control"
              placeholder="Your name or handle"
              required
              value={form.author}
              onChange={handleChange}
            />
          </div>
          <div className="form-field">
            <label htmlFor="body">Story</label>
            <textarea
              id="body"
              name="body"
              className="textarea-control"
              placeholder="Write about your stay, local tips, hidden gems, food highlights, and more..."
              rows={10}
              required
              value={form.body}
              onChange={handleChange}
            />
          </div>
          <button type="submit" className="btn btn--primary">
            Publish story
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreatePost;
