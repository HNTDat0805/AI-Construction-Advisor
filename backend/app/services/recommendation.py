"""House Plan Recommendation Engine (Deterministic Filtering + AI Personalization & Safety Gate)."""

import logging
from typing import Any

from sqlmodel import Session, select

from app.models import (
    HousePlan,
    HousePlanPublic,
    HouseRecommendation,
    HouseRecommendationRequest,
    HouseRecommendationResponse,
    LandAnalysisInput,
)
from app.services.ai_service import MockAIProvider, get_ai_provider

logger = logging.getLogger(__name__)


class RecommendationEngine:
    @staticmethod
    def filter_candidate_plans(
        session: Session, input_data: LandAnalysisInput
    ) -> list[HousePlan]:
        """Deterministic DB query for candidate house plans based on hard land constraints."""
        statement = select(HousePlan).where(
            HousePlan.min_land_width <= input_data.land_width,
            HousePlan.min_land_length <= input_data.land_length,
            HousePlan.min_land_area <= input_data.land_area * 1.3,
        )
        candidates = list(session.exec(statement).all())

        # If strict search yields no results, allow slight tolerance for preliminary exploration
        if not candidates:
            statement = select(HousePlan).where(
                HousePlan.min_land_width <= input_data.land_width * 1.15
            )
            candidates = list(session.exec(statement).all())

        return candidates

    @classmethod
    def recommend(
        cls, session: Session, request: HouseRecommendationRequest
    ) -> HouseRecommendationResponse:
        input_data = request.land_analysis

        # 1. Deterministic Candidate Filtering
        candidate_plans = cls.filter_candidate_plans(session, input_data)
        if not candidate_plans:
            return HouseRecommendationResponse(
                recommendations=[],
                total_candidates_evaluated=0,
                recommendation_source="deterministic_fallback",
            )

        candidate_map = {p.code: p for p in candidate_plans}

        # 2. AI Personalization & Ranking
        ai_provider = get_ai_provider()
        ai_results = ai_provider.rank_and_explain_candidates(
            candidate_plans, input_data
        )
        source = "ai_ranked"

        # 3. Deterministic Safety Validation (Reject ineligible candidates from AI)
        valid_ai_results: list[dict[str, Any]] = []
        if ai_results:
            for item in ai_results:
                code = item.get("code")
                # AI cannot introduce candidates outside eligible candidate_map
                if code and code in candidate_map:
                    valid_ai_results.append(item)

        # 4. Fallback to Deterministic Algorithm if AI provider failed or was rejected
        if not valid_ai_results:
            logger.info(
                "AI provider returned empty or invalid results. Fallback to deterministic scoring."
            )
            mock_provider = MockAIProvider()
            valid_ai_results = (
                mock_provider.rank_and_explain_candidates(candidate_plans, input_data)
                or []
            )
            source = "deterministic_fallback"

        # 5. Build response object
        recommendations: list[HouseRecommendation] = []
        for res in valid_ai_results:
            plan = candidate_map[res["code"]]
            # Convert SQLModel relationship rooms to public model
            plan_public = HousePlanPublic.model_validate(plan)
            recommendations.append(
                HouseRecommendation(
                    house_plan=plan_public,
                    match_score=res.get("match_score", 80.0),
                    reasons=res.get("reasons", ["Mẫu nhà phù hợp với diện tích đất."]),
                    warnings=res.get("warnings", []),
                    estimated_construction_area=plan.estimated_construction_area,
                    reference_cost_range_min=plan.reference_cost_range_min,
                    reference_cost_range_max=plan.reference_cost_range_max,
                )
            )

        return HouseRecommendationResponse(
            recommendations=recommendations,
            total_candidates_evaluated=len(candidate_plans),
            recommendation_source=source,
        )
