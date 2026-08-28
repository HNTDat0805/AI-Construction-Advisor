import uuid
from collections.abc import Generator
from typing import cast

import jwt
from jwt.exceptions import InvalidTokenError
from pydantic import ValidationError
from sqlmodel import Session
from starlette.exceptions import HTTPException
from starlette.requests import Request

from app.core import security
from app.core.config import settings
from app.core.db import engine
from app.models import TokenPayload, User


def get_db() -> Generator[Session]:
    with Session(engine) as session:
        yield session


def get_db_session() -> Session:
    from app.main import app

    if hasattr(app, "dependency_overrides") and get_db in app.dependency_overrides:
        override_fn = app.dependency_overrides[get_db]
        gen = override_fn()
        return cast(Session, next(gen))
    return Session(engine)


def extract_token_from_request(request: Request) -> str | None:
    auth_header = request.headers.get("Authorization")
    if not auth_header:
        return None
    parts = auth_header.split()
    if len(parts) == 2 and parts[0].lower() == "bearer":
        return parts[1]
    return None


def get_current_user(request: Request, session: Session) -> User:
    token = extract_token_from_request(request)
    if not token:
        raise HTTPException(
            status_code=403,
            detail="Could not validate credentials",
        )
    try:
        payload = jwt.decode(
            token, settings.SECRET_KEY, algorithms=[security.ALGORITHM]
        )
        token_data = TokenPayload(**payload)
    except InvalidTokenError, ValidationError:
        raise HTTPException(
            status_code=403,
            detail="Could not validate credentials",
        )
    if not token_data.sub:
        raise HTTPException(
            status_code=403,
            detail="Could not validate credentials",
        )
    try:
        user_id = uuid.UUID(token_data.sub) if token_data.sub else None
    except ValueError, TypeError:
        user_id = token_data.sub  # type: ignore
    user = session.get(User, user_id) if user_id else None
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    if not user.is_active:
        raise HTTPException(status_code=400, detail="Inactive user")
    return user


def get_current_active_superuser(request: Request, session: Session) -> User:
    current_user = get_current_user(request, session)
    if not current_user.is_superuser:
        raise HTTPException(
            status_code=403, detail="The user doesn't have enough privileges"
        )
    return current_user
