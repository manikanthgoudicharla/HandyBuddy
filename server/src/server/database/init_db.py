from server.database.connection import Base, engine

from server.database.models.conversations import Conversations
from server.database.models.messages import Messages


def create_tables():
    Base.metadata.create_all(bind=engine)