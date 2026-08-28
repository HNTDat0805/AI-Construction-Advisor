"""Land & Planning Analysis Service for Construction Planning."""

from app.core.config import settings
from app.models import LandAnalysisInput, LandAnalysisResult


class LandAnalysisService:
    @staticmethod
    def get_construction_density_policy(land_area: float) -> float:
        """Determines maximum construction density ratio based on land area policy."""
        if land_area <= 100.0:
            return 0.85
        elif land_area <= 200.0:
            return 0.75
        elif land_area <= 300.0:
            return 0.65
        else:
            return 0.55

    @classmethod
    def analyze_land(cls, input_data: LandAnalysisInput) -> LandAnalysisResult:
        warnings: list[str] = []
        layout_constraints: list[str] = []
        is_valid = True

        # 1. Dimension & Geometric Validation
        expected_area = input_data.land_length * input_data.land_width
        diff = abs(input_data.land_area - expected_area)
        if expected_area > 0 and (
            diff / expected_area > settings.LAND_AREA_TOLERANCE_RATIO
            and diff > settings.LAND_AREA_TOLERANCE_ABSOLUTE
        ):
            is_valid = False
            warnings.append(
                f"Diện tích đất khai báo ({input_data.land_area:.1f} m²) lệch nhiều so với kích thước dài × rộng ({expected_area:.1f} m²)."
            )

        # 2. Construction Density & Usable Area Calculation
        density_max = cls.get_construction_density_policy(input_data.land_area)
        max_footprint = input_data.land_area * density_max
        estimated_usable_area = max_footprint * input_data.desired_floors

        # 3. Layout & Planning Constraints Evaluation
        if input_data.land_width < 4.0:
            layout_constraints.append(
                f"Chiều rộng khu đất ({input_data.land_width:.1f}m) nhỏ hơn 4.0m, cần bố trí giếng trời và hành lang giao thông dọc để đảm bảo thông thoáng."
            )
        if input_data.land_length < 10.0:
            layout_constraints.append(
                f"Chiều dài khu đất ({input_data.land_length:.1f}m) tương đối ngắn, khuyến nghị bố trí cầu thang ở góc hoặc cuối nhà."
            )

        if input_data.desired_floors > 4:
            layout_constraints.append(
                "Số tầng mong muốn > 4 tầng: Bắt buộc chừa không gian thiết kế thang máy hoặc giếng trời chờ thang máy."
            )

        min_required_usable_area = (
            input_data.bedroom_count * 15.0
            + input_data.bathroom_count * 5.0
            + 35.0  # Phòng khách + Bếp + Giao thông
        )
        if estimated_usable_area < min_required_usable_area:
            warnings.append(
                f"Tổng diện tích sàn sử dụng dự kiến ({estimated_usable_area:.1f} m²) có thể bị chật hẹp so với nhu cầu {input_data.bedroom_count} phòng ngủ, {input_data.bathroom_count} phòng tắm (Cần tối thiểu khoảng {min_required_usable_area:.1f} m²)."
            )

        return LandAnalysisResult(
            is_valid=is_valid,
            land_area=input_data.land_area,
            land_length=input_data.land_length,
            land_width=input_data.land_width,
            max_allowed_construction_density=density_max,
            max_building_footprint_area=round(max_footprint, 2),
            estimated_total_usable_area=round(estimated_usable_area, 2),
            layout_constraints=layout_constraints,
            warnings=warnings,
            disclaimer=(
                "Đây là công cụ hỗ trợ lập phương án sơ bộ, không thay thế hồ sơ thiết kế "
                "hoặc chỉ định của kỹ sư kết cấu chuyên nghiệp."
            ),
        )
