import uuid
from typing import Any, cast

from pydantic import ValidationError
from sqlmodel import col, func, select
from sqlmodel import delete as sql_delete
from starlette.exceptions import HTTPException
from starlette.requests import Request
from starlette.responses import JSONResponse

from app import crud
from app.api.deps import (
    get_current_active_superuser,
    get_current_user,
    get_db_session,
)
from app.core.config import settings
from app.core.security import get_password_hash, verify_password
from app.models import (
    Item,
    Message,
    UpdatePassword,
    User,
    UserCreate,
    UserPublic,
    UserRegister,
    UsersPublic,
    UserUpdate,
    UserUpdateMe,
)
from app.utils import generate_new_account_email, send_email


async def read_users(request: Request) -> JSONResponse:
    session = get_db_session()
    get_current_active_superuser(request, session)

    skip = int(request.query_params.get("skip", 0))
    limit = int(request.query_params.get("limit", 100))

    count_statement = select(func.count()).select_from(User)
    count = session.exec(count_statement).one()

    statement = (
        select(User).order_by(col(User.created_at).desc()).offset(skip).limit(limit)
    )
    users = session.exec(statement).all()

    users_public = [UserPublic.model_validate(user) for user in users]
    res = UsersPublic(data=users_public, count=count)
    return JSONResponse(res.model_dump(mode="json"))


async def create_user(request: Request) -> JSONResponse:
    session = get_db_session()
    get_current_active_superuser(request, session)

    try:
        body = await request.json()
        user_in = UserCreate.model_validate(body)
    except ValidationError as e:
        raise HTTPException(status_code=422, detail=cast(Any, e.errors()))
    except Exception:
        raise HTTPException(status_code=422, detail="Invalid JSON body")

    user = crud.get_user_by_email(session=session, email=user_in.email)
    if user:
        raise HTTPException(
            status_code=400,
            detail="The user with this email already exists in the system.",
        )

    user = crud.create_user(session=session, user_create=user_in)
    if settings.emails_enabled and user_in.email:
        email_data = generate_new_account_email(
            email_to=user_in.email, username=user_in.email, password=user_in.password
        )
        send_email(
            email_to=user_in.email,
            subject=email_data.subject,
            html_content=email_data.html_content,
        )
    user_public = UserPublic.model_validate(user)
    return JSONResponse(user_public.model_dump(mode="json"))


async def update_user_me(request: Request) -> JSONResponse:
    session = get_db_session()
    current_user = get_current_user(request, session)

    try:
        body = await request.json()
        user_in = UserUpdateMe.model_validate(body)
    except ValidationError as e:
        raise HTTPException(status_code=422, detail=cast(Any, e.errors()))
    except Exception:
        raise HTTPException(status_code=422, detail="Invalid JSON body")

    if user_in.email:
        existing_user = crud.get_user_by_email(session=session, email=user_in.email)
        if existing_user and existing_user.id != current_user.id:
            raise HTTPException(
                status_code=409, detail="User with this email already exists"
            )

    user_data = user_in.model_dump(exclude_unset=True)
    current_user.sqlmodel_update(user_data)
    session.add(current_user)
    session.commit()
    session.refresh(current_user)

    user_public = UserPublic.model_validate(current_user)
    return JSONResponse(user_public.model_dump(mode="json"))


async def update_password_me(request: Request) -> JSONResponse:
    session = get_db_session()
    current_user = get_current_user(request, session)

    try:
        body_data = await request.json()
        body = UpdatePassword.model_validate(body_data)
    except ValidationError as e:
        raise HTTPException(status_code=422, detail=cast(Any, e.errors()))
    except Exception:
        raise HTTPException(status_code=422, detail="Invalid JSON body")

    verified, _ = verify_password(body.current_password, current_user.hashed_password)
    if not verified:
        raise HTTPException(status_code=400, detail="Incorrect password")
    if body.current_password == body.new_password:
        raise HTTPException(
            status_code=400, detail="New password cannot be the same as the current one"
        )

    hashed_password = get_password_hash(body.new_password)
    current_user.hashed_password = hashed_password
    session.add(current_user)
    session.commit()

    msg = Message(message="Password updated successfully")
    return JSONResponse(msg.model_dump(mode="json"))


