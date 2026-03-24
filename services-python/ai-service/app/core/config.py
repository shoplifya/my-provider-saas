"""AI Service configuration."""

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    app_name: str = "ai-service"
    debug: bool = False
    host: str = "0.0.0.0"
    port: int = 8002

    # OpenAI
    openai_api_key: str = ""
    openai_model: str = "gpt-4"
    openai_max_tokens: int = 2000

    # Redis (for caching recommendations)
    redis_host: str = "localhost"
    redis_port: int = 6379
    redis_password: str = ""

    # MongoDB (for storing chat sessions)
    mongo_uri: str = "mongodb://localhost:27017/provider_ai"

    # JWT
    jwt_secret: str = "dev-secret-change-in-production"

    # CORS
    cors_origins: list[str] = ["http://localhost:5173", "http://localhost:3000"]

    class Config:
        env_file = ".env"
        case_sensitive = False


settings = Settings()
