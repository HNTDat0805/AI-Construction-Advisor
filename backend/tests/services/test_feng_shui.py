import pytest
from sqlmodel import Session

from app.models import FengShuiGroup, FengShuiRating, FengShuiRequest
from app.services.feng_shui import FengShuiService


def test_calculate_cung_menh_male_female() -> None:
    # Male 1990: sum=19->10->1, 10-1=9 -> Ly (Đông Tứ Mệnh)
    cung, group = FengShuiService.calculate_cung_menh(1990, "male")
    assert cung == "Ly"
    assert group == FengShuiGroup.DONG_TU_MENH

    # Female 1990: sum=1, 5+1=6 -> Ly (Đông Tứ Mệnh)
    cung_f, group_f = FengShuiService.calculate_cung_menh(1990, "female")
    assert cung_f == "Ly"
    assert group_f == FengShuiGroup.DONG_TU_MENH

    # Male 1985: sum=23->5, 10-5=5 -> Khôn (Tây Tứ Mệnh)
    cung_85, group_85 = FengShuiService.calculate_cung_menh(1985, "male")
    assert cung_85 == "Khôn"
    assert group_85 == FengShuiGroup.TAY_TU_MENH


def test_calculate_cung_menh_invalid_inputs() -> None:
    with pytest.raises(ValueError, match="1899"):
        FengShuiService.calculate_cung_menh(1899, "male")

    with pytest.raises(ValueError, match="2101"):
        FengShuiService.calculate_cung_menh(2101, "female")

    with pytest.raises(ValueError, match="Giới tính"):
        FengShuiService.calculate_cung_menh(1995, "invalid")


def test_feng_shui_service_analyze(db: Session) -> None:
    req = FengShuiRequest(
        birth_year=1990,
        gender="male",
        proposed_direction="Đông",
    )
    result = FengShuiService.analyze(db, req)

    assert result.cung_menh == "Ly"
    assert result.group == FengShuiGroup.DONG_TU_MENH
    assert len(result.favorable_directions) > 0
    assert len(result.avoided_directions) > 0
    assert result.proposed_direction_evaluation is not None
    assert result.proposed_direction_evaluation.direction == "Đông"
    assert result.proposed_direction_evaluation.rating == FengShuiRating.SINH_KHI
    assert "tham khảo truyền thống" in result.disclaimer
