"""Notification & Ads Service configuration."""

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_name: str = "notification-ads-service"
    debug: bool = False
    host: str = "0.0.0.0"
    port: int = 8003

    # SMTP
    smtp_host: str = "smtp.gmail.com"
    smtp_port: int = 587
    smtp_user: str = ""
    smtp_password: str = ""

    # Social Media APIs
    facebook_app_id: str = ""
    facebook_app_secret: str = ""
    google_ads_client_id: str = ""
    tiktok_access_token: str = ""

    # Redis
    redis_host: str = "localhost"
    redis_port: int = 6379
    redis_password: str = ""

    # RabbitMQ
    rabbitmq_url: str = "amqp://localhost:5672"

    # JWT
    jwt_secret: str = "dev-secret-change-in-production"

    # CORS
    cors_origins: list[str] = ["http://localhost:5173", "http://localhost:3000"]

    class Config:
        env_file = ".env"
        case_sensitive = False


settings = Settings()
