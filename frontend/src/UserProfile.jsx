import { useState, useEffect } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import axios from 'axios';

const API_BASE = 'http://localhost:3000';

function UserProfile() {
  const { username: paramUsername } = useParams();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [isOwnProfile, setIsOwnProfile] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    bio: '',
    profilePicture: '',
  });

  useEffect(() => {
    const storedUser = window.localStorage.getItem('snapchatUser');
    const currentUser = storedUser ? JSON.parse(storedUser) : null;
    const profileUsername = paramUsername || currentUser?.username;

    if (!profileUsername) {
      navigate('/signin');
      return;
    }

    loadProfile(profileUsername, currentUser?.username);
  }, [paramUsername, navigate]);

  const loadProfile = async (username, currentUsername) => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_BASE}/users/${username}`);
      setProfile(res.data);
      setFormData({
        username: res.data.username || '',
        email: res.data.email || '',
        bio: res.data.bio || '',
        profilePicture: res.data.profilePicture || '👤',
      });
      setIsOwnProfile(username === currentUsername);
      setError('');
    } catch (err) {
      setError('Failed to load profile');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(`${API_BASE}/users/${formData.username}`, formData);
      setProfile(response.data);
      const storedUser = window.localStorage.getItem('snapchatUser');
      if (storedUser) {
        const user = JSON.parse(storedUser);
        if (user.username === formData.username) {
          window.localStorage.setItem('snapchatUser', JSON.stringify(response.data));
        }
      }
      setIsEditing(false);
      setError('');
    } catch (err) {
      setError('Failed to update profile');
      console.error(err);
    }
  };

  const handleLogout = () => {
    window.localStorage.removeItem('snapchatUser');
    navigate('/signin');
  };

  return (
    <div className="profile-page">
      <header className="navbar">
        <div className="navbar__inner">
          <Link to="/" className="logo">
            <span className="logo__badge" role="img" aria-label="SnapChat ghost">👻</span>
            SnapChat
          </Link>
          <div className="nav-actions">
            <Link to="/posts" className="btn btn--ghost">
              Posts
            </Link>
            <ThemeToggle />
            {isOwnProfile && (
              <Link to="/dashboard" className="btn btn--primary">
                Dashboard
              </Link>
            )}
          </div>
        </div>
      </header>

      <div className="profile-container">
        {loading && <p className="profile-loading">Loading profile...</p>}
        {error && <p className="profile-error">{error}</p>}

        {!loading && profile && (
          <div className="profile-card">
            <div className="profile-header">
              <div className="profile-picture-large">
                {formData.profilePicture}
              </div>
              <div className="profile-info">
                <h1 className="profile-username">{formData.username}</h1>
                {!isEditing && (
                  <>
                    <p className="profile-email">{formData.email}</p>
                    <p className="profile-bio">{formData.bio || 'No bio yet'}</p>
                  </>
                )}
              </div>
              {isOwnProfile && (
                <div className="profile-actions">
                  <button
                    className="btn btn--primary"
                    onClick={() => setIsEditing(!isEditing)}
                  >
                    {isEditing ? 'Cancel' : 'Edit Profile'}
                  </button>
                  <button
                    className="btn btn--secondary"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>

            {isEditing && isOwnProfile && (
              <form className="profile-form" onSubmit={handleSaveProfile}>
                <div className="form-field">
                  <label htmlFor="profilePicture">Profile Picture (emoji)</label>
                  <input
                    id="profilePicture"
                    type="text"
                    name="profilePicture"
                    maxLength="2"
                    className="input-control"
                    placeholder="🎨"
                    value={formData.profilePicture}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="username">Username</label>
                  <input
                    id="username"
                    type="text"
                    name="username"
                    className="input-control"
                    placeholder="Your username"
                    value={formData.username}
                    onChange={handleInputChange}
                    disabled
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    className="input-control"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="bio">Bio</label>
                  <textarea
                    id="bio"
                    name="bio"
                    className="textarea-control"
                    placeholder="Tell us about yourself..."
                    value={formData.bio}
                    onChange={handleInputChange}
                    rows="4"
                  />
                </div>
                <button type="submit" className="btn btn--primary btn--block">
                  Save Changes
                </button>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default UserProfile;
