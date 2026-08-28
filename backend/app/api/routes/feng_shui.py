"""Feng Shui API Route Handler."""

from typing import Any, cast

from pydantic import ValidationError
from starlette.exceptions import HTTPException
from starlette.requests import Request
from starlette.responses import JSONResponse

from app.api.deps import get_db_session
from app.models import FengShuiRequest
from app.services.feng_shui import FengShuiService


async def analyze_feng_shui(request: Request) -> JSONResponse:
    """Phân tích phong thủy Bát Trạch gia chủ và đánh giá hướng nhà dự kiến."""
    session = get_db_session()
    try:
        body = await request.json()
        req_data = FengShuiRequest.model_validate(body)
    except ValidationError as e:
        raise HTTPException(status_code=422, detail=cast(Any, e.errors()))
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid JSON body format")

    try:
        result = FengShuiService.analyze(session=session, request=req_data)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

    return JSONResponse(result.model_dump(mode="json"))
