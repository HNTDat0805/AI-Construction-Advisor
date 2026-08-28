"""Construction Schedule API Route Handler."""

from typing import Any, cast

from pydantic import ValidationError
from starlette.exceptions import HTTPException
from starlette.requests import Request
from starlette.responses import JSONResponse

from app.api.deps import get_db_session
from app.models import ConstructionScheduleRequest
from app.services.construction_schedule import ConstructionScheduleService


async def calculate_schedule(request: Request) -> JSONResponse:
    """Tính toán tiến độ 7 giai đoạn thi công xây dựng."""
    session = get_db_session()
    try:
        body = await request.json()
        req_data = ConstructionScheduleRequest.model_validate(body)
    except ValidationError as e:
        raise HTTPException(status_code=422, detail=cast(Any, e.errors()))
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid JSON body format")

    try:
        result = ConstructionScheduleService.calculate(
            session=session, request=req_data
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

    return JSONResponse(result.model_dump(mode="json"))
