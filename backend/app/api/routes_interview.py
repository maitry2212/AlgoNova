"""
Interview API Routes.
Thin route handlers - all business logic is in interview_service.
"""

from fastapi import APIRouter, HTTPException
from app.schemas.interview import (
    InterviewStartRequest,
    InterviewStartResponse,
    CodeSubmitRequest,
    CodeSubmitResponse,
    HintRequest,
    HintResponse,
)
from app.services import interview_service

router = APIRouter(prefix="/interview", tags=["Interview Simulator"])


@router.post("/start", response_model=InterviewStartResponse)
async def start_interview(request: InterviewStartRequest):
    """Start a new interview session with a generated question."""
    try:
        result = interview_service.start_session(
            topic=request.topic,
            difficulty=request.difficulty
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/submit", response_model=CodeSubmitResponse)
async def submit_code(request: CodeSubmitRequest):
    """Submit code for execution and evaluation."""
    try:
        result = interview_service.submit_code(
            session_id=request.session_id,
            user_code=request.user_code
        )
        return result
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/hint", response_model=HintResponse)
async def get_hint(request: HintRequest):
    """Get the next progressive hint for the current question."""
    try:
        result = interview_service.request_hint(session_id=request.session_id)
        return result
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/session/{session_id}")
async def get_session(session_id: str):
    """Get the current state of an interview session."""
    try:
        return interview_service.get_session_state(session_id)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


@router.get("/sessions")
async def list_sessions():
    """List all interview sessions."""
    return interview_service.get_all_sessions()
