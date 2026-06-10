from typing import Optional

from fastapi import APIRouter, Query

from app.schemas.responses import SummaryResponse
from app.services import metrics
from app.services.data_loader import get_df

router = APIRouter()


@router.get("/summary", response_model=SummaryResponse)
def summary(
    fecha_inicio: Optional[str] = Query(None),
    fecha_fin: Optional[str] = Query(None),
):
    return metrics.get_summary(get_df(), fecha_inicio, fecha_fin)
