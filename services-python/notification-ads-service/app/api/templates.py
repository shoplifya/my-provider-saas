"""
Notification Template API endpoints.

Manages reusable notification templates with variable substitution.
Templates support Jinja2 syntax for dynamic content.
"""

from fastapi import APIRouter, Header
from pydantic import BaseModel, Field
from typing import Optional

router = APIRouter()


class TemplateCreate(BaseModel):
    """Create template request."""
    name: str = Field(..., min_length=1, max_length=100)
    channel: str = Field(..., pattern="^(email|sms|push|in_app)$")
    subject: str = Field(..., min_length=1)
    body: str = Field(..., min_length=1)
    variables: list[str] = Field(default_factory=list)


@router.post("/", status_code=201)
async def create_template(
    template: TemplateCreate,
    x_tenant_id: str = Header(..., alias="x-tenant-id"),
):
    """
    Create a notification template.

    Templates support Jinja2 variables:
    - {{ customer_name }}
    - {{ order_number }}
    - {{ store_name }}
    - {{ tracking_url }}
    """
    return {
        "success": True,
        "data": {
            "id": "tmpl_placeholder",
            "tenant_id": x_tenant_id,
            "name": template.name,
            "channel": template.channel,
            "variables": template.variables,
        },
    }


@router.get("/")
async def list_templates(
    x_tenant_id: str = Header(..., alias="x-tenant-id"),
    channel: Optional[str] = None,
):
    """List notification templates."""
    return {"success": True, "data": []}


@router.get("/{template_id}")
async def get_template(
    template_id: str,
    x_tenant_id: str = Header(..., alias="x-tenant-id"),
):
    """Get template details."""
    return {"success": True, "data": None}


@router.put("/{template_id}")
async def update_template(
    template_id: str,
    template: TemplateCreate,
    x_tenant_id: str = Header(..., alias="x-tenant-id"),
):
    """Update a template."""
    return {"success": True, "data": {"message": "Template updated"}}


@router.delete("/{template_id}")
async def delete_template(
    template_id: str,
    x_tenant_id: str = Header(..., alias="x-tenant-id"),
):
    """Delete a template."""
    return {"success": True, "data": {"message": "Template deleted"}}
