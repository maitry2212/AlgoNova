"""
Interview schemas.
Pydantic models for the AI Interview Simulator - EXACT match to notebook logic.
"""

from pydantic import BaseModel, Field
from typing import List, Optional


# --- LLM Structured Output Models (from notebook) ---

class InterviewQuestion(BaseModel):
    """Structured output for LLM-generated interview questions."""
    topic: str
    difficulty: str
    question: str
    expected_approach: str
    hints: List[str]
    test_cases: List[dict]


class EvaluationResult(BaseModel):
    """Structured output for LLM-based code evaluation."""
    correctness: bool
    score: int
    mistakes: List[str]
    time_complexity: str
    space_complexity: str
    improvement_suggestions: List[str]


# --- API Request/Response Schemas ---

class InterviewStartRequest(BaseModel):
    """Request to start an interview session."""
    topic: str = Field(default="arrays", description="DSA topic for the interview")
    difficulty: str = Field(default="easy", description="Difficulty level: easy, medium, hard")


class InterviewStartResponse(BaseModel):
    """Response with generated interview question."""
    session_id: str
    question: InterviewQuestion
    hint_level: int = 0


class CodeSubmitRequest(BaseModel):
    """Request to submit code for evaluation."""
    session_id: str
    user_code: str


class CodeSubmitResponse(BaseModel):
    """Response with execution results and evaluation."""
    execution_result: List[dict]
    evaluation: dict
    new_difficulty: str
    history: List[dict]


class HintRequest(BaseModel):
    """Request to get the next hint."""
    session_id: str


class HintResponse(BaseModel):
    """Response with the next hint."""
    hint: str
    hint_level: int
    hints_remaining: int
