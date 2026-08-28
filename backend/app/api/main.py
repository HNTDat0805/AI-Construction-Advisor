from starlette.routing import Route

from app.api.routes import (
    admin_customers,
    chat,
    construction_surveys,
    estimates,
    feng_shui,
    house_plans,
    house_selections,
    items,
    land_analysis,
    login,
    materials,
    private,
    proposals,
    schedules,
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
    # Land Analysis routes
    Route("/land-analysis/", land_analysis.analyze_land, methods=["POST"]),
    # House Plans & Recommendations routes
    Route("/house-plans/", house_plans.list_house_plans, methods=["GET"]),
    Route(
        "/house-plans/recommend", house_plans.recommend_house_plans, methods=["POST"]
    ),
    Route("/house-plans/{id}", house_plans.get_house_plan, methods=["GET"]),
    # Materials & Prices routes
    Route("/materials/calculate", materials.calculate_materials, methods=["POST"]),
    Route("/materials/prices", materials.list_material_prices, methods=["GET"]),
    # Estimates routes
    Route("/estimates/", estimates.create_estimate, methods=["POST"]),
    Route("/estimates/{id}", estimates.get_estimate, methods=["GET"]),
    # Phase 4: Feng Shui, Construction Schedules, & Master Proposals routes
    Route("/feng-shui/analyze", feng_shui.analyze_feng_shui, methods=["POST"]),
    Route("/schedules/calculate", schedules.calculate_schedule, methods=["POST"]),
    Route("/proposals/generate", proposals.generate_proposal, methods=["POST"]),
    # Public Chat AI Assistant
    Route("/chat", chat.send_chat_message, methods=["POST"]),
    # Public Guest House Selection route
    Route(
        "/house-selections/confirm",
        house_selections.confirm_house_selection,
        methods=["POST"],
    ),
    # Admin Customer Lead routes
    Route(
        "/admin/customers",
        admin_customers.list_admin_customers,
        methods=["GET"],
    ),
    Route(
        "/admin/customers/{id}",
        admin_customers.get_admin_customer_detail,
        methods=["GET"],
    ),
    Route(
        "/admin/customers/{id}/status",
        admin_customers.update_admin_customer_status,
        methods=["PATCH"],
    ),
    Route(
        "/admin/dashboard/stats",
        admin_customers.get_admin_dashboard_stats,
        methods=["GET"],
    ),
]

if settings.APP_ENV == "development" or settings.ENVIRONMENT == "development":
    api_routes.append(Route("/private/users/", private.create_user, methods=["POST"]))
