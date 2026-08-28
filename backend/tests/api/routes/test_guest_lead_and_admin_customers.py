"""Tests for Guest Lead Flow & Admin Consultation Management APIs."""

import pytest
from sqlmodel import Session, select
from starlette.testclient import TestClient

from app.core.config import settings
from app.models import Customer, CustomerStatus, HousePlan, HouseSelection


def test_guest_confirm_house_selection_flow(
    client: TestClient, db: Session
) -> None:
    """Test guest confirming house selection without logging in."""
    # 1. Fetch a valid house plan from DB
    house_plan = db.exec(select(HousePlan)).first()
    assert house_plan is not None

    payload = {
        "full_name": "Nguyễn Văn Khách",
        "phone": "0988776655",
        "email": "khach@example.com",
        "house_plan_id": str(house_plan.id),
        "notes": "Muốn tư vấn vào cuối tuần",
    }

    # 2. Call public confirm endpoint
    response = client.post("/api/v1/house-selections/confirm", json=payload)
    assert response.status_code == 201
    data = response.json()

    assert data["house_plan_id"] == str(house_plan.id)
    assert data["status"] == CustomerStatus.NEW.value
    assert "selected_at" in data

    # 3. Verify Customer and HouseSelection persisted in DB
    customer = db.exec(
        select(Customer).where(Customer.phone == "0988776655")
    ).first()
    assert customer is not None
    assert customer.full_name == "Nguyễn Văn Khách"

    selection = db.exec(
        select(HouseSelection).where(HouseSelection.customer_id == customer.id)
    ).first()
    assert selection is not None
    assert selection.house_plan_id == house_plan.id
    assert selection.status == CustomerStatus.NEW


def test_unauthenticated_guest_blocked_from_admin_apis(
    client: TestClient,
) -> None:
    """Test that guests and unauthenticated requests are blocked from admin APIs."""
    res_list = client.get("/api/v1/admin/customers")
    assert res_list.status_code == 403

    res_stats = client.get("/api/v1/admin/dashboard/stats")
    assert res_stats.status_code == 403


def test_normal_user_blocked_from_admin_apis(
    client: TestClient, normal_user_token_headers: dict[str, str]
) -> None:
    """Test that regular authenticated users (non-superusers) are blocked from admin APIs."""
    res = client.get("/api/v1/admin/customers", headers=normal_user_token_headers)
    assert res.status_code == 403

    res_stats = client.get(
        "/api/v1/admin/dashboard/stats", headers=normal_user_token_headers
    )
    assert res_stats.status_code == 403


def test_admin_dashboard_and_customer_lead_management(
    client: TestClient, superuser_token_headers: dict[str, str], db: Session
) -> None:
    """Test superuser accessing admin dashboard stats, listing customers, and updating status."""
    # 1. Fetch dashboard stats
    stats_res = client.get(
        "/api/v1/admin/dashboard/stats", headers=superuser_token_headers
    )
    assert stats_res.status_code == 200
    stats_data = stats_res.json()
    assert "total_customers" in stats_data
    assert "new_leads" in stats_data

    # 2. Fetch customer list
    list_res = client.get(
        "/api/v1/admin/customers", headers=superuser_token_headers
    )
    assert list_res.status_code == 200
    list_data = list_res.json()
    assert "data" in list_data
    assert "count" in list_data
    assert list_data["count"] >= 1

    customer_item = list_data["data"][0]
    cust_id = customer_item["customer"]["id"]

    # 3. Get detail
    detail_res = client.get(
        f"/api/v1/admin/customers/{cust_id}", headers=superuser_token_headers
    )
    assert detail_res.status_code == 200
    assert detail_res.json()["customer"]["id"] == cust_id

    # 4. Update status to CONTACTED
    update_res = client.patch(
        f"/api/v1/admin/customers/{cust_id}/status",
        headers=superuser_token_headers,
        json={"status": "CONTACTED", "notes": "Đã gọi điện tư vấn thành công"},
    )
    assert update_res.status_code == 200
    assert update_res.json()["status"] == CustomerStatus.CONTACTED.value

    # 5. Verify in DB
    updated_selection = db.exec(
        select(HouseSelection).where(HouseSelection.customer_id == cust_id)
    ).first()
    assert updated_selection is not None
    assert updated_selection.status == CustomerStatus.CONTACTED
