from pydantic_settings import BaseSettings

class Settings(BaseSettings):
    gemini_api_key: str = ""
    comfyui_url: str = ""
    kokoro_api_url: str = "http://127.0.0.1:8880"
    
    class Config:
        env_file = ".env"
        env_file_encoding = "utf-8"

settings = Settings()
