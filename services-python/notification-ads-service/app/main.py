"""
Notification & Ads Service (Python - FastAPI)

Handles notifications and social media advertising:
- Email notifications (transactional, marketing)
- SMS notifications
- Push notifications
- In-app notifications
- Social media ad management (Facebook, Instagram, Google, TikTok)
- Ad campaign creation and tracking
- Notification templates
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api import notifications, ads, templates
from app.core.config import settings

app = FastAPI(
    title="Notification & Ads Service",
    description="Notifications and social media advertising for the SaaS platform",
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
    return {"status": "healthy", "service": "notification-ads-service", "version": "1.0.0"}


app.include_router(notifications.router, prefix="/api/v1/notifications", tags=["Notifications"])
app.include_router(ads.router, prefix="/api/v1/ads", tags=["Ads"])
app.include_router(templates.router, prefix="/api/v1/notifications/templates", tags=["Templates"])
