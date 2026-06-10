from __future__ import annotations

import pandas as pd
from pathlib import Path

from app.config import settings

_df: pd.DataFrame | None = None


def get_df() -> pd.DataFrame:
    global _df
    if _df is None:
        _df = _load()
    return _df


def reload() -> None:
    global _df
    _df = _load()


def _load() -> pd.DataFrame:
    path = Path(settings.csv_path).resolve()
    df = pd.read_csv(path, parse_dates=["fecha"])
    df.columns = df.columns.str.strip().str.lower()
    return df
