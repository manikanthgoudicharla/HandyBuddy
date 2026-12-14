from datetime import datetime
from pydantic import BaseModel

class MesssageResponse(BaseModel):
    id:str
    role:str
    content:str
    created_at: datetime
