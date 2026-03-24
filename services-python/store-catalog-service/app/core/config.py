"""
Application configuration using Pydantic Settings.
Environment variables are loaded from .env file or system environment.
"""

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    """Store Catalog Service configuration."""

    # App
    app_name: str = "store-catalog-service"
    debug: bool = False
    host: str = "0.0.0.0"
    port: int = 8001

    # MongoDB
    mongo_uri: str = "mongodb://localhost:27017/provider_catalog"
    mongo_db_name: str = "provider_catalog"

    # Redis
    redis_host: str = "localhost"
    redis_port: int = 6379
    redis_password: str = ""

    # JWT (for verifying tokens from auth service)
    jwt_secret: str = "dev-secret-change-in-production"

    # CORS
    cors_origins: list[str] = ["http://localhost:5173", "http://localhost:3000"]

    # RabbitMQ
    rabbitmq_url: str = "amqp://localhost:5672"

    class Config:
        env_file = ".env"
        case_sensitive = False


settings = Settings()
