from typing import Any, cast

from pydantic import ValidationError
from starlette.exceptions import HTTPException
from starlette.requests import Request
from starlette.responses import JSONResponse

from app.models import LandAnalysisInput
from app.services.land_analysis import LandAnalysisService


async def analyze_land(request: Request) -> JSONResponse:
    try:
        body = await request.json()
        input_data = LandAnalysisInput.model_validate(body)
    except ValidationError as e:
        raise HTTPException(status_code=422, detail=cast(Any, e.errors()))
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid JSON body format")

    result = LandAnalysisService.analyze_land(input_data)
    return JSONResponse(result.model_dump(mode="json"))
