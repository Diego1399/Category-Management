from typing import Literal

from fastapi import APIRouter, HTTPException, Query

from app.schemas.responses import CategoriesResponse, CategorySKUsResponse
from app.services import metrics
from app.services.data_loader import get_df

router = APIRouter()


@router.get("/categories", response_model=CategoriesResponse)
def categories(
    sort_by: str = Query("ventas"),
    order: Literal["asc", "desc"] = Query("desc"),
):
    return metrics.get_categories(get_df(), sort_by, order)


@router.get("/categories/{categoria_id}/skus", response_model=CategorySKUsResponse)
def category_skus(
    categoria_id: str,
    top: int = Query(20, ge=1, le=100),
    sort_by: str = Query("ventas"),
):
    result = metrics.get_category_skus(get_df(), categoria_id, top, sort_by)
    if result is None:
        raise HTTPException(status_code=404, detail="Categoría no encontrada")
    return result
