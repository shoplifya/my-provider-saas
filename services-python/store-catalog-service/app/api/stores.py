"""
Store configuration API endpoints.
Manages store settings, themes, and SEO per tenant.
"""

from fastapi import APIRouter, Header

router = APIRouter()


@router.get("/config")
async def get_store_config(
    x_tenant_id: str = Header(..., alias="x-tenant-id"),
):
    """Get store configuration for a tenant."""
    return {
        "success": True,
        "data": {
            "tenant_id": x_tenant_id,
            "settings": {
                "currency": "SAR",
                "tax_rate": 15,
                "shipping_enabled": True,
                "inventory_tracking": True,
            },
            "seo": {
                "title": "",
                "description": "",
                "keywords": [],
            },
        },
    }


@router.put("/config")
async def update_store_config(
    config: dict,
    x_tenant_id: str = Header(..., alias="x-tenant-id"),
):
    """Update store configuration."""
    return {"success": True, "data": {"message": "Store configuration updated"}}


@router.get("/themes")
async def list_available_themes(
    x_tenant_id: str = Header(..., alias="x-tenant-id"),
):
    """List available themes for the store type."""
    themes = [
        {"id": "theme_default", "name": "Default", "preview_url": "/themes/default/preview.png"},
        {"id": "theme_modern", "name": "Modern", "preview_url": "/themes/modern/preview.png"},
        {"id": "theme_classic", "name": "Classic", "preview_url": "/themes/classic/preview.png"},
        {"id": "theme_minimal", "name": "Minimal", "preview_url": "/themes/minimal/preview.png"},
    ]
    return {"success": True, "data": themes}


@router.put("/theme")
async def set_store_theme(
    theme: dict,
    x_tenant_id: str = Header(..., alias="x-tenant-id"),
):
    """Set the active theme for a store."""
    return {"success": True, "data": {"message": "Theme updated"}}
