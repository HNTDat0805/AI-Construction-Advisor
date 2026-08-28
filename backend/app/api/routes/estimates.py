import uuid
from typing import Any, cast

from pydantic import ValidationError
from starlette.exceptions import HTTPException
from starlette.requests import Request
from starlette.responses import JSONResponse

from app.api.deps import get_db_session
from app.models import Estimate, EstimateCalculateRequest, EstimatePublic
from app.services.cost_engine import CostEstimationEngine


async def create_estimate(request: Request) -> JSONResponse:
    session = get_db_session()
    try:
        body = await request.json()
        est_req = EstimateCalculateRequest.model_validate(body)
    except ValidationError as e:
        raise HTTPException(status_code=422, detail=cast(Any, e.errors()))
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid JSON body format")

    try:
        estimate_public = CostEstimationEngine.calculate_estimate(session, est_req)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))

    return JSONResponse(estimate_public.model_dump(mode="json"), status_code=201)


async def get_estimate(request: Request) -> JSONResponse:
    session = get_db_session()
    est_id_str = request.path_params.get("id")
    try:
        est_id = uuid.UUID(est_id_str)
    except ValueError, TypeError:
        raise HTTPException(status_code=404, detail="Không tìm thấy dự toán chi phí")

    estimate = session.get(Estimate, est_id)
    if not estimate:
        raise HTTPException(status_code=404, detail="Không tìm thấy dự toán chi phí")

    estimate_public = EstimatePublic.model_validate(estimate)
    return JSONResponse(estimate_public.model_dump(mode="json"))
