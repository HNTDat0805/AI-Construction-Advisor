"""Admin Customer Lead & Consultation Management API Routes."""

import math
from typing import Any, cast
import uuid

from pydantic import ValidationError
from sqlmodel import Session, col, func, select
from starlette.exceptions import HTTPException
from starlette.requests import Request
from starlette.responses import JSONResponse

from app.api.deps import get_current_active_superuser, get_db_session
from app.models import (
    AdminDashboardStats,
    ConstructionSurvey,
    ConstructionSurveyPublic,
    Customer,
    CustomerLeadDetailPublic,
    CustomerPublic,
    CustomersPublic,
    CustomerStatus,
    CustomerStatusUpdate,
    HousePlan,
    HousePlanPublic,
    HouseSelection,
    HouseSelectionPublic,
)


async def list_admin_customers(request: Request) -> JSONResponse:
    """[ADMIN] Lấy danh sách khách hàng & mẫu nhà đã chốt (Phân trang, Lọc, Tìm kiếm)."""
    session: Session = get_db_session()
    get_current_active_superuser(request, session)

    params = request.query_params
    search = params.get("search", "").strip()
    status_filter = params.get("status", "").strip()
    page = max(1, int(params.get("page", 1)))
    limit = max(1, min(100, int(params.get("limit", 10))))
    offset = (page - 1) * limit

    # Build customer query
    query = select(Customer)

    if search:
        search_pattern = f"%{search}%"
        query = query.where(
            (col(Customer.full_name).ilike(search_pattern))
            | (col(Customer.phone).ilike(search_pattern))
            | (col(Customer.email).ilike(search_pattern))
        )

    # If status filter is applied, join with HouseSelection
    if status_filter:
        try:
            target_status = CustomerStatus(status_filter)
            query = query.join(HouseSelection).where(HouseSelection.status == target_status)
        except ValueError:
            raise HTTPException(
                status_code=400, detail=f"Trạng thái '{status_filter}' không hợp lệ."
            )

    query = query.order_by(col(Customer.created_at).desc())

    # Count total
    count_query = select(func.count()).select_from(query.subquery())
    total_count = session.exec(count_query).one()

    # Execute paginated query
    customers = session.exec(query.offset(offset).limit(limit)).all()

    items: list[CustomerLeadDetailPublic] = []
    for cust in customers:
        # Fetch latest house selection
        selection_stmt = (
            select(HouseSelection)
            .where(HouseSelection.customer_id == cust.id)
            .order_by(col(HouseSelection.selected_at).desc())
        )
        selection = session.exec(selection_stmt).first()

        selected_plan: HousePlanPublic | None = None
        selection_public: HouseSelectionPublic | None = None

        if selection:
            house_plan = session.get(HousePlan, selection.house_plan_id)
            if house_plan:
                selected_plan = HousePlanPublic.model_validate(house_plan)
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
                house_plan=selected_plan,
            )

        # Fetch latest survey
        survey_stmt = (
            select(ConstructionSurvey)
            .where(ConstructionSurvey.customer_id == cust.id)
            .order_by(col(ConstructionSurvey.created_at).desc())
        )
        latest_survey = session.exec(survey_stmt).first()
        survey_public = (
            ConstructionSurveyPublic.model_validate(latest_survey)
            if latest_survey
            else None
        )

        customer_public = CustomerPublic(
            id=cust.id,
            full_name=cust.full_name,
            phone=cust.phone,
            email=cust.email,
            created_at=cust.created_at,
            updated_at=cust.updated_at,
        )

        items.append(
            CustomerLeadDetailPublic(
                customer=customer_public,
                latest_survey=survey_public,
                selected_house_plan=selected_plan,
                selection=selection_public,
            )
        )

    response = CustomersPublic(data=items, count=total_count)
    return JSONResponse(response.model_dump(mode="json"))


