"""Master Proposal API Route Handler."""

from typing import Any, cast

from pydantic import ValidationError
from starlette.exceptions import HTTPException
from starlette.requests import Request
from starlette.responses import JSONResponse

from app.api.deps import get_db_session
from app.models import FinalProposalRequest
from app.services.proposal_orchestrator import ProposalOrchestrator


async def generate_proposal(request: Request) -> JSONResponse:
    """Lập phương án tư vấn xây dựng tổng thể end-to-end."""
    session = get_db_session()
    try:
        body = await request.json()
        req_data = FinalProposalRequest.model_validate(body)
    except ValidationError as e:
        raise HTTPException(status_code=422, detail=cast(Any, e.errors()))
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid JSON body format")

    try:
        result = ProposalOrchestrator.generate_proposal(
            session=session, request=req_data
        )
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

    return JSONResponse(result.model_dump(mode="json"))
