from ..dependencies import get_current_user
from fastapi import APIRouter, HTTPException, status , Depends

from .. import crud, schemas
from ..security import create_access_token

router = APIRouter(
    prefix="/auth",
    tags=["authentication"]
)


@router.post("/signup", response_model=schemas.User)
def signup(user: schemas.UserCreate):

    existing_user = crud.get_user_by_email(user.email)

    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )

    db_user = crud.create_user(user)

    if db_user is None:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )

    return db_user


@router.post("/login")
def login(user_credentials: schemas.UserLogin):

    user = crud.authenticate_user(
        user_credentials.email,
        user_credentials.password
    )

    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password"
        )

    access_token = create_access_token(
        data={"sub": user["id"]}
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "message": "Login successful",
        "user": {
            "id": user["id"],
            "name": user["name"],
            "email": user["email"],
            "phone": user.get("phone")
        }
    }


@router.get("/me", response_model=schemas.UserProfile)
def get_my_profile(
    current_user: dict = Depends(get_current_user)
):
    return {
        "id": current_user["id"],
        "name": current_user["name"],
        "email": current_user["email"],
        "phone": current_user.get("phone", ""),
        "bio": current_user.get("bio", "")
    }

@router.patch("/me", response_model=schemas.UserProfile)
def update_my_profile(
    profile_data: schemas.ProfileUpdate,
    current_user: dict = Depends(get_current_user)
):
    try:
        updated_user = crud.update_user_profile(
            user_id=current_user["id"],
            profile_data=profile_data
        )

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )

    if not updated_user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    return {
        "id": updated_user["id"],
        "name": updated_user["name"],
        "email": updated_user["email"],
        "phone": updated_user.get("phone", ""),
        "bio": updated_user.get("bio", "")
    }