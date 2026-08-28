import uuid
from typing import Any, cast

from pydantic import ValidationError
from sqlmodel import col, func, select
from starlette.exceptions import HTTPException
from starlette.requests import Request
from starlette.responses import JSONResponse

from app.api.deps import get_current_user, get_db_session
from app.models import Item, ItemCreate, ItemPublic, ItemsPublic, ItemUpdate, Message


async def read_items(request: Request) -> JSONResponse:
    session = get_db_session()
    current_user = get_current_user(request, session)

    skip = int(request.query_params.get("skip", 0))
    limit = int(request.query_params.get("limit", 100))

    if current_user.is_superuser:
        count_statement = select(func.count()).select_from(Item)
        count = session.exec(count_statement).one()
        statement = (
            select(Item).order_by(col(Item.created_at).desc()).offset(skip).limit(limit)
        )
        items = session.exec(statement).all()
    else:
        count_statement = (
            select(func.count())
            .select_from(Item)
            .where(Item.owner_id == current_user.id)
        )
        count = session.exec(count_statement).one()
        statement = (
            select(Item)
            .where(Item.owner_id == current_user.id)
            .order_by(col(Item.created_at).desc())
            .offset(skip)
            .limit(limit)
        )
        items = session.exec(statement).all()

    items_public = [ItemPublic.model_validate(item) for item in items]
    res = ItemsPublic(data=items_public, count=count)
    return JSONResponse(res.model_dump(mode="json"))


async def read_item(request: Request) -> JSONResponse:
    item_id_str = request.path_params.get("id", "")
    try:
        item_id = uuid.UUID(item_id_str)
    except ValueError:
        raise HTTPException(status_code=404, detail="Item not found")

    session = get_db_session()
    current_user = get_current_user(request, session)

    item = session.get(Item, item_id)
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    if not current_user.is_superuser and (item.owner_id != current_user.id):
        raise HTTPException(status_code=403, detail="Not enough permissions")

    item_public = ItemPublic.model_validate(item)
    return JSONResponse(item_public.model_dump(mode="json"))


async def create_item(request: Request) -> JSONResponse:
    session = get_db_session()
    current_user = get_current_user(request, session)

    try:
        body = await request.json()
        item_in = ItemCreate.model_validate(body)
    except ValidationError as e:
        raise HTTPException(status_code=422, detail=cast(Any, e.errors()))
    except Exception:
        raise HTTPException(status_code=422, detail="Invalid JSON body")

    item = Item.model_validate(item_in, update={"owner_id": current_user.id})
    session.add(item)
    session.commit()
    session.refresh(item)

    item_public = ItemPublic.model_validate(item)
    return JSONResponse(item_public.model_dump(mode="json"))


async def update_item(request: Request) -> JSONResponse:
    item_id_str = request.path_params.get("id", "")
    try:
        item_id = uuid.UUID(item_id_str)
    except ValueError:
        raise HTTPException(status_code=404, detail="Item not found")

    session = get_db_session()
    current_user = get_current_user(request, session)

    item = session.get(Item, item_id)
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    if not current_user.is_superuser and (item.owner_id != current_user.id):
        raise HTTPException(status_code=403, detail="Not enough permissions")

    try:
        body = await request.json()
        item_in = ItemUpdate.model_validate(body)
    except ValidationError as e:
        raise HTTPException(status_code=422, detail=cast(Any, e.errors()))
    except Exception:
        raise HTTPException(status_code=422, detail="Invalid JSON body")

    update_dict = item_in.model_dump(exclude_unset=True)
    item.sqlmodel_update(update_dict)
    session.add(item)
    session.commit()
    session.refresh(item)

    item_public = ItemPublic.model_validate(item)
    return JSONResponse(item_public.model_dump(mode="json"))


async def delete_item(request: Request) -> JSONResponse:
    item_id_str = request.path_params.get("id", "")
    try:
        item_id = uuid.UUID(item_id_str)
    except ValueError:
        raise HTTPException(status_code=404, detail="Item not found")

    session = get_db_session()
    current_user = get_current_user(request, session)

    item = session.get(Item, item_id)
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    if not current_user.is_superuser and (item.owner_id != current_user.id):
        raise HTTPException(status_code=403, detail="Not enough permissions")

    session.delete(item)
    session.commit()
    msg = Message(message="Item deleted successfully")
    return JSONResponse(msg.model_dump(mode="json"))
