
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Login.css";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await API.post("/auth/login", formData);

 // Store JWT access token
localStorage.setItem("access_token", response.data.access_token);

// Store logged-in user details
localStorage.setItem("user", JSON.stringify(response.data.user));

localStorage.setItem("isAuthenticated", "true");

      setMessage("Login successful! Redirecting...");

      setTimeout(() => {
        navigate("/homefeed");
      }, 1500);

    } catch (error) {
      setMessage(
        error.response?.data?.detail ||
        "An error occurred during login"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      {/* LEFT EDITORIAL SECTION */}
      <div className="login-left">

        <Link to="/" className="login-brand">
          Inkwell<span>.</span>
        </Link>

        <div className="login-intro">
          <p className="login-eyebrow">WELCOME TO Inkwell.</p>

          <h1>
            Every story
            <br />
            begins with
            <br />
            <span>an idea.</span>
          </h1>

          <p className="login-description">
            A place to read, write, and share ideas that matter.
            Discover new perspectives and connect through stories.
          </p>

          <div className="login-quote">
            <div className="quote-line"></div>
            <p>
              "Your story deserves to be heard."
            </p>
          </div>
        </div>

        <div className="login-left-footer">
          READ. WRITE. INSPIRE.
        </div>

      </div>

      {/* RIGHT LOGIN SECTION */}
      <div className="login-right">

        <div className="login-form-wrapper">

          <Link to="/" className="mobile-login-brand">
            Inkwell<span>.</span>
          </Link>

          <p className="login-form-label">YOUR ACCOUNT</p>

          <h2>Welcome back.</h2>

          <p className="login-subtitle">
            Sign in to continue your reading journey.
          </p>

          <form onSubmit={handleSubmit}>

            <div className="login-field">
              <label htmlFor="email">Email address</label>

              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
                autoComplete="email"
              />
            </div>

            <div className="login-field">
              <label htmlFor="password">Password</label>

              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="Enter your password"
                autoComplete="current-password"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="login-btn"
            >
              {loading ? "Signing in..." : "Sign in"}
              {!loading && <span>→</span>}
            </button>

            {message && (
              <div
                className={`login-message ${
                  message.includes("successful") ? "success" : "error"
                }`}
                role="status"
              >
                {message}
              </div>
            )}

          </form>

          <div className="login-divider">
            <span>NEW TO BLOG?</span>
          </div>

          <p className="signup-link">
            Don't have an account?
            <Link to="/signup"> Create one</Link>
          </p>

          <Link to="/" className="back-home">
            ← Back to homepage
          </Link>

        </div>

        <div className="login-copyright">
          © 2025 Inkwell. Made for storytellers.
        </div>

      </div>

    </div>
  );
}

export default Login;
