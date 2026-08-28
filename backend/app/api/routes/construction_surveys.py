import uuid
from typing import Any, cast

import jwt
from jwt.exceptions import InvalidTokenError
from pydantic import ValidationError
from starlette.exceptions import HTTPException
from starlette.requests import Request
from starlette.responses import JSONResponse

from app.api.deps import extract_token_from_request, get_current_user, get_db_session
from app.core import security
from app.core.config import settings
from app.crud import (
    create_construction_survey,
    delete_construction_survey,
    get_construction_survey_by_id,
    get_construction_surveys,
    update_construction_survey,
)
from app.models import (
    ConstructionSurveyCreate,
    ConstructionSurveyPublic,
    ConstructionSurveysPublic,
    ConstructionSurveyUpdate,
    Message,
    TokenPayload,
    User,
)


def get_optional_current_user(request: Request) -> User | None:
    token = extract_token_from_request(request)
    if not token:
        return None
    try:
        session = get_db_session()
        payload = jwt.decode(
            token, settings.SECRET_KEY, algorithms=[security.ALGORITHM]
        )
        token_data = TokenPayload(**payload)
        if token_data.sub:
            user = session.get(User, token_data.sub)
            if user and user.is_active:
                return user
    except InvalidTokenError, ValidationError:
        return None
    return None


async def create_survey(request: Request) -> JSONResponse:
    session = get_db_session()
    current_user = get_optional_current_user(request)

    try:
        body = await request.json()
        survey_in = ConstructionSurveyCreate.model_validate(body)
    except ValidationError as e:
        raise HTTPException(status_code=422, detail=cast(Any, e.errors()))
    except Exception:
        raise HTTPException(status_code=422, detail="Invalid JSON body")

    owner_id = current_user.id if current_user else None
    survey = create_construction_survey(
        session=session, survey_in=survey_in, owner_id=owner_id
    )
    survey_public = ConstructionSurveyPublic.model_validate(survey)
    return JSONResponse(survey_public.model_dump(mode="json"))


async def read_survey(request: Request) -> JSONResponse:
    survey_id_str = request.path_params.get("id", "")
    try:
        survey_id = uuid.UUID(survey_id_str)
    except ValueError:
        raise HTTPException(status_code=404, detail="Construction survey not found")

    session = get_db_session()
    survey = get_construction_survey_by_id(session=session, survey_id=survey_id)
    if not survey:
        raise HTTPException(status_code=404, detail="Construction survey not found")

    survey_public = ConstructionSurveyPublic.model_validate(survey)
    return JSONResponse(survey_public.model_dump(mode="json"))


async def read_surveys(request: Request) -> JSONResponse:
    skip = int(request.query_params.get("skip", 0))
    limit = int(request.query_params.get("limit", 100))

    session = get_db_session()
    surveys, count = get_construction_surveys(session=session, skip=skip, limit=limit)
    surveys_public = [ConstructionSurveyPublic.model_validate(s) for s in surveys]
    res = ConstructionSurveysPublic(data=surveys_public, count=count)
    return JSONResponse(res.model_dump(mode="json"))


async def update_survey(request: Request) -> JSONResponse:
    survey_id_str = request.path_params.get("id", "")
    try:
        survey_id = uuid.UUID(survey_id_str)
    except ValueError:
        raise HTTPException(status_code=404, detail="Construction survey not found")

    session = get_db_session()
    current_user = get_current_user(request, session)

    survey = get_construction_survey_by_id(session=session, survey_id=survey_id)
    if not survey:
        raise HTTPException(status_code=404, detail="Construction survey not found")

    if not current_user.is_superuser and (survey.owner_id != current_user.id):
        raise HTTPException(status_code=403, detail="Not enough permissions")

    try:
        body = await request.json()
        survey_in = ConstructionSurveyUpdate.model_validate(body)
    except ValidationError as e:
        raise HTTPException(status_code=422, detail=cast(Any, e.errors()))
    except Exception:
        raise HTTPException(status_code=422, detail="Invalid JSON body")

    updated_survey = update_construction_survey(
        session=session, db_survey=survey, survey_in=survey_in
    )
    survey_public = ConstructionSurveyPublic.model_validate(updated_survey)
    return JSONResponse(survey_public.model_dump(mode="json"))


async def delete_survey(request: Request) -> JSONResponse:
    survey_id_str = request.path_params.get("id", "")
    try:
        survey_id = uuid.UUID(survey_id_str)
    except ValueError:
        raise HTTPException(status_code=404, detail="Construction survey not found")

    session = get_db_session()
    current_user = get_current_user(request, session)

    survey = get_construction_survey_by_id(session=session, survey_id=survey_id)
    if not survey:
        raise HTTPException(status_code=404, detail="Construction survey not found")

    if not current_user.is_superuser and (survey.owner_id != current_user.id):
        raise HTTPException(status_code=403, detail="Not enough permissions")

    delete_construction_survey(session=session, db_survey=survey)
    msg = Message(message="Construction survey deleted successfully")
    return JSONResponse(msg.model_dump(mode="json"))
