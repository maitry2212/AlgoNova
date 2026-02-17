"""
DSA Practice Service.
Contains ALL business logic from basic_DSA.ipynb.
Logic is EXACTLY preserved from the notebook - only refactored for production structure.
"""

import uuid
from typing import Dict, List

from app.core.llm import llm
from app.schemas.dsa import (
    DSAQuestion,
    DSAEvaluationResult,
    WeaknessAnalysis,
)


# --- In-memory session store ---
_sessions: Dict[str, dict] = {}


def _get_session(session_id: str) -> dict:
    """Retrieve a session by ID or raise an error."""
    if session_id not in _sessions:
        raise ValueError(f"Session '{session_id}' not found.")
    return _sessions[session_id]


# --- EXACT notebook logic: generate_question ---
def generate_question(topic: str = "arrays", difficulty: str = "easy") -> DSAQuestion:
    """
    Generate a DSA interview question using LLM.
    EXACT logic from notebook cell (execution_count: 6).
    """
    question_llm = llm.with_structured_output(DSAQuestion)

    prompt = f"""
    Generate a DSA interview question.
    Topic: {topic}
    Difficulty: {difficulty}
    Include expected optimal approach.
    """

    return question_llm.invoke(prompt)


# --- EXACT notebook logic: evaluate_answer ---
def evaluate_answer(question: str, user_code: str) -> dict:
    """
    Evaluate user's answer using LLM.
    EXACT logic from notebook cell (execution_count: 7).
    """
    evaluation_llm = llm.with_structured_output(DSAEvaluationResult)

    prompt = f"""
    You are a strict coding interviewer.

    Question:
    {question}

    User Solution:
    {user_code}

    Evaluate correctness, detect logic mistakes,
    and analyze time & space complexity.
    """

    result = evaluation_llm.invoke(prompt)
    return result.model_dump()


# --- EXACT notebook logic: analyze_weakness ---
def analyze_weakness(history: List[dict]) -> dict:
    """
    Analyze interview history for weak topics.
    EXACT logic from notebook cell (execution_count: 8).
    """
    weakness_llm = llm.with_structured_output(WeaknessAnalysis)

    prompt = f"""
    Analyze interview history:
    {history}

    Detect weak DSA topics and recommend focus areas.
    """

    result = weakness_llm.invoke(prompt)
    return result.model_dump()


# --- Session Management (production wrapper around notebook's state) ---

def start_session(topic: str, difficulty: str) -> dict:
    """
    Start a new DSA practice session.
    Creates state matching notebook's InterviewState TypedDict.
    Runs ask_question node logic.
    """
    session_id = str(uuid.uuid4())

    # Generate question (notebook: ask_question node)
    q = generate_question(topic, difficulty)

    _sessions[session_id] = {
        "topic": topic,
        "difficulty": difficulty,
        "question": q.question,
        "question_full": q.model_dump(),
        "user_answer": None,
        "evaluation": None,
        "history": [{"question": q.question}]
    }

    return {
        "session_id": session_id,
        "question": q.model_dump()
    }


def submit_answer(session_id: str, user_answer: str) -> dict:
    """
    Submit an answer for evaluation.
    Runs evaluate_node logic from notebook.
    """
    session = _get_session(session_id)

    # Evaluate (notebook: evaluate_node)
    evaluation = evaluate_answer(session["question"], user_answer)

    # Update session state (matches notebook's evaluate_node return)
    session["evaluation"] = evaluation
    session["user_answer"] = user_answer
    session["history"].append({"evaluation": evaluation})

    return {
        "evaluation": evaluation,
        "history": session["history"]
    }


def get_weakness_analysis(session_id: str) -> dict:
    """
    Analyze user's weaknesses based on session history.
    """
    session = _get_session(session_id)
    analysis = analyze_weakness(session["history"])

    return {
        "weak_topics": analysis["weak_topics"],
        "recommended_focus": analysis["recommended_focus"]
    }


def get_session_state(session_id: str) -> dict:
    """Return current session state."""
    return _get_session(session_id)


def get_all_sessions() -> List[dict]:
    """Return a summary of all sessions."""
    result = []
    for sid, state in _sessions.items():
        evaluations = [h["evaluation"] for h in state["history"] if "evaluation" in h]
        result.append({
            "session_id": sid,
            "topic": state["topic"],
            "difficulty": state["difficulty"],
            "questions_answered": len(evaluations),
            "last_score": evaluations[-1]["score"] if evaluations else None
        })
    return result