async def read_user_me(request: Request) -> JSONResponse:
    session = get_db_session()
    current_user = get_current_user(request, session)

    user_public = UserPublic.model_validate(current_user)
    return JSONResponse(user_public.model_dump(mode="json"))


async def delete_user_me(request: Request) -> JSONResponse:
    session = get_db_session()
    current_user = get_current_user(request, session)

    if current_user.is_superuser:
        raise HTTPException(
            status_code=403, detail="Super users are not allowed to delete themselves"
        )

    session.delete(current_user)
    session.commit()

    msg = Message(message="User deleted successfully")
    return JSONResponse(msg.model_dump(mode="json"))


async def register_user(request: Request) -> JSONResponse:
    session = get_db_session()

    try:
        body = await request.json()
        user_in = UserRegister.model_validate(body)
    except ValidationError as e:
        raise HTTPException(status_code=422, detail=cast(Any, e.errors()))
    except Exception:
        raise HTTPException(status_code=422, detail="Invalid JSON body")

    user = crud.get_user_by_email(session=session, email=user_in.email)
    if user:
        raise HTTPException(
            status_code=400,
            detail="The user with this email already exists in the system",
        )

    user_create = UserCreate.model_validate(user_in)
    user = crud.create_user(session=session, user_create=user_create)

    user_public = UserPublic.model_validate(user)
    return JSONResponse(user_public.model_dump(mode="json"))


async def read_user_by_id(request: Request) -> JSONResponse:
    user_id_str = request.path_params.get("user_id", "")
    try:
        user_id = uuid.UUID(user_id_str)
    except ValueError:
        raise HTTPException(status_code=404, detail="User not found")

    session = get_db_session()
    current_user = get_current_user(request, session)

    user = session.get(User, user_id)
    if user and user.id == current_user.id:
        user_public = UserPublic.model_validate(user)
        return JSONResponse(user_public.model_dump(mode="json"))

    if not current_user.is_superuser:
        raise HTTPException(
            status_code=403,
            detail="The user doesn't have enough privileges",
        )
    if user is None:
        raise HTTPException(status_code=404, detail="User not found")

    user_public = UserPublic.model_validate(user)
    return JSONResponse(user_public.model_dump(mode="json"))


async def update_user(request: Request) -> JSONResponse:
    user_id_str = request.path_params.get("user_id", "")
    try:
        user_id = uuid.UUID(user_id_str)
    except ValueError:
        raise HTTPException(
            status_code=404,
            detail="The user with this id does not exist in the system",
        )

    session = get_db_session()
    get_current_active_superuser(request, session)

    try:
        body = await request.json()
        user_in = UserUpdate.model_validate(body)
    except ValidationError as e:
        raise HTTPException(status_code=422, detail=cast(Any, e.errors()))
    except Exception:
        raise HTTPException(status_code=422, detail="Invalid JSON body")

    db_user = session.get(User, user_id)
    if not db_user:
        raise HTTPException(
            status_code=404,
            detail="The user with this id does not exist in the system",
        )
    if user_in.email:
        existing_user = crud.get_user_by_email(session=session, email=user_in.email)
        if existing_user and existing_user.id != user_id:
            raise HTTPException(
                status_code=409, detail="User with this email already exists"
            )

    db_user = crud.update_user(session=session, db_user=db_user, user_in=user_in)
    user_public = UserPublic.model_validate(db_user)
    return JSONResponse(user_public.model_dump(mode="json"))


async def delete_user(request: Request) -> JSONResponse:
    user_id_str = request.path_params.get("user_id", "")
    try:
        user_id = uuid.UUID(user_id_str)
    except ValueError:
        raise HTTPException(status_code=404, detail="User not found")

    session = get_db_session()
    current_user = get_current_active_superuser(request, session)

    user = session.get(User, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    if user.id == current_user.id:
        raise HTTPException(
            status_code=403, detail="Super users are not allowed to delete themselves"
        )

    statement = sql_delete(Item).where(col(Item.owner_id) == user_id)
    session.exec(statement)
    session.delete(user)
    session.commit()

    msg = Message(message="User deleted successfully")
    return JSONResponse(msg.model_dump(mode="json"))
