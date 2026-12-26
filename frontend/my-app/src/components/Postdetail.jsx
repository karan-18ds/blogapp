
import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import "./Postdetail.css";

function Postdetail() {
  const { id } = useParams();

  const [post] = useState({
    id: id,
    title: "First Blog Post",
    author: "John Doe",
    date: "October 9, 2024",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    comments: [
      { id: 1, user: "Jane Smith", text: "Nice post!" },
      { id: 2, user: "Mike Ross", text: "Thanks for sharing!" },
    ],
  });

  const [newComment, setNewComment] = useState("");
  const [comments, setComments] = useState(post.comments);

  const handleAddComment = () => {
    if (!newComment.trim()) return;

    const newEntry = {
      id: Date.now(),
      user: "Guest User",
      text: newComment.trim(),
    };

    setComments((prev) => [...prev, newEntry]);
    setNewComment("");
  };

  return (
    <div className="post-detail-page">

      {/* NAVBAR */}
      <header className="detail-navbar">
        <Link to="/" className="detail-logo">
          Inkwell<span>.</span>
        </Link>

        <Link to="/" className="back-feed-link">
          ← Back to stories
        </Link>
      </header>

      {/* ARTICLE */}
      <main className="article-container">

        <div className="article-top-label">
          <span className="article-dot"></span>
          THE BLOG COMMUNITY
        </div>

        <article className="article-content">

          <h1 className="article-title">
            {post.title}
          </h1>

          <p className="article-subtitle">
            Discover ideas, experiences and perspectives
            worth sharing with the world.
          </p>

          {/* AUTHOR INFORMATION */}
          <div className="article-author">
            <div className="article-avatar">
              {post.author.charAt(0)}
            </div>

            <div className="author-details">
              <strong>{post.author}</strong>
              <span>{post.date} · Blog Community</span>
            </div>
          </div>

          <div className="article-divider"></div>

          {/* ARTICLE BODY */}
          <div className="article-body">
            <p>{post.content}</p>
          </div>

        </article>

        {/* COMMENTS */}
        <section className="article-comments">

          <div className="comments-heading">
            <div>
              <span className="article-top-label">COMMUNITY</span>
              <h2>Join the conversation.</h2>
            </div>

            <span className="total-comments">
              {comments.length} comments
            </span>
          </div>

          {/* ADD COMMENT */}
          <div className="comment-editor">
            <div className="comment-avatar">
              G
            </div>

            <div className="comment-input-area">
              <textarea
                placeholder="What are your thoughts?"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                rows="3"
              />

              <div className="comment-editor-footer">
                <span>Be respectful and keep it meaningful.</span>

                <button
                  onClick={handleAddComment}
                  disabled={!newComment.trim()}
                >
                  Respond →
                </button>
              </div>
            </div>
          </div>

          {/* COMMENT LIST */}
          <div className="article-comment-list">

            {comments.length === 0 ? (
              <p className="no-comments">
                No comments yet. Start the conversation!
              </p>
            ) : (
              comments.map((comment) => (
                <div className="article-comment" key={comment.id}>

                  <div className="comment-avatar">
                    {comment.user.charAt(0)}
                  </div>

                  <div className="comment-content">
                    <strong>{comment.user}</strong>
                    <p>{comment.text}</p>
                  </div>

                </div>
              ))
            )}

          </div>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="detail-footer">
        <Link to="/" className="detail-footer-logo">
          Blog.
        </Link>

        <p>Made for people who love sharing ideas.</p>
        <span>© 2025 Inkwell.</span>
      </footer>

    </div>
  );
}

export default Postdetail;
