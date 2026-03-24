"""
AI Service (Python - FastAPI)

Provides AI-powered features for the platform:
- Product recommendations (collaborative filtering, content-based)
- AI chatbot for customer support
- Content generation (product descriptions, ad copy, emails)
- Sentiment analysis for reviews
- Price optimization suggestions
- Demand forecasting

Uses OpenAI API for LLM capabilities and custom ML models
for recommendation and forecasting.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api import recommendations, chatbot, content, analysis
from app.core.config import settings

app = FastAPI(
    title="AI Service",
    description="AI-powered features for the multi-tenant SaaS platform",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "ai-service", "version": "1.0.0"}


app.include_router(recommendations.router, prefix="/api/v1/ai/recommendations", tags=["Recommendations"])
app.include_router(chatbot.router, prefix="/api/v1/ai/chat", tags=["Chatbot"])
app.include_router(content.router, prefix="/api/v1/ai/content", tags=["Content Generation"])
app.include_router(analysis.router, prefix="/api/v1/ai/analysis", tags=["Analysis"])
