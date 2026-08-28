"""Cost Estimation Engine with Immutable DB Snapshot Generation."""

import logging

from sqlmodel import Session

from app.core.config import settings
from app.models import (
    Estimate,
    EstimateCalculateRequest,
    EstimateItem,
    EstimatePublic,
    HousePlan,
    MaterialPriceStatus,
)
from app.services.material_engine import MaterialEngine
from app.services.price_provider import PriceQueryService

logger = logging.getLogger(__name__)


class CostEstimationEngine:
    @classmethod
    def calculate_estimate(
        cls,
        session: Session,
        request: EstimateCalculateRequest,
        rule_version: str = "v1.0",
    ) -> EstimatePublic:
        # 1. Fetch HousePlan
        house_plan = session.get(HousePlan, request.house_plan_id)
        if not house_plan:
            raise ValueError(f"Không tìm thấy mẫu nhà ID '{request.house_plan_id}'")

        # 2. Compute material quantities
        mat_result = MaterialEngine.calculate_materials(
            session=session,
            house_plan=house_plan,
            land_area=request.land_area,
            number_of_floors=request.number_of_floors,
            rule_version=rule_version,
        )

        has_missing_prices = False
        subtotal_cost = 0.0
        estimate_items: list[EstimateItem] = []

        # 3. Query price snapshot for each material
        for item in mat_result.items:
            price_rec, status = PriceQueryService.get_material_price(
                session, item.material_code
            )

            unit_price: float | None = None
            total_item_price: float | None = None
            price_source: str | None = None
            collected_at = None

            if price_rec is not None:
                price_source = price_rec.source
                collected_at = price_rec.collected_at
                unit_price = price_rec.price
                total_item_price = item.quantity * unit_price

            if status != MaterialPriceStatus.AVAILABLE:
                has_missing_prices = True

            if total_item_price is not None:
                subtotal_cost += total_item_price

            estimate_items.append(
                EstimateItem(
                    category=item.category,
                    material_code=item.material_code,
                    material_name=item.material_name,
                    quantity=item.quantity,
                    unit=item.unit,
                    unit_price=unit_price,
                    total_price=total_item_price,
                    price_source=price_source,
                    price_collected_at=collected_at,
                    price_status=status,
                )
            )

        # Contingency and total calculation
        contingency_cost = subtotal_cost * settings.ESTIMATE_CONTINGENCY_RATIO
        total_cost = subtotal_cost + contingency_cost

        assumptions = (
            f"Dự toán được lập dựa trên định mức {rule_version}. Chi phí dự phòng {settings.ESTIMATE_CONTINGENCY_RATIO * 100:.0f}% ({contingency_cost:,.0f} VNĐ). "
            "Đây là dự toán vật tư thô và hoàn thiện cơ bản sơ bộ."
        )

        # 4. Save Immutable Estimate Snapshot to Database
        estimate = Estimate(
            survey_id=request.survey_id,
            house_plan_id=request.house_plan_id,
            rule_version_used=rule_version,
            total_area=mat_result.total_construction_area,
            subtotal_cost=round(subtotal_cost, 2),
            total_cost=round(total_cost, 2),
            currency="VND",
            has_missing_prices=has_missing_prices,
            assumptions=assumptions,
        )

        session.add(estimate)
        session.commit()
        session.refresh(estimate)

        for e_item in estimate_items:
            e_item.estimate_id = estimate.id
            session.add(e_item)

        session.commit()
        session.refresh(estimate)

        return EstimatePublic.model_validate(estimate)
