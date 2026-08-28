import uuid

from starlette.testclient import TestClient


def test_land_analysis_endpoint(client: TestClient) -> None:
    payload = {
        "land_area": 100.0,
        "land_length": 20.0,
        "land_width": 5.0,
        "desired_floors": 2,
        "bedroom_count": 3,
        "bathroom_count": 2,
        "estimated_budget": 1500000000.0,
    }
    response = client.post("/api/v1/land-analysis/", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["is_valid"] is True
    assert data["max_building_footprint_area"] == 85.0


def test_list_house_plans_endpoint(client: TestClient) -> None:
    response = client.get("/api/v1/house-plans/")
    assert response.status_code == 200
    data = response.json()
    assert "data" in data
    assert data["count"] > 0


def test_recommend_house_plans_endpoint(client: TestClient, monkeypatch) -> None:
    from app.services.ai_service import MockAIProvider

    monkeypatch.setattr(
        "app.services.recommendation.get_ai_provider", lambda: MockAIProvider()
    )

    payload = {
        "land_analysis": {
            "land_area": 100.0,
            "land_length": 20.0,
            "land_width": 5.0,
            "desired_floors": 2,
            "bedroom_count": 3,
            "bathroom_count": 2,
            "estimated_budget": 1500000000.0,
        }
    }
    response = client.post("/api/v1/house-plans/recommend", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert "recommendations" in data
    assert len(data["recommendations"]) > 0


def test_materials_and_estimate_endpoints(client: TestClient) -> None:
    plans_resp = client.get("/api/v1/house-plans/")
    plan_id = plans_resp.json()["data"][0]["id"]

    # Calculate materials
    mat_payload = {
        "house_plan_id": plan_id,
        "land_area": 100.0,
        "number_of_floors": 2,
    }
    mat_resp = client.post("/api/v1/materials/calculate", json=mat_payload)
    assert mat_resp.status_code == 200
    assert len(mat_resp.json()["items"]) > 0

    # List material prices
    prices_resp = client.get("/api/v1/materials/prices")
    assert prices_resp.status_code == 200
    assert len(prices_resp.json()) > 0

    # Create estimate
    est_payload = {
        "house_plan_id": plan_id,
        "land_area": 100.0,
        "land_length": 20.0,
        "land_width": 5.0,
        "number_of_floors": 2,
    }

    est_resp = client.post("/api/v1/estimates/", json=est_payload)
    assert est_resp.status_code == 201
    est_data = est_resp.json()
    assert est_data["id"] is not None
    assert est_data["total_cost"] > 0

    # Get estimate by ID
    get_est_resp = client.get(f"/api/v1/estimates/{est_data['id']}")
    assert get_est_resp.status_code == 200
    assert get_est_resp.json()["id"] == est_data["id"]


def test_get_nonexistent_estimate(client: TestClient) -> None:
    random_id = str(uuid.uuid4())
    resp = client.get(f"/api/v1/estimates/{random_id}")
    assert resp.status_code == 404
