
from fastapi import APIRouter
from server.schemas.chat_schema import ChatRequest,ChatResponse

chatRouter=APIRouter()

@chatRouter.post('/chat')
def chat(chat:ChatRequest):

    return chat


