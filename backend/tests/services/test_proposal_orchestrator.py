import pytest
from sqlmodel import Session, select

from app.models import FinalProposalRequest, HousePlan
from app.services.ai_service import MockAIProvider
from app.services.proposal_orchestrator import ProposalOrchestrator


def test_proposal_orchestrator_recommendation_flow(
    db: Session, monkeypatch: pytest.MonkeyPatch
) -> None:
    monkeypatch.setattr(
        "app.services.recommendation.get_ai_provider", lambda: MockAIProvider()
    )

    req = FinalProposalRequest(
        land_width=5.0,
        land_length=15.0,
        number_of_floors=2,
        owner_birth_year=1990,
        owner_gender="male",
        proposed_direction="Đông",
    )
    resp = ProposalOrchestrator.generate_proposal(db, req)

    assert resp.land_analysis.land_area == 75.0
    assert resp.selected_house_plan is not None
    assert len(resp.recommendations) > 0
    assert resp.recommendation_source == "ai_ranked"
    assert resp.material_quantity.total_construction_area > 0
    assert resp.cost_estimate.total_cost > 0
    assert resp.feng_shui.cung_menh == "Ly"
    assert len(resp.schedule.phases) == 7


def test_proposal_orchestrator_selected_house_plan_flow(db: Session) -> None:
    plan = db.exec(select(HousePlan)).first()
    assert plan is not None

    req = FinalProposalRequest(
        house_plan_id=plan.id,
        land_width=6.0,
        land_length=18.0,
        number_of_floors=2,
        owner_birth_year=1985,
        owner_gender="male",
        proposed_direction="Tây Bắc",
    )
    resp = ProposalOrchestrator.generate_proposal(db, req)

    assert resp.selected_house_plan is not None
    assert resp.selected_house_plan.id == plan.id
    assert resp.recommendation_source == "user_selected"
    assert resp.cost_estimate.house_plan_id == plan.id
    assert resp.feng_shui.cung_menh == "Khôn"
    assert len(resp.schedule.phases) == 7


def test_proposal_orchestrator_invalid_house_plan_id(db: Session) -> None:
    import uuid

    fake_id = uuid.uuid4()
    req = FinalProposalRequest(
        house_plan_id=fake_id,
        land_width=5.0,
        land_length=15.0,
        number_of_floors=2,
        owner_birth_year=1990,
    )
    with pytest.raises(ValueError, match=f"'{fake_id}'"):
        ProposalOrchestrator.generate_proposal(db, req)
