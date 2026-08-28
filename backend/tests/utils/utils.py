import random
import string
from typing import Any

from starlette.testclient import TestClient

from app.core.config import settings


def jsonable_encoder(obj: Any) -> Any:
    if hasattr(obj, "model_dump"):
        return obj.model_dump(mode="json")
    if isinstance(obj, list):
        return [jsonable_encoder(item) for item in obj]
    if isinstance(obj, dict):
        return {key: jsonable_encoder(val) for key, val in obj.items()}
    return obj


def random_lower_string() -> str:
    return "".join(random.choices(string.ascii_lowercase, k=32))


def random_email() -> str:
    return f"{random_lower_string()}@{random_lower_string()}.com"


def get_superuser_token_headers(client: TestClient) -> dict[str, str]:
    login_data = {
        "username": settings.FIRST_SUPERUSER,
        "password": settings.FIRST_SUPERUSER_PASSWORD,
    }
    r = client.post(f"{settings.API_V1_STR}/login/access-token", data=login_data)
    if r.status_code != 200:
        from app.api.deps import get_db_session
        from app.core.db import init_db

        session = get_db_session()
        init_db(session)
        r = client.post(f"{settings.API_V1_STR}/login/access-token", data=login_data)

    tokens = r.json()
    a_token = tokens["access_token"]
    headers = {"Authorization": f"Bearer {a_token}"}
    return headers