async def get_admin_customer_detail(request: Request) -> JSONResponse:
    """[ADMIN] Lấy thông tin chi tiết một khách hàng theo ID."""
    session: Session = get_db_session()
    get_current_active_superuser(request, session)

    customer_id_str = request.path_params.get("id")
    try:
        customer_id = uuid.UUID(customer_id_str)
    except (ValueError, TypeError):
        raise HTTPException(status_code=400, detail="Customer ID không hợp lệ.")

    cust = session.get(Customer, customer_id)
    if not cust:
        raise HTTPException(status_code=404, detail="Không tìm thấy khách hàng.")

    # Fetch latest house selection
    selection_stmt = (
        select(HouseSelection)
        .where(HouseSelection.customer_id == cust.id)
        .order_by(col(HouseSelection.selected_at).desc())
    )
    selection = session.exec(selection_stmt).first()

    selected_plan: HousePlanPublic | None = None
    selection_public: HouseSelectionPublic | None = None

    if selection:
        house_plan = session.get(HousePlan, selection.house_plan_id)
        if house_plan:
            selected_plan = HousePlanPublic.model_validate(house_plan)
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
            house_plan=selected_plan,
        )

    # Fetch latest survey
    survey_stmt = (
        select(ConstructionSurvey)
        .where(ConstructionSurvey.customer_id == cust.id)
        .order_by(col(ConstructionSurvey.created_at).desc())
    )
    latest_survey = session.exec(survey_stmt).first()
    survey_public = (
        ConstructionSurveyPublic.model_validate(latest_survey)
        if latest_survey
        else None
    )

    customer_public = CustomerPublic(
        id=cust.id,
        full_name=cust.full_name,
        phone=cust.phone,
        email=cust.email,
        created_at=cust.created_at,
        updated_at=cust.updated_at,
    )

    detail = CustomerLeadDetailPublic(
        customer=customer_public,
        latest_survey=survey_public,
        selected_house_plan=selected_plan,
        selection=selection_public,
    )
    return JSONResponse(detail.model_dump(mode="json"))


async def update_admin_customer_status(request: Request) -> JSONResponse:
    """[ADMIN] Cập nhật trạng thái chăm sóc lead khách hàng (NEW, CONTACTED, CONSULTING, CLOSED)."""
    session: Session = get_db_session()
    get_current_active_superuser(request, session)

    customer_id_str = request.path_params.get("id")
    try:
        customer_id = uuid.UUID(customer_id_str)
    except (ValueError, TypeError):
        raise HTTPException(status_code=400, detail="Customer ID không hợp lệ.")

    cust = session.get(Customer, customer_id)
    if not cust:
        raise HTTPException(status_code=404, detail="Không tìm thấy khách hàng.")

    try:
        body = await request.json()
        payload = CustomerStatusUpdate.model_validate(body)
    except ValidationError as e:
        raise HTTPException(status_code=422, detail=cast(Any, e.errors()))
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid JSON format")

    selection_stmt = (
        select(HouseSelection)
        .where(HouseSelection.customer_id == cust.id)
        .order_by(col(HouseSelection.selected_at).desc())
    )
    selection = session.exec(selection_stmt).first()

    if not selection:
        # If no selection exists, create one with default house plan
        first_plan = session.exec(select(HousePlan)).first()
        if not first_plan:
            raise HTTPException(
                status_code=400, detail="Chưa có mẫu nhà trong hệ thống."
            )
        selection = HouseSelection(
            customer_id=cust.id,
            house_plan_id=first_plan.id,
            status=payload.status,
            notes=payload.notes,
        )
        session.add(selection)
    else:
        selection.status = payload.status
        if payload.notes is not None:
            selection.notes = payload.notes

    session.commit()
    session.refresh(selection)

    house_plan = session.get(HousePlan, selection.house_plan_id)
    selected_plan = (
        HousePlanPublic.model_validate(house_plan) if house_plan else None
    )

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
        house_plan=selected_plan,
    )
    return JSONResponse(selection_public.model_dump(mode="json"))


async def get_admin_dashboard_stats(request: Request) -> JSONResponse:
    """[ADMIN] Lấy số liệu thống kê KPI cho Dashboard Quản trị."""
    session: Session = get_db_session()
    get_current_active_superuser(request, session)

    total_customers = session.exec(select(func.count(Customer.id))).one()

    new_leads = session.exec(
        select(func.count(HouseSelection.id)).where(
            HouseSelection.status == CustomerStatus.NEW
        )
    ).one()

    contacted_leads = session.exec(
        select(func.count(HouseSelection.id)).where(
            HouseSelection.status == CustomerStatus.CONTACTED
        )
    ).one()

    consulting_leads = session.exec(
        select(func.count(HouseSelection.id)).where(
            HouseSelection.status == CustomerStatus.CONSULTING
        )
    ).one()

    closed_leads = session.exec(
        select(func.count(HouseSelection.id)).where(
            HouseSelection.status == CustomerStatus.CLOSED
        )
    ).one()

    stats = AdminDashboardStats(
        total_customers=total_customers,
        new_leads=new_leads,
        contacted_leads=contacted_leads,
        consulting_leads=consulting_leads,
        closed_leads=closed_leads,
    )
    return JSONResponse(stats.model_dump(mode="json"))
