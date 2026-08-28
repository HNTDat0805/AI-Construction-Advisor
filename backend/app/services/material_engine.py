"""Deterministic Material Quantity Calculation Engine."""

import logging

from sqlmodel import Session, select

from app.models import (
    HousePlan,
    Material,
    MaterialQuantityItem,
    MaterialQuantityResult,
    MaterialRule,
)
from app.services.land_analysis import LandAnalysisService

logger = logging.getLogger(__name__)


class MaterialEngine:
    @classmethod
    def compute_geometric_quantities(
        cls, land_area: float, number_of_floors: int, total_area: float
    ) -> dict[str, float]:
        """Calculates geometric measured quantities (areas and volumes) for the construction structure."""
        density = LandAnalysisService.get_construction_density_policy(land_area)
        footprint_area = land_area * density

        # Geometric estimates based on house geometry
        foundation_volume = footprint_area * 0.45  # m3 concrete/structure volume
        structure_volume = total_area * 0.28  # m3 concrete volume
        wall_area = total_area * 1.75  # m2 wall area
        roof_area = footprint_area * 1.15  # m2 roof area
        finishing_area = total_area  # m2 floor finishing area

        return {
            "foundation_concrete_m3": foundation_volume,
            "foundation_rebar_m3": foundation_volume,
            "structure_concrete_m3": structure_volume,
            "structure_rebar_m3": structure_volume,
            "wall_brick_m2": wall_area,
            "wall_mortar_m2": wall_area,
            "roof_tile_m2": roof_area,
            "finishing_paint_m2": finishing_area,
        }

    @classmethod
    def calculate_materials(
        cls,
        session: Session,
        house_plan: HousePlan,
        land_area: float,
        number_of_floors: int,
        rule_version: str = "v1.0",
    ) -> MaterialQuantityResult:
        """Calculates material quantities strictly using active MaterialRules from database."""
        total_area = house_plan.estimated_construction_area
        geometrics = cls.compute_geometric_quantities(
            land_area=land_area,
            number_of_floors=number_of_floors,
            total_area=total_area,
        )

        # 1. Fetch active rules for the given rule_version
        statement = select(MaterialRule).where(
            MaterialRule.is_active == True,  # noqa: E712
            MaterialRule.rule_version == rule_version,
        )
        rules = list(session.exec(statement).all())

        # 2. Fetch all materials map for quick metadata lookup
        materials = list(session.exec(select(Material)).all())
        material_map = {m.code: m for m in materials}

        items: list[MaterialQuantityItem] = []

        for rule in rules:
            if rule.construction_item in geometrics:
                measured_qty = geometrics[rule.construction_item]
                # Formula: quantity = measured_quantity * (rule.coefficient / rule.basis_quantity)
                mat_qty = measured_qty * (rule.coefficient / rule.basis_quantity)

                mat_info = material_map.get(rule.material_code)
                category = mat_info.category if mat_info else "other"
                name = mat_info.name if mat_info else rule.material_code
                unit = mat_info.unit if mat_info else rule.coefficient_unit

                items.append(
                    MaterialQuantityItem(
                        category=category,  # type: ignore
                        material_code=rule.material_code,
                        material_name=name,
                        quantity=round(mat_qty, 2),
                        unit=unit,
                        basis_quantity_applied=rule.basis_quantity,
                        applied_rule_version=rule.rule_version,
                    )
                )

        return MaterialQuantityResult(
            house_plan_id=house_plan.id,
            total_construction_area=total_area,
            items=items,
        )
