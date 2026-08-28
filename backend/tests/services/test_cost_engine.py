from sqlmodel import Session, select

from app.models import EstimateCalculateRequest, HousePlan
from app.services.cost_engine import CostEstimationEngine


def test_cost_estimation_snapshot(db: Session) -> None:
    plan = db.exec(select(HousePlan)).first()
    assert plan is not None

    req = EstimateCalculateRequest(
        house_plan_id=plan.id,
        land_area=100.0,
        land_length=20.0,
        land_width=5.0,
        number_of_floors=2,
    )

    est = CostEstimationEngine.calculate_estimate(db, req)

    assert est.id is not None
    assert est.house_plan_id == plan.id
    assert est.subtotal_cost > 0
    assert est.total_cost >= est.subtotal_cost
    assert len(est.items) > 0

    # Reproducibility check: snapshot items recorded unit price & price status
    for item in est.items:
        assert item.price_status is not None
        if item.unit_price is not None:
            assert item.total_price == round(item.quantity * item.unit_price, 2)


def test_cost_estimate_snapshot_immutability_on_price_change(db: Session) -> None:
    plan = db.exec(select(HousePlan)).first()
    assert plan is not None

    req = EstimateCalculateRequest(
        house_plan_id=plan.id,
        land_area=100.0,
        land_length=20.0,
        land_width=5.0,
        number_of_floors=2,
    )
    est = CostEstimationEngine.calculate_estimate(db, req)
    original_total = est.total_cost
    original_subtotal = est.subtotal_cost

    # Modify current material price in DB
    from datetime import UTC, datetime

    from app.models import Estimate, MaterialPrice

    new_price = MaterialPrice(
        material_code="MAT-CEM-01",
        price=9999999.0,  # Huge price surge
        currency="VND",
        source="Price_Surge_Test",
        collected_at=datetime.now(UTC),
    )
    db.add(new_price)
    db.commit()

    # Re-fetch historic estimate from DB
    historical_est = db.get(Estimate, est.id)
    assert historical_est is not None
    assert historical_est.subtotal_cost == original_subtotal
    assert historical_est.total_cost == original_total
