from sqlmodel import Session, select

from app.models import HousePlan
from app.services.material_engine import MaterialEngine


def test_material_engine_calculation(db: Session) -> None:
    plan = db.exec(select(HousePlan)).first()
    assert plan is not None

    res = MaterialEngine.calculate_materials(
        session=db,
        house_plan=plan,
        land_area=100.0,
        number_of_floors=2,
    )
    assert res.total_construction_area == plan.estimated_construction_area
    assert len(res.items) > 0
    for item in res.items:
        assert item.quantity > 0
        assert item.material_code is not None
        assert item.applied_rule_version == "v1.0"
