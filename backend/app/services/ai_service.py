"""AI Provider Abstraction and Concrete Implementations (Mock, OpenRouter, Gemini)."""

import json
import logging
from abc import ABC, abstractmethod
from typing import Any

import httpx

from app.core.config import settings
from app.models import HousePlan, LandAnalysisInput

logger = logging.getLogger(__name__)


class BaseAIProvider(ABC):
    @abstractmethod
    def rank_and_explain_candidates(
        self, candidates: list[HousePlan], input_data: LandAnalysisInput
    ) -> list[dict[str, Any]] | None:
        """Returns ranked candidates with match_score (0-100), reasons, and warnings.

        Returns None if provider fails or times out.
        """
        pass


class MockAIProvider(BaseAIProvider):
    """Deterministic Mock AI Provider for offline testing and fallback."""

    def rank_and_explain_candidates(
        self, candidates: list[HousePlan], input_data: LandAnalysisInput
    ) -> list[dict[str, Any]] | None:
        results: list[dict[str, Any]] = []

        for plan in candidates:
            # Deterministic scoring algorithm
            score = 100.0
            reasons: list[str] = []
            warnings: list[str] = []

            # Floor match
            floor_diff = abs(plan.number_of_floors - input_data.desired_floors)
            if floor_diff == 0:
                score -= 0
                reasons.append(
                    f"Số tầng ({plan.number_of_floors} tầng) đúng khớp với yêu cầu gia chủ."
                )
            else:
                score -= floor_diff * 15.0
                warnings.append(
                    f"Mẫu nhà có {plan.number_of_floors} tầng (khác so với mong muốn {input_data.desired_floors} tầng)."
                )

            # Bedroom match
            bed_diff = plan.bedroom_count - input_data.bedroom_count
            if bed_diff >= 0:
                reasons.append(f"Đáp ứng đủ số phòng ngủ ({plan.bedroom_count} phòng).")
            else:
                score -= abs(bed_diff) * 20.0
                warnings.append(f"Thiếu {abs(bed_diff)} phòng ngủ so với mong muốn.")

            # Budget match
            if input_data.estimated_budget > 0:
                if plan.reference_cost_range_max <= input_data.estimated_budget:
                    reasons.append(
                        "Chi phí tham khảo hoàn toàn nằm trong ngân sách dự kiến."
                    )
                elif plan.reference_cost_range_min <= input_data.estimated_budget:
                    reasons.append(
                        "Chi phí tham khảo nằm trong khoảng phù hợp với ngân sách."
                    )
                else:
                    over = plan.reference_cost_range_min - input_data.estimated_budget
                    score -= 15.0
                    warnings.append(
                        f"Chi phí tham khảo vượt ngân sách dự kiến khoảng {over / 1e6:.0f} triệu VNĐ."
                    )

            # Style / Width bonus
            reasons.append(
                f"Phong cách kiến trúc {plan.architectural_style} phù hợp kích thước đất {input_data.land_width}x{input_data.land_length}m."
            )

            score = max(0.0, min(100.0, score))
            results.append(
                {
                    "code": plan.code,
                    "match_score": round(score, 1),
                    "reasons": reasons,
                    "warnings": warnings,
                }
            )

        results.sort(key=lambda x: x["match_score"], reverse=True)
        return results


class OpenRouterAIProvider(BaseAIProvider):
    """OpenRouter Provider with structured JSON prompt and strict timeout."""

    def __init__(self, api_key: str | None = None) -> None:
        self.api_key = api_key or settings.AI_API_KEY
        self.url = "https://openrouter.ai/api/v1/chat/completions"

    def rank_and_explain_candidates(
        self, candidates: list[HousePlan], input_data: LandAnalysisInput
    ) -> list[dict[str, Any]] | None:
        if not self.api_key:
            logger.warning("OpenRouter API key missing, falling back to mock provider")
            return None

        candidates_payload = [
            {
                "code": p.code,
                "title": p.title,
                "floors": p.number_of_floors,
                "bedrooms": p.bedroom_count,
                "bathrooms": p.bathroom_count,
                "style": p.architectural_style,
                "cost_min": p.reference_cost_range_min,
                "cost_max": p.reference_cost_range_max,
            }
            for p in candidates
        ]

        system_prompt = (
            "Bạn là chuyên gia kiến trúc AI. Hãy xếp hạng và đưa ra đánh giá cho các mẫu nhà phù hợp với khu đất của khách hàng. "
            'Trả về JSON duy nhất có cấu trúc: [{"code": "...", "match_score": 85.0, "reasons": ["..."], "warnings": ["..."]}]'
        )
        user_prompt = (
            f"Khu đất: {input_data.land_width}x{input_data.land_length}m ({input_data.land_area}m²). "
            f"Nhu cầu: {input_data.desired_floors} tầng, {input_data.bedroom_count} phòng ngủ, ngân sách {input_data.estimated_budget} VNĐ.\n"
            f"Danh sách mẫu nhà ứng viên: {json.dumps(candidates_payload, ensure_ascii=False)}"
        )

        headers = {
            "Authorization": f"Bearer {self.api_key}",
            "Content-Type": "application/json",
        }
        body = {
            "model": "google/gemini-2.5-flash",
            "messages": [
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt},
            ],
            "response_format": {"type": "json_object"},
        }

        try:
            with httpx.Client(timeout=settings.AI_TIMEOUT_SECONDS) as client:
                resp = client.post(self.url, headers=headers, json=body)
                if resp.status_code != 200:
                    logger.error(f"OpenRouter API error status: {resp.status_code}")
                    return None

                data = resp.json()
                content = data["choices"][0]["message"]["content"]
                parsed = json.loads(content)
                if isinstance(parsed, dict) and "recommendations" in parsed:
                    parsed = parsed["recommendations"]
                if isinstance(parsed, list):
                    return parsed
                return None
        except Exception as e:
            logger.error(f"OpenRouter call failed or timed out: {e}")
            return None


def get_ai_provider() -> BaseAIProvider:
    provider_name = settings.AI_PROVIDER.lower()
    if provider_name == "openrouter":
        return OpenRouterAIProvider()
    elif provider_name == "gemini":
        return OpenRouterAIProvider()  # Uses OpenRouter API compatibility layer
    return MockAIProvider()
