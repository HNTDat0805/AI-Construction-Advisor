from typing import Any

from sqlmodel import Session, SQLModel, create_engine, select

from app import crud
from app.core.config import settings
from app.models import User, UserCreate

db_url = str(settings.DATABASE_URL)
if db_url.startswith("sqlite"):
    from sqlmodel.pool import StaticPool

    engine = create_engine(
        db_url, connect_args={"check_same_thread": False}, poolclass=StaticPool
    )
else:
    engine = create_engine(db_url)

SQLModel.metadata.create_all(engine)


# make sure all SQLModel models are imported (app.models) before initializing DB
# otherwise, SQLModel might fail to initialize relationships properly
# for more details: https://github.com/fastapi/full-stack-fastapi-template/issues/28


def init_week3_seed_data(session: Session) -> None:
    from app.models import (
        HousePlan,
        HousePlanRoom,
        Material,
        MaterialCategory,
        MaterialPrice,
        MaterialRule,
        RoomType,
    )

    # 1. Seed Materials
    materials_data = [
        {
            "code": "MAT-CEM-01",
            "name": "Xi măng PCB40",
            "category": MaterialCategory.STRUCTURE,
            "unit": "kg",
        },
        {
            "code": "MAT-SAND-01",
            "name": "Cát xây tô",
            "category": MaterialCategory.STRUCTURE,
            "unit": "m3",
        },
        {
            "code": "MAT-STONE-01",
            "name": "Đá 1x2",
            "category": MaterialCategory.STRUCTURE,
            "unit": "m3",
        },
        {
            "code": "MAT-STEEL-01",
            "name": "Thép CB300-V",
            "category": MaterialCategory.STRUCTURE,
            "unit": "kg",
        },
        {
            "code": "MAT-BRICK-01",
            "name": "Gạch tuynel 8x8x18",
            "category": MaterialCategory.WALL,
            "unit": "viên",
        },
        {
            "code": "MAT-CONC-01",
            "name": "Bê tông M250",
            "category": MaterialCategory.FOUNDATION,
            "unit": "m3",
        },
        {
            "code": "MAT-PAINT-01",
            "name": "Sơn nước ngoại thất",
            "category": MaterialCategory.FINISHING,
            "unit": "lit",
        },
        {
            "code": "MAT-TILE-01",
            "name": "Gạch lát nền 60x60",
            "category": MaterialCategory.FINISHING,
            "unit": "m2",
        },
    ]
    for mat in materials_data:
        existing = session.exec(
            select(Material).where(Material.code == mat["code"])
        ).first()
        if not existing:
            session.add(Material(**mat))

    # 2. Seed Material Rules
    rules_data = [
        {
            "construction_item": "foundation_concrete_m3",
            "material_code": "MAT-CONC-01",
            "basis_quantity": 1.0,
            "basis_unit": "m3",
            "coefficient": 1.0,
            "coefficient_unit": "m3",
        },
        {
            "construction_item": "foundation_rebar_m3",
            "material_code": "MAT-STEEL-01",
            "basis_quantity": 1.0,
            "basis_unit": "m3",
            "coefficient": 90.0,
            "coefficient_unit": "kg",
        },
        {
            "construction_item": "structure_concrete_m3",
            "material_code": "MAT-CONC-01",
            "basis_quantity": 1.0,
            "basis_unit": "m3",
            "coefficient": 1.0,
            "coefficient_unit": "m3",
        },
        {
            "construction_item": "structure_rebar_m3",
            "material_code": "MAT-STEEL-01",
            "basis_quantity": 1.0,
            "basis_unit": "m3",
            "coefficient": 110.0,
            "coefficient_unit": "kg",
        },
        {
            "construction_item": "wall_brick_m2",
            "material_code": "MAT-BRICK-01",
            "basis_quantity": 1.0,
            "basis_unit": "m2",
            "coefficient": 68.0,
            "coefficient_unit": "viên",
        },
        {
            "construction_item": "wall_mortar_m2",
            "material_code": "MAT-SAND-01",
            "basis_quantity": 1.0,
            "basis_unit": "m2",
            "coefficient": 0.04,
            "coefficient_unit": "m3",
        },
        {
            "construction_item": "roof_tile_m2",
            "material_code": "MAT-TILE-01",
            "basis_quantity": 1.0,
            "basis_unit": "m2",
            "coefficient": 1.05,
            "coefficient_unit": "m2",
        },
        {
            "construction_item": "finishing_paint_m2",
            "material_code": "MAT-PAINT-01",
            "basis_quantity": 1.0,
            "basis_unit": "m2",
            "coefficient": 0.25,
            "coefficient_unit": "lit",
        },
    ]
    for rule in rules_data:
        existing_rule = session.exec(
            select(MaterialRule).where(
                MaterialRule.construction_item == rule["construction_item"],
                MaterialRule.material_code == rule["material_code"],
            )
        ).first()
        if not existing_rule:
            session.add(MaterialRule(**rule))

    # 3. Seed Material Prices
    prices_data = [
        {"material_code": "MAT-CEM-01", "price": 1800.0, "source": "Supplier_Default"},
        {
            "material_code": "MAT-SAND-01",
            "price": 350000.0,
            "source": "Supplier_Default",
        },
        {
            "material_code": "MAT-STONE-01",
            "price": 420000.0,
            "source": "Supplier_Default",
        },
        {
            "material_code": "MAT-STEEL-01",
            "price": 16500.0,
            "source": "Supplier_Default",
        },
        {
            "material_code": "MAT-BRICK-01",
            "price": 1400.0,
            "source": "Supplier_Default",
        },
        {
            "material_code": "MAT-CONC-01",
            "price": 1350000.0,
            "source": "Supplier_Default",
        },
        {
            "material_code": "MAT-PAINT-01",
            "price": 120000.0,
            "source": "Supplier_Default",
        },
        {
            "material_code": "MAT-TILE-01",
            "price": 185000.0,
            "source": "Supplier_Default",
        },
    ]
    for pr in prices_data:
        existing_price = session.exec(
            select(MaterialPrice).where(
                MaterialPrice.material_code == pr["material_code"]
            )
        ).first()
        if not existing_price:
            session.add(MaterialPrice(**pr))

    # 4. Seed House Plans
    plans_data = [
        {
            "code": "HP-NP-2F-01",
            "title": "Nhà phố hiện đại 2 tầng 5x15m",
            "architectural_style": "Modern",
            "min_land_area": 70.0,
            "max_land_area": 120.0,
            "min_land_width": 4.5,
            "min_land_length": 12.0,
            "number_of_floors": 2,
            "bedroom_count": 3,
            "bathroom_count": 2,
            "estimated_construction_area": 130.0,
            "reference_cost_range_min": 800000000.0,
            "reference_cost_range_max": 1200000000.0,
            "description": "Thiết kế tối ưu cho gia đình 4-5 người, phong cách hiện đại.",
            "rooms": [
                {"room_type": RoomType.LIVING_ROOM, "quantity": 1, "target_area": 25.0},
                {"room_type": RoomType.KITCHEN, "quantity": 1, "target_area": 18.0},
                {"room_type": RoomType.BEDROOM, "quantity": 3, "target_area": 15.0},
                {"room_type": RoomType.BATHROOM, "quantity": 2, "target_area": 5.0},
            ],
        },
        {
            "code": "HP-NP-3F-01",
            "title": "Nhà phố 3 tầng có sân vườn 6x18m",
            "architectural_style": "Modern Neoclassic",
            "min_land_area": 90.0,
            "max_land_area": 180.0,
            "min_land_width": 5.5,
            "min_land_length": 14.0,
            "number_of_floors": 3,
            "bedroom_count": 4,
            "bathroom_count": 3,
            "estimated_construction_area": 240.0,
            "reference_cost_range_min": 1500000000.0,
            "reference_cost_range_max": 2200000000.0,
            "description": "Không gian rộng rãi, phù hợp gia đình 3 thế hệ.",
            "rooms": [
                {"room_type": RoomType.LIVING_ROOM, "quantity": 1, "target_area": 30.0},
                {"room_type": RoomType.KITCHEN, "quantity": 1, "target_area": 20.0},
                {"room_type": RoomType.BEDROOM, "quantity": 4, "target_area": 16.0},
                {"room_type": RoomType.BATHROOM, "quantity": 3, "target_area": 6.0},
                {
                    "room_type": RoomType.WORSHIP_ROOM,
                    "quantity": 1,
                    "target_area": 12.0,
                },
            ],
        },
        {
            "code": "HP-BT-1F-01",
            "title": "Biệt thự mái Thái 1 tầng 10x20m",
            "architectural_style": "Traditional Asian",
            "min_land_area": 180.0,
            "max_land_area": 350.0,
            "min_land_width": 9.0,
            "min_land_length": 16.0,
            "number_of_floors": 1,
            "bedroom_count": 3,
            "bathroom_count": 2,
            "estimated_construction_area": 160.0,
            "reference_cost_range_min": 1100000000.0,
            "reference_cost_range_max": 1700000000.0,
            "description": "Biệt thự 1 tầng thoáng mát có sân vườn bao quanh.",
            "rooms": [
                {"room_type": RoomType.LIVING_ROOM, "quantity": 1, "target_area": 35.0},
                {"room_type": RoomType.KITCHEN, "quantity": 1, "target_area": 22.0},
                {"room_type": RoomType.BEDROOM, "quantity": 3, "target_area": 18.0},
                {"room_type": RoomType.BATHROOM, "quantity": 2, "target_area": 6.0},
            ],
        },
    ]
    for hp_data in plans_data:
        existing_plan = session.exec(
            select(HousePlan).where(HousePlan.code == hp_data["code"])
        ).first()
        if not existing_plan:
            rooms_list: list[dict[str, Any]] = hp_data.pop("rooms")  # type: ignore[assignment]
            plan = HousePlan(**hp_data)
            session.add(plan)
            session.commit()
            session.refresh(plan)
            for room in rooms_list:
                session.add(HousePlanRoom(house_plan_id=plan.id, **room))

    session.commit()


def init_db(session: Session) -> None:
    from sqlmodel import SQLModel

    SQLModel.metadata.create_all(engine)

    user = session.exec(
        select(User).where(User.email == settings.FIRST_SUPERUSER)
    ).first()
    if not user:
        user_in = UserCreate(
            email=settings.FIRST_SUPERUSER,
            password=settings.FIRST_SUPERUSER_PASSWORD,
            is_superuser=True,
        )
        user = crud.create_user(session=session, user_create=user_in)

    init_week3_seed_data(session)
