
from contextlib import asynccontextmanager

from fastapi import FastAPI

from server.api.router import mainRouter
from server.ai_model.modelmanager import model_manger

from server.database.init_db import create_tables
from server.database.connection import databaseManager,engine

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Load model when backend starts
    databaseManager.checkConnection(engine)
    model_manger.loadModel()
    create_tables()

    yield

    # Unload model when backend shuts down
    model_manger.unloadModel()


app = FastAPI(
    title="HandyBuddy",
    description="Local first ai agent",
    version="0.0.1",
    lifespan=lifespan,
)

app.include_router(mainRouter)


@app.get("/")
def health_check():
    return {
        "status": "Healthy",
        "application": "HandyBuddy",
        "version": "0.0.1",
    }
