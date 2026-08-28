import pytest
from sqlmodel import Session

from app.models import HouseRecommendationRequest, LandAnalysisInput
from app.services.ai_service import (
    GeminiAPIError,
    GeminiConfigurationError,
    MockAIProvider,
)
from app.services.recommendation import RecommendationEngine


def test_recommendation_engine_with_mock_provider(db: Session) -> None:
    land_input = LandAnalysisInput(
        land_area=100.0,
        land_length=20.0,
        land_width=5.0,
        desired_floors=2,
        bedroom_count=3,
        bathroom_count=2,
        estimated_budget=1500000000.0,
    )
    req = HouseRecommendationRequest(land_analysis=land_input)
    res = RecommendationEngine.recommend(db, req, provider=MockAIProvider())

    assert res.total_candidates_evaluated > 0
    assert len(res.recommendations) > 0
    assert res.recommendation_source == "ai_ranked"
    top = res.recommendations[0]
    assert top.house_plan.code is not None
    assert top.match_score > 0


def test_recommendation_engine_rejects_hallucinated_ai_candidates(
    db: Session,
) -> None:
    land_input = LandAnalysisInput(
        land_area=100.0,
        land_length=20.0,
        land_width=5.0,
        desired_floors=2,
        bedroom_count=3,
        bathroom_count=2,
    )
    req = HouseRecommendationRequest(land_analysis=land_input)

    class BadAIProvider:
        def rank_and_explain_candidates(self, candidates, input_data):
            return [
                {
                    "code": "INVALID-HALLUCINATED-CODE-999",
                    "match_score": 99.0,
                    "reasons": ["Phù hợp tuyệt đối!"],
                }
            ]

    with pytest.raises(GeminiAPIError, match="Tất cả gợi ý từ AI đã bị từ chối"):
        RecommendationEngine.recommend(db, req, provider=BadAIProvider())


def test_recommendation_engine_raises_error_on_missing_api_key(db: Session) -> None:
    land_input = LandAnalysisInput(
        land_area=100.0,
        land_length=20.0,
        land_width=5.0,
        desired_floors=2,
        bedroom_count=3,
        bathroom_count=2,
    )
    req = HouseRecommendationRequest(land_analysis=land_input)

    # When no GEMINI_API_KEY is configured, default provider raises GeminiConfigurationError
    with pytest.raises(GeminiConfigurationError):
        RecommendationEngine.recommend(db, req)
