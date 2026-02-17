"""
FastAPI Application Entry Point.
Configures CORS, registers routers, and provides health check.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.api.routes_interview import router as interview_router
from app.api.routes_dsa import router as dsa_router

app = FastAPI(
    title="AlgoNova API",
    description="AI-powered DSA Interview Simulator & Practice Platform",
    version="1.0.0",
)

# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        settings.FRONTEND_URL,
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:5175",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:5174",
        "http://127.0.0.1:5175",
        "http://[::1]:5173",
        "http://[::1]:5174",
        "http://[::1]:5175",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register Routers
app.include_router(interview_router, prefix="/api")
app.include_router(dsa_router, prefix="/api")


@app.get("/")
async def root():
    """Root endpoint."""
    return {
        "message": "AlgoNova API is running",
        "version": "1.0.0",
        "docs": "/docs"
    }


@app.get("/health")
async def health_check():
    """Health check endpoint for monitoring."""
    return {
        "status": "healthy",
        "service": "dsa-agent-api"
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "app.main:app",
        host=settings.HOST,
        port=settings.PORT,
        reload=True
    )
