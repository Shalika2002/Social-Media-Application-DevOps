import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import ThemeToggle from "./ThemeToggle";

const USERNAME_MIN = 3;
const PASSWORD_MIN = 6;
const API_BASE = "http://localhost:3000";

function SignUp() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [serverMessage, setServerMessage] = useState("");
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (!formData.username || formData.username.trim().length < USERNAME_MIN) {
      newErrors.username = `Username must be at least ${USERNAME_MIN} characters.`;
    }
    if (!formData.password || formData.password.length < PASSWORD_MIN) {
      newErrors.password = `Password must be at least ${PASSWORD_MIN} characters.`;
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    if (serverMessage) setServerMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setServerMessage("");
    try {
      const payload = { username: formData.username.trim(), password: formData.password };
      const { data } = await axios.post(`${API_BASE}/signup`, payload, {
        headers: { "Content-Type": "application/json" },
      });

      window.localStorage.setItem("snapchatUser", JSON.stringify(data.user));
      setServerMessage("Account created! Redirecting to your dashboard…");
      setTimeout(() => navigate("/dashboard"), 1000);
    } catch (error) {
      if (error.response?.status === 409) {
        setServerMessage("That username is already taken. Try a different one.");
      } else {
        setServerMessage("Something went wrong while creating your account. Please try again later.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-theme-toggle">
        <ThemeToggle />
      </div>
      <div className="auth-card">
        <div className="logo logo--center">
          <span className="logo__badge" role="img" aria-label="SnapChat ghost">👻</span>
          SnapChat
        </div>
        <h2>Join SnapChat</h2>
        <p>Create an account to share stays, uncover local gems, and follow your favourite storytellers.</p>

        {serverMessage && <div className="auth-alert auth-alert--info">{serverMessage}</div>}

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="form-field">
            <label htmlFor="username">Username</label>
            <input
              id="username"
              name="username"
              className={`input-control ${errors.username ? "input-control--error" : ""}`}
              placeholder="Pick a username"
              required
              value={formData.username}
              onChange={handleChange}
              autoComplete="username"
            />
            {errors.username && <span className="input-error">{errors.username}</span>}
          </div>
          <div className="form-field">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              name="password"
              className={`input-control ${errors.password ? "input-control--error" : ""}`}
              placeholder="Create a password"
              required
              value={formData.password}
              onChange={handleChange}
              autoComplete="new-password"
            />
            {errors.password && <span className="input-error">{errors.password}</span>}
          </div>
          <div className="form-field">
            <label htmlFor="confirmPassword">Confirm Password</label>
            <input
              id="confirmPassword"
              type="password"
              name="confirmPassword"
              className={`input-control ${errors.confirmPassword ? "input-control--error" : ""}`}
              placeholder="Re-enter your password"
              required
              value={formData.confirmPassword}
              onChange={handleChange}
              autoComplete="new-password"
            />
            {errors.confirmPassword && <span className="input-error">{errors.confirmPassword}</span>}
          </div>
          <button type="submit" className="btn btn--primary" disabled={loading}>
            {loading ? "Creating account…" : "Sign up"}
          </button>
        </form>
        <div className="auth-switch">
          Already have an account? <Link to="/signin">Sign in</Link>
        </div>
        <div className="auth-quote">“Travel is the only thing you buy that makes you richer.”</div>
      </div>
    </div>
  );
}

export default SignUp;