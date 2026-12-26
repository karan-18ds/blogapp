
from pydantic import BaseModel, EmailStr, ConfigDict , Field
from typing import List, Optional


class UserBase(BaseModel):
    name: str
    email: EmailStr
    phone: str


class UserCreate(UserBase):
    password: str


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class User(UserBase):
    id: str
    bio: str = ""
    model_config = ConfigDict(populate_by_name=True)


class CommentBase(BaseModel):
    content: str


class CommentCreate(CommentBase):
    pass


class Comment(CommentBase):
    id: str
    post_id: str
    user_id: Optional[str] = None

class PostBase(BaseModel):
    title: str
    content: str


class PostCreate(PostBase):
    image_url: Optional[str] = None


class Post(PostBase):
    id: str
    image_url: Optional[str] = None
    author_id: Optional[str] = None
    comments: List[Comment] = Field(default_factory=list)

class ProfileUpdate(BaseModel):
    name: Optional[str] = None
    phone: Optional[str] = None
    bio: Optional[str] = None


class UserProfile(BaseModel):
    id: str
    name: str
    email: str
    phone: str = ""
    bio: str = ""


class ProfileUpdate(BaseModel):
    name: Optional[str] = Field(
        default=None,
        min_length=2,
        max_length=100
    )

    email: Optional[EmailStr] = None

    phone: Optional[str] = Field(
        default=None,
        max_length=15
    )

    bio: Optional[str] = Field(
        default=None,
        max_length=300
    )