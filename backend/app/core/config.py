from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    project_name: str = "JEE Analytics Personality Survey API"
    api_prefix: str = "/api"
    cors_origins: list[str] = ["http://localhost:4200"]

    # Security
    secret_key: str = "CHANGE_ME_SUPER_SECRET_KEY"
    access_token_expire_minutes: int = 60
    algorithm: str = "HS256"

    # AI / LLM integration placeholders
    ai_provider: str | None = None  # e.g. "openai"
    ai_model: str | None = None
    ai_api_key: str | None = None

    class Config:
        env_file = ".env"


settings = Settings()

