"""Public House Selection Confirmation Route Handler."""

from typing import Any, cast
import uuid

from pydantic import ValidationError
from sqlmodel import Session, col, select
from starlette.exceptions import HTTPException
from starlette.requests import Request
from starlette.responses import JSONResponse

from app.api.deps import get_db_session
from app.models import (
    ConstructionSurvey,
    Customer,
    CustomerStatus,
    HousePlan,
    HousePlanPublic,
    HouseSelection,
    HouseSelectionConfirmRequest,
    HouseSelectionPublic,
)


async def confirm_house_selection(request: Request) -> JSONResponse:
    """[PUBLIC GUEST] Khách hàng vãng lai xác nhận / chốt mẫu nhà mong muốn (Không cần đăng nhập)."""
    session: Session = get_db_session()
    try:
        body = await request.json()
        payload = HouseSelectionConfirmRequest.model_validate(body)
    except ValidationError as e:
        raise HTTPException(status_code=422, detail=cast(Any, e.errors()))
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid JSON format")

    # 1. Validate HousePlan exists
    house_plan = session.get(HousePlan, payload.house_plan_id)
    if not house_plan:
        raise HTTPException(
            status_code=404,
            detail=f"Không tìm thấy mẫu nhà ID '{payload.house_plan_id}' trong CSDL.",
        )

    # 2. Validate Survey if provided
    survey_id: uuid.UUID | None = None
    if payload.survey_id:
        survey = session.get(ConstructionSurvey, payload.survey_id)
        if survey:
            survey_id = survey.id

    # 3. Find or Create Customer by phone
    clean_phone = payload.phone.strip()
    clean_name = payload.full_name.strip()
    clean_email = payload.email.strip() if payload.email else None

    stmt = select(Customer).where(Customer.phone == clean_phone)
    customer = session.exec(stmt).first()

    if not customer:
        customer = Customer(
            full_name=clean_name,
            phone=clean_phone,
            email=clean_email,
        )
        session.add(customer)
        session.commit()
        session.refresh(customer)
    else:
        # Update customer details if missing
        if clean_name and customer.full_name != clean_name:
            customer.full_name = clean_name
        if clean_email and not customer.email:
            customer.email = clean_email
        session.add(customer)
        session.commit()
        session.refresh(customer)

    # 4. Check for existing HouseSelection for Idempotency (prevent duplicate spam)
    existing_stmt = select(HouseSelection).where(
        HouseSelection.customer_id == customer.id,
        HouseSelection.house_plan_id == house_plan.id,
    )
    selection = session.exec(existing_stmt).first()

    if not selection:
        selection = HouseSelection(
            customer_id=customer.id,
            survey_id=survey_id,
            house_plan_id=house_plan.id,
            status=CustomerStatus.NEW,
            notes=payload.notes,
        )
        session.add(selection)
    else:
        # Update notes and status if previously re-selected
        if payload.notes:
            selection.notes = payload.notes
        if survey_id and not selection.survey_id:
            selection.survey_id = survey_id
        session.add(selection)

    session.commit()
    session.refresh(selection)

    # 5. Build public response
    plan_public = HousePlanPublic.model_validate(house_plan)
    selection_public = HouseSelectionPublic(
        id=selection.id,
        customer_id=selection.customer_id,
        survey_id=selection.survey_id,
        house_plan_id=selection.house_plan_id,
        status=selection.status,
        notes=selection.notes,
        selected_at=selection.selected_at,
        created_at=selection.created_at,
        updated_at=selection.updated_at,
        house_plan=plan_public,
    )

    return JSONResponse(selection_public.model_dump(mode="json"), status_code=201)
