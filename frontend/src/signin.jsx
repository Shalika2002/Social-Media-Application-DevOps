import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import ThemeToggle from "./ThemeToggle";

const API_BASE = "http://localhost:3000";

function SignIn() {
    const [formData, setFormData] = useState({
        username: "",
        password: "",
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        const storedUser = window.localStorage.getItem("snapchatUser");
        if (storedUser) {
            navigate("/dashboard");
        }
    }, [navigate]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (error) setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setSuccess("");
        try {
            const { data } = await axios.post(`${API_BASE}/signin`, formData, {
                headers: { "Content-Type": "application/json" },
            });

            window.localStorage.setItem("snapchatUser", JSON.stringify(data.user));
            setSuccess("Signed in successfully. Redirecting…");
            setTimeout(() => navigate("/dashboard"), 900);
        } catch (err) {
            if (err.response && err.response.status === 401) {
                setError("Invalid username or password. Try again.");
            } else {
                setError("We couldn’t reach the server. Please try again in a moment.");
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
                <h2>Welcome back</h2>
                <p>Sign in to manage your SnapChat blog, create new posts, and follow your community.</p>

                {error && <div className="auth-alert auth-alert--error">{error}</div>}
                {success && <div className="auth-alert auth-alert--success">{success}</div>}

                <form className="auth-form" onSubmit={handleSubmit}>
                    <div className="form-field">
                        <label htmlFor="username">Username</label>
                        <input
                            id="username"
                            name="username"
                            className="input-control"
                            placeholder="Enter your username"
                            required
                            value={formData.username}
                            onChange={handleChange}
                            autoComplete="username"
                        />
                    </div>
                    <div className="form-field">
                        <label htmlFor="password">Password</label>
                        <div className="password-field">
                            <input
                                id="password"
                                type={showPassword ? "text" : "password"}
                                name="password"
                                className="input-control"
                                placeholder="••••••••"
                                required
                                value={formData.password}
                                onChange={handleChange}
                                autoComplete="current-password"
                            />
                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword((prev) => !prev)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>
                        </div>
                    </div>
                    <button type="submit" className="btn btn--primary" disabled={loading}>
                        {loading ? "Signing in…" : "Sign in"}
                    </button>
                </form>
                <div className="auth-switch">
                    New here? <Link to="/signup">Create an account</Link>
                </div>
                <div className="auth-quote">“Your journey to comfort starts here.”</div>
            </div>
        </div>
    );
}

export default SignIn;
