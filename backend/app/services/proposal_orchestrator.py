"""Master Proposal Orchestrator Service."""

import logging

from sqlmodel import Session

from app.models import (
    ConstructionScheduleRequest,
    EstimateCalculateRequest,
    FengShuiRequest,
    FinalProposalRequest,
    FinalProposalResponse,
    HousePlan,
    HousePlanPublic,
    HouseRecommendationRequest,
    LandAnalysisInput,
)
from app.services.construction_schedule import ConstructionScheduleService
from app.services.cost_engine import CostEstimationEngine
from app.services.feng_shui import FengShuiService
from app.services.land_analysis import LandAnalysisService
from app.services.material_engine import MaterialEngine
from app.services.recommendation import RecommendationEngine

logger = logging.getLogger(__name__)


class ProposalOrchestrator:
    @classmethod
    def generate_proposal(
        cls, session: Session, request: FinalProposalRequest
    ) -> FinalProposalResponse:
        """Executes full end-to-end proposal workflow by delegating to specialized domain services.

        Workflow:
        1. Land Analysis
        2. House Plan Selection / Recommendation
        3. Material Quantity Engine
        4. Cost Estimation Engine (with PriceQueryService)
        5. Feng Shui Advisory Service
        6. Construction Schedule Service
        """
        # 1. Land Analysis
        land_area = request.land_length * request.land_width
        land_input = LandAnalysisInput(
            land_area=land_area,
            land_length=request.land_length,
            land_width=request.land_width,
            desired_floors=request.number_of_floors,
            bedroom_count=request.bedroom_count,
            bathroom_count=request.bathroom_count,
        )
        land_analysis = LandAnalysisService.analyze_land(land_input)

        # 2. House Plan Selection vs Recommendation
        selected_house_plan: HousePlanPublic | None = None
        recommendations = []
        recommendation_source: str | None = None
        target_house_plan: HousePlan | None = None

        if request.house_plan_id is not None:
            target_house_plan = session.get(HousePlan, request.house_plan_id)
            if not target_house_plan:
                raise ValueError(
                    f"Không tìm thấy mẫu nhà với ID '{request.house_plan_id}'."
                )
            selected_house_plan = HousePlanPublic.model_validate(target_house_plan)
            recommendation_source = "user_selected"
        else:
            rec_request = HouseRecommendationRequest(
                land_analysis=land_input,
                architectural_style=request.architectural_style,
            )
            rec_response = RecommendationEngine.recommend(
                session=session, request=rec_request
            )
            if not rec_response.recommendations:
                raise ValueError(
                    "Không tìm thấy mẫu nhà phù hợp với kích thước khu đất đã cho."
                )

            recommendations = rec_response.recommendations
            recommendation_source = rec_response.recommendation_source
            selected_house_plan = recommendations[0].house_plan
            target_house_plan = session.get(HousePlan, selected_house_plan.id)
            if not target_house_plan:
                raise ValueError(
                    f"Không tìm thấy mẫu nhà ID '{selected_house_plan.id}' trong CSDL."
                )

        # 3. Material Quantity Engine
        mat_result = MaterialEngine.calculate_materials(
            session=session,
            house_plan=target_house_plan,
            land_area=land_analysis.land_area,
            number_of_floors=request.number_of_floors,
        )

        # 4. Cost Estimation Engine
        estimate_req = EstimateCalculateRequest(
            survey_id=request.survey_id,
            house_plan_id=target_house_plan.id,
            land_area=land_analysis.land_area,
            land_length=request.land_length,
            land_width=request.land_width,
            number_of_floors=request.number_of_floors,
        )
        cost_estimate = CostEstimationEngine.calculate_estimate(
            session=session, request=estimate_req
        )

        # 5. Feng Shui Advisory Service
        feng_shui_req = FengShuiRequest(
            birth_year=request.owner_birth_year,
            gender=request.owner_gender,
            proposed_direction=request.proposed_direction,
        )
        feng_shui_result = FengShuiService.analyze(
            session=session, request=feng_shui_req
        )

        # 6. Construction Schedule Service
        schedule_req = ConstructionScheduleRequest(
            total_construction_area=mat_result.total_construction_area,
            number_of_floors=request.number_of_floors,
        )
        schedule_result = ConstructionScheduleService.calculate(
            session=session, request=schedule_req
        )

        # 0. Customer & Survey Lead Persistence (if contact details provided)
        customer_id = None
        survey_id = request.survey_id

        if request.phone and request.full_name:
            from sqlmodel import select
            from app.models import ConstructionSurvey, Customer

            clean_phone = request.phone.strip()
            clean_name = request.full_name.strip()
            clean_email = request.email.strip() if request.email else None

            stmt = select(Customer).where(Customer.phone == clean_phone)
            customer = session.exec(stmt).first()
            if not customer:
                customer = Customer(
                    full_name=clean_name,
                    phone=clean_phone,
                    email=clean_email,
                )
                session.add(customer)
                session.commit()
                session.refresh(customer)
            customer_id = customer.id

            if not survey_id:
                survey = ConstructionSurvey(
                    customer_id=customer.id,
                    land_area=land_area,
                    land_length=request.land_length,
                    land_width=request.land_width,
                    owner_age=2026 - request.owner_birth_year if request.owner_birth_year else 35,
                    number_of_floors=request.number_of_floors,
                    bedroom_count=request.bedroom_count,
                    bathroom_count=request.bathroom_count,
                    budget=target_house_plan.reference_cost_range_min if target_house_plan else 1_000_000_000,
                )
                session.add(survey)
                session.commit()
                session.refresh(survey)
                survey_id = survey.id

        # 7. Aggregate into Final Proposal Response
        return FinalProposalResponse(
            survey_id=survey_id,
            customer_id=customer_id,
            land_analysis=land_analysis,
            selected_house_plan=selected_house_plan,
            recommendations=recommendations,
            recommendation_source=recommendation_source,
            material_quantity=mat_result,
            cost_estimate=cost_estimate,
            feng_shui=feng_shui_result,
            schedule=schedule_result,
        )
