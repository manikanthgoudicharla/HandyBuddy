
from fastapi import APIRouter, HTTPException

from server.schemas.chat_schema import ChatRequest, ChatResponse
from server.database.connection import SessionLocal
from server.database.models.messages import Messages
from server.database.models.conversations import Conversations
from server.ai_model.inference import generateResponse

chatRouter = APIRouter()


@chatRouter.post("/chat", response_model=ChatResponse)
def sendmessage(request: ChatRequest):

    db = SessionLocal()

    try:
        # 1. Check whether conversation exists
        conversation = db.query(Conversations).filter(
            Conversations.id == request.conversation_id
        ).first()

        if conversation is None:
            raise HTTPException(
                status_code=404,
                detail="Conversation not found"
            )

        # 2. Save user message
        user_message = Messages(
            conversation_id=request.conversation_id,
            role="user",
            content=request.message
        )

        db.add(user_message)
        db.commit()

        # 3. Generate AI response
        response = generateResponse(request.message)

        # 4. Save assistant response
        assistant_message = Messages(
            conversation_id=request.conversation_id,
            role="assistant",
            content=response
        )

        db.add(assistant_message)
        db.commit()

        # 5. Return response
        return ChatResponse(
            conversation_id=request.conversation_id,
            message=response
        )

    except HTTPException:
        raise

    except Exception:
        db.rollback()
        raise

    finally:
        db.close()
