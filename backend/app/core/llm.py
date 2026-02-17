"""
LLM provider module.
Initializes and provides the ChatGroq LLM instance used across services.
"""

from langchain_groq import ChatGroq
from app.core.config import settings


def get_llm() -> ChatGroq:
    """
    Returns a configured ChatGroq LLM instance.
    Uses settings from environment variables.
    """
    return ChatGroq(
        model=settings.LLM_MODEL,
        api_key=settings.GROQ_API_KEY,
        temperature=settings.LLM_TEMPERATURE,
    )


# Singleton LLM instance for reuse across the application
llm = get_llm()
