import uuid
from typing import Any, cast

from pydantic import ValidationError
from sqlmodel import select
from starlette.exceptions import HTTPException
from starlette.requests import Request
from starlette.responses import JSONResponse

from app.api.deps import get_db_session
from app.models import (
    HousePlan,
    HousePlanPublic,
    HousePlansPublic,
    HouseRecommendationRequest,
)
from app.services.recommendation import RecommendationEngine


async def list_house_plans(_request: Request) -> JSONResponse:
    session = get_db_session()
    plans = list(session.exec(select(HousePlan)).all())
    plans_public = [HousePlanPublic.model_validate(p) for p in plans]
    result = HousePlansPublic(data=plans_public, count=len(plans_public))
    return JSONResponse(result.model_dump(mode="json"))


async def get_house_plan(request: Request) -> JSONResponse:
    session = get_db_session()
    plan_id_str = request.path_params.get("id")
    try:
        plan_id = uuid.UUID(plan_id_str)
    except ValueError, TypeError:
        raise HTTPException(status_code=404, detail="Không tìm thấy mẫu nhà")

    plan = session.get(HousePlan, plan_id)
    if not plan:
        raise HTTPException(status_code=404, detail="Không tìm thấy mẫu nhà")

    plan_public = HousePlanPublic.model_validate(plan)
    return JSONResponse(plan_public.model_dump(mode="json"))


async def recommend_house_plans(request: Request) -> JSONResponse:
    session = get_db_session()
    try:
        body = await request.json()
        rec_request = HouseRecommendationRequest.model_validate(body)
    except ValidationError as e:
        raise HTTPException(status_code=422, detail=cast(Any, e.errors()))
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid JSON body format")

    response = RecommendationEngine.recommend(session, rec_request)
    return JSONResponse(response.model_dump(mode="json"))
