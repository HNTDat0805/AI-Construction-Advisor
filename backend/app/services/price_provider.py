"""Price Query Service and Price Freshness Policy Evaluator."""

from datetime import UTC, datetime

from sqlmodel import Session, select

from app.core.config import settings
from app.models import MaterialPrice, MaterialPriceStatus


class PriceQueryService:
    @staticmethod
    def get_material_price(
        session: Session, material_code: str
    ) -> tuple[MaterialPrice | None, MaterialPriceStatus]:
        """Fetches latest price for material_code and evaluates freshness policy.

        Returns (MaterialPrice, MaterialPriceStatus).
        NO HARDCODED FALLBACK PRICES ARE FABRICATED.
        """
        statement = (
            select(MaterialPrice)
            .where(MaterialPrice.material_code == material_code)
            .order_by(MaterialPrice.collected_at.desc())  # type: ignore
        )
        price_record = session.exec(statement).first()

        if not price_record:
            return None, MaterialPriceStatus.UNAVAILABLE

        now = datetime.now(UTC)
        collected_at = price_record.collected_at
        if collected_at.tzinfo is None:
            collected_at = collected_at.replace(tzinfo=UTC)

        age_days = (now - collected_at).days
        if age_days > settings.MAX_PRICE_AGE_DAYS:
            return price_record, MaterialPriceStatus.STALE

        return price_record, MaterialPriceStatus.AVAILABLE
