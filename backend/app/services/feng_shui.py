"""Feng Shui Advisory Service based on Bát Trạch rules stored in Database."""

import logging

from sqlmodel import Session, select

from app.core.config import settings
from app.models import (
    FengShuiDirectionItem,
    FengShuiGroup,
    FengShuiRating,
    FengShuiRequest,
    FengShuiResult,
    FengShuiRule,
)

logger = logging.getLogger(__name__)

# Deterministic Cung Mệnh Mapping per Bát Trạch tradition
# Digit 1..9 mapping to (Cung Mệnh Name, Group)
MALE_CUNG_MAP: dict[int, tuple[str, FengShuiGroup]] = {
    1: ("Khảm", FengShuiGroup.DONG_TU_MENH),
    2: ("Khôn", FengShuiGroup.TAY_TU_MENH),
    3: ("Chấn", FengShuiGroup.DONG_TU_MENH),
    4: ("Tốn", FengShuiGroup.DONG_TU_MENH),
    5: ("Khôn", FengShuiGroup.TAY_TU_MENH),
    6: ("Càn", FengShuiGroup.TAY_TU_MENH),
    7: ("Đoài", FengShuiGroup.TAY_TU_MENH),
    8: ("Cấn", FengShuiGroup.TAY_TU_MENH),
    9: ("Ly", FengShuiGroup.DONG_TU_MENH),
}

FEMALE_CUNG_MAP: dict[int, tuple[str, FengShuiGroup]] = {
    1: ("Cấn", FengShuiGroup.TAY_TU_MENH),
    2: ("Càn", FengShuiGroup.TAY_TU_MENH),
    3: ("Tốn", FengShuiGroup.DONG_TU_MENH),
    4: ("Chấn", FengShuiGroup.DONG_TU_MENH),
    5: ("Cấn", FengShuiGroup.TAY_TU_MENH),
    6: ("Ly", FengShuiGroup.DONG_TU_MENH),
    7: ("Khảm", FengShuiGroup.DONG_TU_MENH),
    8: ("Khôn", FengShuiGroup.TAY_TU_MENH),
    9: ("Đoài", FengShuiGroup.TAY_TU_MENH),
}

FAVORABLE_RATINGS = {
    FengShuiRating.SINH_KHI,
    FengShuiRating.THIEN_Y,
    FengShuiRating.DIEN_NIEN,
    FengShuiRating.PHUC_VI,
}


class FengShuiService:
    @staticmethod
    def calculate_cung_menh(birth_year: int, gender: str) -> tuple[str, FengShuiGroup]:
        """Calculates Cung Mệnh and Group from Gregorian birth year and gender deterministically.

        Assumptions:
        - Gregorian birth year is used (Lunar New Year boundary variations within Jan/Feb are not split).
        - Year range supported: 1900..2100.
        """
        if birth_year < 1900 or birth_year > 2100:
            raise ValueError(
                f"Năm sinh '{birth_year}' ngoài phạm vi hỗ trợ (1900-2100)."
            )

        gender_clean = gender.strip().lower()
        if gender_clean not in ("male", "female", "nam", "nữ", "nu"):
            raise ValueError("Giới tính phải là 'male' hoặc 'female'.")

        is_male = gender_clean in ("male", "nam")

        # Sum digits of birth year until single digit
        year_sum = birth_year
        while year_sum >= 10:
            year_sum = sum(int(d) for d in str(year_sum))

        if birth_year < 2000:
            if is_male:
                rem = (10 - year_sum) % 9
                rem = 9 if rem == 0 else rem
            else:
                rem = (5 + year_sum) % 9
                rem = 9 if rem == 0 else rem
        else:
            if is_male:
                rem = (9 - year_sum) % 9
                rem = 9 if rem == 0 else rem
            else:
                rem = (6 + year_sum) % 9
                rem = 9 if rem == 0 else rem

        cung_map = MALE_CUNG_MAP if is_male else FEMALE_CUNG_MAP
        return cung_map[rem]

    @classmethod
    def analyze(cls, session: Session, request: FengShuiRequest) -> FengShuiResult:
        """Performs Feng Shui analysis by querying DB rules for the calculated Cung Mệnh."""
        cung_menh, group = cls.calculate_cung_menh(request.birth_year, request.gender)

        # Query rules from database
        db_rules = session.exec(
            select(FengShuiRule).where(
                FengShuiRule.cung_menh == cung_menh,
                FengShuiRule.active == True,  # noqa: E712
            )
        ).all()

        favorable_directions: list[FengShuiDirectionItem] = []
        avoided_directions: list[FengShuiDirectionItem] = []
        proposed_eval: FengShuiDirectionItem | None = None

        proposed_dir_clean = (
            request.proposed_direction.strip() if request.proposed_direction else None
        )

        for rule in db_rules:
            is_fav = rule.rating in FAVORABLE_RATINGS
            item = FengShuiDirectionItem(
                direction=rule.direction,
                rating=rule.rating,
                description=rule.description,
                is_favorable=is_fav,
            )
            if is_fav:
                favorable_directions.append(item)
            else:
                avoided_directions.append(item)

            if (
                proposed_dir_clean
                and rule.direction.lower() == proposed_dir_clean.lower()
            ):
                proposed_eval = item

        # If proposed direction provided but no direct rule found in DB
        if proposed_dir_clean and not proposed_eval:
            logger.warning(
                "Không tìm thấy quy tắc hướng '%s' cho Cung Mệnh '%s' trong DB.",
                proposed_dir_clean,
                cung_menh,
            )

        return FengShuiResult(
            birth_year=request.birth_year,
            gender=request.gender,
            cung_menh=cung_menh,
            group=group,
            favorable_directions=favorable_directions,
            avoided_directions=avoided_directions,
            proposed_direction_evaluation=proposed_eval,
            disclaimer=settings.FENG_SHUI_DISCLAIMER,
        )
