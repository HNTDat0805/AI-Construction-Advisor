from unittest.mock import MagicMock

import pytest

from app.models import HousePlan, LandAnalysisInput
from app.services.ai_service import (
    GeminiAIProvider,
    GeminiAPIError,
    GeminiConfigurationError,
)


def test_gemini_provider_missing_api_key() -> None:
    provider = GeminiAIProvider(api_key="")
    candidates = [
        HousePlan(
            code="NP-2T-5X15",
            title="Nhà Phố 2 Tầng Modern",
            number_of_floors=2,
            bedroom_count=3,
            bathroom_count=2,
            architectural_style="Modern",
            min_land_width=5.0,
            min_land_length=15.0,
            min_land_area=75.0,
            estimated_construction_area=120.0,
            reference_cost_range_min=1000000000.0,
            reference_cost_range_max=1200000000.0,
        )
    ]
    input_data = LandAnalysisInput(
        land_area=100.0,
        land_length=20.0,
        land_width=5.0,
        desired_floors=2,
        bedroom_count=3,
        bathroom_count=2,
    )

    with pytest.raises(
        GeminiConfigurationError, match="GEMINI_API_KEY chưa được cấu hình"
    ):
        provider.rank_and_explain_candidates(candidates, input_data)


def test_gemini_provider_successful_ranking() -> None:
    provider = GeminiAIProvider(api_key="mock_test_key", model="gemini-2.5-flash")

    # Mock client and response
    mock_client = MagicMock()
    mock_response = MagicMock()
    mock_response.text = '{"evaluations": [{"code": "NP-2T-5X15", "match_score": 95.0, "reasons": ["Đúng số tầng và phòng ngủ."], "warnings": []}]}'
    mock_client.models.generate_content.return_value = mock_response

    provider._get_client = lambda: mock_client  # type: ignore[assignment]

    candidates = [
        HousePlan(
            code="NP-2T-5X15",
            title="Nhà Phố 2 Tầng Modern",
            number_of_floors=2,
            bedroom_count=3,
            bathroom_count=2,
            architectural_style="Modern",
            min_land_width=5.0,
            min_land_length=15.0,
            min_land_area=75.0,
            estimated_construction_area=120.0,
            reference_cost_range_min=1000000000.0,
            reference_cost_range_max=1200000000.0,
        )
    ]
    input_data = LandAnalysisInput(
        land_area=100.0,
        land_length=20.0,
        land_width=5.0,
        desired_floors=2,
        bedroom_count=3,
        bathroom_count=2,
    )

    results = provider.rank_and_explain_candidates(candidates, input_data)

    assert len(results) == 1
    assert results[0]["code"] == "NP-2T-5X15"
    assert results[0]["match_score"] == 95.0
    assert "Đúng số tầng và phòng ngủ." in results[0]["reasons"]


def test_gemini_provider_empty_response_raises_error() -> None:
    provider = GeminiAIProvider(api_key="mock_test_key")

    mock_client = MagicMock()
    mock_response = MagicMock()
    mock_response.text = None
    mock_client.models.generate_content.return_value = mock_response

    provider._get_client = lambda: mock_client  # type: ignore[assignment]

    candidates = []
    input_data = LandAnalysisInput(
        land_area=100.0,
        land_length=20.0,
        land_width=5.0,
        desired_floors=2,
        bedroom_count=3,
        bathroom_count=2,
    )

    with pytest.raises(GeminiAPIError, match="Phản hồi từ Google Gemini API rỗng"):
        provider.rank_and_explain_candidates(candidates, input_data)
