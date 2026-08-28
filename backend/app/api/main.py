from starlette.routing import Route

from app.api.routes import (
    construction_surveys,
    items,
    login,
    private,
    users,
    utils,
)
from app.core.config import settings

api_routes = [
    # Login routes
    Route("/login/access-token", login.login_access_token, methods=["POST"]),
    Route("/login/test-token", login.test_token, methods=["POST"]),
    Route("/password-recovery/{email}", login.recover_password, methods=["POST"]),
    Route("/reset-password/", login.reset_password, methods=["POST"]),
    Route(
        "/password-recovery-html-content/{email}",
        login.recover_password_html_content,
        methods=["POST"],
    ),
    # Users routes
    Route("/users/", users.read_users, methods=["GET"]),
    Route("/users/", users.create_user, methods=["POST"]),
    Route("/users/me", users.read_user_me, methods=["GET"]),
    Route("/users/me", users.update_user_me, methods=["PATCH"]),
    Route("/users/me", users.delete_user_me, methods=["DELETE"]),
    Route("/users/me/password", users.update_password_me, methods=["PATCH"]),
    Route("/users/signup", users.register_user, methods=["POST"]),
    Route("/users/{user_id}", users.read_user_by_id, methods=["GET"]),
    Route("/users/{user_id}", users.update_user, methods=["PATCH"]),
    Route("/users/{user_id}", users.delete_user, methods=["DELETE"]),
    # Utils routes
    Route("/utils/test-email/", utils.test_email, methods=["POST"]),
    Route("/utils/health-check/", utils.health_check, methods=["GET"]),
    # Items routes
    Route("/items/", items.read_items, methods=["GET"]),
    Route("/items/", items.create_item, methods=["POST"]),
    Route("/items/{id}", items.read_item, methods=["GET"]),
    Route("/items/{id}", items.update_item, methods=["PUT"]),
    Route("/items/{id}", items.delete_item, methods=["DELETE"]),
    # Construction Surveys routes
    Route("/construction-surveys/", construction_surveys.read_surveys, methods=["GET"]),
    Route(
        "/construction-surveys/", construction_surveys.create_survey, methods=["POST"]
    ),
    Route(
        "/construction-surveys/{id}", construction_surveys.read_survey, methods=["GET"]
    ),
    Route(
        "/construction-surveys/{id}",
        construction_surveys.update_survey,
        methods=["PUT"],
    ),
    Route(
        "/construction-surveys/{id}",
        construction_surveys.delete_survey,
        methods=["DELETE"],
    ),
]

if settings.APP_ENV == "development" or settings.ENVIRONMENT == "development":
    api_routes.append(Route("/private/users/", private.create_user, methods=["POST"]))
