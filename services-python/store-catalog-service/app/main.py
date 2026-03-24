"""
Store Catalog Service (Python - FastAPI)

Manages product catalog, categories, orders, and store configuration.
Uses MongoDB for flexible document storage suited to varied product schemas.

This service demonstrates using Python alongside Node.js microservices.
FastAPI provides:
- Automatic OpenAPI documentation
- Type validation with Pydantic
- Async support with MongoDB (Motor)
- High performance with uvicorn

Store types (fashion, restaurant, hospital, etc.) have different
product schemas, making MongoDB's flexible document model ideal.
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api import products, categories, orders, stores
from app.core.config import settings

app = FastAPI(
    title="Store Catalog Service",
    description="Product catalog management for multi-tenant SaaS platform",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc",
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
async def health_check():
    """Health check endpoint for load balancers and Kubernetes probes."""
    return {"status": "healthy", "service": "store-catalog-service", "version": "1.0.0"}


# Register routers
app.include_router(products.router, prefix="/api/v1/products", tags=["Products"])
app.include_router(categories.router, prefix="/api/v1/categories", tags=["Categories"])
app.include_router(orders.router, prefix="/api/v1/orders", tags=["Orders"])
app.include_router(stores.router, prefix="/api/v1/stores", tags=["Stores"])
