import pytest
from pydantic import ValidationError
from sqlmodel import Session

from app.models import ConstructionScheduleRequest
from app.services.construction_schedule import ConstructionScheduleService


def test_construction_schedule_service_calculate(db: Session) -> None:
    req = ConstructionScheduleRequest(
        total_construction_area=150.0,
        number_of_floors=2,
    )
    result = ConstructionScheduleService.calculate(db, req)

    assert result.total_construction_area == 150.0
    assert result.number_of_floors == 2
    assert len(result.phases) == 7
    assert result.total_calendar_days > 0

    # Test sequence order and non-overlapping offsets
    prev_end = 0
    for idx, phase in enumerate(result.phases):
        assert phase.sequence_order == idx + 1
        assert phase.start_day_offset == prev_end
        assert phase.end_day_offset > phase.start_day_offset
        assert phase.duration_days == phase.end_day_offset - phase.start_day_offset
        prev_end = phase.end_day_offset

    assert result.total_calendar_days == prev_end


def test_construction_schedule_invalid_inputs() -> None:
    with pytest.raises(ValidationError):
        ConstructionScheduleRequest(total_construction_area=0, number_of_floors=2)

    with pytest.raises(ValidationError):
        ConstructionScheduleRequest(total_construction_area=100.0, number_of_floors=0)
