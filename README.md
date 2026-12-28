<img width="1912" height="897" alt="blog png" src="https://github.com/user-attachments/assets/6f1f138d-323f-407a-b25a-a89ae018cacf" /># Inkwell – Blog Platform

A full-stack blogging platform where users can create, publish, explore, and discuss stories. Inkwell provides a clean writing experience with rich-text formatting, image uploads, user authentication, likes, and comments.

## 🌐 Live Demo

- **Frontend:** https://animated-tanuki-033751.netlify.app
- **Backend:** https://blogapp-1-5qkv.onrender.com

## ✨ Features

- **User Authentication:** Secure signup and login using JWT authentication.
- **Create Blog Posts:** Write and publish stories with custom titles and content.
- **Rich Text Editor:** Integrated Quill editor for headings, bold, italic, lists, links, and other formatting options.
- **Image Upload:** Add cover images to blog posts.
- **Explore Stories:** Browse the latest published posts.
- **Like System:** Like and unlike blog posts.
- **Comment System:** Share thoughts and participate in discussions.
- **User Profile:** View and manage profile information.
- **Responsive UI:** Clean and user-friendly interface.

## 🛠️ Tech Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- React Router DOM
- React Quill
- DOMPurify

### Backend
- Python
- FastAPI
- Pydantic
- JWT Authentication
- Bcrypt
- REST API

### Database
- MongoDB Atlas
- PyMongo

### Deployment
- Netlify – Frontend
- Render – Backend

## 📂 Project Structure

Inkwell/
├── backend/
│   ├── app/
│   │   ├── routers/
│   │   │   ├── auth.py
│   │   │   └── posts.py
│   │   ├── crud.py
│   │   ├── database.py
│   │   ├── dependencies.py
│   │   ├── main.py
│   │   ├── models.py
│   │   ├── schemas.py
│   │   ├── security.py
│   ├── uploads/
│   ├── requirements.backup.txt
│   └── requirements.txt
├── frontend/
│   └── my-app/
│       ├── public/
│       ├── src/
│       │   ├── assets/
│       │   ├── components/
│       │   ├── services/
│       │   │   └── api.js
│       │   ├── App.css
│       │   ├── App.jsx
│       │   ├── index.css
│       │   └── main.jsx
│       ├── eslint.config.js
│       ├── index.html
│       ├── package-lock.json
│       ├── package.json
│       ├── README.md
│       └── vite.config.js
└── .gitignore

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Inkwell
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment:

**Windows:**
```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file and configure your environment variables:

```env
MONGO_URI=your_mongodb_connection_string
SECRET_KEY=your_secret_key
```

Start the FastAPI server:

```bash
uvicorn app.main:app --reload
```

Backend API:

```text
http://127.0.0.1:8000
```

API documentation:

```text
http://127.0.0.1:8000/docs
```

### 3. Frontend Setup

Open another terminal and navigate to:

```bash
cd frontend/my-app
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
VITE_API_URL=http://127.0.0.1:8000
```

Start the React development server:

```bash
npm run dev
```

The frontend will run at the local URL displayed in your terminal.

## 🔐 Authentication

Inkwell uses JWT-based authentication to protect user-specific operations.

- Users must log in to publish stories.
- Protected API endpoints require a valid access token.
- Axios handles API requests and authentication headers.

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/posts/` | Fetch all posts |
| POST | `/posts/` | Create a new post |
| POST | `/posts/{id}/like/` | Like or unlike a post |
| GET | `/posts/{id}/likes/` | Get likes count |
| POST | `/posts/{id}/comments/` | Add a comment |



## 🚀 Deployment

**Frontend:** Deployed using Netlify.

**Backend:** Deployed using Render.

**Database:** MongoDB Atlas.

Environment variables are configured separately for local development and production.

## 📚 Key Learnings

While developing Inkwell, I gained practical experience in:

- Building a full-stack application using React and FastAPI.
- Integrating MongoDB Atlas with a Python backend.
- Implementing JWT authentication.
- Developing RESTful APIs.
- Integrating a rich-text editor using React Quill.
- Handling image uploads and file management.
- Managing frontend and backend communication using Axios.
- Deploying full-stack applications using Netlify and Render.
- Troubleshooting real-world deployment and configuration issues.

## 👨‍💻 Author

**Karan Mahapadi**

B.E. – Artificial Intelligence and Data Science

GitHub: https://github.com/karan-18ds

LinkedIn:https://www.linkedin.com/in/karan-mahapadi-1475092a0/

---
