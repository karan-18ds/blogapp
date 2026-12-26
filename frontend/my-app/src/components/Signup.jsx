
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Signup.css";

function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: ""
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
      const signupData = {
        ...formData,
        name: formData.name.trim(),
        email: formData.email.trim().toLowerCase(),
        phone: formData.phone.trim()
      };

      await API.post("/auth/signup", signupData);

      setMessage(
        "Account created successfully! Redirecting to login..."
      );

      setFormData({
        name: "",
        email: "",
        password: "",
        phone: ""
      });

      setTimeout(() => {
        navigate("/");
      }, 2000);

    } catch (error) {
      setMessage(
        error.response?.data?.detail ||
        "An error occurred during signup"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page">

      {/* LEFT EDITORIAL SECTION */}
      <div className="signup-left">

        <Link to="/" className="signup-brand">
          Inkwell<span>.</span>
        </Link>

        <div className="signup-intro">

          <p className="signup-eyebrow">
            JOIN OUR COMMUNITY
          </p>

          <h1>
            Your voice.
            <br />
            Your ideas.
            <br />
            <span>Your story.</span>
          </h1>

          <p className="signup-description">
            Create an account and become part of a community
            where ideas are shared, stories are discovered,
            and every perspective matters.
          </p>

          <div className="signup-quote">
            <div className="signup-quote-line"></div>
            <p>Start writing. Start inspiring.</p>
          </div>

        </div>

        <div className="signup-left-footer">
          READ. WRITE. INSPIRE.
        </div>

      </div>

      {/* RIGHT SIGNUP SECTION */}
      <div className="signup-right">

        <div className="signup-form-wrapper">

          <Link to="/" className="mobile-signup-brand">
            Inkwell<span>.</span>
          </Link>

          <p className="signup-form-label">
            GET STARTED
          </p>

          <h2>Create your account.</h2>

          <p className="signup-subtitle">
            Join our community of readers and writers.
          </p>

          <form onSubmit={handleSubmit}>

            {/* NAME */}
            <div className="signup-field">
              <label htmlFor="name">Full name</label>

              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
                autoComplete="name"
              />
            </div>

            {/* EMAIL */}
            <div className="signup-field">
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

            {/* PHONE */}
            <div className="signup-field">
              <label htmlFor="phone">Phone number</label>

              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="Enter your phone number"
                autoComplete="tel"
              />
            </div>

            {/* PASSWORD */}
            <div className="signup-field">
              <label htmlFor="password">Password</label>

              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="Create a password"
                autoComplete="new-password"
              />
            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="signup-submit-btn"
            >
              {loading ? "Creating account..." : "Create account"}
              {!loading && <span>→</span>}
            </button>

            {/* MESSAGE */}
            {message && (
              <div
                className={`signup-message ${
                  message.includes("successfully")
                    ? "success"
                    : "error"
                }`}
                role="status"
              >
                {message}
              </div>
            )}

          </form>

          <div className="signup-divider">
            <span>ALREADY A MEMBER?</span>
          </div>

          <p className="signup-login-link">
            Already have an account?
            <Link to="/"> Sign in</Link>
          </p>

          <Link to="/" className="signup-back-home">
            ← Back to homepage
          </Link>

        </div>

        <div className="signup-copyright">
          © 2025 Inkwell. Made for storytellers.
        </div>

      </div>

    </div>
  );
}

export default Signup;
