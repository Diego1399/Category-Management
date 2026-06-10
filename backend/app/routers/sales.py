from typing import Literal, Optional

from fastapi import APIRouter, Query

from app.schemas.responses import TrendResponse
from app.services import metrics
from app.services.data_loader import get_df

router = APIRouter()


@router.get("/sales/trend", response_model=TrendResponse)
def trend(
    granularidad: Literal["mes", "semana"] = Query("mes"),
    categoria: Optional[str] = Query(None),
):
    return metrics.get_trend(get_df(), granularidad, categoria)
