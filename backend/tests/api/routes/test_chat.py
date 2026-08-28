"""Tests for POST /api/v1/chat endpoint."""

from unittest.mock import MagicMock, patch

import pytest
from starlette.testclient import TestClient


def test_chat_valid_message_returns_ai_response(client: TestClient) -> None:
    """Valid message should return an AI-generated response."""
    mock_reply = "Nhà 2 tầng diện tích 100m² với ngân sách 1.5 tỷ là khả thi ở nhiều khu vực."

    with patch(
        "app.api.routes.chat.get_ai_provider"
    ) as mock_get_provider:
        mock_provider = MagicMock()
        mock_provider.generate_chat_response.return_value = mock_reply
        mock_get_provider.return_value = mock_provider

        response = client.post(
            "/api/v1/chat",
            json={"message": "Nhà 2 tầng 100m2 ngân sách 1.5 tỷ được không?"},
        )

    assert response.status_code == 200
    data = response.json()
    assert "message" in data
    assert data["message"] == mock_reply
    mock_provider.generate_chat_response.assert_called_once()


def test_chat_empty_message_returns_422(client: TestClient) -> None:
    """Empty message should fail validation."""
    response = client.post("/api/v1/chat", json={"message": ""})
    assert response.status_code == 422


def test_chat_whitespace_only_message_returns_422(client: TestClient) -> None:
    """Whitespace-only message should fail validation."""
    response = client.post("/api/v1/chat", json={"message": "   "})
    assert response.status_code == 422


def test_chat_message_too_long_returns_422(client: TestClient) -> None:
    """Message exceeding max length should fail validation."""
    long_message = "a" * 3000
    response = client.post("/api/v1/chat", json={"message": long_message})
    assert response.status_code == 422


def test_chat_missing_message_field_returns_422(client: TestClient) -> None:
    """Request without message field should fail validation."""
    response = client.post("/api/v1/chat", json={})
    assert response.status_code == 422


def test_chat_invalid_json_returns_error(client: TestClient) -> None:
    """Malformed JSON body should return a 4xx error."""
    response = client.post(
        "/api/v1/chat",
        content=b"not valid json",
        headers={"Content-Type": "application/json"},
    )
    assert response.status_code in (400, 422)


def test_chat_gemini_configuration_error_returns_503(client: TestClient) -> None:
    """When Gemini API key is not configured, endpoint returns 503."""
    from app.services.ai_service import GeminiConfigurationError

    with patch(
        "app.api.routes.chat.get_ai_provider"
    ) as mock_get_provider:
        mock_provider = MagicMock()
        mock_provider.generate_chat_response.side_effect = GeminiConfigurationError(
            "API key not set"
        )
        mock_get_provider.return_value = mock_provider

        response = client.post(
            "/api/v1/chat", json={"message": "Tôi muốn xây nhà"}
        )

    assert response.status_code == 503
    data = response.json()
    assert "detail" in data
    # Must not expose internal error details
    assert "API key" not in data["detail"]


def test_chat_gemini_api_error_returns_502(client: TestClient) -> None:
    """When Gemini API fails, endpoint returns 502."""
    from app.services.ai_service import GeminiAPIError

    with patch(
        "app.api.routes.chat.get_ai_provider"
    ) as mock_get_provider:
        mock_provider = MagicMock()
        mock_provider.generate_chat_response.side_effect = GeminiAPIError(
            "Connection timeout"
        )
        mock_get_provider.return_value = mock_provider

        response = client.post(
            "/api/v1/chat", json={"message": "Hướng nhà tốt cho tuổi 1985"}
        )

    assert response.status_code == 502
    data = response.json()
    assert "detail" in data
    # Must not expose internal Gemini error details
    assert "Connection timeout" not in data["detail"]


def test_chat_does_not_expose_internal_errors(client: TestClient) -> None:
    """Unexpected internal errors must not leak stack traces or sensitive info."""
    with patch(
        "app.api.routes.chat.get_ai_provider"
    ) as mock_get_provider:
        mock_provider = MagicMock()
        mock_provider.generate_chat_response.side_effect = RuntimeError(
            "GEMINI_API_KEY=sk-secret-key-xyz Internal crash"
        )
        mock_get_provider.return_value = mock_provider

        response = client.post(
            "/api/v1/chat", json={"message": "xin chào"}
        )

    assert response.status_code == 500
    data = response.json()
    assert "sk-secret" not in str(data)
    assert "Traceback" not in str(data)


def test_chat_ai_provider_called_with_correct_args(client: TestClient) -> None:
    """AI provider must be called with the user's message and system prompt."""
    from app.core.config import settings

    with patch(
        "app.api.routes.chat.get_ai_provider"
    ) as mock_get_provider:
        mock_provider = MagicMock()
        mock_provider.generate_chat_response.return_value = "OK"
        mock_get_provider.return_value = mock_provider

        user_message = "Tôi muốn xây nhà cấp 4 mái Thái"
        client.post("/api/v1/chat", json={"message": user_message})

        mock_provider.generate_chat_response.assert_called_once_with(
            message=user_message,
            system_prompt=settings.CHAT_SYSTEM_PROMPT,
        )
