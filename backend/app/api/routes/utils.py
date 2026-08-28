from typing import Any, cast

from pydantic import EmailStr, ValidationError
from starlette.exceptions import HTTPException
from starlette.requests import Request
from starlette.responses import JSONResponse

from app.api.deps import get_current_active_superuser, get_db_session
from app.models import Message
from app.utils import generate_test_email, send_email


async def test_email(request: Request) -> JSONResponse:
    session = get_db_session()
    get_current_active_superuser(request, session)
    email_to_raw = request.query_params.get("email_to")
    if not email_to_raw:
        raise HTTPException(status_code=422, detail="Missing email_to query parameter")
    try:
        from pydantic import TypeAdapter

        email_to = TypeAdapter(EmailStr).validate_python(email_to_raw)
    except ValidationError as e:
        raise HTTPException(status_code=422, detail=cast(Any, e.errors()))

    email_data = generate_test_email(email_to=email_to)
    send_email(
        email_to=email_to,
        subject=email_data.subject,
        html_content=email_data.html_content,
    )
    return JSONResponse(
        Message(message="Test email sent").model_dump(mode="json"), status_code=201
    )


async def health_check(_request: Request) -> JSONResponse:
    return JSONResponse(True)
