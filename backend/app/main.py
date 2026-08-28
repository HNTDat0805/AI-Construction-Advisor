from pathlib import Path
from typing import Any

import sentry_sdk
from pydantic import ValidationError
from starlette.applications import Starlette
from starlette.exceptions import HTTPException
from starlette.middleware import Middleware
from starlette.middleware.cors import CORSMiddleware
from starlette.requests import Request
from starlette.responses import JSONResponse
from starlette.routing import Mount
from starlette.staticfiles import StaticFiles

from app.api.main import api_routes
from app.core.config import settings

FRONTEND_DIR = Path(__file__).parent / "frontend"

if settings.SENTRY_DSN and (
    settings.APP_ENV != "development" and settings.ENVIRONMENT != "development"
):
    sentry_sdk.init(dsn=str(settings.SENTRY_DSN), enable_tracing=True)


def _clean_detail(detail: Any) -> Any:
    if isinstance(detail, list):
        clean_list = []
        for item in detail:
            if isinstance(item, dict):
                item_copy = dict(item)
                if "ctx" in item_copy and isinstance(item_copy["ctx"], dict):
                    item_copy["ctx"] = {
                        k: str(v) if isinstance(v, Exception) else v
                        for k, v in item_copy["ctx"].items()
                    }
                clean_list.append(item_copy)
            else:
                clean_list.append(item)
        return clean_list
    return detail


async def http_exception_handler(_request: Request, exc: HTTPException) -> JSONResponse:
    return JSONResponse(
        {"detail": _clean_detail(exc.detail)}, status_code=exc.status_code
    )


async def validation_exception_handler(
    _request: Request, exc: ValidationError
) -> JSONResponse:
    return JSONResponse({"detail": _clean_detail(exc.errors())}, status_code=422)


class SPAStaticFiles(StaticFiles):
    async def get_response(self, path: str, scope: Any) -> Any:
        try:
            response = await super().get_response(path, scope)
            if response.status_code == 404:
                return await super().get_response("index.html", scope)
            return response
        except HTTPException as ex:
            if ex.status_code == 404:
                return await super().get_response("index.html", scope)
            raise ex

routes: list[Any] = [
    Mount(settings.API_V1_STR, routes=api_routes),
]

if FRONTEND_DIR.exists():
    routes.append(Mount("/", app=SPAStaticFiles(directory=FRONTEND_DIR, html=True)))

middleware = [
    Middleware(
        CORSMiddleware,
        allow_origins=[settings.FRONTEND_HOST],
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )
]

app = Starlette(
    routes=routes,
    middleware=middleware,
    exception_handlers={
        HTTPException: http_exception_handler,  # type: ignore
        ValidationError: validation_exception_handler,  # type: ignore
    },
)

# Support dependency overrides for testing compatibility
app.dependency_overrides = {}  # type: ignore
