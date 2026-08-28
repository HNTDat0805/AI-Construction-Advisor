import uuid
from typing import Any, cast

from pydantic import BaseModel, Field, ValidationError
from sqlmodel import select
from starlette.exceptions import HTTPException
from starlette.requests import Request
from starlette.responses import JSONResponse

from app.api.deps import get_db_session
from app.models import HousePlan, Material, MaterialPricePublic
from app.services.material_engine import MaterialEngine
from app.services.price_provider import PriceQueryService


class MaterialCalculateRequest(BaseModel):
    house_plan_id: uuid.UUID
    land_area: float = Field(gt=0)
    number_of_floors: int = Field(ge=1)
    rule_version: str = Field(default="v1.0")


async def calculate_materials(request: Request) -> JSONResponse:
    session = get_db_session()
    try:
        body = await request.json()
        calc_in = MaterialCalculateRequest.model_validate(body)
    except ValidationError as e:
        raise HTTPException(status_code=422, detail=cast(Any, e.errors()))
    except Exception:
        raise HTTPException(status_code=400, detail="Invalid JSON body format")

    house_plan = session.get(HousePlan, calc_in.house_plan_id)
    if not house_plan:
        raise HTTPException(status_code=404, detail="Không tìm thấy mẫu nhà")

    result = MaterialEngine.calculate_materials(
        session=session,
        house_plan=house_plan,
        land_area=calc_in.land_area,
        number_of_floors=calc_in.number_of_floors,
        rule_version=calc_in.rule_version,
    )
    return JSONResponse(result.model_dump(mode="json"))


async def list_material_prices(_request: Request) -> JSONResponse:
    session = get_db_session()
    materials = list(session.exec(select(Material)).all())
    results: list[dict[str, Any]] = []

    for mat in materials:
        price_rec, status = PriceQueryService.get_material_price(session, mat.code)
        price_public = None
        if price_rec:
            price_public = MaterialPricePublic(
                id=price_rec.id,
                material_code=price_rec.material_code,
                price=price_rec.price,
                currency=price_rec.currency,
                source=price_rec.source,
                source_url=price_rec.source_url,
                collected_at=price_rec.collected_at,
                status=status,
            ).model_dump(mode="json")

        results.append(
            {
                "material_code": mat.code,
                "material_name": mat.name,
                "category": mat.category,
                "unit": mat.unit,
                "price": price_public,
                "status": status,
            }
        )

    return JSONResponse(results)
