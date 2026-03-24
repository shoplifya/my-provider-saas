"""
Notification API endpoints.

Manages multi-channel notifications:
- Email (transactional + marketing)
- SMS
- Push notifications
- In-app notifications
- Webhooks
"""

from fastapi import APIRouter, Header, Query
from pydantic import BaseModel, Field
from typing import Optional

router = APIRouter()


class SendNotificationRequest(BaseModel):
    """Send notification request schema."""
    channel: str = Field(..., pattern="^(email|sms|push|in_app|webhook)$")
    recipients: list[str] = Field(..., min_length=1)
    subject: str = Field(..., min_length=1, max_length=200)
    body: str = Field(..., min_length=1)
    template: Optional[str] = None
    data: Optional[dict] = None
    scheduled_at: Optional[str] = None


@router.post("/send", status_code=201)
async def send_notification(
    notification: SendNotificationRequest,
    x_tenant_id: str = Header(..., alias="x-tenant-id"),
):
    """
    Send a notification through the specified channel.

    Supports:
    - Immediate sending
    - Scheduled delivery
    - Template-based notifications
    - Variable substitution in templates
    """
    return {
        "success": True,
        "data": {
            "notification_id": "notif_placeholder",
            "tenant_id": x_tenant_id,
            "channel": notification.channel,
            "status": "queued",
            "recipients_count": len(notification.recipients),
        },
    }


@router.get("/")
async def list_notifications(
    x_tenant_id: str = Header(..., alias="x-tenant-id"),
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    channel: Optional[str] = None,
    status: Optional[str] = None,
):
    """List notifications for a tenant."""
    return {
        "success": True,
        "data": [],
        "meta": {"page": page, "limit": limit, "total": 0},
    }


@router.get("/{notification_id}")
async def get_notification(
    notification_id: str,
    x_tenant_id: str = Header(..., alias="x-tenant-id"),
):
    """Get notification details and delivery status."""
    return {"success": True, "data": None}
