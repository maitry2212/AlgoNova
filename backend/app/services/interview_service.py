"""
Interview Service.
Contains ALL business logic from AI_Interview_Simulator_Phase2.ipynb.
Logic is EXACTLY preserved from the notebook - only refactored for production structure.
"""

import traceback
import uuid
from typing import Dict, List, Optional

from app.core.llm import llm
from app.schemas.interview import (
    InterviewQuestion,
    EvaluationResult,
)


# --- In-memory session store ---
_sessions: Dict[str, dict] = {}


def _get_session(session_id: str) -> dict:
    """Retrieve a session by ID or raise an error."""
    if session_id not in _sessions:
        raise ValueError(f"Session '{session_id}' not found.")
    return _sessions[session_id]


# --- EXACT notebook logic: run_user_code ---
def run_user_code(user_code: str, test_cases: List[dict]) -> List[dict]:
    """
    Execute user-submitted code against test cases.
    EXACT logic from notebook cell (execution_count: 5).
    """
    results = []

    for case in test_cases:
        try:
            local_env = {}
            exec(user_code, {}, local_env)

            func = list(local_env.values())[0]
            output = func(*case["input"])

            passed = output == case["output"]

            results.append({
                "input": case["input"],
                "expected": case["output"],
                "got": output,
                "passed": passed
            })

        except Exception as e:
            results.append({
                "error": traceback.format_exc()
            })

    return results


# --- EXACT notebook logic: adjust_difficulty ---
def adjust_difficulty(state: dict) -> str:
    """
    Adjust difficulty based on recent performance.
    EXACT logic from notebook cell (execution_count: 6).
    """
    history = state.get("history", [])

    if len(history) < 3:
        return state["difficulty"]

    last_scores = [h["evaluation"]["score"] for h in history[-3:]]
    avg_score = sum(last_scores) / len(last_scores)

    if avg_score >= 8:
        return "hard"
    elif avg_score >= 5:
        return "medium"
    else:
        return "easy"


# --- EXACT notebook logic: get_next_hint ---
def get_next_hint(state: dict) -> dict:
    """
    Return the next progressive hint.
    EXACT logic from notebook cell (execution_count: 4).
    """
    hint_level = state.get("hint_level", 0)
    hints = state["current_question"]["hints"]

    if hint_level < len(hints):
        next_hint = hints[hint_level]
        return {
            "hint_level": hint_level + 1,
            "last_hint": next_hint
        }
    else:
        return {
            "last_hint": "No more hints available."
        }


# --- EXACT notebook logic: generate_question_node ---
def generate_question(topic: str, difficulty: str) -> InterviewQuestion:
    """
    Generate a DSA coding question using LLM with structured output.
    EXACT logic from notebook cell (execution_count: 8).
    """
    question_llm = llm.with_structured_output(InterviewQuestion)

    prompt = f"""
    Generate DSA coding question.
    Topic: {topic}
    Difficulty: {difficulty}
    Include:
    - 3 progressive hints
    - 3 test cases
    """

    question = question_llm.invoke(prompt)
    return question


# --- EXACT notebook logic: evaluate_node ---
def evaluate_code(question: str, execution_result: list, user_code: str) -> dict:
    """
    Evaluate user's code using LLM with structured output.
    EXACT logic from notebook cell (execution_count: 10).
    """
    evaluation_llm = llm.with_structured_output(EvaluationResult)

    prompt = f"""
    Question:
    {question}
    
    Execution Results:
    {execution_result}
    
    User Code:
    {user_code}
    """

    result = evaluation_llm.invoke(prompt)
    return result.model_dump()


# --- Session Management (production wrapper around notebook's state) ---

def start_session(topic: str, difficulty: str) -> dict:
    """
    Start a new interview session.
    Creates initial state matching notebook's InterviewState TypedDict.
    """
    session_id = str(uuid.uuid4())

    # Generate question (notebook: generate_question_node)
    question = generate_question(topic, difficulty)

    # Store session state (matches InterviewState from notebook)
    _sessions[session_id] = {
        "topic": topic,
        "difficulty": difficulty,
        "current_question": question.model_dump(),
        "user_answer": None,
        "execution_result": None,
        "evaluation": None,
        "hint_level": 0,
        "last_hint": None,
        "history": []
    }

    return {
        "session_id": session_id,
        "question": question.model_dump(),
        "hint_level": 0
    }


def submit_code(session_id: str, user_code: str) -> dict:
    """
    Submit code for execution and evaluation.
    Runs the full pipeline: execute → evaluate → adjust difficulty.
    Matches notebook's graph flow.
    """
    session = _get_session(session_id)

    # Step 1: Execute code (notebook: execute_code_node)
    execution_result = run_user_code(
        user_code,
        session["current_question"]["test_cases"]
    )

    # Step 2: Evaluate (notebook: evaluate_node)
    evaluation = evaluate_code(
        session["current_question"]["question"],
        execution_result,
        user_code
    )

    # Update history
    session["history"].append({"evaluation": evaluation})
    session["execution_result"] = execution_result
    session["evaluation"] = evaluation
    session["user_answer"] = user_code

    # Step 3: Adjust difficulty (notebook: difficulty_node)
    new_difficulty = adjust_difficulty(session)
    session["difficulty"] = new_difficulty

    return {
        "execution_result": execution_result,
        "evaluation": evaluation,
        "new_difficulty": new_difficulty,
        "history": session["history"]
    }


def request_hint(session_id: str) -> dict:
    """
    Get the next hint for the current question.
    Uses notebook's get_next_hint logic.
    """
    session = _get_session(session_id)
    hint_data = get_next_hint(session)

    # Update session state
    if "hint_level" in hint_data:
        session["hint_level"] = hint_data["hint_level"]

    hints = session["current_question"]["hints"]
    current_level = session.get("hint_level", 0)

    return {
        "hint": hint_data["last_hint"],
        "hint_level": current_level,
        "hints_remaining": max(0, len(hints) - current_level)
    }


def get_session_state(session_id: str) -> dict:
    """Return current session state."""
    return _get_session(session_id)


def get_all_sessions() -> List[dict]:
    """Return a summary of all sessions."""
    result = []
    for sid, state in _sessions.items():
        result.append({
            "session_id": sid,
            "topic": state["topic"],
            "difficulty": state["difficulty"],
            "questions_answered": len(state["history"]),
            "last_score": state["history"][-1]["evaluation"]["score"] if state["history"] else None
        })
    return result
