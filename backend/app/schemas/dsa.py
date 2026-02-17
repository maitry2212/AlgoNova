"""
DSA Practice schemas.
Pydantic models for the basic DSA practice module - EXACT match to notebook logic.
"""

from pydantic import BaseModel, Field
from typing import List, Optional


# --- LLM Structured Output Models (from notebook) ---

class DSAQuestion(BaseModel):
    """Structured output for DSA question generation."""
    topic: str = Field(description="DSA topic")
    difficulty: str = Field(description="Easy, Medium, Hard")
    question: str = Field(description="Coding question")
    expected_approach: str = Field(description="Ideal solving approach")


class DSAEvaluationResult(BaseModel):
    """Structured output for DSA answer evaluation."""
    correctness: bool = Field(description="Is solution correct?")
    score: int = Field(description="Score out of 10")
    mistakes: List[str] = Field(description="List of logical mistakes")
    time_complexity: str = Field(description="Detected time complexity")
    space_complexity: str = Field(description="Detected space complexity")
    improvement_suggestions: List[str] = Field(description="How to improve")


class WeaknessAnalysis(BaseModel):
    """Structured output for weakness analysis."""
    weak_topics: List[str] = Field(description="Topics user struggles with")
    recommended_focus: str = Field(description="What to practice next")


# --- API Request/Response Schemas ---

class DSAStartRequest(BaseModel):
    """Request to start a DSA practice session."""
    topic: str = Field(default="arrays", description="DSA topic")
    difficulty: str = Field(default="easy", description="Difficulty level")


class DSAStartResponse(BaseModel):
    """Response with a generated DSA question."""
    session_id: str
    question: DSAQuestion


class DSASubmitRequest(BaseModel):
    """Request to submit an answer for evaluation."""
    session_id: str
    user_answer: str


class DSASubmitResponse(BaseModel):
    """Response with the evaluation result."""
    evaluation: dict
    history: List[dict]


class WeaknessRequest(BaseModel):
    """Request to analyze weaknesses."""
    session_id: str


class WeaknessResponse(BaseModel):
    """Response with weakness analysis."""
    weak_topics: List[str]
    recommended_focus: str
