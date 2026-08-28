from app.models import LandAnalysisInput
from app.services.land_analysis import LandAnalysisService


def test_land_analysis_valid() -> None:
    inp = LandAnalysisInput(
        land_area=100.0,
        land_length=20.0,
        land_width=5.0,
        desired_floors=2,
        bedroom_count=3,
        bathroom_count=2,
        estimated_budget=1500000000.0,
    )
    res = LandAnalysisService.analyze_land(inp)
    assert res.is_valid is True
    assert res.max_allowed_construction_density == 0.85
    assert res.max_building_footprint_area == 85.0
    assert res.estimated_total_usable_area == 170.0
    assert len(res.warnings) == 0


def test_land_analysis_area_mismatch_warning() -> None:
    inp = LandAnalysisInput(
        land_area=150.0,  # 5x20 is 100, so 150 is mismatch
        land_length=20.0,
        land_width=5.0,
        desired_floors=2,
        bedroom_count=3,
        bathroom_count=2,
    )
    res = LandAnalysisService.analyze_land(inp)
    assert res.is_valid is False
    assert len(res.warnings) > 0
    assert "Diện tích đất khai báo" in res.warnings[0]
