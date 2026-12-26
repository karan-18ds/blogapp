
import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from .database import check_database_connection
from .routers import posts, auth

os.makedirs("uploads", exist_ok=True)

app = FastAPI(
    title="Project 3 Blog API",
    description="FastAPI and MongoDB Blog Application",
    version="2.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://animated-tanuki-033751.netlify.app",
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


@app.on_event("startup")
def startup_event():
    check_database_connection()


@app.get("/")
async def root():
    return {
        "message": "Welcome to the FastAPI MongoDB Blog API"
    }


app.mount(
    "/uploads",
    StaticFiles(directory="uploads"),
    name="uploads"
)

app.include_router(auth.router)
app.include_router(posts.router)
