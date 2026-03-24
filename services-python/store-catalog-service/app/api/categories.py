"""
Category API endpoints.
Manages product categories with hierarchical structure.
"""

from fastapi import APIRouter, Header

from app.schemas.category import CategoryCreate, CategoryResponse

router = APIRouter()


@router.post("/", response_model=CategoryResponse, status_code=201)
async def create_category(
    category: CategoryCreate,
    x_tenant_id: str = Header(..., alias="x-tenant-id"),
):
    """Create a new product category."""
    return CategoryResponse(
        success=True,
        data={
            "id": "cat_placeholder",
            "tenant_id": x_tenant_id,
            "name": category.name,
            "slug": category.name.lower().replace(" ", "-"),
            "parent_id": category.parent_id,
            "position": 0,
            "is_active": True,
        },
    )


@router.get("/")
async def list_categories(
    x_tenant_id: str = Header(..., alias="x-tenant-id"),
):
    """List all categories for a tenant (tree structure)."""
    return {"success": True, "data": []}


@router.get("/{category_id}", response_model=CategoryResponse)
async def get_category(
    category_id: str,
    x_tenant_id: str = Header(..., alias="x-tenant-id"),
):
    """Get a category by ID."""
    return CategoryResponse(success=True, data=None)


@router.put("/{category_id}", response_model=CategoryResponse)
async def update_category(
    category_id: str,
    category: CategoryCreate,
    x_tenant_id: str = Header(..., alias="x-tenant-id"),
):
    """Update a category."""
    return CategoryResponse(success=True, data=None)


@router.delete("/{category_id}")
async def delete_category(
    category_id: str,
    x_tenant_id: str = Header(..., alias="x-tenant-id"),
):
    """Delete a category."""
    return {"success": True, "data": {"message": "Category deleted"}}
