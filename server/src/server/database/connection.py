from sqlalchemy import create_engine,text
from sqlalchemy.orm import sessionmaker, DeclarativeBase


DATABASE_URL = "sqlite:///./handybuddy.db"


class DatabaseManager:

    def connectDB(self):
        engine = create_engine(
            DATABASE_URL,
            connect_args={"check_same_thread": False}
        )
        return engine

    def createSession(self, engine):
        SessionLocal = sessionmaker(
            bind=engine,
            autoflush=False,
            autocommit=False
        )
        return SessionLocal

    def checkConnection(self, engine):
        try:
            with engine.connect() as connection:
                connection.execute(text("SELECT 1"))
            print("Database connected successfully!")
        except Exception as e:
                print(f"Database connection failed: {e}")
                raise
    


class Base(DeclarativeBase):
    pass


databaseManager = DatabaseManager()

engine = databaseManager.connectDB()
SessionLocal = databaseManager.createSession(engine)