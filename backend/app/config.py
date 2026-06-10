from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    csv_path: str = "../../data/ventas.csv"

    model_config = {"env_file": ".env"}


settings = Settings()
