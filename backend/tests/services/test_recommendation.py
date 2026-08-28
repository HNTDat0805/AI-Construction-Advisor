from sqlmodel import Session

from app.models import HouseRecommendationRequest, LandAnalysisInput
from app.services.recommendation import RecommendationEngine


def test_recommendation_engine_fallback(db: Session) -> None:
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
    res = RecommendationEngine.recommend(db, req)

    assert res.total_candidates_evaluated > 0
    assert len(res.recommendations) > 0
    assert res.recommendation_source in ["ai_ranked", "deterministic_fallback"]
    top = res.recommendations[0]
    assert top.house_plan.code is not None
    assert top.match_score > 0


def test_recommendation_engine_rejects_invalid_ai_candidates(
    db: Session, monkeypatch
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
            # AI returns a code that is not among candidate_plans
            return [
                {
                    "code": "INVALID-HALLUCINATED-CODE-999",
                    "match_score": 99.0,
                    "reasons": ["Phù hợp tuyệt đối!"],
                }
            ]

    import app.services.recommendation

    monkeypatch.setattr(
        app.services.recommendation, "get_ai_provider", lambda: BadAIProvider()
    )

    res = RecommendationEngine.recommend(db, req)
    assert res.recommendation_source == "deterministic_fallback"
    for rec in res.recommendations:
        assert rec.house_plan.code != "INVALID-HALLUCINATED-CODE-999"
