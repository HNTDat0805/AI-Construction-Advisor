from starlette.testclient import TestClient

from app.core.config import settings


def test_analyze_feng_shui_endpoint(client: TestClient) -> None:
    payload = {
        "birth_year": 1992,
        "gender": "female",
        "proposed_direction": "Tây",
    }
    response = client.post(f"{settings.API_V1_STR}/feng-shui/analyze", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["cung_menh"] == "Khôn"
    assert data["group"] == "tay_tu_menh"
    assert len(data["favorable_directions"]) > 0
    assert data["proposed_direction_evaluation"]["direction"] == "Tây"


def test_calculate_schedule_endpoint(client: TestClient) -> None:
    payload = {
        "total_construction_area": 200.0,
        "number_of_floors": 3,
    }
    response = client.post(f"{settings.API_V1_STR}/schedules/calculate", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["total_construction_area"] == 200.0
    assert data["number_of_floors"] == 3
    assert len(data["phases"]) == 7
    assert data["total_calendar_days"] > 0


def test_generate_proposal_endpoint(client: TestClient, monkeypatch) -> None:
    from app.services.ai_service import MockAIProvider

    monkeypatch.setattr(
        "app.services.recommendation.get_ai_provider", lambda: MockAIProvider()
    )

    payload = {
        "land_width": 5.0,
        "land_length": 20.0,
        "number_of_floors": 2,
        "owner_birth_year": 1988,
        "owner_gender": "male",
        "proposed_direction": "Nam",
    }
    response = client.post(f"{settings.API_V1_STR}/proposals/generate", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["land_analysis"]["land_area"] == 100.0
    assert data["selected_house_plan"] is not None
    assert data["cost_estimate"]["total_cost"] > 0
    assert data["feng_shui"]["cung_menh"] == "Khôn"
    assert len(data["schedule"]["phases"]) == 7
