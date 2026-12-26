
from fastapi import (
    APIRouter,
    HTTPException,
    UploadFile,
    File,
    Form,
    Query,
    Depends
)

from .. import crud, schemas
from ..dependencies import get_current_user

import os
import shutil
import uuid


router = APIRouter(
    prefix="/posts",
    tags=["posts"]
)


# ==========================================
# CREATE POST (PROTECTED)
# ==========================================

@router.post("/", response_model=schemas.Post)
def create_post(
    title: str = Form(...),
    content: str = Form(...),
    image: UploadFile = File(None),
    current_user: dict = Depends(get_current_user)
):

    image_url = None

    if image and image.filename:

        upload_dir = "uploads"
        os.makedirs(upload_dir, exist_ok=True)

        file_extension = os.path.splitext(
            image.filename
        )[1]

        filename = f"{uuid.uuid4().hex}{file_extension}"

        file_path = os.path.join(
            upload_dir,
            filename
        )

        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(image.file, buffer)

        image_url = f"/uploads/{filename}"

    post_data = schemas.PostCreate(
        title=title,
        content=content,
        image_url=image_url
    )

    return crud.create_post(
    post_data,
    user_id=current_user["id"]
)


# ==========================================
# GET ALL POSTS (PUBLIC)
# ==========================================

@router.get("/", response_model=list[schemas.Post])
def read_posts(
    skip: int = Query(0, ge=0),
    limit: int = Query(10, ge=1, le=100)
):

    return crud.get_posts(
        skip=skip,
        limit=limit
    )


# ==========================================
# CREATE COMMENT (PROTECTED)
# ==========================================

@router.post(
    "/{post_id}/comments/",
    response_model=schemas.Comment
)
def create_comment(
    post_id: str,
    comment: schemas.CommentCreate,
    current_user: dict = Depends(get_current_user)
):

    db_post = crud.get_post(post_id)

    if db_post is None:
        raise HTTPException(
            status_code=404,
            detail="Post not found"
        )

    result = crud.create_comment(
        comment=comment,
        post_id=post_id,
        user_id=current_user["id"]
)
    

    if result is None:
        raise HTTPException(
            status_code=400,
            detail="Unable to create comment"
        )

    return result




# ==========================================
# LIKE / UNLIKE POST (PROTECTED)
# ==========================================

@router.post("/{post_id}/like/")
def like_post(
    post_id: str,
    current_user: dict = Depends(get_current_user)
):

    db_post = crud.get_post(post_id)

    if db_post is None:
        raise HTTPException(
            status_code=404,
            detail="Post not found"
        )

    user_id = current_user["id"]

    existing_like = crud.get_like(
        post_id=post_id,
        user_id=user_id
    )

    if existing_like:

        crud.remove_like(
            post_id=post_id,
            user_id=user_id
        )

        return {
            "message": "Post unliked",
            "liked": False
        }

    result = crud.create_like(
        post_id=post_id,
        user_id=user_id
    )

    if result is None:
        raise HTTPException(
            status_code=400,
            detail="Unable to like post"
        )

    return {
        "message": "Post liked",
        "liked": True
    }


# ==========================================
# GET LIKES COUNT (PUBLIC)
# ==========================================

@router.get("/{post_id}/likes/")
def get_likes_count(post_id: str):

    if crud.get_post(post_id) is None:
        raise HTTPException(
            status_code=404,
            detail="Post not found"
        )

    count = crud.get_likes_count(post_id)

    return {
        "post_id": post_id,
        "likes_count": count
    }
