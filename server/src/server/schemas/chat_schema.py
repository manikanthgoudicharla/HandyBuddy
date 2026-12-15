
from pydantic import Field,BaseModel


class ChatRequest(BaseModel):
    conversation_id:str
    message: str = Field(min_length=1,max_length=1000)

class ChatResponse(BaseModel):
    conversation_id:str
    message:str