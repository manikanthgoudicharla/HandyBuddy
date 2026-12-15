from fastapi import APIRouter
from server.api.routes.chat import chatRouter


mainRouter=APIRouter()

mainRouter.include_router(chatRouter)

