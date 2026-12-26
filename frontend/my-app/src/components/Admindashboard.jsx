
import React, { useState } from "react";
import "./Admindashboard.css";

function Admindashboard() {
  const [tab, setTab] = useState("posts");

  // Dummy data
  const users = [
    { id: 1, name: "John Doe", email: "john@example.com" },
    { id: 2, name: "Jane Smith", email: "jane@example.com" },
  ];

  const posts = [
    { id: 1, title: "First Blog Post", author: "John Doe", likes: 9 },
    { id: 2, title: "Another Post", author: "Jane Smith", likes: 5 },
  ];

  const comments = [
    { id: 1, text: "Great post!", author: "Alice" },
    { id: 2, text: "Thanks for sharing!", author: "Bob" },
  ];

  const tabs = [
    { id: "posts", label: "Posts", icon: "▤" },
    { id: "users", label: "Users", icon: "♙" },
    { id: "comments", label: "Comments", icon: "☰" },
  ];

  const currentItems =
    tab === "users" ? users :
    tab === "comments" ? comments :
    posts;

  return (
    <div className="admin-dashboard">

      {/* Sidebar */}
      <aside className="admin-sidebar">
        <a href="/" className="admin-logo">Blog.</a>

        <p className="sidebar-label">MANAGEMENT</p>

        <nav className="admin-nav">
          {tabs.map((item) => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={tab === item.id ? "admin-nav-link active" : "admin-nav-link"}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="admin-profile">
            <div className="admin-avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <small>Admin account</small>
            </div>
          </div>

          <a href="/" className="back-home-link">← Back to website</a>
        </div>
      </aside>

      {/* Main Dashboard */}
      <main className="admin-main">

        <header className="admin-topbar">
          <div>
            <p className="admin-breadcrumb">Dashboard / {tab}</p>
            <h1>Admin Dashboard</h1>
          </div>

          <span className="admin-status">
            <span className="status-dot"></span>
            Admin Panel
          </span>
        </header>

        {/* Welcome */}
        <section className="admin-welcome">
          <div>
            <p>OVERVIEW</p>
            <h2>Welcome back, Admin.</h2>
            <span>Manage your blog community from one place.</span>
          </div>
          <div className="welcome-decoration">B.</div>
        </section>

        {/* Statistics */}
        <section className="admin-stats">
          <div className="stat-card">
            <span>Total Users</span>
            <h2>{users.length}</h2>
            <small>Registered members</small>
          </div>

          <div className="stat-card">
            <span>Total Posts</span>
            <h2>{posts.length}</h2>
            <small>Published stories</small>
          </div>

          <div className="stat-card">
            <span>Total Comments</span>
            <h2>{comments.length}</h2>
            <small>Community discussions</small>
          </div>
        </section>

        {/* Management Section */}
        <section className="admin-management">
          <div className="management-heading">
            <div>
              <p>CONTENT MANAGEMENT</p>
              <h2>
                {tab === "users" ? "Manage Users" :
                 tab === "comments" ? "Manage Comments" :
                 "Manage Posts"}
              </h2>
            </div>

            <span className="item-count">
              {currentItems.length} items
            </span>
          </div>

          <div className="admin-tabs">
            {tabs.map((item) => (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={tab === item.id ? "active" : ""}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="admin-card-list">

            {tab === "users" && users.map((user) => (
              <div className="admin-item-card" key={user.id}>
                <div className="item-avatar">
                  {user.name.charAt(0)}
                </div>

                <div className="item-details">
                  <strong>{user.name}</strong>
                  <span>{user.email}</span>
                </div>

                <span className="item-type">USER</span>

                <button className="delete-btn" type="button">
                  Delete
                </button>
              </div>
            ))}

            {tab === "posts" && posts.map((post) => (
              <div className="admin-item-card" key={post.id}>
                <div className="item-avatar post-avatar">▤</div>

                <div className="item-details">
                  <strong>{post.title}</strong>
                  <span>Written by {post.author}</span>
                </div>

                <span className="post-likes">♥ {post.likes} likes</span>

                <button className="delete-btn" type="button">
                  Delete
                </button>
              </div>
            ))}

            {tab === "comments" && comments.map((comment) => (
              <div className="admin-item-card" key={comment.id}>
                <div className="item-avatar comment-avatar">C</div>

                <div className="item-details">
                  <strong>{comment.author}</strong>
                  <span>"{comment.text}"</span>
                </div>

                <span className="item-type">COMMENT</span>

                <button className="delete-btn" type="button">
                  Delete
                </button>
              </div>
            ))}

          </div>
        </section>

        <footer className="admin-footer">
          Blog. Admin Panel · Content Management
        </footer>

      </main>
    </div>
  );
}

export default Admindashboard;
