"""
Category Pydantic schemas.
"""

from pydantic import BaseModel, Field
from typing import Optional, Any


class CategoryCreate(BaseModel):
    """Schema for creating a category."""
    name: str = Field(..., min_length=1, max_length=100)
    description: Optional[str] = None
    parent_id: Optional[str] = None
    image: Optional[str] = None
    position: int = Field(default=0)
    is_active: bool = Field(default=True)


class CategoryResponse(BaseModel):
    """Standard category response."""
    success: bool
    data: Optional[dict[str, Any]] = None
