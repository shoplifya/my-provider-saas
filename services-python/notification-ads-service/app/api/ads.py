"""
Social Media Advertising API endpoints.

Manages ad campaigns across social platforms:
- Facebook / Instagram Ads
- Google Ads
- TikTok Ads
- Snapchat Ads

Provides unified interface for creating, managing,
and tracking ad campaigns across all platforms.
"""

from fastapi import APIRouter, Header, Query
from pydantic import BaseModel, Field
from typing import Optional

router = APIRouter()


class CreateAdRequest(BaseModel):
    """Create ad request schema."""
    platform: str = Field(..., pattern="^(facebook|instagram|google|tiktok|snapchat)$")
    title: str = Field(..., min_length=1, max_length=200)
    description: str = Field(..., min_length=1, max_length=2000)
    image_url: Optional[str] = None
    video_url: Optional[str] = None
    target_url: str = Field(...)
    budget: dict = Field(...)  # {amount, currency, type: daily|lifetime}
    targeting: Optional[dict] = None  # {locations, age, gender, interests}
    schedule: dict = Field(...)  # {start_date, end_date, timezone}


@router.post("/", status_code=201)
async def create_ad(
    ad: CreateAdRequest,
    x_tenant_id: str = Header(..., alias="x-tenant-id"),
):
    """
    Create a new ad campaign on a social media platform.

    The ad will go through the platform's review process
    before being published.

    Flow:
    1. Create ad -> status: draft
    2. Submit for review -> status: pending_review
    3. Platform approves -> status: active
    4. Ad runs based on budget and schedule
    5. Performance metrics are tracked
    """
    return {
        "success": True,
        "data": {
            "id": "ad_placeholder",
            "tenant_id": x_tenant_id,
            "platform": ad.platform,
            "title": ad.title,
            "status": "draft",
            "budget": ad.budget,
            "created_at": "2024-01-01T00:00:00Z",
        },
    }


@router.get("/")
async def list_ads(
    x_tenant_id: str = Header(..., alias="x-tenant-id"),
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    platform: Optional[str] = None,
    status: Optional[str] = None,
):
    """List all ad campaigns for a tenant."""
    return {
        "success": True,
        "data": [],
        "meta": {"page": page, "limit": limit, "total": 0},
    }


@router.get("/{ad_id}")
async def get_ad(
    ad_id: str,
    x_tenant_id: str = Header(..., alias="x-tenant-id"),
):
    """Get ad campaign details with performance metrics."""
    return {"success": True, "data": None}


@router.put("/{ad_id}")
async def update_ad(
    ad_id: str,
    updates: dict,
    x_tenant_id: str = Header(..., alias="x-tenant-id"),
):
    """Update an ad campaign."""
    return {"success": True, "data": {"message": "Ad updated"}}


@router.post("/{ad_id}/publish")
async def publish_ad(
    ad_id: str,
    x_tenant_id: str = Header(..., alias="x-tenant-id"),
):
    """Submit ad for review and publishing."""
    return {"success": True, "data": {"message": "Ad submitted for review", "status": "pending_review"}}


@router.post("/{ad_id}/pause")
async def pause_ad(
    ad_id: str,
    x_tenant_id: str = Header(..., alias="x-tenant-id"),
):
    """Pause a running ad campaign."""
    return {"success": True, "data": {"message": "Ad paused"}}


@router.get("/{ad_id}/performance")
async def get_ad_performance(
    ad_id: str,
    x_tenant_id: str = Header(..., alias="x-tenant-id"),
    period: str = Query("7d", regex="^(7d|30d|90d)$"),
):
    """Get ad performance metrics (impressions, clicks, conversions, ROAS)."""
    return {
        "success": True,
        "data": {
            "ad_id": ad_id,
            "period": period,
            "impressions": 0,
            "clicks": 0,
            "conversions": 0,
            "spend": 0,
            "ctr": 0,
            "cpc": 0,
            "roas": 0,
        },
    }
