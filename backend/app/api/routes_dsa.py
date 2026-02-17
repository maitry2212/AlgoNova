"""
DSA Practice API Routes.
Thin route handlers - all business logic is in dsa_service.
"""

from fastapi import APIRouter, HTTPException
from app.schemas.dsa import (
    DSAStartRequest,
    DSAStartResponse,
    DSASubmitRequest,
    DSASubmitResponse,
    WeaknessRequest,
    WeaknessResponse,
)
from app.services import dsa_service

router = APIRouter(prefix="/dsa", tags=["DSA Practice"])


@router.post("/start", response_model=DSAStartResponse)
async def start_practice(request: DSAStartRequest):
    """Start a new DSA practice session with a generated question."""
    try:
        result = dsa_service.start_session(
            topic=request.topic,
            difficulty=request.difficulty
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/submit", response_model=DSASubmitResponse)
async def submit_answer(request: DSASubmitRequest):
    """Submit an answer for evaluation."""
    try:
        result = dsa_service.submit_answer(
            session_id=request.session_id,
            user_answer=request.user_answer
        )
        return result
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.post("/weakness", response_model=WeaknessResponse)
async def analyze_weakness(request: WeaknessRequest):
    """Analyze weaknesses based on session history."""
    try:
        result = dsa_service.get_weakness_analysis(session_id=request.session_id)
        return result
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/session/{session_id}")
async def get_session(session_id: str):
    """Get the current state of a DSA practice session."""
    try:
        return dsa_service.get_session_state(session_id)
    except ValueError as e:
        raise HTTPException(status_code=404, detail=str(e))


@router.get("/sessions")
async def list_sessions():
    """List all DSA practice sessions."""
    return dsa_service.get_all_sessions()
