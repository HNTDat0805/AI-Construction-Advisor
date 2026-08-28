import uuid
from collections.abc import Generator

import pytest
from sqlmodel import Session, SQLModel
from starlette.testclient import TestClient

from app.api.deps import get_db
from app.core.config import settings
from app.core.db import engine
from app.crud import create_construction_survey
from app.main import app
from app.models import ConstructionSurveyCreate


@pytest.fixture(autouse=True)
def setup_survey_db() -> Generator[None]:
    SQLModel.metadata.create_all(engine)

    def get_test_db() -> Generator[Session]:
        with Session(engine) as session:
            yield session

    app.dependency_overrides[get_db] = get_test_db
    yield
    app.dependency_overrides.clear()


def test_create_construction_survey_success(client: TestClient) -> None:
    data = {
        "land_area": 80.0,
        "land_length": 16.0,
        "land_width": 5.0,
        "owner_age": 35,
        "number_of_floors": 2,
        "bedroom_count": 3,
        "bathroom_count": 2,
        "budget": 1500000000.0,
        "additional_requirements": "Có gara ô tô và phòng thờ",
    }
    response = client.post(
        f"{settings.API_V1_STR}/construction-surveys/",
        json=data,
    )
    assert response.status_code == 200
    content = response.json()
    assert content["land_area"] == data["land_area"]
    assert content["land_length"] == data["land_length"]
    assert content["land_width"] == data["land_width"]
    assert content["owner_age"] == data["owner_age"]
    assert content["number_of_floors"] == data["number_of_floors"]
    assert content["bedroom_count"] == data["bedroom_count"]
    assert content["bathroom_count"] == data["bathroom_count"]
    assert content["budget"] == data["budget"]
    assert content["additional_requirements"] == data["additional_requirements"]
    assert "id" in content
    assert "created_at" in content


def test_create_construction_survey_invalid_land_area(client: TestClient) -> None:
    data = {
        "land_area": 0,
        "land_length": 16.0,
        "land_width": 5.0,
        "owner_age": 35,
        "number_of_floors": 2,
        "bedroom_count": 3,
        "bathroom_count": 2,
        "budget": 1500000000.0,
    }
    response = client.post(
        f"{settings.API_V1_STR}/construction-surveys/",
        json=data,
    )
    assert response.status_code == 422


def test_create_construction_survey_invalid_dimensions(client: TestClient) -> None:
    data = {
        "land_area": 80.0,
        "land_length": -5.0,
        "land_width": 5.0,
        "owner_age": 35,
        "number_of_floors": 2,
        "bedroom_count": 3,
        "bathroom_count": 2,
        "budget": 1500000000.0,
    }
    response = client.post(
        f"{settings.API_V1_STR}/construction-surveys/",
        json=data,
    )
    assert response.status_code == 422


def test_create_construction_survey_invalid_owner_age(client: TestClient) -> None:
    data = {
        "land_area": 80.0,
        "land_length": 16.0,
        "land_width": 5.0,
        "owner_age": -10,
        "number_of_floors": 2,
        "bedroom_count": 3,
        "bathroom_count": 2,
        "budget": 1500000000.0,
    }
    response = client.post(
        f"{settings.API_V1_STR}/construction-surveys/",
        json=data,
    )
    assert response.status_code == 422


def test_create_construction_survey_invalid_number_of_floors(
    client: TestClient,
) -> None:
    data = {
        "land_area": 80.0,
        "land_length": 16.0,
        "land_width": 5.0,
        "owner_age": 35,
        "number_of_floors": 0,
        "bedroom_count": 3,
        "bathroom_count": 2,
        "budget": 1500000000.0,
    }
    response = client.post(
        f"{settings.API_V1_STR}/construction-surveys/",
        json=data,
    )
    assert response.status_code == 422


def test_create_construction_survey_invalid_budget(client: TestClient) -> None:
    data = {
        "land_area": 80.0,
        "land_length": 16.0,
        "land_width": 5.0,
        "owner_age": 35,
        "number_of_floors": 2,
        "bedroom_count": 3,
        "bathroom_count": 2,
        "budget": 0,
    }
    response = client.post(
        f"{settings.API_V1_STR}/construction-surveys/",
        json=data,
    )
    assert response.status_code == 422


def test_dimension_consistency_validation_failure(client: TestClient) -> None:
    # 16m x 5m = 80m2, but land_area is set to 300m2 (huge discrepancy)
    data = {
        "land_area": 300.0,
        "land_length": 16.0,
        "land_width": 5.0,
        "owner_age": 35,
        "number_of_floors": 2,
        "bedroom_count": 3,
        "bathroom_count": 2,
        "budget": 1500000000.0,
    }
    response = client.post(
        f"{settings.API_V1_STR}/construction-surveys/",
        json=data,
    )
    assert response.status_code == 422


