"""Construction Schedule Service using database-driven productivity norms."""

import logging
import math

from sqlmodel import Session, col, select

from app.models import (
    ConstructionPhaseItem,
    ConstructionScheduleNorm,
    ConstructionScheduleRequest,
    ConstructionScheduleResult,
)

logger = logging.getLogger(__name__)


class ConstructionScheduleService:
    @classmethod
    def calculate(
        cls, session: Session, request: ConstructionScheduleRequest
    ) -> ConstructionScheduleResult:
        """Calculates project construction timeline phases based on DB productivity norms.

        Formula per phase:
        duration_days = ceil(base_days + (total_area / 100.0) * days_per_100m2 * (floor_multiplier ^ (floors - 1)))
        """
        if request.total_construction_area <= 0:
            raise ValueError("Tổng diện tích xây dựng phải lớn hơn 0.")
        if request.number_of_floors < 1:
            raise ValueError("Số tầng phải từ 1 trở lên.")

        # Fetch active norms from database sorted by sequence_order
        norms = session.exec(
            select(ConstructionScheduleNorm)
            .where(ConstructionScheduleNorm.active == True)  # noqa: E712
            .order_by(col(ConstructionScheduleNorm.sequence_order))
        ).all()

        if not norms:
            raise ValueError(
                "Không tìm thấy quy định định mức thời gian thi công trong CSDL."
            )

        phase_items: list[ConstructionPhaseItem] = []
        current_day_offset = 0
        prev_phase_code: str | None = None

        for norm in norms:
            # Floor multiplier scaling factor for multistory construction complexity
            floor_factor = norm.floor_multiplier ** (request.number_of_floors - 1)
            raw_days = (
                norm.base_days
                + (request.total_construction_area / 100.0)
                * norm.days_per_100m2
                * floor_factor
            )
            duration_days = max(1, math.ceil(raw_days))

            start_offset = current_day_offset
            end_offset = start_offset + duration_days
            dependencies = [prev_phase_code] if prev_phase_code else []

            phase_items.append(
                ConstructionPhaseItem(
                    phase_code=norm.phase_code,
                    phase_name=norm.phase_name,
                    duration_days=duration_days,
                    sequence_order=norm.sequence_order,
                    start_day_offset=start_offset,
                    end_day_offset=end_offset,
                    dependencies=dependencies,
                )
            )

            current_day_offset = end_offset
            prev_phase_code = norm.phase_code

        total_calendar_days = current_day_offset
        assumptions = (
            f"Tiến độ ước tính dựa trên tổng diện tích xây dựng {request.total_construction_area:.1f}m², "
            f"{request.number_of_floors} tầng với {len(phase_items)} giai đoạn thi công chuẩn."
        )

        return ConstructionScheduleResult(
            total_construction_area=request.total_construction_area,
            number_of_floors=request.number_of_floors,
            total_calendar_days=total_calendar_days,
            phases=phase_items,
            assumptions=assumptions,
        )
