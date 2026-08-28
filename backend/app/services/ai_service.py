"""Google Gemini AI Provider Implementation using official google-genai SDK."""

import json
import logging
from abc import ABC, abstractmethod
from typing import Any

from google import genai
from google.genai import types
from pydantic import BaseModel, Field

from app.core.config import settings
from app.models import HousePlan, LandAnalysisInput

logger = logging.getLogger(__name__)


class GeminiAPIError(Exception):
    """Raised when Google Gemini API request fails or encounters network/rate-limit issues."""

    pass


class GeminiConfigurationError(Exception):
    """Raised when Gemini configuration (e.g. API key) is missing or invalid."""

    pass


class CandidateEvaluation(BaseModel):
    code: str = Field(description="Mã mẫu nhà ứng viên")
    match_score: float = Field(description="Điểm phần trăm phù hợp từ 0.0 đến 100.0")
    reasons: list[str] = Field(
        default_factory=list,
        description="Danh sách lý do đánh giá đề xuất mẫu nhà",
    )
    warnings: list[str] = Field(
        default_factory=list,
        description="Danh sách cảnh báo hoặc điểm chưa khớp",
    )


class CandidateEvaluationList(BaseModel):
    evaluations: list[CandidateEvaluation] = Field(default_factory=list)


class BaseAIProvider(ABC):
    @abstractmethod
    def rank_and_explain_candidates(
        self, candidates: list[HousePlan], input_data: LandAnalysisInput
    ) -> list[dict[str, Any]]:
        """Returns ranked candidates with match_score (0-100), reasons, and warnings."""
        pass

    @abstractmethod
    def generate_chat_response(self, message: str, system_prompt: str) -> str:
        """Generates a conversational AI response for a given user message."""
        pass


class MockAIProvider(BaseAIProvider):
    """Deterministic Mock AI Provider for offline testing."""

    def rank_and_explain_candidates(
        self, candidates: list[HousePlan], input_data: LandAnalysisInput
    ) -> list[dict[str, Any]]:
        results: list[dict[str, Any]] = []

        for plan in candidates:
            score = 100.0
            reasons: list[str] = []
            warnings: list[str] = []

            # Floor match
            floor_diff = abs(plan.number_of_floors - input_data.desired_floors)
            if floor_diff == 0:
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

    def generate_chat_response(self, message: str, system_prompt: str) -> str:
        """Mock chat response for testing — returns a deterministic reply."""
        return f"[Mock AI] Câu hỏi của bạn: '{message}'. Đây là phản hồi mock từ hệ thống kiểm thử."


class GeminiAIProvider(BaseAIProvider):
    """Official Google Gemini Provider using google-genai SDK with structured JSON output."""

    def __init__(
        self,
        api_key: str | None = None,
        model: str | None = None,
        timeout: int | None = None,
    ) -> None:
        self.api_key = api_key or settings.GEMINI_API_KEY
        self.model = model or settings.GEMINI_MODEL
        self.timeout = timeout or settings.GEMINI_TIMEOUT_SECONDS

    def _get_client(self) -> genai.Client:
        if not self.api_key:
            raise GeminiConfigurationError(
                "GEMINI_API_KEY chưa được cấu hình trong môi trường hệ thống."
            )
        return genai.Client(api_key=self.api_key)

    def rank_and_explain_candidates(
        self, candidates: list[HousePlan], input_data: LandAnalysisInput
    ) -> list[dict[str, Any]]:
        client = self._get_client()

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

        system_instruction = (
            "Bạn là chuyên gia kiến trúc AI hàng đầu. Hãy xếp hạng và phân tích đánh giá mức độ phù hợp cho các mẫu nhà ứng viên theo nhu cầu khách hàng.\n"
            "Chỉ trả về JSON khớp cấu trúc schema CandidateEvaluationList."
        )

        user_prompt = (
            f"Thông tin mảnh đất: Kích thước {input_data.land_width}x{input_data.land_length}m (Tổng diện tích: {input_data.land_area}m²).\n"
            f"Nhu cầu khách hàng: Số tầng mong muốn={input_data.desired_floors}, Số phòng ngủ={input_data.bedroom_count}, Số phòng vệ sinh={input_data.bathroom_count}, Ngân sách ước tính={input_data.estimated_budget:,.0f} VNĐ.\n"
            f"Danh sách các mẫu nhà ứng viên hợp lệ:\n{json.dumps(candidates_payload, ensure_ascii=False, indent=2)}"
        )

        config = types.GenerateContentConfig(
            system_instruction=system_instruction,
            response_mime_type="application/json",
            response_schema=CandidateEvaluationList,
            temperature=0.2,
        )

        try:
            logger.info(
                "Calling Google Gemini API model=%s timeout=%ds",
                self.model,
                self.timeout,
            )
            response = client.models.generate_content(
                model=self.model,
                contents=user_prompt,
                config=config,
            )

            if not response.text:
                raise GeminiAPIError(
                    "Phản hồi từ Google Gemini API rỗng hoặc bị chặn bởi bộ lọc an toàn."
                )

            parsed_data = json.loads(response.text)

            # Extract evaluation items
            raw_items = (
                parsed_data.get("evaluations", [])
                if isinstance(parsed_data, dict)
                else parsed_data
            )

            evaluations: list[dict[str, Any]] = []
            for item in raw_items:
                if isinstance(item, dict) and "code" in item:
                    evaluations.append(
                        {
                            "code": item["code"],
                            "match_score": float(item.get("match_score", 80.0)),
                            "reasons": item.get("reasons", []),
                            "warnings": item.get("warnings", []),
                        }
                    )

            evaluations.sort(key=lambda x: x["match_score"], reverse=True)
            return evaluations

        except Exception as e:
            logger.error("Gemini API call failed: %s", str(e))
            if isinstance(e, GeminiConfigurationError | GeminiAPIError):
                raise
            raise GeminiAPIError(
                f"Lỗi kết nối hoặc xử lý từ Gemini API: {str(e)}"
            ) from e

    def generate_chat_response(self, message: str, system_prompt: str) -> str:
        """Generates a free-form conversational response using Gemini API."""
        client = self._get_client()

        config = types.GenerateContentConfig(
            system_instruction=system_prompt,
            temperature=0.7,
        )

        try:
            logger.info(
                "Calling Gemini chat API model=%s msg_len=%d",
                self.model,
                len(message),
            )
            response = client.models.generate_content(
                model=self.model,
                contents=message,
                config=config,
            )

            if not response.text:
                raise GeminiAPIError(
                    "Phản hồi chat từ Gemini API rỗng hoặc bị chặn bởi bộ lọc an toàn."
                )

            return response.text.strip()

        except Exception as e:
            logger.error("Gemini chat API call failed: %s", str(e))
            if isinstance(e, GeminiConfigurationError | GeminiAPIError):
                raise
            raise GeminiAPIError(
                f"Lỗi kết nối hoặc xử lý chat từ Gemini API: {str(e)}"
            ) from e


def get_ai_provider() -> GeminiAIProvider:
    """Returns the official production Gemini AI Provider."""
    return GeminiAIProvider()