def test_read_construction_survey_success(client: TestClient, db: Session) -> None:
    survey_in = ConstructionSurveyCreate(
        land_area=100.0,
        land_length=20.0,
        land_width=5.0,
        owner_age=40,
        number_of_floors=3,
        bedroom_count=4,
        bathroom_count=3,
        budget=2000000000.0,
        additional_requirements="Sân thượng trồng cây",
    )
    survey = create_construction_survey(session=db, survey_in=survey_in)

    response = client.get(
        f"{settings.API_V1_STR}/construction-surveys/{survey.id}",
    )
    assert response.status_code == 200
    content = response.json()
    assert content["id"] == str(survey.id)
    assert content["land_area"] == 100.0
    assert content["owner_age"] == 40


def test_read_construction_survey_not_found(client: TestClient) -> None:
    response = client.get(
        f"{settings.API_V1_STR}/construction-surveys/{uuid.uuid4()}",
    )
    assert response.status_code == 404
    content = response.json()
    assert content["detail"] == "Construction survey not found"


def test_read_construction_surveys_list(client: TestClient, db: Session) -> None:
    survey_in = ConstructionSurveyCreate(
        land_area=80.0,
        land_length=16.0,
        land_width=5.0,
        owner_age=35,
        number_of_floors=2,
        bedroom_count=3,
        bathroom_count=2,
        budget=1500000000.0,
    )
    create_construction_survey(session=db, survey_in=survey_in)

    response = client.get(
        f"{settings.API_V1_STR}/construction-surveys/",
    )
    assert response.status_code == 200
    content = response.json()
    assert "data" in content
    assert "count" in content
    assert content["count"] >= 1


def test_update_construction_survey_success(
    client: TestClient, normal_user_token_headers: dict[str, str], db: Session
) -> None:
    survey_in = ConstructionSurveyCreate(
        land_area=80.0,
        land_length=16.0,
        land_width=5.0,
        owner_age=35,
        number_of_floors=2,
        bedroom_count=3,
        bathroom_count=2,
        budget=1500000000.0,
    )
    user_me = client.get(
        f"{settings.API_V1_STR}/users/me", headers=normal_user_token_headers
    ).json()
    user_id = uuid.UUID(user_me["id"])

    survey = create_construction_survey(
        session=db, survey_in=survey_in, owner_id=user_id
    )

    update_data = {"number_of_floors": 3, "budget": 2000000000.0}
    response = client.put(
        f"{settings.API_V1_STR}/construction-surveys/{survey.id}",
        headers=normal_user_token_headers,
        json=update_data,
    )
    assert response.status_code == 200
    content = response.json()
    assert content["number_of_floors"] == 3
    assert content["budget"] == 2000000000.0
    assert content["id"] == str(survey.id)


def test_update_construction_survey_superuser(
    client: TestClient, superuser_token_headers: dict[str, str], db: Session
) -> None:
    survey_in = ConstructionSurveyCreate(
        land_area=80.0,
        land_length=16.0,
        land_width=5.0,
        owner_age=35,
        number_of_floors=2,
        bedroom_count=3,
        bathroom_count=2,
        budget=1500000000.0,
    )
    survey = create_construction_survey(session=db, survey_in=survey_in)

    update_data = {"bedroom_count": 5}
    response = client.put(
        f"{settings.API_V1_STR}/construction-surveys/{survey.id}",
        headers=superuser_token_headers,
        json=update_data,
    )
    assert response.status_code == 200
    content = response.json()
    assert content["bedroom_count"] == 5


def test_update_construction_survey_forbidden(
    client: TestClient, normal_user_token_headers: dict[str, str], db: Session
) -> None:
    other_owner_id = uuid.uuid4()
    survey_in = ConstructionSurveyCreate(
        land_area=80.0,
        land_length=16.0,
        land_width=5.0,
        owner_age=35,
        number_of_floors=2,
        bedroom_count=3,
        bathroom_count=2,
        budget=1500000000.0,
    )
    survey = create_construction_survey(
        session=db, survey_in=survey_in, owner_id=other_owner_id
    )

    update_data = {"number_of_floors": 4}
    response = client.put(
        f"{settings.API_V1_STR}/construction-surveys/{survey.id}",
        headers=normal_user_token_headers,
        json=update_data,
    )
    assert response.status_code == 403
    content = response.json()
    assert content["detail"] == "Not enough permissions"


def test_update_construction_survey_unauthorized(
    client: TestClient, db: Session
) -> None:
    survey_in = ConstructionSurveyCreate(
        land_area=80.0,
        land_length=16.0,
        land_width=5.0,
        owner_age=35,
        number_of_floors=2,
        bedroom_count=3,
        bathroom_count=2,
        budget=1500000000.0,
    )
    survey = create_construction_survey(session=db, survey_in=survey_in)

    update_data = {"number_of_floors": 4}
    response = client.put(
        f"{settings.API_V1_STR}/construction-surveys/{survey.id}",
        json=update_data,
    )
    assert response.status_code in (401, 403)


