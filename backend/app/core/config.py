from pydantic import BaseSettings 

class Settings(BaseSettings):
    DATABASE_URL: str
    OPENAI_API_KEY: str
    SERPAPI_API_KEY: str | None = None
    CHROMA_HOST: str = "chromadb"
    CHROMA_PORT: int = 8000


    class Config:
        env_file = ".env"

settings = Settings()