
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Profile.css";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    bio: "",
  });

  const [originalUser, setOriginalUser] = useState(null);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  // Fetch latest profile from backend
  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("access_token");

      if (!token) {
        navigate("/");
        return;
      }

      try {
        const response = await API.get("/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const userData = {
          name: response.data.name || "",
          email: response.data.email || "",
          bio: response.data.bio || "",
        };

        setUser(userData);
        setOriginalUser(userData);

        // Update localStorage cache
        localStorage.setItem(
          "user",
          JSON.stringify(response.data)
        );

      } catch (error) {
        console.error("Profile loading error:", error);

        if (error.response?.status === 401) {
          localStorage.removeItem("access_token");
          localStorage.removeItem("user");
          localStorage.removeItem("isAuthenticated");
          navigate("/");
        } else {
          setMessage(
            error.response?.data?.detail ||
            "Unable to load profile."
          );
        }
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [navigate]);

  // Handle input changes
  const handleChange = (e) => {
    setUser((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Enable editing
  const handleEdit = () => {
    setOriginalUser({ ...user });
    setMessage("");
    setEditing(true);
  };

  // Save profile to MongoDB
  const handleSave = async () => {
    if (!user.name.trim() || !user.email.trim()) {
      setMessage("Name and email are required.");
      return;
    }

    if (user.name.trim().length < 2) {
      setMessage("Name must contain at least 2 characters.");
      return;
    }

    if (user.bio.trim().length > 300) {
      setMessage("Bio cannot exceed 300 characters.");
      return;
    }

    const token = localStorage.getItem("access_token");

    if (!token) {
      navigate("/");
      return;
    }

    setSaving(true);
    setMessage("");

    try {
      const response = await API.patch(
        "/auth/me",
        {
          name: user.name.trim(),
          email: user.email.trim(),
          bio: user.bio.trim(),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Use backend response as the source of truth
      const updatedUser = {
        name: response.data.name || "",
        email: response.data.email || "",
        bio: response.data.bio || "",
      };

      setUser(updatedUser);
      setOriginalUser(updatedUser);

      // Update localStorage cache
      localStorage.setItem(
        "user",
        JSON.stringify(response.data)
      );

      setEditing(false);
      setMessage("Profile updated successfully!");

    } catch (error) {
      console.error("Profile update error:", error);

      if (error.response?.status === 401) {
        localStorage.removeItem("access_token");
        localStorage.removeItem("user");
        localStorage.removeItem("isAuthenticated");
        navigate("/");
      } else {
        setMessage(
          error.response?.data?.detail ||
          "Unable to update profile."
        );
      }
    } finally {
      setSaving(false);
    }
  };

  // Cancel editing
  const handleCancel = () => {
    setUser(originalUser || user);
    setEditing(false);
    setMessage("");
  };

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user");
    localStorage.removeItem("isAuthenticated");

    navigate("/");
  };

  if (loading) {
    return (
      <div className="profile-container">
        <div className="profile-card">
          Loading profile...
        </div>
      </div>
    );
  }

  return (
    <div className="profile-container">
      <div className="profile-card">

        <div className="profile-avatar">
          {user.name
            ? user.name.charAt(0).toUpperCase()
            : "U"}
        </div>

        <h2>{user.name || "Your Name"}</h2>

        <p className="profile-email">
          {user.email}
        </p>

        {message && (
          <p role="status" className="profile-message">
            {message}
          </p>
        )}

        {editing ? (
          <div className="profile-details">

            <label>Name</label>
            <input
              type="text"
              name="name"
              value={user.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />

            <label>Email</label>
            <input
              type="email"
              name="email"
              value={user.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />

            <label>About Me</label>
            <textarea
              name="bio"
              value={user.bio}
              onChange={handleChange}
              placeholder="Write something about yourself..."
              maxLength={300}
            />

            <button
              onClick={handleSave}
              className="save-btn"
              disabled={saving}
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>

            <button
              onClick={handleCancel}
              className="cancel-btn"
              disabled={saving}
            >
              Cancel
            </button>

          </div>
        ) : (
          <>
            {user.bio && <p>{user.bio}</p>}

            <button
              onClick={handleEdit}
              className="edit-btn"
            >
              Edit Profile
            </button>
          </>
        )}

        <button
          onClick={handleLogout}
          className="logout-btn"
        >
          Logout
        </button>

      </div>
    </div>
  );
}

export default Profile;
