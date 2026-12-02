
from typing import Literal
from pydantic import BaseModel, Field


class ChatMessage(BaseModel):
    role: Literal["user", "assistant"]
    content: str = Field(min_length=1, max_length=4000)


class ChatRequest(BaseModel):
    message: str = Field(default="", max_length=4000)
    language: Literal["en-IN", "kn-IN", "hi-IN"] = "en-IN"
    history: list[ChatMessage] = Field(default_factory=list, max_length=30)

    business_id: str | None = None

    image_base64: str | None = Field(default=None, max_length=7_000_000)
    image_mime_type: Literal[
        "image/jpeg",
        "image/png",
        "image/webp",
    ] | None = None


class ChatResponse(BaseModel):
    reply: str
    language: str
