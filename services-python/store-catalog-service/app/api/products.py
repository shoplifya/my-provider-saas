"""
Product API endpoints.

Handles CRUD operations for products within a tenant's store.
Products are stored in MongoDB for flexible schema support.

Different store types have different product attributes:
- Fashion: sizes, colors, materials
- Restaurant: ingredients, allergens, prep time
- Hospital: medical category, dosage, prescription required
- etc.
"""

from fastapi import APIRouter, Header, Query
from typing import Optional

from app.schemas.product import (
    ProductCreate,
    ProductUpdate,
    ProductResponse,
    ProductListResponse,
)

router = APIRouter()


@router.post("/", response_model=ProductResponse, status_code=201)
async def create_product(
    product: ProductCreate,
    x_tenant_id: str = Header(..., alias="x-tenant-id"),
):
    """
    Create a new product for a tenant.

    The product schema adapts based on the store type:
    - Fashion stores: include size/color variants
    - Restaurants: include ingredients and allergens
    - Hospitals: include medical information
    """
    return ProductResponse(
        success=True,
        data={
            "id": "prod_placeholder",
            "tenant_id": x_tenant_id,
            "name": product.name,
            "slug": product.name.lower().replace(" ", "-"),
            "description": product.description,
            "sku": product.sku,
            "price": product.price,
            "status": "draft",
            "created_at": "2024-01-01T00:00:00Z",
        },
    )


@router.get("/", response_model=ProductListResponse)
async def list_products(
    x_tenant_id: str = Header(..., alias="x-tenant-id"),
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    status: Optional[str] = None,
    category_id: Optional[str] = None,
    search: Optional[str] = None,
):
    """List products for a tenant with pagination and filtering."""
    return ProductListResponse(
        success=True,
        data=[],
        meta={"page": page, "limit": limit, "total": 0, "total_pages": 0},
    )


@router.get("/{product_id}", response_model=ProductResponse)
async def get_product(
    product_id: str,
    x_tenant_id: str = Header(..., alias="x-tenant-id"),
):
    """Get a product by ID."""
    return ProductResponse(success=True, data=None)


@router.put("/{product_id}", response_model=ProductResponse)
async def update_product(
    product_id: str,
    product: ProductUpdate,
    x_tenant_id: str = Header(..., alias="x-tenant-id"),
):
    """Update a product."""
    return ProductResponse(success=True, data=None)


@router.delete("/{product_id}")
async def delete_product(
    product_id: str,
    x_tenant_id: str = Header(..., alias="x-tenant-id"),
):
    """Soft delete a product."""
    return {"success": True, "data": {"message": "Product deleted"}}
