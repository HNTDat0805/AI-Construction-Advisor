"""Edit replace id integers in all models to use UUID instead

Revision ID: d98dd8ec85a3
Revises: 9c0a54914c78
Create Date: 2024-07-19 04:08:04.000976

"""
from alembic import op
import sqlalchemy as sa
import sqlmodel.sql.sqltypes
from sqlalchemy.dialects import postgresql


# revision identifiers, used by Alembic.
revision = 'd98dd8ec85a3'
down_revision = '9c0a54914c78'
branch_labels = None
depends_on = None


import uuid

def upgrade():
    bind = op.get_bind()
    if bind.dialect.name == "postgresql":
        op.execute('CREATE EXTENSION IF NOT EXISTS "uuid-ossp"')
        op.add_column('user', sa.Column('new_id', postgresql.UUID(as_uuid=True), default=sa.text('uuid_generate_v4()')))
        op.add_column('item', sa.Column('new_id', postgresql.UUID(as_uuid=True), default=sa.text('uuid_generate_v4()')))
        op.add_column('item', sa.Column('new_owner_id', postgresql.UUID(as_uuid=True), nullable=True))

        op.execute('UPDATE "user" SET new_id = uuid_generate_v4()')
        op.execute('UPDATE item SET new_id = uuid_generate_v4()')
        op.execute('UPDATE item SET new_owner_id = (SELECT new_id FROM "user" WHERE "user".id = item.owner_id)')

        op.alter_column('user', 'new_id', nullable=False)
        op.alter_column('item', 'new_id', nullable=False)

        op.drop_constraint('item_owner_id_fkey', 'item', type_='foreignkey')
        op.drop_column('item', 'owner_id')
        op.alter_column('item', 'new_owner_id', new_column_name='owner_id')

        op.drop_column('user', 'id')
        op.alter_column('user', 'new_id', new_column_name='id')

        op.drop_column('item', 'id')
        op.alter_column('item', 'new_id', new_column_name='id')

        op.create_primary_key('user_pkey', 'user', ['id'])
        op.create_primary_key('item_pkey', 'item', ['id'])
        op.create_foreign_key('item_owner_id_fkey', 'item', 'user', ['owner_id'], ['id'])
    else:
        with op.batch_alter_table('user') as batch_op:
            batch_op.add_column(sa.Column('new_id', sa.String(36), default=lambda: str(uuid.uuid4())))
            batch_op.drop_column('id')
            batch_op.alter_column('new_id', new_column_name='id', nullable=False)

        with op.batch_alter_table('item') as batch_op:
            batch_op.add_column(sa.Column('new_id', sa.String(36), default=lambda: str(uuid.uuid4())))
            batch_op.add_column(sa.Column('new_owner_id', sa.String(36), nullable=True))
            batch_op.drop_column('owner_id')
            batch_op.alter_column('new_owner_id', new_column_name='owner_id')
            batch_op.drop_column('id')
            batch_op.alter_column('new_id', new_column_name='id', nullable=False)

def downgrade():
    bind = op.get_bind()
    if bind.dialect.name == "postgresql":
        op.add_column('user', sa.Column('old_id', sa.Integer, autoincrement=True))
        op.add_column('item', sa.Column('old_id', sa.Integer, autoincrement=True))
        op.add_column('item', sa.Column('old_owner_id', sa.Integer, nullable=True))

        op.execute('CREATE SEQUENCE IF NOT EXISTS user_id_seq AS INTEGER OWNED BY "user".old_id')
        op.execute('CREATE SEQUENCE IF NOT EXISTS item_id_seq AS INTEGER OWNED BY item.old_id')

        op.execute('SELECT setval(\'user_id_seq\', COALESCE((SELECT MAX(old_id) + 1 FROM "user"), 1), false)')
        op.execute('SELECT setval(\'item_id_seq\', COALESCE((SELECT MAX(old_id) + 1 FROM item), 1), false)')

        op.execute('UPDATE "user" SET old_id = nextval(\'user_id_seq\')')
        op.execute('UPDATE item SET old_id = nextval(\'item_id_seq\'), old_owner_id = (SELECT old_id FROM "user" WHERE "user".id = item.owner_id)')

        op.drop_constraint('item_owner_id_fkey', 'item', type_='foreignkey')
        op.drop_column('item', 'owner_id')
        op.alter_column('item', 'old_owner_id', new_column_name='owner_id')

        op.drop_column('user', 'id')
        op.alter_column('user', 'old_id', new_column_name='id')

        op.drop_column('item', 'id')
        op.alter_column('item', 'old_id', new_column_name='id')

        op.create_primary_key('user_pkey', 'user', ['id'])
        op.create_primary_key('item_pkey', 'item', ['id'])
        op.create_foreign_key('item_owner_id_fkey', 'item', 'user', ['owner_id'], ['id'])
    else:
        with op.batch_alter_table('user') as batch_op:
            batch_op.add_column(sa.Column('old_id', sa.Integer, autoincrement=True))
            batch_op.drop_column('id')
            batch_op.alter_column('old_id', new_column_name='id')

        with op.batch_alter_table('item') as batch_op:
            batch_op.add_column(sa.Column('old_id', sa.Integer, autoincrement=True))
            batch_op.add_column(sa.Column('old_owner_id', sa.Integer, nullable=True))
            batch_op.drop_column('owner_id')
            batch_op.alter_column('old_owner_id', new_column_name='owner_id')
            batch_op.drop_column('id')
            batch_op.alter_column('old_id', new_column_name='id')
