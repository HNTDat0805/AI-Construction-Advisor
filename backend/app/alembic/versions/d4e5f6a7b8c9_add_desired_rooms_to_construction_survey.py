"""Add desired_rooms to construction_survey table

Revision ID: d4e5f6a7b8c9
Revises: c1f82b740a12
Create Date: 2026-08-28 00:52:00.000000

"""
from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision = 'd4e5f6a7b8c9'
down_revision = 'c1f82b740a12'
branch_labels = None
depends_on = None


def upgrade():
    op.add_column(
        'constructionsurvey',
        sa.Column('desired_rooms', sa.JSON(), nullable=False, server_default='[]')
    )


def downgrade():
    op.drop_column('constructionsurvey', 'desired_rooms')
