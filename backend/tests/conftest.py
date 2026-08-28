from collections.abc import Generator

import pytest
from sqlmodel import Session, delete
from starlette.testclient import TestClient

from app.core.config import settings
from app.core.db import engine, init_db
from app.main import app
from app.models import ConstructionSurvey, Customer, HouseSelection, Item, User
from tests.utils.user import authentication_token_from_email
from tests.utils.utils import get_superuser_token_headers


@pytest.fixture(scope="session", autouse=True)
def db_setup() -> Generator[None, None, None]:
    with Session(engine) as session:
        session.execute(delete(HouseSelection))
        session.execute(delete(ConstructionSurvey))
        session.execute(delete(Customer))
        session.execute(delete(Item))
        session.execute(delete(User))
        session.commit()
        init_db(session)
        yield
        session.execute(delete(HouseSelection))
        session.execute(delete(ConstructionSurvey))
        session.execute(delete(Customer))
        session.execute(delete(Item))
        session.execute(delete(User))
        session.commit()


@pytest.fixture(scope="function")
def db() -> Generator[Session]:
    with Session(engine) as session:
        yield session
        session.rollback()


@pytest.fixture(scope="module")
def client() -> Generator[TestClient]:
    with TestClient(app) as c:
        yield c


@pytest.fixture(scope="module")
def superuser_token_headers(client: TestClient) -> dict[str, str]:
    return get_superuser_token_headers(client)


@pytest.fixture(scope="function")
def normal_user_token_headers(client: TestClient, db: Session) -> dict[str, str]:
    return authentication_token_from_email(
        client=client, email=settings.EMAIL_TEST_USER, db=db
    )
