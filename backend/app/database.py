
import os
from pymongo import MongoClient, ASCENDING
from dotenv import load_dotenv

load_dotenv()

MONGODB_URL = os.getenv("MONGODB_URL")
DATABASE_NAME = os.getenv("DATABASE_NAME", "inkwell")

if not MONGODB_URL:
    raise ValueError("MONGODB_URL is missing in .env")

client = MongoClient(
    MONGODB_URL,
    serverSelectionTimeoutMS=10000
)

database = client[DATABASE_NAME]

# MongoDB collections
users_collection = database["users"]
posts_collection = database["posts"]
comments_collection = database["comments"]
likes_collection = database["likes"]


def check_database_connection():
    client.admin.command("ping")

    # Create indexes
    users_collection.create_index(
        [("email", ASCENDING)],
        unique=True
    )

    likes_collection.create_index(
        [("post_id", ASCENDING), ("user_id", ASCENDING)],
        unique=True
    )

    print("MongoDB Atlas connected successfully!")
