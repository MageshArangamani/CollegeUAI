from app.schemas.chat import ChatResponse


def generate_chat_reply(message: str) -> ChatResponse:
    cleaned = message.strip()

    if not cleaned:
        return ChatResponse(reply="Please enter a message.")

    return ChatResponse(reply=f"API received: {cleaned}")
