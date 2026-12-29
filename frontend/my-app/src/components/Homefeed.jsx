
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "./Homefeed.css";
import DOMPurify from "dompurify";


function Homefeed() {
  const [posts, setPosts] = useState([]);
  const [commentText, setCommentText] = useState({});
  const [likes, setLikes] = useState({});
  const [likedPosts, setLikedPosts] = useState({});
  const [isAuthenticated, setIsAuthenticated] = useState(
    localStorage.getItem("isAuthenticated") === "true"
  );
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user") || "null")
  );

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await API.get("/posts");
      setPosts(res.data);

      res.data.forEach((post) => {
        fetchLikesCount(post.id);
      });
    } catch (err) {
      console.error("Error fetching posts:", err);
    }
  };

  const fetchLikesCount = async (postId) => {
    try {
      const res = await API.get(`/posts/${postId}/likes/`);
      setLikes((prev) => ({
        ...prev,
        [postId]: res.data.likes_count,
      }));
    } catch (err) {
      console.error("Error fetching likes:", err);
    }
  };
const handleLike = async (postId) => {
  try {
    const res = await API.post(`/posts/${postId}/like/`);

    setLikedPosts((prev) => ({
      ...prev,
      [postId]: res.data.liked,
    }));

    await fetchLikesCount(postId);

  } catch (err) {
    console.error("Error liking post:", err);
  }
};

  const handleComment = async (postId) => {
    const content = commentText[postId] || "";

    if (!content.trim()) return;

    try {
      await API.post(`/posts/${postId}/comments/`, { content });

      setCommentText((prev) => ({
        ...prev,
        [postId]: "",
      }));

      fetchPosts();
    } catch (err) {
      console.error("Error adding comment:", err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("isAuthenticated");

    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <div className="home-container">

      {/* NAVBAR */}
      <header className="navbar">
        <div className="nav-left">
          <Link to="/" className="brand-logo">
            Inkwell<span>.</span>
          </Link>
          <span className="nav-tagline">Ideas worth sharing.</span>
        </div>

        <nav className="nav-right">
          {isAuthenticated ? (
            <>
              <Link to="/create" className="write-link">
                <span>＋</span> Write
              </Link>

              <div className="nav-divider"></div>

              <Link to="/profile" className="user-welcome">
  {user?.name?.charAt(0).toUpperCase() || "U"}
</Link>

              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/" className="login-link">
                Sign in
              </Link>

              <Link to="/signup" className="signup-btn">
                Get started
              </Link>
            </>
          )}
        </nav>
      </header>

      {/* HERO SECTION */}
      <section className="hero-section">
        <div className="hero-content">
          <p className="hero-label">A PLACE FOR IDEAS</p>

          <h1>
            Stories that
            <br />
            <span>inspire you.</span>
          </h1>

          <p className="hero-description">
            Discover interesting ideas, share your experiences,
            and explore stories from different perspectives.
          </p>

          {isAuthenticated && (
            <Link to="/create" className="hero-write-btn">
              Start writing <span>→</span>
            </Link>
          )}
        </div>

        <div className="hero-decoration">
          <div className="decoration-circle"></div>
          <div className="decoration-text">READ. WRITE. INSPIRE.</div>
        </div>
      </section>

      {/* FEED SECTION */}
      <main className="feed-container">

        <div className="feed-header">
          <div>
            <p className="section-label">EXPLORE</p>
            <h2>Latest stories</h2>
          </div>

          <span className="story-count">
            {posts.length} {posts.length === 1 ? "Story" : "Stories"}
          </span>
        </div>

        {posts.length === 0 ? (
          <div className="empty-feed">
            <div className="empty-icon">✍️</div>
            <h3>No stories yet</h3>
            <p>Be the first to share something interesting.</p>

            {isAuthenticated && (
              <Link to="/create" className="hero-write-btn">
                Create your first story →
              </Link>
            )}
          </div>
        ) : (
          <div className="posts-list">
            {posts.map((post, index) => (
              <article key={post.id} className="post-card">

                <div className="post-content">

                  <div className="post-category">
                    STORY <span>·</span> #{index + 1}
                  </div>

                  <h2 className="post-title">{post.title}</h2>

                  <div
  className="post-excerpt"
  dangerouslySetInnerHTML={{
    __html: DOMPurify.sanitize(post.content)
  }}
/>

                  <div className="post-footer">
                    <div className="post-meta">
                      <span className="post-author-avatar">
                        {user?.name?.charAt(0).toUpperCase() || "B"}
                      </span>
                      <span>Blog Community</span>
                    </div>

                    <div className="post-interactions">
                     <button
                        className={`like-btn ${likedPosts[post.id] ? "liked" : ""}`}
                        onClick={() => handleLike(post.id)}
                      >
                        <span className="heart-icon">
                          {likedPosts[post.id] ? "♥" : "♡"}
                        </span>

                        <span>{likes[post.id] ?? 0}</span>
                      </button>

                      <span className="comment-count">
                        ◯ {post.comments?.length || 0}
                      </span>
                    </div>
                  </div>

                </div>

               {post.image_url && (
  <div className="post-image-wrapper">
    <img
      src={`${API.defaults.baseURL.replace(/\/$/, "")}${post.image_url}`}
      alt={post.title}
      className="post-image"
    />
  </div>
)}

                {/* COMMENTS */}
                <div className="comments-section">
                  <h4>Discussion</h4>

                  {(post.comments || []).map((comment) => (
                    <div key={comment.id} className="comment">
                      <div className="comment-avatar">U</div>
                      <p>{comment.content}</p>
                    </div>
                  ))}

                  {isAuthenticated ? (
                    <div className="add-comment">
                      <input
                        type="text"
                        placeholder="Share your thoughts..."
                        value={commentText[post.id] || ""}
                        onChange={(e) =>
                          setCommentText((prev) => ({
                            ...prev,
                            [post.id]: e.target.value,
                          }))
                        }
                        onKeyDown={(e) => {
                          if (e.key === "Enter") handleComment(post.id);
                        }}
                      />

                      <button onClick={() => handleComment(post.id)}>
                        Post
                      </button>
                    </div>
                  ) : (
                    <p className="login-to-comment">
                      <Link to="/login">Sign in</Link> to join the discussion.
                    </p>
                  )}
                </div>

              </article>
            ))}
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="home-footer">
        <Link to="/" className="footer-logo">Inkwell.</Link>
        <p>Made for people who love sharing ideas.</p>
        <span>© 2026 Blog App</span>
      </footer>

    </div>
  );
}

export default Homefeed;
