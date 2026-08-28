from datetime import timedelta
from typing import Any, cast

from pydantic import ValidationError
from starlette.exceptions import HTTPException
from starlette.requests import Request
from starlette.responses import HTMLResponse, JSONResponse

from app import crud
from app.api.deps import (
    get_current_active_superuser,
    get_current_user,
    get_db_session,
)
from app.core import security
from app.core.config import settings
from app.models import Message, NewPassword, Token, UserPublic, UserUpdate
from app.utils import (
    generate_password_reset_token,
    generate_reset_password_email,
    send_email,
    verify_password_reset_token,
)


async def login_access_token(request: Request) -> JSONResponse:
    session = get_db_session()

    # Form-data login: username & password
    form_data = await request.form()
    username = form_data.get("username")
    password = form_data.get("password")

    if (
        not username
        or not password
        or not isinstance(username, str)
        or not isinstance(password, str)
    ):
        raise HTTPException(status_code=400, detail="Incorrect email or password")

    user = crud.authenticate(session=session, email=username, password=password)
    if not user:
        raise HTTPException(status_code=400, detail="Incorrect email or password")
    elif not user.is_active:
        raise HTTPException(status_code=400, detail="Inactive user")

    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    token_str = security.create_access_token(
        user.id, expires_delta=access_token_expires
    )
    token = Token(access_token=token_str)
    return JSONResponse(token.model_dump(mode="json"))


async def test_token(request: Request) -> JSONResponse:
    session = get_db_session()
    current_user = get_current_user(request, session)
    user_public = UserPublic.model_validate(current_user)
    return JSONResponse(user_public.model_dump(mode="json"))


async def recover_password(request: Request) -> JSONResponse:
    email = request.path_params.get("email", "")
    session = get_db_session()

    user = crud.get_user_by_email(session=session, email=email)

    if user:
        password_reset_token = generate_password_reset_token(email=email)
        email_data = generate_reset_password_email(
            email_to=user.email, email=email, token=password_reset_token
        )
        send_email(
            email_to=user.email,
            subject=email_data.subject,
            html_content=email_data.html_content,
        )
    msg = Message(
        message="If that email is registered, we sent a password recovery link"
    )
    return JSONResponse(msg.model_dump(mode="json"))


async def reset_password(request: Request) -> JSONResponse:
    try:
        body_data = await request.json()
        body = NewPassword.model_validate(body_data)
    except ValidationError as e:
        raise HTTPException(status_code=422, detail=cast(Any, e.errors()))
    except Exception:
        raise HTTPException(status_code=422, detail="Invalid JSON body")

    session = get_db_session()
    email = verify_password_reset_token(token=body.token)
    if not email:
        raise HTTPException(status_code=400, detail="Invalid token")
    user = crud.get_user_by_email(session=session, email=email)
    if not user:
        raise HTTPException(status_code=400, detail="Invalid token")
    elif not user.is_active:
        raise HTTPException(status_code=400, detail="Inactive user")

    user_in_update = UserUpdate(password=body.new_password)
    crud.update_user(
        session=session,
        db_user=user,
        user_in=user_in_update,
    )
    msg = Message(message="Password updated successfully")
    return JSONResponse(msg.model_dump(mode="json"))


async def recover_password_html_content(request: Request) -> HTMLResponse:
    session = get_db_session()
    get_current_active_superuser(request, session)
    email = request.path_params.get("email", "")

    user = crud.get_user_by_email(session=session, email=email)
    if not user:
        raise HTTPException(
            status_code=404,
            detail="The user with this username does not exist in the system.",
        )
    password_reset_token = generate_password_reset_token(email=email)
    email_data = generate_reset_password_email(
        email_to=user.email, email=email, token=password_reset_token
    )

    return HTMLResponse(
        content=email_data.html_content, headers={"subject:": email_data.subject}
    )