def test_update_construction_survey_not_found(
    client: TestClient, superuser_token_headers: dict[str, str]
) -> None:
    response = client.put(
        f"{settings.API_V1_STR}/construction-surveys/{uuid.uuid4()}",
        headers=superuser_token_headers,
        json={"number_of_floors": 3},
    )
    assert response.status_code == 404
    assert response.json()["detail"] == "Construction survey not found"


def test_update_construction_survey_invalid_payload(
    client: TestClient, superuser_token_headers: dict[str, str], db: Session
) -> None:
    survey_in = ConstructionSurveyCreate(
        land_area=80.0,
        land_length=16.0,
        land_width=5.0,
        owner_age=35,
        number_of_floors=2,
        bedroom_count=3,
        bathroom_count=2,
        budget=1500000000.0,
    )
    survey = create_construction_survey(session=db, survey_in=survey_in)

    response = client.put(
        f"{settings.API_V1_STR}/construction-surveys/{survey.id}",
        headers=superuser_token_headers,
        json={"budget": -500},
    )
    assert response.status_code == 422


def test_delete_construction_survey_success(
    client: TestClient, normal_user_token_headers: dict[str, str], db: Session
) -> None:
    survey_in = ConstructionSurveyCreate(
        land_area=80.0,
        land_length=16.0,
        land_width=5.0,
        owner_age=35,
        number_of_floors=2,
        bedroom_count=3,
        bathroom_count=2,
        budget=1500000000.0,
    )
    user_me = client.get(
        f"{settings.API_V1_STR}/users/me", headers=normal_user_token_headers
    ).json()
    user_id = uuid.UUID(user_me["id"])

    survey = create_construction_survey(
        session=db, survey_in=survey_in, owner_id=user_id
    )

    response = client.delete(
        f"{settings.API_V1_STR}/construction-surveys/{survey.id}",
        headers=normal_user_token_headers,
    )
    assert response.status_code == 200
    assert response.json()["message"] == "Construction survey deleted successfully"

    # Verify deleted
    get_res = client.get(f"{settings.API_V1_STR}/construction-surveys/{survey.id}")
    assert get_res.status_code == 404


def test_delete_construction_survey_superuser(
    client: TestClient, superuser_token_headers: dict[str, str], db: Session
) -> None:
    survey_in = ConstructionSurveyCreate(
        land_area=80.0,
        land_length=16.0,
        land_width=5.0,
        owner_age=35,
        number_of_floors=2,
        bedroom_count=3,
        bathroom_count=2,
        budget=1500000000.0,
    )
    survey = create_construction_survey(session=db, survey_in=survey_in)

    response = client.delete(
        f"{settings.API_V1_STR}/construction-surveys/{survey.id}",
        headers=superuser_token_headers,
    )
    assert response.status_code == 200
    assert response.json()["message"] == "Construction survey deleted successfully"


def test_delete_construction_survey_forbidden(
    client: TestClient, normal_user_token_headers: dict[str, str], db: Session
) -> None:
    other_owner_id = uuid.uuid4()
    survey_in = ConstructionSurveyCreate(
        land_area=80.0,
        land_length=16.0,
        land_width=5.0,
        owner_age=35,
        number_of_floors=2,
        bedroom_count=3,
        bathroom_count=2,
        budget=1500000000.0,
    )
    survey = create_construction_survey(
        session=db, survey_in=survey_in, owner_id=other_owner_id
    )

    response = client.delete(
        f"{settings.API_V1_STR}/construction-surveys/{survey.id}",
        headers=normal_user_token_headers,
    )
    assert response.status_code == 403
    assert response.json()["detail"] == "Not enough permissions"


def test_delete_construction_survey_unauthorized(
    client: TestClient, db: Session
) -> None:
    survey_in = ConstructionSurveyCreate(
        land_area=80.0,
        land_length=16.0,
        land_width=5.0,
        owner_age=35,
        number_of_floors=2,
        bedroom_count=3,
        bathroom_count=2,
        budget=1500000000.0,
    )
    survey = create_construction_survey(session=db, survey_in=survey_in)

    response = client.delete(f"{settings.API_V1_STR}/construction-surveys/{survey.id}")
    assert response.status_code in (401, 403)


def test_delete_construction_survey_not_found(
    client: TestClient, superuser_token_headers: dict[str, str]
) -> None:
    response = client.delete(
        f"{settings.API_V1_STR}/construction-surveys/{uuid.uuid4()}",
        headers=superuser_token_headers,
    )
    assert response.status_code == 404
    assert response.json()["detail"] == "Construction survey not found"
