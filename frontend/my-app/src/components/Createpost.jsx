
import React, { useState } from "react";
import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";

import API from "../services/api";
import "./Createpost.css";

function Createpost() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Editor toolbar configuration
  const modules = {
    toolbar: [
      [{ header: [1, 2, 3, false] }],
      ["bold", "italic", "underline", "strike"],
      [{ list: "ordered" }, { list: "bullet" }],
      [{ indent: "-1" }, { indent: "+1" }],
      ["blockquote", "code-block"],
      ["link"],
      [{ align: [] }],
      ["clean"],
    ],
  };

  const formats = [
    "header",
    "bold",
    "italic",
    "underline",
    "strike",
    "list",
    "indent",
    "indent",
    "blockquote",
    "code-block",
    "link",
    "align",
  ];

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const removeImage = () => {
    setImage(null);

    if (imagePreview) {
      URL.revokeObjectURL(imagePreview);
    }

    setImagePreview(null);

    const fileInput = document.getElementById("image-upload");

    if (fileInput) {
      fileInput.value = "";
    }
  };

  
const handleSubmit = async (e) => {
  e.preventDefault();
  setMessage("");

  const plainText = content
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .trim();

  if (!title.trim() || !plainText) {
    setMessage("Please enter both a title and content.");
    return;
  }

  const token = localStorage.getItem("access_token");

  if (!token) {
    setMessage("Please login first to publish your story.");
    return;
  }

  try {
    setLoading(true);

    const formData = new FormData();

    formData.append("title", title);
    formData.append("content", content);

    if (image) {
      formData.append("image", image);
    }

    const res = await API.post("/posts", formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    console.log("Post created:", res.data);

    setTitle("");
    setContent("");
    removeImage();

    setMessage("Your story has been published successfully!");

  } catch (err) {
    console.error("Publish error:", err.response?.data || err);

    setMessage(
      err.response?.data?.detail ||
      "Unable to publish your story. Please try again."
    );

  } finally {
    setLoading(false);
  }
};

  return (
    <div className="create-post-page">

      <nav className="create-post-nav">
        <a href="/" className="create-post-logo">
          Inkwell.
        </a>

        <span>Write a story</span>
      </nav>

      <main className="create-post-container">

        <div className="create-post-heading">
          <p className="create-post-eyebrow">
            YOUR WRITING SPACE
          </p>

          <h1>Share your story.</h1>

          <p>
            Every great idea deserves to be shared.
            Start writing something meaningful today.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="create-post-form"
        >

          {/* Post Title */}
          <div className="form-group">
            <label htmlFor="post-title">
              Title
            </label>

            <input
              id="post-title"
              type="text"
              placeholder="Give your story a title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          {/* Rich Text Editor */}
          <div className="form-group editor-section">

            <label>Your story</label>

            <ReactQuill
              theme="snow"
              value={content}
              onChange={setContent}
              modules={modules}
              formats={formats}
              placeholder="Tell your story..."
            />

            <span className="writing-hint">
              Format your story with headings, bold text,
              lists and more.
            </span>

          </div>

          {/* Cover Image */}
          <div className="form-group image-upload-section">

            <label>
              Cover image <span>(Optional)</span>
            </label>

            <label
              htmlFor="image-upload"
              className="image-upload-label"
            >
              <span className="upload-icon">＋</span>

              <span>
                <strong>Add a cover image</strong>
                <small>
                  Choose an image from your device
                </small>
              </span>
            </label>

            <input
              id="image-upload"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="image-upload-input"
            />

            {imagePreview && (
              <div className="image-preview">

                <img
                  src={imagePreview}
                  alt="Selected cover preview"
                />

                <button
                  type="button"
                  onClick={removeImage}
                  className="remove-image-btn"
                >
                  Remove image
                </button>

              </div>
            )}

          </div>

          {/* Status Message */}
          {message && (
            <p
              className="create-post-message"
              role="status"
            >
              {message}
            </p>
          )}

          {/* Publish */}
          <div className="publish-section">

            <span>
              Your story is ready when you are.
            </span>

            <button
              type="submit"
              disabled={loading}
            >
              {loading ? "Publishing..." : "Publish story"}
            </button>

          </div>

        </form>

      </main>
    </div>
  );
}

export default Createpost;
