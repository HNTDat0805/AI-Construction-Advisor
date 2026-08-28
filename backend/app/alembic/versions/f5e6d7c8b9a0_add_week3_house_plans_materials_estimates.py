"""Add Week 3 models (houseplan, houseplanroom, material, materialprice, materialrule, estimate, estimateitem)

Revision ID: f5e6d7c8b9a0
Revises: d4e5f6a7b8c9
Create Date: 2026-08-28 08:00:00.000000

"""
from alembic import op
import sqlalchemy as sa

revision = 'f5e6d7c8b9a0'
down_revision = 'd4e5f6a7b8c9'
branch_labels = None
depends_on = None


def upgrade():
    op.create_table(
        'houseplan',
        sa.Column('id', sa.UUID(), nullable=False),
        sa.Column('code', sa.String(length=64), nullable=False),
        sa.Column('title', sa.String(length=255), nullable=False),
        sa.Column('architectural_style', sa.String(length=100), nullable=False),
        sa.Column('min_land_area', sa.Float(), nullable=False),
        sa.Column('max_land_area', sa.Float(), nullable=False),
        sa.Column('min_land_width', sa.Float(), nullable=False),
        sa.Column('min_land_length', sa.Float(), nullable=False),
        sa.Column('number_of_floors', sa.Integer(), nullable=False),
        sa.Column('bedroom_count', sa.Integer(), nullable=False),
        sa.Column('bathroom_count', sa.Integer(), nullable=False),
        sa.Column('estimated_construction_area', sa.Float(), nullable=False),
        sa.Column('reference_cost_range_min', sa.Float(), nullable=False),
        sa.Column('reference_cost_range_max', sa.Float(), nullable=False),
        sa.Column('description', sa.String(length=2000), nullable=True),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=True),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_houseplan_code'), 'houseplan', ['code'], unique=True)

    op.create_table(
        'houseplanroom',
        sa.Column('id', sa.UUID(), nullable=False),
        sa.Column('house_plan_id', sa.UUID(), nullable=False),
        sa.Column('room_type', sa.String(length=50), nullable=False),
        sa.Column('quantity', sa.Integer(), nullable=False),
        sa.Column('target_area', sa.Float(), nullable=False),
        sa.ForeignKeyConstraint(['house_plan_id'], ['houseplan.id'], ondelete='CASCADE'),
        sa.PrimaryKeyConstraint('id')
    )

    op.create_table(
        'material',
        sa.Column('id', sa.UUID(), nullable=False),
        sa.Column('code', sa.String(length=64), nullable=False),
        sa.Column('name', sa.String(length=255), nullable=False),
        sa.Column('category', sa.String(length=50), nullable=False),
        sa.Column('unit', sa.String(length=32), nullable=False),
        sa.Column('description', sa.String(length=1000), nullable=True),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=True),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_material_code'), 'material', ['code'], unique=True)

    op.create_table(
        'materialprice',
        sa.Column('id', sa.UUID(), nullable=False),
        sa.Column('material_code', sa.String(length=64), nullable=False),
        sa.Column('price', sa.Float(), nullable=False),
        sa.Column('currency', sa.String(length=10), nullable=False),
        sa.Column('source', sa.String(length=255), nullable=False),
        sa.Column('source_url', sa.String(length=500), nullable=True),
        sa.Column('collected_at', sa.DateTime(timezone=True), nullable=False),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_materialprice_material_code'), 'materialprice', ['material_code'], unique=False)

    op.create_table(
        'materialrule',
        sa.Column('id', sa.UUID(), nullable=False),
        sa.Column('construction_item', sa.String(length=100), nullable=False),
        sa.Column('material_code', sa.String(length=64), nullable=False),
        sa.Column('basis_quantity', sa.Float(), nullable=False),
        sa.Column('basis_unit', sa.String(length=32), nullable=False),
        sa.Column('coefficient', sa.Float(), nullable=False),
        sa.Column('coefficient_unit', sa.String(length=32), nullable=False),
        sa.Column('rule_version', sa.String(length=32), nullable=False),
        sa.Column('is_active', sa.Boolean(), nullable=False),
        sa.PrimaryKeyConstraint('id')
    )
    op.create_index(op.f('ix_materialrule_construction_item'), 'materialrule', ['construction_item'], unique=False)
    op.create_index(op.f('ix_materialrule_material_code'), 'materialrule', ['material_code'], unique=False)

    op.create_table(
        'estimate',
        sa.Column('id', sa.UUID(), nullable=False),
        sa.Column('survey_id', sa.UUID(), nullable=True),
        sa.Column('house_plan_id', sa.UUID(), nullable=False),
        sa.Column('rule_version_used', sa.String(length=32), nullable=False),
        sa.Column('total_area', sa.Float(), nullable=False),
        sa.Column('subtotal_cost', sa.Float(), nullable=False),
        sa.Column('total_cost', sa.Float(), nullable=False),
        sa.Column('currency', sa.String(length=10), nullable=False),
        sa.Column('has_missing_prices', sa.Boolean(), nullable=False),
        sa.Column('assumptions', sa.String(length=2000), nullable=True),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=False),
        sa.PrimaryKeyConstraint('id')
    )

    op.create_table(
        'estimateitem',
        sa.Column('id', sa.UUID(), nullable=False),
        sa.Column('estimate_id', sa.UUID(), nullable=False),
        sa.Column('category', sa.String(length=50), nullable=False),
        sa.Column('material_code', sa.String(length=64), nullable=False),
        sa.Column('material_name', sa.String(length=255), nullable=False),
        sa.Column('quantity', sa.Float(), nullable=False),
        sa.Column('unit', sa.String(length=32), nullable=False),
        sa.Column('unit_price', sa.Float(), nullable=True),
        sa.Column('total_price', sa.Float(), nullable=True),
        sa.Column('price_source', sa.String(length=255), nullable=True),
        sa.Column('price_collected_at', sa.DateTime(timezone=True), nullable=True),
        sa.Column('price_status', sa.String(length=20), nullable=False),
        sa.ForeignKeyConstraint(['estimate_id'], ['estimate.id'], ondelete='CASCADE'),
        sa.PrimaryKeyConstraint('id')
    )


def downgrade():
    op.drop_table('estimateitem')
    op.drop_table('estimate')
    op.drop_index(op.f('ix_materialrule_material_code'), table_name='materialrule')
    op.drop_index(op.f('ix_materialrule_construction_item'), table_name='materialrule')
    op.drop_table('materialrule')
    op.drop_index(op.f('ix_materialprice_material_code'), table_name='materialprice')
    op.drop_table('materialprice')
    op.drop_index(op.f('ix_material_code'), table_name='material')
    op.drop_table('material')
    op.drop_table('houseplanroom')
    op.drop_index(op.f('ix_houseplan_code'), table_name='houseplan')
    op.drop_table('houseplan')
