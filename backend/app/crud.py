
from datetime import datetime, timezone

import bcrypt
from bson import ObjectId

from .database import (
    users_collection,
    posts_collection,
    comments_collection,
    likes_collection,
)


# ==========================================
# COMMON HELPER FUNCTIONS
# ==========================================

def serialize_document(document):
    if document is None:
        return None

    if isinstance(document, list):
        return [serialize_document(item) for item in document]

    if isinstance(document, dict):
        result = {}

        for key, value in document.items():
            if key == "_id":
                result["id"] = str(value)
            else:
                result[key] = serialize_document(value)

        return result

    if isinstance(document, ObjectId):
        return str(document)

    return document


def is_valid_object_id(document_id):
    return ObjectId.is_valid(document_id)


# ==========================================
# PASSWORD FUNCTIONS
# ==========================================

def hash_password(password):
    return bcrypt.hashpw(
        password.encode("utf-8"),
        bcrypt.gensalt()
    ).decode("utf-8")


def verify_password(plain_password, hashed_password):
    try:
        return bcrypt.checkpw(
            plain_password.encode("utf-8"),
            hashed_password.encode("utf-8")
        )
    except (ValueError, TypeError):
        return False


# ==========================================
# USER CRUD OPERATIONS
# ==========================================

def get_user_by_email(email):
    user = users_collection.find_one({
        "email": email.strip().lower()
    })

    return serialize_document(user)


def get_user_by_id(user_id):
    if not is_valid_object_id(user_id):
        return None

    user = users_collection.find_one({
        "_id": ObjectId(user_id)
    })

    return serialize_document(user)


def create_user(user):
    user_data = user.model_dump()

    user_data["email"] = user_data["email"].strip().lower()
    user_data["password"] = hash_password(user_data["password"])
    user_data["bio"] = ""

    result = users_collection.insert_one(user_data)

    created_user = users_collection.find_one({
        "_id": result.inserted_id
    })

    return serialize_document(created_user)


def authenticate_user(email, password):
    user = users_collection.find_one({
        "email": email.strip().lower()
    })

    if not user:
        return None

    if not verify_password(password, user["password"]):
        return None

    return serialize_document(user)


def update_user_profile(user_id, profile_data):

    if not is_valid_object_id(user_id):
        return None

    update_data = profile_data.model_dump(
        exclude_unset=True
    )

    if not update_data:
        return get_user_by_id(user_id)

    # Normalize email
    if "email" in update_data:
        update_data["email"] = (
            str(update_data["email"]).strip().lower()
        )

        existing_user = users_collection.find_one({
            "email": update_data["email"],
            "_id": {"$ne": ObjectId(user_id)}
        })

        if existing_user:
            raise ValueError("Email already registered")

    # Update MongoDB
    result = users_collection.update_one(
        {"_id": ObjectId(user_id)},
        {"$set": update_data}
    )

    if result.matched_count == 0:
        return None

    return get_user_by_id(user_id)


# ==========================================
# POST CRUD OPERATIONS
# ==========================================

def get_post(post_id):
    if not is_valid_object_id(post_id):
        return None

    post = posts_collection.find_one({
        "_id": ObjectId(post_id)
    })

    if not post:
        return None

    post_data = serialize_document(post)

    comments = comments_collection.find({
        "post_id": post_id
    })

    post_data["comments"] = [
        serialize_document(comment) for comment in comments
    ]

    return post_data


def get_posts(skip=0, limit=10):
    posts = posts_collection.find().sort(
        "_id", -1
    ).skip(skip).limit(limit)

    result = []

    for post in posts:
        post_data = serialize_document(post)

        comments = comments_collection.find({
            "post_id": str(post["_id"])
        })

        post_data["comments"] = [
            serialize_document(comment) for comment in comments
        ]

        result.append(post_data)

    return result

def create_post(post, user_id):
    post_data = post.model_dump()

    post_data["author_id"] = user_id
    post_data["created_at"] = datetime.now(timezone.utc)

    result = posts_collection.insert_one(post_data)

    return get_post(str(result.inserted_id))


# ==========================================
# COMMENT CRUD OPERATIONS
# ==========================================

def create_comment(comment, post_id, user_id):
    if not is_valid_object_id(post_id):
        return None

    if not posts_collection.find_one({
        "_id": ObjectId(post_id)
    }):
        return None

    comment_data = comment.model_dump()

    comment_data["post_id"] = post_id
    comment_data["user_id"] = user_id
    comment_data["created_at"] = datetime.now(timezone.utc)

    result = comments_collection.insert_one(comment_data)

    created_comment = comments_collection.find_one({
        "_id": result.inserted_id
    })

    return serialize_document(created_comment)


# ==========================================
# LIKE CRUD OPERATIONS
# ==========================================

def create_like(post_id, user_id):
    if not is_valid_object_id(post_id):
        return None

    if not is_valid_object_id(user_id):
        return None

    if not posts_collection.find_one({
        "_id": ObjectId(post_id)
    }):
        return None

    if not users_collection.find_one({
        "_id": ObjectId(user_id)
    }):
        return None

    existing_like = likes_collection.find_one({
        "post_id": post_id,
        "user_id": user_id
    })

    if existing_like:
        return serialize_document(existing_like)

    result = likes_collection.insert_one({
        "post_id": post_id,
        "user_id": user_id,
        "created_at": datetime.now(timezone.utc)
    })

    created_like = likes_collection.find_one({
        "_id": result.inserted_id
    })

    return serialize_document(created_like)


def get_like(post_id, user_id):
    like = likes_collection.find_one({
        "post_id": post_id,
        "user_id": user_id
    })

    return serialize_document(like)


def remove_like(post_id, user_id):
    result = likes_collection.delete_one({
        "post_id": post_id,
        "user_id": user_id
    })

    return result.deleted_count > 0


def get_likes_count(post_id):
    return likes_collection.count_documents({
        "post_id": post_id
    })
