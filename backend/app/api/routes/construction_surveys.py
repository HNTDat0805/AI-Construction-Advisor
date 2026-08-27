import uuid
from typing import Annotated, Any

import jwt
from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import OAuth2PasswordBearer
from jwt.exceptions import InvalidTokenError
from pydantic import ValidationError

from app.api.deps import SessionDep
from app.core import security
from app.core.config import settings
from app.crud import (
    create_construction_survey,
    get_construction_survey_by_id,
    get_construction_surveys,
)
from app.models import (
    ConstructionSurveyCreate,
    ConstructionSurveyPublic,
    ConstructionSurveysPublic,
    TokenPayload,
    User,
)

reusable_oauth2_optional = OAuth2PasswordBearer(
    tokenUrl=f"{settings.API_V1_STR}/login/access-token",
    auto_error=False,
)


def get_optional_current_user(
    session: SessionDep, token: Annotated[str | None, Depends(reusable_oauth2_optional)]
) -> User | None:
    if not token:
        return None
    try:
        payload = jwt.decode(
            token, settings.SECRET_KEY, algorithms=[security.ALGORITHM]
        )
        token_data = TokenPayload(**payload)
        if token_data.sub:
            user = session.get(User, token_data.sub)
            if user and user.is_active:
                return user
    except (InvalidTokenError, ValidationError):
        return None
    return None


OptionalCurrentUser = Annotated[User | None, Depends(get_optional_current_user)]

router = APIRouter(prefix="/construction-surveys", tags=["construction-surveys"])


@router.post("/", response_model=ConstructionSurveyPublic, name="create_construction_survey")
def create_survey(
    *,
    session: SessionDep,
    current_user: OptionalCurrentUser,
    survey_in: ConstructionSurveyCreate,
) -> Any:
    """
    Create new construction survey.
    """
    owner_id = current_user.id if current_user else None
    survey = create_construction_survey(
        session=session, survey_in=survey_in, owner_id=owner_id
    )
    return survey


@router.get("/{id}", response_model=ConstructionSurveyPublic, name="read_construction_survey")
def read_survey(session: SessionDep, id: uuid.UUID) -> Any:
    """
    Get construction survey by ID.
    """
    survey = get_construction_survey_by_id(session=session, survey_id=id)
    if not survey:
        raise HTTPException(status_code=404, detail="Construction survey not found")
    return survey


@router.get("/", response_model=ConstructionSurveysPublic, name="read_construction_surveys")
def read_surveys(
    session: SessionDep, skip: int = 0, limit: int = 100
) -> Any:
    """
    Retrieve construction surveys list with pagination.
    """
    surveys, count = get_construction_surveys(session=session, skip=skip, limit=limit)
    surveys_public = [ConstructionSurveyPublic.model_validate(s) for s in surveys]
    return ConstructionSurveysPublic(data=surveys_public, count=count)
