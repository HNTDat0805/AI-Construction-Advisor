"""Add construction_survey table

Revision ID: c1f82b740a12
Revises: fe56fa70289e
Create Date: 2026-08-28 00:15:00.000000

"""
from alembic import op
import sqlalchemy as sa
import sqlmodel.sql.sqltypes


# revision identifiers, used by Alembic.
revision = 'c1f82b740a12'
down_revision = 'fe56fa70289e'
branch_labels = None
depends_on = None


def upgrade():
    op.create_table(
        'constructionsurvey',
        sa.Column('id', sa.Uuid(), nullable=False),
        sa.Column('land_area', sa.Float(), nullable=False),
        sa.Column('land_length', sa.Float(), nullable=False),
        sa.Column('land_width', sa.Float(), nullable=False),
        sa.Column('owner_age', sa.Integer(), nullable=False),
        sa.Column('number_of_floors', sa.Integer(), nullable=False),
        sa.Column('bedroom_count', sa.Integer(), nullable=False),
        sa.Column('bathroom_count', sa.Integer(), nullable=False),
        sa.Column('budget', sa.Float(), nullable=False),
        sa.Column('additional_requirements', sqlmodel.sql.sqltypes.AutoString(length=1000), nullable=True),
        sa.Column('owner_id', sa.Uuid(), nullable=True),
        sa.Column('created_at', sa.DateTime(timezone=True), nullable=True),
        sa.Column('updated_at', sa.DateTime(timezone=True), nullable=True),
        sa.ForeignKeyConstraint(['owner_id'], ['user.id'], ondelete='SET NULL'),
        sa.PrimaryKeyConstraint('id')
    )


def downgrade():
    op.drop_table('constructionsurvey')
