"""Chat Assistant API Route — powered by Gemini via ai_service."""

import logging
from typing import Any, cast

from pydantic import BaseModel, Field, field_validator
from starlette.exceptions import HTTPException
from starlette.requests import Request
from starlette.responses import JSONResponse

from app.core.config import settings
from app.services.ai_service import (
    GeminiAPIError,
    GeminiConfigurationError,
    get_ai_provider,
)

logger = logging.getLogger(__name__)


class ChatRequest(BaseModel):
    message: str = Field(
        min_length=1,
        description="Câu hỏi hoặc yêu cầu tư vấn của người dùng",
    )

    @field_validator("message")
    @classmethod
    def validate_message_length(cls, v: str) -> str:
        stripped = v.strip()
        if not stripped:
            raise ValueError("Tin nhắn không được để trống hoặc chỉ chứa khoảng trắng.")
        if len(stripped) > settings.CHAT_MAX_MESSAGE_LENGTH:
            raise ValueError(
                f"Tin nhắn quá dài. Giới hạn tối đa là {settings.CHAT_MAX_MESSAGE_LENGTH} ký tự."
            )
        return stripped


class ChatResponse(BaseModel):
    message: str


async def send_chat_message(request: Request) -> JSONResponse:
    """Gửi tin nhắn đến trợ lý AI Construction Advisor và nhận phản hồi thực từ Gemini."""
    try:
        body = await request.json()
        chat_req = ChatRequest.model_validate(body)
    except ValueError as e:
        raise HTTPException(status_code=422, detail=cast(Any, str(e)))
    except Exception:
        raise HTTPException(status_code=400, detail="Định dạng JSON không hợp lệ.")

    try:
        provider = get_ai_provider()
        reply_text = provider.generate_chat_response(
            message=chat_req.message,
            system_prompt=settings.CHAT_SYSTEM_PROMPT,
        )
    except GeminiConfigurationError:
        logger.error("Gemini API key not configured for chat endpoint.")
        raise HTTPException(
            status_code=503,
            detail="Trợ lý AI chưa được cấu hình. Vui lòng liên hệ quản trị viên.",
        )
    except GeminiAPIError as e:
        logger.error("Gemini chat API error: %s", str(e))
        raise HTTPException(
            status_code=502,
            detail="Không thể kết nối với trợ lý AI lúc này. Vui lòng thử lại sau.",
        )
    except Exception as e:
        logger.exception("Unexpected error in chat endpoint: %s", str(e))
        raise HTTPException(
            status_code=500,
            detail="Lỗi hệ thống. Vui lòng thử lại sau.",
        )

    return JSONResponse(ChatResponse(message=reply_text).model_dump())
