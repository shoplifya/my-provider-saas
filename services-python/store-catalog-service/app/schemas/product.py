"""
Product Pydantic schemas for request/response validation.
"""

from pydantic import BaseModel, Field
from typing import Optional, Any


class ProductCreate(BaseModel):
    """Schema for creating a new product."""
    name: str = Field(..., min_length=1, max_length=200)
    description: str = Field(default="")
    short_description: Optional[str] = None
    sku: str = Field(..., min_length=1, max_length=50)
    price: float = Field(..., ge=0)
    compare_at_price: Optional[float] = None
    category_id: Optional[str] = None
    tags: list[str] = Field(default_factory=list)
    status: str = Field(default="draft")
    attributes: dict[str, Any] = Field(default_factory=dict)


class ProductUpdate(BaseModel):
    """Schema for updating a product."""
    name: Optional[str] = None
    description: Optional[str] = None
    short_description: Optional[str] = None
    sku: Optional[str] = None
    price: Optional[float] = None
    compare_at_price: Optional[float] = None
    category_id: Optional[str] = None
    tags: Optional[list[str]] = None
    status: Optional[str] = None
    attributes: Optional[dict[str, Any]] = None


class ProductResponse(BaseModel):
    """Standard product response."""
    success: bool
    data: Optional[dict[str, Any]] = None


class ProductListResponse(BaseModel):
    """Paginated product list response."""
    success: bool
    data: list[dict[str, Any]] = Field(default_factory=list)
    meta: Optional[dict[str, Any]] = None
